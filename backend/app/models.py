from app import db
from datetime import datetime
from werkzeug.security import generate_password_hash, check_password_hash

class User(db.Model):
    """Modelo de Usuario"""
    __tablename__ = 'users'
    
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(190), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.Enum('admin', 'client'), default='client', nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relaciones
    rentals = db.relationship('Rental', backref='user', lazy=True, cascade='all, delete-orphan')
    sales = db.relationship('Sale', backref='user', lazy=True, cascade='all, delete-orphan')
    tickets = db.relationship('Ticket', backref='user', lazy=True, cascade='all, delete-orphan')
    
    def set_password(self, password):
        """Hashear contraseña"""
        self.password_hash = generate_password_hash(password)
    
    def check_password(self, password):
        """Verificar contraseña"""
        return check_password_hash(self.password_hash, password)
    
    def to_dict(self, include_email=False):
        """Convertir a diccionario"""
        data = {
            'id': self.id,
            'name': self.name,
            'role': self.role,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
        if include_email:
            data['email'] = self.email
        return data


class Product(db.Model):
    """Modelo de Producto"""
    __tablename__ = 'products'
    
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    name = db.Column(db.String(180), nullable=False)
    category = db.Column(db.Enum('Fútbol', 'Baloncesto', 'Tenis', 'Gimnasio', 'Ciclismo'), nullable=False)
    product_type = db.Column('type', db.Enum('rental', 'sale', 'both'), nullable=False)
    rental_price = db.Column('rent_price', db.Numeric(10, 2), default=0)
    sale_price = db.Column(db.Numeric(10, 2), default=0)
    status = db.Column(db.Enum('available', 'rented', 'unavailable'), default='available')
    image_url = db.Column(db.Text)
    stock = db.Column(db.Integer, default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Relaciones
    rentals = db.relationship('Rental', backref='product', lazy=True, cascade='all, delete-orphan')
    sales = db.relationship('Sale', backref='product', lazy=True, cascade='all, delete-orphan')
    
    def to_dict(self):
        """Convertir a diccionario"""
        return {
            'id': self.id,
            'name': self.name,
            'category': self.category,
            'product_type': self.product_type,
            'rental_price': self.rental_price,
            'sale_price': self.sale_price,
            'image_url': self.image_url,
            'stock': self.stock,
            'status': self.status,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }


class Rental(db.Model):
    """Modelo de Alquiler"""
    __tablename__ = 'rentals'
    
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    product_id = db.Column(db.Integer, db.ForeignKey('products.id'), nullable=False)
    start_date = db.Column(db.Date, nullable=False)
    end_date = db.Column(db.Date, nullable=False)
    status = db.Column(db.Enum('active', 'completed', 'cancelled'), default='active')
    price_per_day = db.Column(db.Numeric(10, 2), default=0)
    total = db.Column(db.Numeric(10, 2), default=0)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relaciones
    ticket = db.relationship('Ticket', backref='rental', uselist=False, cascade='all, delete-orphan')
    
    def to_dict(self):
        """Convertir a diccionario"""
        return {
            'id': self.id,
            'user_id': self.user_id,
            'product_id': self.product_id,
            'product_name': self.product.name if self.product else None,
            'client_name': self.user.name if self.user else None,
            'start_date': self.start_date.isoformat() if self.start_date else None,
            'end_date': self.end_date.isoformat() if self.end_date else None,
            'price_per_day': float(self.price_per_day) if self.price_per_day is not None else 0,
            'total': float(self.total) if self.total is not None else 0,
            'status': self.status,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }


class Sale(db.Model):
    """Modelo de Venta"""
    __tablename__ = 'sales'
    
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    product_id = db.Column(db.Integer, db.ForeignKey('products.id'), nullable=False)
    quantity = db.Column(db.Integer, default=1)
    unit_price = db.Column(db.Numeric(10, 2), default=0)
    total = db.Column(db.Numeric(10, 2), default=0)
    status = db.Column(db.Enum('completed', 'cancelled', 'refunded'), default='completed')
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    # Relaciones
    ticket = db.relationship('Ticket', backref='sale', uselist=False, cascade='all, delete-orphan')
    
    def to_dict(self):
        """Convertir a diccionario"""
        return {
            'id': self.id,
            'user_id': self.user_id,
            'product_id': self.product_id,
            'product_name': self.product.name if self.product else None,
            'client_name': self.user.name if self.user else None,
            'quantity': self.quantity,
            'unit_price': float(self.unit_price) if self.unit_price is not None else 0,
            'total': float(self.total) if self.total is not None else 0,
            'status': self.status,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }


class Ticket(db.Model):
    """Modelo de Ticket"""
    __tablename__ = 'tickets'
    
    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    code = db.Column(db.String(20), unique=True, nullable=False)
    ticket_type = db.Column('type', db.Enum('rental', 'sale'), nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('users.id'), nullable=False)
    rental_id = db.Column(db.Integer, db.ForeignKey('rentals.id'), nullable=True)
    sale_id = db.Column(db.Integer, db.ForeignKey('sales.id'), nullable=True)
    status = db.Column(db.Enum('active', 'pending', 'completed'), nullable=False, default='active')
    total = db.Column(db.Numeric(10, 2), default=0)
    created_by = db.Column(db.Enum('admin', 'client'), default='client', nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    
    def to_dict(self):
        """Convertir a diccionario"""
        product_name = None
        if self.ticket_type == 'rental' and self.rental and self.rental.product:
            product_name = self.rental.product.name
        if self.ticket_type == 'sale' and self.sale and self.sale.product:
            product_name = self.sale.product.name

        return {
            'id': self.id,
            'code': self.code,
            'user_id': self.user_id,
            'rental_id': self.rental_id,
            'sale_id': self.sale_id,
            'client_name': self.user.name if self.user else None,
            'product_name': product_name,
            'ticket_type': self.ticket_type,
            'total': float(self.total) if self.total is not None else 0,
            'status': self.status,
            'created_by': self.created_by,
            'created_at': self.created_at.isoformat() if self.created_at else None
        }
