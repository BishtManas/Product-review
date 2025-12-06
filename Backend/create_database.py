"""
Helper script to create database if it doesn't exist
"""
import mysql.connector
from mysql.connector import Error
from dotenv import load_dotenv
import os

load_dotenv()

def create_database():
    """Create database if not exists"""
    try:
        # Connect to MySQL without specifying database
        connection = mysql.connector.connect(
            host=os.getenv('DB_HOST', 'localhost'),
            user=os.getenv('DB_USER', 'root'),
            password=os.getenv('DB_PASSWORD', 'Manas#123')
        )
        
        if connection.is_connected():
            cursor = connection.cursor()
            db_name = os.getenv('DB_NAME', 'ecommerce_tracker')
            
            # Create database
            cursor.execute(f"CREATE DATABASE IF NOT EXISTS {db_name} CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci")
            print(f"✅ Database '{db_name}' created successfully (or already exists)")
            
            # Show databases
            cursor.execute("SHOW DATABASES")
            databases = cursor.fetchall()
            print("\n📊 Available databases:")
            for db in databases:
                print(f"   - {db[0]}")
            
            cursor.close()
            connection.close()
            return True
            
    except Error as e:
        print(f"❌ Error: {e}")
        print("\n💡 Troubleshooting:")
        print("   1. Check if MySQL is running")
        print("   2. Verify DB_USER and DB_PASSWORD in .env")
        print("   3. Make sure MySQL user has CREATE DATABASE privilege")
        return False

if __name__ == "__main__":
    print("=" * 60)
    print("🗄️  Database Creation Script")
    print("=" * 60)
    create_database()