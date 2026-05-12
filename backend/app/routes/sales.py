from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models import Sale, Product, User, Ticket
import uuid

sales_bp = Blueprint('sales', __name__, url_prefix='/api/sales')

@sales_bp.route('', methods=['GET'])
@jwt_required()
def get_sales():
    """Obtener ventas del usuario o todas (admin)"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)

        if not user:
            return jsonify({'error': 'Usuario no encontrado'}), 404
        
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        
        # Si es admin, obtiene todas; si no, solo las suyas
        if user.role == 'admin':
            query = Sale.query
        else:
            query = Sale.query.filter_by(user_id=user_id)
        
        paginated = query.paginate(page=page, per_page=per_page, error_out=False)
        
        return jsonify({
            'total': paginated.total,
            'pages': paginated.pages,
            'current_page': page,
            'sales': [s.to_dict() for s in paginated.items]
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@sales_bp.route('/<sale_id>', methods=['GET'])
@jwt_required()
def get_sale(sale_id):
    """Obtener detalles de una venta"""
    try:
        user_id = get_jwt_identity()
        sale = Sale.query.get(sale_id)
        user = User.query.get(user_id)

        if not user:
            return jsonify({'error': 'Usuario no encontrado'}), 404
        
        if not sale:
            return jsonify({'error': 'Venta no encontrada'}), 404
        
        # Verificar permisos
        if user.role != 'admin' and sale.user_id != user_id:
            return jsonify({'error': 'No autorizado'}), 403
        
        return jsonify(sale.to_dict()), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@sales_bp.route('', methods=['POST'])
@jwt_required()
def create_sale():
    """Crear nueva venta"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({'error': 'Usuario no encontrado'}), 404
        
        data = request.get_json()
        if not data:
            return jsonify({'error': 'JSON inválido'}), 400
        
        # Validar campos
        required_fields = ['product_id', 'quantity']
        if not all(field in data for field in required_fields):
            return jsonify({'error': 'Faltan campos requeridos'}), 400
        
        # Verificar que el producto existe
        product = Product.query.get(data['product_id'])
        if not product:
            return jsonify({'error': 'Producto no encontrado'}), 404
        
        # Verificar que el producto está disponible para venta
        if product.product_type not in ['sale', 'both']:
            return jsonify({'error': 'Este producto no está disponible para venta'}), 400
        
        # Validar cantidad
        quantity = data.get('quantity', 1)
        if quantity <= 0:
            return jsonify({'error': 'Cantidad debe ser mayor a 0'}), 400
        
        # Calcular precio total
        unit_price = float(product.sale_price or 0)
        total_price = quantity * unit_price
        
        # Crear venta
        sale = Sale(
            user_id=user_id,
            product_id=data['product_id'],
            quantity=quantity,
            unit_price=unit_price,
            total=total_price,
            status='completed'
        )
        
        # Generar ticket automáticamente
        ticket_number = f"TK-{str(uuid.uuid4())[:8].upper()}"
        ticket = Ticket(
            code=ticket_number,
            user_id=user_id,
            ticket_type='sale',
            total=total_price,
            created_by=user.role
        )
        
        db.session.add(sale)
        db.session.flush()
        ticket.sale_id = sale.id
        db.session.add(ticket)
        
        # Reducir stock
        if product.stock >= quantity:
            product.stock -= quantity
        else:
            db.session.rollback()
            return jsonify({'error': 'Stock insuficiente'}), 400
        
        if product.stock == 0:
            product.status = 'unavailable'
        
        db.session.commit()
        
        return jsonify({
            'message': 'Venta creada exitosamente',
            'sale': sale.to_dict(),
            'ticket': ticket.to_dict()
        }), 201
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@sales_bp.route('/<sale_id>/cancel', methods=['POST'])
@jwt_required()
def cancel_sale(sale_id):
    """Cancelar una venta"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        sale = Sale.query.get(sale_id)

        if not user:
            return jsonify({'error': 'Usuario no encontrado'}), 404
        
        if not sale:
            return jsonify({'error': 'Venta no encontrada'}), 404
        
        # Verificar permisos
        if user.role != 'admin' and sale.user_id != user_id:
            return jsonify({'error': 'No autorizado'}), 403
        
        if sale.status == 'cancelled':
            return jsonify({'error': 'Esta venta ya fue cancelada'}), 400
        
        # Cambiar estado
        sale.status = 'cancelled'
        
        # Devolver stock
        product = sale.product
        product.stock += sale.quantity
        if product.stock > 0:
            product.status = 'available'
        
        db.session.commit()
        
        return jsonify({
            'message': 'Venta cancelada exitosamente',
            'sale': sale.to_dict()
        }), 200
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@sales_bp.route('/stats', methods=['GET'])
@jwt_required()
def get_sales_stats():
    """Obtener estadísticas de ventas (solo admin)"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)

        if not user:
            return jsonify({'error': 'Usuario no encontrado'}), 404
        
        if user.role != 'admin':
            return jsonify({'error': 'No autorizado'}), 403
        
        total_sales = Sale.query.count()
        total_revenue = db.session.query(db.func.sum(Sale.total)).scalar() or 0
        completed_sales = Sale.query.filter_by(status='completed').count()
        cancelled_sales = Sale.query.filter_by(status='cancelled').count()
        
        return jsonify({
            'total_sales': total_sales,
            'total_revenue': float(total_revenue),
            'completed_sales': completed_sales,
            'cancelled_sales': cancelled_sales
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500
