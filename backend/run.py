import os
import logging
from app import create_app, db
from dotenv import load_dotenv

load_dotenv()

app = create_app(os.getenv('FLASK_ENV', 'development'))

@app.shell_context_processor
def make_shell_context():
    return {'db': db}

@app.after_request
def after_request(response):
    response.headers['Access-Control-Allow-Origin'] = '*'
    response.headers['Access-Control-Allow-Methods'] = 'GET, POST, PUT, DELETE, OPTIONS'
    response.headers['Access-Control-Allow-Headers'] = 'Content-Type, Authorization'
    return response

if __name__ == '__main__':
    port = int(os.getenv('PORT', 5000))
    debug_value = os.getenv('DEBUG', 'true').strip().lower()
    debug_mode = debug_value in ('1', 'true', 'yes', 'on')

    logging.getLogger('sqlalchemy.engine').setLevel(logging.WARNING)

    app.run(
        host=os.getenv('HOST', '0.0.0.0'),
        port=port,
        debug=debug_mode
    )
