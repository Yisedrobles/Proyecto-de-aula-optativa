from flask import Flask, render_template
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from flask_migrate import Migrate
import os
from sqlalchemy.exc import OperationalError

db = SQLAlchemy()
jwt = JWTManager()
migrate = Migrate()

def create_app(config_name='development'):
    """Factory function para crear la app Flask"""
    frontend_root = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..', 'frontend'))
    templates_root = os.path.join(frontend_root, 'html')
    app = Flask(__name__, template_folder=templates_root, static_folder=frontend_root)

    # Configuración
    from config import config
    app.config.from_object(config[config_name])

    # Inicializar extensiones
    db.init_app(app)
    migrate.init_app(app, db)
    jwt.init_app(app)
    CORS(app, resources={r"/api/*": {"origins": "*"}})

    # Registrar blueprints
    with app.app_context():
        from app import models  # noqa: F401
        from app.routes import auth_bp, products_bp, rentals_bp, sales_bp, tickets_bp
        app.register_blueprint(auth_bp)
        app.register_blueprint(products_bp)
        app.register_blueprint(rentals_bp)
        app.register_blueprint(sales_bp)
        app.register_blueprint(tickets_bp)

        if os.getenv('AUTO_CREATE_TABLES', '1').lower() in ('1', 'true', 'yes', 'on'):
            try:
                db.create_all()
            except OperationalError as exc:
                app.logger.warning(
                    'No se pudieron crear las tablas automáticamente porque la base de datos no responde: %s',
                    exc,
                )

    # Rutas frontend
    @app.route('/')
    def index():
        return render_template('landing.html')

    @app.route('/auth')
    def auth_page():
        return render_template('auth.html')

    @app.route('/client')
    def client_page():
        return render_template('client.html')

    @app.route('/admin')
    def admin_page():
        return render_template('admin.html')

    # Health check
    @app.route('/api/health')
    def health():
        return {'status': 'OK', 'message': 'Backend SportRent running'}, 200

    return app
