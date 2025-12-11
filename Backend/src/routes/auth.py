"""
Authentication routes for login and registration
"""
from flask import Blueprint, request, jsonify
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from models.user import User
from utils.validators import validate_email, validate_password, validate_name
from utils.helpers import success_response, error_response

# Create blueprint
auth_bp = Blueprint('auth', __name__, url_prefix='/api/auth')

@auth_bp.route('/register', methods=['POST'])
def register():
    """Register a new user"""
    try:
        # Get data from request
        data = request.get_json()
        
        if not data:
            return jsonify(error_response("No data provided", 400))
        
        email = data.get('email', '').strip()
        password = data.get('password', '')
        full_name = data.get('full_name', '').strip()
        print(email)
        print(password,full_name)

        # Validate email
        is_valid, message = validate_email(email)
        if not is_valid:
            return jsonify(error_response(message, 400))
        print(is_valid,message)
        
        # Validate password
        is_valid, message = validate_password(password)
        if not is_valid:
            return jsonify(error_response(message, 400))
        print(is_valid,message)
        
        # Validate name
        is_valid, message = validate_name(full_name)
        if not is_valid:
            return jsonify(error_response(message, 400))
        print(is_valid,message)
        
        # Check if user already exists
        existing_user = User.find_by_email(email)
        if existing_user:
            return jsonify(error_response("Email already registered", 409))
        print("jello")
        
        # Create user
        user_id = User.create(email, password, full_name)
        print("manas",user_id)
        
        if not user_id:
            return jsonify(error_response("Failed to create user", 500))
        
        # Get created user
        user = User.find_by_id(user_id)
        
        # Create access token
        access_token = create_access_token(identity=user_id)
        
        return jsonify(success_response({
            "user": {
                "id": user['id'],
                "email": user['email'],
                "full_name": user['full_name']
            },
            "access_token": access_token
        }, "Registration successful", 201))
        
    except Exception as e:
        print(f"Registration error: {e}")
        return jsonify(error_response("Registration failed", 500))


@auth_bp.route('/login', methods=['POST'])
def login():
    """Login user"""
    try:
        # Get data from request
        data = request.get_json()
        
        print(f"📥 Login request received: {data}")  # DEBUG
        
        if not data:
            return jsonify(error_response("No data provided", 400))
        
        email = data.get('email', '').strip()
        password = data.get('password', '')
        
        print(f"📧 Email: {email}")  # DEBUG
        print(f"🔒 Password length: {len(password)}")  # DEBUG
        
        # Validate email
        is_valid, message = validate_email(email)
        if not is_valid:
            print(f"❌ Email validation failed: {message}")  # DEBUG
            return jsonify(error_response(message, 400))
        
        # Validate password
        if not password:
            print("❌ Password empty")  # DEBUG
            return jsonify(error_response("Password is required", 400))
        
        # Verify credentials
        user = User.verify_password(email, password)
        
        print(f"👤 User verification result: {user}")  # DEBUG
        
        if not user:
            print("❌ Invalid credentials")  # DEBUG
            return jsonify(error_response("Invalid email or password", 401))
        
        # Create access token
        access_token = create_access_token(identity=user['id'])
        
        response_data = {
            "user": {
                "id": user['id'],
                "email": user['email'],
                "full_name": user['full_name']
            },
            "access_token": access_token
        }
        
        print(f"✅ Login successful! Response: {response_data}")  # DEBUG
        
        return jsonify(success_response(response_data, "Login successful", 200))
        
    except Exception as e:
        print(f"❌ Login error: {e}")  # DEBUG
        import traceback
        traceback.print_exc()
        return jsonify(error_response("Login failed", 500))


@auth_bp.route('/profile', methods=['GET'])
@jwt_required()
def get_profile():
    """Get current user profile"""
    try:
        # Get user id from token
        user_id = get_jwt_identity()
        
        # Get user data
        user = User.find_by_id(user_id)
        
        if not user:
            return jsonify(error_response("User not found", 404))
        
        return jsonify(success_response({
            "user": {
                "id": user['id'],
                "email": user['email'],
                "full_name": user['full_name'],
                "created_at": str(user['created_at'])
            }
        }, "Profile fetched successfully"))
        
    except Exception as e:
        print(f"Profile error: {e}")
        return jsonify(error_response("Failed to fetch profile", 500))


@auth_bp.route('/profile', methods=['PUT'])
@jwt_required()
def update_profile():
    """Update user profile"""
    try:
        # Get user id from token
        user_id = get_jwt_identity()
        
        # Get data from request
        data = request.get_json()
        
        if not data:
            return jsonify(error_response("No data provided", 400))
        
        full_name = data.get('full_name', '').strip()
        
        # Validate name
        is_valid, message = validate_name(full_name)
        if not is_valid:
            return jsonify(error_response(message, 400))
        
        # Update user
        user = User.update_profile(user_id, full_name)
        
        if not user:
            return jsonify(error_response("Failed to update profile", 500))
        
        return jsonify(success_response({
            "user": {
                "id": user['id'],
                "email": user['email'],
                "full_name": user['full_name']
            }
        }, "Profile updated successfully"))
        
    except Exception as e:
        print(f"Update profile error: {e}")
        return jsonify(error_response("Failed to update profile", 500))
    
@auth_bp.route('/change-password', methods=['POST'])
@jwt_required()
def change_password():
    """Change user password"""
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
        if not data:
            return jsonify(error_response("No data provided", 400))
        
        old_password = data.get('old_password', '')
        new_password = data.get('new_password', '')
        
        # Validate passwords
        if not old_password or not new_password:
            return jsonify(error_response("Both passwords are required", 400))
        
        is_valid, message = validate_password(new_password)
        if not is_valid:
            return jsonify(error_response(message, 400))
        
        # Change password
        success = User.change_password(user_id, old_password, new_password)
        
        if success:
            return jsonify(success_response(None, "Password changed successfully"))
        else:
            return jsonify(error_response("Current password is incorrect", 401))
            
    except Exception as e:
        print(f"Change password error: {e}")
        return jsonify(error_response("Failed to change password", 500))


@auth_bp.route('/delete-account', methods=['DELETE'])
@jwt_required()
def delete_account():
    """Delete user account"""
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
        if not data:
            return jsonify(error_response("No data provided", 400))
        
        password = data.get('password', '')
        
        if not password:
            return jsonify(error_response("Password is required", 400))
        
        # Get user
        user = User.find_by_id(user_id)
        if not user:
            return jsonify(error_response("User not found", 404))
        
        # Verify password
        verified = User.verify_password(user['email'], password)
        if not verified:
            return jsonify(error_response("Incorrect password", 401))
        
        # Delete user
        User.delete_user(user_id)
        
        return jsonify(success_response(None, "Account deleted successfully"))
        
    except Exception as e:
        print(f"Delete account error: {e}")
        return jsonify(error_response("Failed to delete account", 500))