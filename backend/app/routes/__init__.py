from app.routes.auth import auth_bp
from app.routes.products import products_bp
from app.routes.rentals import rentals_bp
from app.routes.sales import sales_bp
from app.routes.tickets import tickets_bp

__all__ = ['auth_bp', 'products_bp', 'rentals_bp', 'sales_bp', 'tickets_bp']
