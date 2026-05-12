from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from app import db
from app.models import Product, User
from datetime import datetime

products_bp = Blueprint('products', __name__, url_prefix='/api/products')

@products_bp.route('', methods=['GET'])
def get_products():
    """Obtener todos los productos con filtros"""
    try:
        # Parámetros de filtro
        category = request.args.get('category')
        product_type = request.args.get('type')  # rental, sale, both
        status = request.args.get('status', 'available')
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 10, type=int)
        
        # Query base
        query = Product.query
        
        # Aplicar filtros
        if category:
            query = query.filter_by(category=category)
        if product_type:
            query = query.filter(Product.product_type.in_([product_type, 'both']))
        if status:
            query = query.filter_by(status=status)
        
        # Paginación
        paginated = query.paginate(page=page, per_page=per_page, error_out=False)
        
        return jsonify({
            'total': paginated.total,
            'pages': paginated.pages,
            'current_page': page,
            'products': [p.to_dict() for p in paginated.items]
        }), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@products_bp.route('/<product_id>', methods=['GET'])
def get_product(product_id):
    """Obtener un producto específico"""
    try:
        product = Product.query.get(product_id)
        
        if not product:
            return jsonify({'error': 'Producto no encontrado'}), 404
        
        return jsonify(product.to_dict()), 200
    
    except Exception as e:
        return jsonify({'error': str(e)}), 500


@products_bp.route('', methods=['POST'])
@jwt_required()
def create_product():
    """Crear nuevo producto (solo admin)"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user or user.role != 'admin':
            return jsonify({'error': 'No autorizado'}), 403
        
        data = request.get_json()
        if not data:
            return jsonify({'error': 'JSON inválido'}), 400
        
        # Validar campos requeridos
        required_fields = ['name', 'category', 'product_type']
        if not all(field in data for field in required_fields):
            return jsonify({'error': 'Faltan campos requeridos'}), 400
        
        product = Product(
            name=data['name'],
            category=data['category'],
            product_type=data['product_type'],
            rental_price=data.get('rental_price', data.get('rent_price', 0)),
            sale_price=data.get('sale_price', 0),
            image_url=data.get('image_url'),
            stock=data.get('stock', 1)
        )
        
        db.session.add(product)
        db.session.commit()
        
        return jsonify({
            'message': 'Producto creado exitosamente',
            'product': product.to_dict()
        }), 201
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@products_bp.route('/<product_id>', methods=['PUT'])
@jwt_required()
def update_product(product_id):
    """Actualizar producto (solo admin)"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user or user.role != 'admin':
            return jsonify({'error': 'No autorizado'}), 403
        
        product = Product.query.get(product_id)
        
        if not product:
            return jsonify({'error': 'Producto no encontrado'}), 404
        
        data = request.get_json()
        if not data:
            return jsonify({'error': 'JSON inválido'}), 400
        
        # Actualizar campos permitidos
        allowed_fields = ['name', 'category', 'product_type', 'rental_price', 'rent_price', 'sale_price', 'image_url', 'stock', 'status']
        
        for field in allowed_fields:
            if field in data:
                if field == 'rent_price':
                    setattr(product, 'rental_price', data[field])
                else:
                    setattr(product, field, data[field])
        db.session.commit()
        
        return jsonify({
            'message': 'Producto actualizado exitosamente',
            'product': product.to_dict()
        }), 200
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@products_bp.route('/<product_id>', methods=['DELETE'])
@jwt_required()
def delete_product(product_id):
    """Eliminar producto (solo admin)"""
    try:
        user_id = get_jwt_identity()
        user = User.query.get(user_id)
        
        if not user or user.role != 'admin':
            return jsonify({'error': 'No autorizado'}), 403
        
        product = Product.query.get(product_id)
        
        if not product:
            return jsonify({'error': 'Producto no encontrado'}), 404
        
        db.session.delete(product)
        db.session.commit()
        
        return jsonify({'message': 'Producto eliminado exitosamente'}), 200
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'error': str(e)}), 500


@products_bp.route('/categories', methods=['GET'])
def get_categories():
    """Obtener categorías disponibles"""
    categories = ['Fútbol', 'Baloncesto', 'Tenis', 'Gimnasio', 'Ciclismo']
    return jsonify({'categories': categories}), 200
