from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models import Ticket, User, Rental, Sale
import uuid

tickets_bp = Blueprint('tickets', __name__, url_prefix='/api/tickets')


@tickets_bp.route('', methods=['POST'])
@jwt_required()
def create_ticket():
    """Crear ticket manual (solo admin)"""
    try:
        admin_id = get_jwt_identity()
        admin_user = User.query.get(admin_id)

        if not admin_user:
            return jsonify({'error': 'Usuario no encontrado'}), 404

        if admin_user.role != 'admin':
            return jsonify({'error': 'No autorizado'}), 403

        data = request.get_json()
        if not data:
            return jsonify({'error': 'JSON inválido'}), 400

        ticket_type = data.get('ticket_type')
        if ticket_type not in ['rental', 'sale']:
            return jsonify({'error': 'Tipo de ticket inválido'}), 400

        status = data.get('status', 'active')
        allowed_statuses = ['active', 'pending', 'completed']
        if status not in allowed_statuses:
            return jsonify({'error': 'Estado inválido'}), 400

        rental_id = data.get('rental_id')
        sale_id = data.get('sale_id')

        if rental_id and sale_id:
            return jsonify({'error': 'Solo se puede asociar rental_id o sale_id, no ambos'}), 400

        related_rental = None
        related_sale = None

        if rental_id:
            related_rental = Rental.query.get(rental_id)
            if not related_rental:
                return jsonify({'error': 'Alquiler no encontrado'}), 404
            if ticket_type != 'rental':
                return jsonify({'error': 'ticket_type debe ser rental cuando se usa rental_id'}), 400

        if sale_id:
            related_sale = Sale.query.get(sale_id)
            if not related_sale:
                return jsonify({'error': 'Venta no encontrada'}), 404
            if ticket_type != 'sale':
                return jsonify({'error': 'ticket_type debe ser sale cuando se usa sale_id'}), 400

        ticket_user_id = data.get('user_id')
        if not ticket_user_id and data.get('client_email'):
            client_user = User.query.filter_by(email=data.get('client_email')).first()
            if client_user:
                ticket_user_id = client_user.id

        if not ticket_user_id and related_rental:
            ticket_user_id = related_rental.user_id

        if not ticket_user_id and related_sale:
            ticket_user_id = related_sale.user_id

        if not ticket_user_id:
            ticket_user_id = admin_user.id

        owner_user = User.query.get(ticket_user_id)
        if not owner_user:
            return jsonify({'error': 'Usuario de ticket no encontrado'}), 404

        code = data.get('code')
        if not code:
            code = f"TK-{str(uuid.uuid4())[:8].upper()}"

        if Ticket.query.filter_by(code=code).first():
            return jsonify({'error': 'El código de ticket ya existe'}), 409

        total = data.get('total', 0)

        ticket = Ticket(
            code=code,
            ticket_type=ticket_type,
            user_id=ticket_user_id,
            rental_id=related_rental.id if related_rental else None,
            sale_id=related_sale.id if related_sale else None,
            status=status,
            total=total,
            created_by='admin'
        )

        db.session.add(ticket)
        db.session.commit()

        return jsonify({
            'message': 'Ticket creado exitosamente',
            'ticket': ticket.to_dict()
        }), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500

@tickets_bp.route('', methods=['GET'])
@jwt_required()
def get_tickets():
    """Obtener tickets del usuario o todos (admin)"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)

        if not user:
            return jsonify({'error': 'Usuario no encontrado'}), 404
        
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        
        # Si es admin, obtiene todos; si no, solo los suyos
        if user.role == 'admin':
            query = Ticket.query
        else:
            query = Ticket.query.filter_by(user_id=user_id)
        
        paginated = query.paginate(page=page, per_page=per_page, error_out=False)
        
        return jsonify({
            'total': paginated.total,
            'pages': paginated.pages,
            'current_page': page,
            'tickets': [t.to_dict() for t in paginated.items]
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@tickets_bp.route('/<ticket_id>', methods=['GET'])
@jwt_required()
def get_ticket(ticket_id):
    """Obtener detalles de un ticket"""
    try:
        user_id = get_jwt_identity()
        ticket = Ticket.query.get(ticket_id)
        user = User.query.get(user_id)

        if not user:
            return jsonify({'error': 'Usuario no encontrado'}), 404
        
        if not ticket:
            # Buscar por ticket_number
            ticket = Ticket.query.filter_by(code=ticket_id).first()
            if not ticket:
                return jsonify({'error': 'Ticket no encontrado'}), 404
        
        # Verificar permisos
        if user.role != 'admin' and ticket.user_id != user_id:
            return jsonify({'error': 'No autorizado'}), 403
        
        return jsonify(ticket.to_dict()), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@tickets_bp.route('/<ticket_number>/by-number', methods=['GET'])
@jwt_required()
def get_ticket_by_number(ticket_number):
    """Obtener ticket por número"""
    try:
        user_id = get_jwt_identity()
        ticket = Ticket.query.filter_by(code=ticket_number).first()
        user = User.query.get(user_id)

        if not user:
            return jsonify({'error': 'Usuario no encontrado'}), 404
        
        if not ticket:
            return jsonify({'error': 'Ticket no encontrado'}), 404
        
        # Verificar permisos
        if user.role != 'admin' and ticket.user_id != user_id:
            return jsonify({'error': 'No autorizado'}), 403
        
        return jsonify(ticket.to_dict()), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@tickets_bp.route('/<ticket_id>', methods=['PUT'])
@jwt_required()
def update_ticket(ticket_id):
    """Actualizar estado de un ticket"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        ticket = Ticket.query.get(ticket_id)
        
        if not ticket:
            return jsonify({'error': 'Ticket no encontrado'}), 404
        
        # Solo admin puede actualizar tickets
        if user.role != 'admin':
            return jsonify({'error': 'No autorizado'}), 403
        
        data = request.get_json()
        if not data:
            return jsonify({'error': 'JSON inválido'}), 400
        
        # Actualizar campos permitidos
        if 'status' in data:
            allowed_statuses = ['active', 'pending', 'completed']
            if data['status'] not in allowed_statuses:
                return jsonify({'error': 'Estado inválido'}), 400
            ticket.status = data['status']
        
        db.session.commit()
        
        return jsonify({
            'message': 'Ticket actualizado exitosamente',
            'ticket': ticket.to_dict()
        }), 200
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@tickets_bp.route('/<ticket_id>', methods=['DELETE'])
@jwt_required()
def delete_ticket(ticket_id):
    """Eliminar un ticket"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        ticket = Ticket.query.get(ticket_id)
        user = User.query.get(user_id)

        if not user:
            return jsonify({'error': 'Usuario no encontrado'}), 404
        
        if not ticket:
            return jsonify({'error': 'Ticket no encontrado'}), 404
        
        # Solo admin puede eliminar tickets
        if user.role != 'admin':
            return jsonify({'error': 'No autorizado'}), 403
        
        db.session.delete(ticket)
        db.session.commit()
        
        return jsonify({'message': 'Ticket eliminado exitosamente'}), 200
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@tickets_bp.route('/stats', methods=['GET'])
@jwt_required()
def get_tickets_stats():
    """Obtener estadísticas de tickets (solo admin)"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)

        if not user:
            return jsonify({'error': 'Usuario no encontrado'}), 404
        
        if user.role != 'admin':
            return jsonify({'error': 'No autorizado'}), 403
        
        total_tickets = Ticket.query.count()
        active_tickets = Ticket.query.filter_by(status='active').count()
        completed_tickets = Ticket.query.filter_by(status='completed').count()
        total_amount = db.session.query(db.func.sum(Ticket.total)).scalar() or 0
        
        return jsonify({
            'total_tickets': total_tickets,
            'active_tickets': active_tickets,
            'pending_tickets': Ticket.query.filter_by(status='pending').count(),
            'completed_tickets': completed_tickets,
            'total_amount': float(total_amount)
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@tickets_bp.route('/by-type/<ticket_type>', methods=['GET'])
@jwt_required()
def get_tickets_by_type(ticket_type):
    """Obtener tickets por tipo (rental o sale)"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)

        if not user:
            return jsonify({'error': 'Usuario no encontrado'}), 404
        
        if ticket_type not in ['rental', 'sale']:
            return jsonify({'error': 'Tipo de ticket inválido'}), 400
        
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        
        # Si es admin, obtiene todos; si no, solo los suyos
        if user.role == 'admin':
            query = Ticket.query.filter_by(ticket_type=ticket_type)
        else:
            query = Ticket.query.filter_by(user_id=user_id, ticket_type=ticket_type)
        
        paginated = query.paginate(page=page, per_page=per_page, error_out=False)
        
        return jsonify({
            'total': paginated.total,
            'pages': paginated.pages,
            'current_page': page,
            'tickets': [t.to_dict() for t in paginated.items]
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500
