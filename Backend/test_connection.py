"""
Simple script to test database connection
"""
from src.database import db
from dotenv import load_dotenv
import os

load_dotenv()

def test_connection():
    """Test database connection"""
    print("=" * 60)
    print("🔍 Testing Database Connection")
    print("=" * 60)
    
    print(f"\nConfiguration:")
    print(f"   Host: {os.getenv('DB_HOST')}")
    print(f"   User: {os.getenv('DB_USER')}")
    print(f"   Database: {os.getenv('DB_NAME')}")
    print(f"   Password: {'*' * len(os.getenv('DB_PASSWORD', ''))}")
    
    print("\nAttempting connection...")
    connection = db.connect()
    
    if connection and connection.is_connected():
        print("✅ SUCCESS! Database connected successfully!")
        
        # Get database info
        cursor = connection.cursor()
        cursor.execute("SELECT DATABASE()")
        db_name = cursor.fetchone()
        print(f"✅ Connected to database: {db_name[0]}")
        
        cursor.execute("SHOW TABLES")
        tables = cursor.fetchall()
        
        if tables:
            print(f"\n📋 Existing tables ({len(tables)}):")
            for table in tables:
                cursor.execute(f"SELECT COUNT(*) FROM {table[0]}")
                count = cursor.fetchone()[0]
                print(f"   - {table[0]} ({count} records)")
        else:
            print("\n📋 No tables found (will be created when you run test_models.py)")
        
        cursor.close()
        db.disconnect()
        return True
    else:
        print("❌ FAILED! Could not connect to database!")
        print("\n💡 Troubleshooting:")
        print("   1. Check if MySQL is running")
        print("   2. Verify credentials in .env file")
        print("   3. Make sure database exists (run: python create_database.py)")
        return False

if __name__ == "__main__":
    test_connection()