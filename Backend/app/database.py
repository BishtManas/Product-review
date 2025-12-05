import mysql.connector
from mysql.connector import Error
from app.config import Config

class Database:
    def __init__(self):
        self.connection = None
        
    def connect(self):
        """Create database connection"""
        try:
            self.connection = mysql.connector.connect(
                host=Config.DB_HOST,
                user=Config.DB_USER,
                password=Config.DB_PASSWORD,
                database=Config.DB_NAME
            )
            if self.connection.is_connected():
                print("✅ Successfully connected to MySQL database")
                return self.connection
        except Error as e:
            print(f"❌ Error connecting to MySQL: {e}")
            return None
    
    def disconnect(self):
        """Close database connection"""
        if self.connection and self.connection.is_connected():
            self.connection.close()
            print("🔌 MySQL connection closed")
    
    def execute_query(self, query, params=None):
        """Execute a query (INSERT, UPDATE, DELETE)"""
        cursor = self.connection.cursor()
        try:
            if params:
                cursor.execute(query, params)
            else:
                cursor.execute(query)
            self.connection.commit()
            return cursor.lastrowid
        except Error as e:
            print(f"❌ Error executing query: {e}")
            self.connection.rollback()
            return None
        finally:
            cursor.close()
    
    def fetch_one(self, query, params=None):
        """Fetch single record"""
        cursor = self.connection.cursor(dictionary=True)
        try:
            if params:
                cursor.execute(query, params)
            else:
                cursor.execute(query)
            result = cursor.fetchone()
            return result
        except Error as e:
            print(f"❌ Error fetching data: {e}")
            return None
        finally:
            cursor.close()
    
    def fetch_all(self, query, params=None):
        """Fetch all records"""
        cursor = self.connection.cursor(dictionary=True)
        try:
            if params:
                cursor.execute(query, params)
            else:
                cursor.execute(query)
            results = cursor.fetchall()
            return results
        except Error as e:
            print(f"❌ Error fetching data: {e}")
            return []
        finally:
            cursor.close()
    
    def create_tables(self):
        """Create all necessary tables"""
        tables = [
            """
            CREATE TABLE IF NOT EXISTS users (
                id INT AUTO_INCREMENT PRIMARY KEY,
                email VARCHAR(255) UNIQUE NOT NULL,
                password_hash VARCHAR(255) NOT NULL,
                full_name VARCHAR(255),
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
            )
            """,
            """
            CREATE TABLE IF NOT EXISTS products (
                id INT AUTO_INCREMENT PRIMARY KEY,
                product_name VARCHAR(500) NOT NULL,
                category VARCHAR(100),
                brand VARCHAR(100),
                image_url TEXT,
                description TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                INDEX idx_product_name (product_name(255)),
                INDEX idx_category (category)
            )
            """,
            """
            CREATE TABLE IF NOT EXISTS product_listings (
                id INT AUTO_INCREMENT PRIMARY KEY,
                product_id INT NOT NULL,
                platform VARCHAR(50) NOT NULL,
                platform_product_id VARCHAR(255),
                url TEXT NOT NULL,
                current_price DECIMAL(10, 2) NOT NULL,
                original_price DECIMAL(10, 2),
                discount_percentage INT,
                in_stock BOOLEAN DEFAULT TRUE,
                rating DECIMAL(3, 2),
                review_count INT DEFAULT 0,
                last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
                FOREIGN KEY (product_id) REFERENCES products(id) ON DELETE CASCADE,
                INDEX idx_product_platform (product_id, platform),
                INDEX idx_price (current_price)
            )
            """,
            """
            CREATE TABLE IF NOT EXISTS price_history (
                id INT AUTO_INCREMENT PRIMARY KEY,
                listing_id INT NOT NULL,
                price DECIMAL(10, 2) NOT NULL,
                recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (listing_id) REFERENCES product_listings(id) ON DELETE CASCADE,
                INDEX idx_listing_date (listing_id, recorded_at)
            )
            """,
            """
            CREATE TABLE IF NOT EXISTS reviews (
                id INT AUTO_INCREMENT PRIMARY KEY,
                listing_id INT NOT NULL,
                reviewer_name VARCHAR(255),
                rating INT NOT NULL,
                review_text TEXT,
                is_verified BOOLEAN DEFAULT FALSE,
                is_fake_probability DECIMAL(3, 2),
                helpful_count INT DEFAULT 0,
                review_date DATE,
                scraped_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (listing_id) REFERENCES product_listings(id) ON DELETE CASCADE,
                INDEX idx_listing_rating (listing_id, rating)
            )
            """,
            """
            CREATE TABLE IF NOT EXISTS user_searches (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT NOT NULL,
                search_query TEXT NOT NULL,
                search_type ENUM('text', 'image') NOT NULL,
                image_path VARCHAR(500),
                searched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                INDEX idx_user_searches (user_id, searched_at)
            )
            """,
            """
            CREATE TABLE IF NOT EXISTS price_alerts (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT NOT NULL,
                listing_id INT NOT NULL,
                target_price DECIMAL(10, 2) NOT NULL,
                is_active BOOLEAN DEFAULT TRUE,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                triggered_at TIMESTAMP NULL,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                FOREIGN KEY (listing_id) REFERENCES product_listings(id) ON DELETE CASCADE,
                INDEX idx_active_alerts (is_active, target_price)
            )
            """,
            """
            CREATE TABLE IF NOT EXISTS user_orders (
                id INT AUTO_INCREMENT PRIMARY KEY,
                user_id INT NOT NULL,
                listing_id INT NOT NULL,
                order_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                purchase_price DECIMAL(10, 2) NOT NULL,
                platform VARCHAR(50) NOT NULL,
                order_status ENUM('pending', 'purchased', 'cancelled') DEFAULT 'pending',
                notes TEXT,
                FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                FOREIGN KEY (listing_id) REFERENCES product_listings(id) ON DELETE CASCADE,
                INDEX idx_user_orders (user_id, order_date)
            )
            """
        ]
        
        for table_sql in tables:
            try:
                self.execute_query(table_sql)
                print(f"✅ Table created successfully")
            except Error as e:
                print(f"❌ Error creating table: {e}")

# Global database instance
db = Database()