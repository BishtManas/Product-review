import bcrypt
from database import Database

class User:
    """User model for authentication and user management"""
    
    @staticmethod
    def create(email, password, full_name):
        # print("manas")
        db = Database()     # object banaya
        db.connect()
        """Create a new user"""
        # Hash the password
        password_hash = bcrypt.hashpw(password.encode('utf-8'), bcrypt.gensalt())
        
        query = """
            INSERT INTO users (email, password_hash, full_name)
            VALUES (%s, %s, %s)
        """
        # print("this is ok")
        user_id = db.execute_query(query, (email, password_hash, full_name))
        # print("goobfgb")
        return user_id
    
    @staticmethod
    def find_by_email(email):
        db = Database()     # object banaya
        db.connect()
        
        """Find user by email"""
        query = "SELECT * FROM users WHERE email = %s"
        return db.fetch_one(query, (email,))
    
    @staticmethod
    def find_by_id(user_id):
        """Find user by ID"""
        db = Database()     # object banaya
        db.connect()
        query = "SELECT id, email, full_name, created_at FROM users WHERE id = %s"
        return db.fetch_one(query, (user_id,))
    
    @staticmethod
    def verify_password(email, password):
        """Verify user password"""
        user = User.find_by_email(email)
        if not user:
            return None
        
        # Check password
        if bcrypt.checkpw(password.encode('utf-8'), user['password_hash'].encode('utf-8')):
            # Return user without password hash
            return {
                'id': user['id'],
                'email': user['email'],
                'full_name': user['full_name'],
                'created_at': user['created_at']
            }
        return None
    
    @staticmethod
    def update_profile(user_id, full_name):
        db = Database()     # object banaya
        db.connect()
        """Update user profile"""
        query = """
            UPDATE users 
            SET full_name = %s
            WHERE id = %s
        """
        db.execute_query(query, (full_name, user_id))
        return User.find_by_id(user_id)
    
    @staticmethod
    def change_password(user_id, old_password, new_password):
        """Change user password"""
        db = Database()     # object banaya
        db.connect()
        user = User.find_by_id(user_id)
        if not user:
            return False
        
        # Get full user data with password
        full_user = db.fetch_one("SELECT * FROM users WHERE id = %s", (user_id,))
        
        # Verify old password
        if not bcrypt.checkpw(old_password.encode('utf-8'), full_user['password_hash'].encode('utf-8')):
            return False
        
        # Hash new password
        new_password_hash = bcrypt.hashpw(new_password.encode('utf-8'), bcrypt.gensalt())
        
        query = """
            UPDATE users 
            SET password_hash = %s
            WHERE id = %s
        """
        db.execute_query(query, (new_password_hash, user_id))
        return True
    
    @staticmethod
    def delete_user(user_id):
        """Delete user account"""
        db = Database()     # object banaya
        db.connect()
        query = "DELETE FROM users WHERE id = %s"
        db.execute_query(query, (user_id,))
        return True