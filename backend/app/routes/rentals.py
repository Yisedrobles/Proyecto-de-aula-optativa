from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models import Rental, Product, User, Ticket
from datetime import datetime
import uuid

rentals_bp = Blueprint('rentals', __name__, url_prefix='/api/rentals')

@rentals_bp.route('', methods=['GET'])
@jwt_required()
def get_rentals():
    """Obtener alquileres del usuario o todos (admin)"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)

        if not user:
            return jsonify({'error': 'Usuario no encontrado'}), 404
        
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        
        # Si es admin, obtiene todos; si no, solo los suyos
        if user.role == 'admin':
            query = Rental.query
        else:
            query = Rental.query.filter_by(user_id=user_id)
        
        paginated = query.paginate(page=page, per_page=per_page, error_out=False)
        
        return jsonify({
            'total': paginated.total,
            'pages': paginated.pages,
            'current_page': page,
            'rentals': [r.to_dict() for r in paginated.items]
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@rentals_bp.route('/<rental_id>', methods=['GET'])
@jwt_required()
def get_rental(rental_id):
    """Obtener detalles de un alquiler"""
    try:
        user_id = get_jwt_identity()
        rental = Rental.query.get(rental_id)
        user = User.query.get(user_id)

        if not user:
            return jsonify({'error': 'Usuario no encontrado'}), 404
        
        if not rental:
            return jsonify({'error': 'Alquiler no encontrado'}), 404
        
        # Verificar permisos
        if user.role != 'admin' and rental.user_id != user_id:
            return jsonify({'error': 'No autorizado'}), 403
        
        return jsonify(rental.to_dict()), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@rentals_bp.route('', methods=['POST'])
@jwt_required()
def create_rental():
    """Crear nuevo alquiler"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({'error': 'Usuario no encontrado'}), 404
        
        data = request.get_json()
        if not data:
            return jsonify({'error': 'JSON inválido'}), 400
        
        # Validar campos
        required_fields = ['product_id', 'start_date', 'end_date']
        if not all(field in data for field in required_fields):
            return jsonify({'error': 'Faltan campos requeridos'}), 400
        
        # Verificar que el producto existe
        product = Product.query.get(data['product_id'])
        if not product:
            return jsonify({'error': 'Producto no encontrado'}), 404
        
        # Verificar que el producto está disponible para alquiler
        if product.product_type not in ['rental', 'both']:
            return jsonify({'error': 'Este producto no está disponible para alquiler'}), 400
        
        # Parsear fechas
        start_date = datetime.fromisoformat(data['start_date'].replace('Z', '+00:00')).date()
        end_date = datetime.fromisoformat(data['end_date'].replace('Z', '+00:00')).date()
        
        if end_date <= start_date:
            return jsonify({'error': 'La fecha de fin debe ser mayor a la de inicio'}), 400
        
        # Calcular días y precio
        days = (end_date - start_date).days
        if days == 0:
            days = 1
        price_per_day = float(product.rental_price or 0)
        total_price = days * price_per_day
        
        # Crear alquiler
        rental = Rental(
            user_id=user_id,
            product_id=data['product_id'],
            start_date=start_date,
            end_date=end_date,
            price_per_day=price_per_day,
            total=total_price
        )
        
        # Generar ticket automáticamente
        ticket_number = f"TK-{str(uuid.uuid4())[:8].upper()}"
        ticket = Ticket(
            code=ticket_number,
            user_id=user_id,
            ticket_type='rental',
            total=total_price,
            created_by=user.role
        )
        
        db.session.add(rental)
        db.session.flush()
        ticket.rental_id = rental.id
        db.session.add(ticket)
        
        # Actualizar estado del producto
        if product.stock > 0:
            product.stock -= 1
        if product.stock == 0:
            product.status = 'rented'
        
        db.session.commit()
        
        return jsonify({
            'message': 'Alquiler creado exitosamente',
            'rental': rental.to_dict(),
            'ticket': ticket.to_dict()
        }), 201
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@rentals_bp.route('/<rental_id>/return', methods=['POST'])
@jwt_required()
def return_rental(rental_id):
    """Devolver un alquiler (completar)"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        rental = Rental.query.get(rental_id)

        if not user:
            return jsonify({'error': 'Usuario no encontrado'}), 404
        
        if not rental:
            return jsonify({'error': 'Alquiler no encontrado'}), 404
        
        # Verificar permisos
        if user.role != 'admin' and rental.user_id != user_id:
            return jsonify({'error': 'No autorizado'}), 403
        
        if rental.status != 'active':
            return jsonify({'error': 'Este alquiler no está activo'}), 400
        
        # Cambiar estado
        rental.status = 'completed'
        
        # Devolver stock del producto
        product = rental.product
        product.stock += 1
        if product.stock > 0:
            product.status = 'available'
        
        # Actualizar ticket si existe
        if rental.ticket:
            rental.ticket.status = 'completed'
        
        db.session.commit()
        
        return jsonify({
            'message': 'Alquiler devuelto exitosamente',
            'rental': rental.to_dict()
        }), 200
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@rentals_bp.route('/<rental_id>/cancel', methods=['POST'])
@jwt_required()
def cancel_rental(rental_id):
    """Cancelar un alquiler"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        rental = Rental.query.get(rental_id)

        if not user:
            return jsonify({'error': 'Usuario no encontrado'}), 404
        
        if not rental:
            return jsonify({'error': 'Alquiler no encontrado'}), 404
        
        # Verificar permisos
        if user.role != 'admin' and rental.user_id != user_id:
            return jsonify({'error': 'No autorizado'}), 403
        
        if rental.status == 'completed':
            return jsonify({'error': 'No se puede cancelar un alquiler completado'}), 400
        
        # Cambiar estado
        rental.status = 'cancelled'
        
        # Devolver stock
        product = rental.product
        product.stock += 1
        if product.stock > 0:
            product.status = 'available'
        
        db.session.commit()
        
        return jsonify({
            'message': 'Alquiler cancelado exitosamente',
            'rental': rental.to_dict()
        }), 200
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500
