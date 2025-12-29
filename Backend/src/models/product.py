from database import Database
from datetime import datetime

class Product:
    """Product model for managing product information"""
    
    # @staticmethod
    # def create(product_name, category=None, brand=None,image_url=None, product_link=None, description=None):
    #     """Create a new product"""  
    #     query = """
    #         INSERT INTO products(product_name, category, brand, image_url, product_link, description)VALUES (%s, %s, %s, %s, %s, %s)
    #     """
    #     product_id = Database.execute_query(query, (product_name, category, brand, image_url, product_link, description))
    #     return product_id
    
    # @staticmethod
    # def find_by_id(product_id):
    #     """Find product by ID"""
    #     query = "SELECT * FROM products WHERE id = %s"
    #     return Database.fetch_one(query, (product_id,))
    
    @staticmethod
    def search_by_name(search_term):
        """Search products by name"""
        query = """
            SELECT * FROM products 
            WHERE product_name LIKE %s 
            ORDER BY created_at DESC
        """
        db = Database()     # object banaya
        db.connect()
        return db.fetch_all(query, (f"%{search_term}%",))
    
    @staticmethod
    def get_available_products(search_name):
        query = """
        SELECT DISTINCT id, product_name
        FROM products
        WHERE product_name LIKE %s
        ORDER BY product_name
        LIMIT 10
        """

        db = Database()
        db.connect()
        return db.fetch_all(query, (f"%{search_name}%",))
    
    # @staticmethod
    # def get_available_products(search_name):
    #     query = """
    #     SELECT DISTINCT id, product_name
    #     FROM products
    #     WHERE product_name LIKE %s
    #     ORDER BY product_name
    #     LIMIT 10
    #     """

    #     db = Database()
    #     db.connect()
    #     return db.fetch_all(query, (f"%{search_name}%",))
    
    # @staticmethod
    # def get_all_products(limit=100, offset=0):
    #     """Get all products with pagination"""
    #     query = """
    #         SELECT * FROM products 
    #         ORDER BY created_at DESC 
    #         LIMIT %s OFFSET %s
    #     """
    #     return Database.fetch_all(query, (limit, offset))
    
    # @staticmethod
    # def update_product(product_id, **kwargs):
    #     """Update product information"""
    #     allowed_fields = ['product_name', 'category', 'brand', 'image_url','product_link', 'description']
    #     update_fields = []
    #     values = []
        
    #     for field, value in kwargs.items():
    #         if field in allowed_fields and value is not None:
    #             update_fields.append(f"{field} = %s")
    #             values.append(value)
        
    #     if not update_fields:
    #         return None
        
    #     values.append(product_id)
    #     query = f"UPDATE products SET {', '.join(update_fields)} WHERE id = %s"
    #     Database.execute_query(query, tuple(values))
    #     return Product.find_by_id(product_id)
    
    # @staticmethod
    # def delete_product(product_id):
    #     """Delete a product"""
    #     query = "DELETE FROM products WHERE id = %s"
    #     Database.execute_query(query, (product_id,))
    #     return True
    
    # @staticmethod
    # def get_products_by_category(category):
    #     """Get products by category"""
    #     query = "SELECT * FROM products WHERE category = %s ORDER BY created_at DESC"
    #     return Database.fetch_all(query, (category,))


# class ProductListing:
#     """Product listing model for platform-specific product data"""
    
#     @staticmethod
#     def create(product_id, platform, url, current_price, **kwargs):
#         """Create a new product listing"""
#         query = """
#             INSERT INTO product_listings 
#             (product_id, platform, platform_product_id, url, current_price, 
#              original_price, discount_percentage, in_stock, rating, review_count)
#             VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
#         """
#         params = (
#             product_id,
#             platform,
#             kwargs.get('platform_product_id'),
#             url,
#             current_price,
#             kwargs.get('original_price'),
#             kwargs.get('discount_percentage'),
#             kwargs.get('in_stock', True),
#             kwargs.get('rating'),
#             kwargs.get('review_count', 0)
#         )
#         listing_id = Database.execute_query(query, params)
#         return listing_id
    
#     @staticmethod
#     def find_by_id(listing_id):
#         """Find listing by ID"""
#         query = """
#             SELECT pl.*, p.product_name, p.category, p.brand, p.image_url
#             FROM product_listings pl
#             JOIN products p ON pl.product_id = p.id
#             WHERE pl.id = %s
#         """
#         return Database.fetch_one(query, (listing_id,))
    
#     @staticmethod
#     def get_listings_by_product(product_id):
#         """Get all listings for a product"""
#         query = """
#             SELECT * FROM product_listings 
#             WHERE product_id = %s 
#             ORDER BY current_price ASC
#         """
#         return Database.fetch_all(query, (product_id,))
    
#     @staticmethod
#     def get_lowest_price_listing(product_id):
#         """Get the listing with lowest price for a product"""
#         query = """
#             SELECT * FROM product_listings 
#             WHERE product_id = %s AND in_stock = TRUE
#             ORDER BY current_price ASC 
#             LIMIT 1
#         """
#         db = Database()     # object banaya
#         db.connect()
#         return db.fetch_one(query, (product_id,))
    
#     @staticmethod
#     def update_price(listing_id, new_price, in_stock=True):
#         """Update listing price"""
#         query = """
#             UPDATE product_listings 
#             SET current_price = %s, in_stock = %s, last_updated = NOW()
#             WHERE id = %s
#         """
#         Database.execute_query(query, (new_price, in_stock, listing_id))
#         return ProductListing.find_by_id(listing_id)
    
#     @staticmethod
#     def update_listing(listing_id, **kwargs):
#         """Update listing information"""
#         allowed_fields = ['current_price', 'original_price', 'discount_percentage', 
#                          'in_stock', 'rating', 'review_count']
#         update_fields = []
#         values = []
        
#         for field, value in kwargs.items():
#             if field in allowed_fields and value is not None:
#                 update_fields.append(f"{field} = %s")
#                 values.append(value)
        
#         if not update_fields:
#             return None
        
#         update_fields.append("last_updated = NOW()")
#         values.append(listing_id)
#         query = f"UPDATE product_listings SET {', '.join(update_fields)} WHERE id = %s"
#         Database.execute_query(query, tuple(values))
#         return ProductListing.find_by_id(listing_id)
    
#     @staticmethod
#     def get_all_listings_for_update():
#         """Get all listings that need price updates (older than 1 hour)"""
#         query = """
#             SELECT * FROM product_listings 
#             WHERE last_updated < DATE_SUB(NOW(), INTERVAL 1 HOUR)
#             ORDER BY last_updated ASC
#             LIMIT 100
#         """
#         return Database.fetch_all(query)
    
#     @staticmethod
#     def search_listings(search_term, platform=None, min_price=None, max_price=None):
#         """Search listings with filters"""
#         query = """
#             SELECT pl.*, p.product_name, p.category, p.brand, p.image_url
#             FROM product_listings pl
#             JOIN products p ON pl.product_id = p.id
#             WHERE p.product_name LIKE %s
#         """
#         params = [f"%{search_term}%"]
        
#         if platform:
#             query += " AND pl.platform = %s"
#             params.append(platform)
        
#         if min_price:
#             query += " AND pl.current_price >= %s"
#             params.append(min_price)
        
#         if max_price:
#             query += " AND pl.current_price <= %s"
#             params.append(max_price)
        
#         query += " ORDER BY pl.current_price ASC"
        
#         return Database.fetch_all(query, tuple(params))
    
#     @staticmethod
#     def get_platform_comparison(product_id):
#         """Get price comparison across all platforms for a product"""
#         query = """
#             SELECT 
#                 platform,
#                 MIN(current_price) as lowest_price,
#                 MAX(current_price) as highest_price,
#                 AVG(current_price) as avg_price,
#                 COUNT(*) as listing_count
#             FROM product_listings
#             WHERE product_id = %s AND in_stock = TRUE
#             GROUP BY platform
#         """
#         return Database.fetch_all(query, (product_id,))