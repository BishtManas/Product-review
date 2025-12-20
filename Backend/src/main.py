from flask import Flask, jsonify
from flask_cors import CORS
from flask_jwt_extended import JWTManager
from config import Config
from database import Database
from routes.auth import auth_bp
from routes.search import search_bp
# from datetime import timedelta
from routes.products import products_bp

def create_app():
    """Application factory"""
    app = Flask(__name__)
    
    # Load configuration
    app.config['JWT_SECRET_KEY'] = Config.JWT_SECRET_KEY
    app.config['JWT_ACCESS_TOKEN_EXPIRES'] = Config.JWT_ACCESS_TOKEN_EXPIRES
    
    # Initialize CORS
    CORS(app, resources={
        r"/api/*": {
            "origins": "*",
            "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
            "allow_headers": ["Content-Type", "Authorization"]
        }
    })
    
    # Initialize JWT
    jwt = JWTManager(app)
    
    # Connect to database
    # Database.connect()
    
    # Register blueprints
    app.register_blueprint(auth_bp)
    app.register_blueprint(products_bp)
    app.register_blueprint(search_bp)

    
    # Health check route
    @app.route('/')
    def index():
        return jsonify({
            "message": "E-Commerce Price Tracker API",
            "version": "1.0.0",
            "status": "running"
        })
    
    @app.route('/api/health')
    def health():
        return jsonify({
            "status": "healthy",
            "database": "connected" if Database.connection else "disconnected"
        })
    
    # Error handlers
    @app.errorhandler(404)
    def not_found(error):
        return jsonify({
            "success": False,
            "message": "Endpoint not found",
            "error": str(error)
        }), 404
    
    @app.errorhandler(500)
    def internal_error(error):
        return jsonify({
            "success": False,
            "message": "Internal server error",
            "error": str(error)
        }), 500
    
    return app

if __name__ == '__main__':
    app = create_app()
    print("\n" + "="*60)
    print("Starting Flask Server")
    print("="*60)
    print("Server: http://localhost:5000")
    print("API Base: http://localhost:5000/api")
    print("Health: http://localhost:5000/api/health")
    print("="*60 + "\n")
    
    app.run(debug=True, host='0.0.0.0', port=5000)