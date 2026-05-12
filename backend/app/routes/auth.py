from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from app import db
from app.models import User

auth_bp = Blueprint('auth', __name__, url_prefix='/api/auth')

@auth_bp.route('/register', methods=['POST'])
def register():
    """Registrar nuevo usuario"""
    try:
        data = request.get_json()
        if not data:
            return jsonify({'error': 'JSON inválido'}), 400
        
        # Validar campos requeridos
        name = (data.get('name') or data.get('full_name') or data.get('username') or '').strip()
        email = (data.get('email') or '').strip().lower()
        password = data.get('password') or ''
        role = data.get('role', 'client')

        if role not in ('admin', 'client'):
            role = 'client'

        if not name or not email or not password:
            return jsonify({'error': 'Faltan campos requeridos'}), 400
        
        # Verificar si el usuario ya existe
        if User.query.filter_by(email=email).first():
            return jsonify({'error': 'El email ya está registrado'}), 409
        
        # Crear nuevo usuario
        user = User(
            name=name,
            email=email,
            role=role,
        )
        user.set_password(password)
        
        db.session.add(user)
        db.session.commit()
        
        # Usar string en identity para compatibilidad con validaciones JWT estrictas.
        access_token = create_access_token(identity=str(user.id))
        
        return jsonify({
            'message': 'Usuario creado exitosamente',
            'user': user.to_dict(include_email=True),
            'access_token': access_token
        }), 201

    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@auth_bp.route('/login', methods=['POST'])
def login():
    """Login de usuario"""
    try:
        data = request.get_json()
        if not data:
            return jsonify({'error': 'JSON inválido'}), 400
        
        if not data.get('email') or not data.get('password'):
            return jsonify({'error': 'Email y contraseña requeridos'}), 400
        
        # Buscar usuario
        user = User.query.filter_by(email=data['email']).first()
        
        if not user or not user.check_password(data['password']):
            return jsonify({'error': 'Email o contraseña incorrectos'}), 401
        
        # Usar string en identity para compatibilidad con validaciones JWT estrictas.
        access_token = create_access_token(identity=str(user.id))
        
        return jsonify({
            'message': 'Ingreso exitoso',
            'user': user.to_dict(include_email=True),
            'access_token': access_token
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@auth_bp.route('/me', methods=['GET'])
@jwt_required()
def get_current_user():
    """Obtener usuario actual"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({'error': 'Usuario no encontrado'}), 404
        #Devulve los datos del usuario actual 
        return jsonify(user.to_dict(include_email=True)), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@auth_bp.route('/update', methods=['PUT'])
@jwt_required()
def update_user():
    """Actualizar perfil de usuario"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({'error': 'Usuario no encontrado'}), 404
        
        data = request.get_json()
        if not data:
            return jsonify({'error': 'JSON inválido'}), 400
        
        # Actualizar campos permitidos
        allowed_fields = ['name']
        for field in allowed_fields:
            if field in data:
                setattr(user, field, data[field])
        db.session.commit()
        
        return jsonify({
            'message': 'Perfil actualizado exitosamente',
            'user': user.to_dict(include_email=True)
        }), 200
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@auth_bp.route('/change-password', methods=['POST'])
@jwt_required()
def change_password():
    """Cambiar contraseña"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({'error': 'Usuario no encontrado'}), 404
        
        data = request.get_json()
        
        if not data.get('old_password') or not data.get('new_password'):
            return jsonify({'error': 'Contraseñas requeridas'}), 400
        
        if not user.check_password(data['old_password']):
            return jsonify({'error': 'Contraseña actual incorrecta'}), 401
        
        user.set_password(data['new_password'])
        db.session.commit()
        
        return jsonify({'message': 'Contraseña cambiada exitosamente'}), 200
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500
