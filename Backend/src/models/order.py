from database import Database
from datetime import datetime

class Order:
    """Order model for tracking user purchases"""
    
    @staticmethod
    def create(user_id, listing_id, purchase_price, platform, notes=None):
        """Create a new order record"""
        query = """
            INSERT INTO user_orders 
            (user_id, listing_id, purchase_price, platform, notes)
            VALUES (%s, %s, %s, %s, %s)
        """
        order_id = Database.execute_query(query, (user_id, listing_id, purchase_price, platform, notes))
        return order_id
    
    @staticmethod
    def find_by_id(order_id):
        """Find order by ID"""
        query = """
            SELECT 
                uo.*,
                p.product_name,
                p.image_url,
                pl.url as product_url
            FROM user_orders uo
            JOIN product_listings pl ON uo.listing_id = pl.id
            JOIN products p ON pl.product_id = p.id
            WHERE uo.id = %s
        """
        return Database.fetch_one(query, (order_id,))
    
    @staticmethod
    def get_user_orders(user_id, limit=50, offset=0):
        """Get all orders for a user"""
        query = """
            SELECT 
                uo.*,
                p.product_name,
                p.category,
                p.brand,
                p.image_url,
                pl.url as product_url,
                pl.current_price as current_market_price
            FROM user_orders uo
            JOIN product_listings pl ON uo.listing_id = pl.id
            JOIN products p ON pl.product_id = p.id
            WHERE uo.user_id = %s
            ORDER BY uo.order_date DESC
            LIMIT %s OFFSET %s
        """
        return Database.fetch_all(query, (user_id, limit, offset))
    
    @staticmethod
    def update_status(order_id, status):
        """Update order status"""
        query = """
            UPDATE user_orders 
            SET order_status = %s
            WHERE id = %s
        """
        Database.execute_query(query, (status, order_id))
        return Order.find_by_id(order_id)
    
    @staticmethod
    def add_notes(order_id, notes):
        """Add notes to an order"""
        query = """
            UPDATE user_orders 
            SET notes = %s
            WHERE id = %s
        """
        Database.execute_query(query, (notes, order_id))
        return Order.find_by_id(order_id)
    
    @staticmethod
    def get_order_statistics(user_id):
        """Get order statistics for a user"""
        query = """
            SELECT 
                COUNT(*) as total_orders,
                SUM(purchase_price) as total_spent,
                AVG(purchase_price) as avg_order_value,
                MIN(order_date) as first_order_date,
                MAX(order_date) as last_order_date
            FROM user_orders
            WHERE user_id = %s
        """
        return Database.fetch_one(query, (user_id,))
    
    @staticmethod
    def delete_order(order_id):
        """Delete an order"""
        query = "DELETE FROM user_orders WHERE id = %s"
        Database.execute_query(query, (order_id,))
        return True


class PriceAlert:
    """Price alert model for notifying users of price drops"""
    
    @staticmethod
    def create(user_id, listing_id, target_price):
        """Create a new price alert"""
        query = """
            INSERT INTO price_alerts (user_id, listing_id, target_price)
            VALUES (%s, %s, %s)
        """
        alert_id = Database.execute_query(query, (user_id, listing_id, target_price))
        return alert_id
    
    @staticmethod
    def find_by_id(alert_id):
        """Find alert by ID"""
        query = """
            SELECT 
                pa.*,
                p.product_name,
                pl.platform,
                pl.current_price,
                pl.url
            FROM price_alerts pa
            JOIN product_listings pl ON pa.listing_id = pl.id
            JOIN products p ON pl.product_id = p.id
            WHERE pa.id = %s
        """
        return Database.fetch_one(query, (alert_id,))
    
    @staticmethod
    def get_user_alerts(user_id, active_only=True):
        """Get all alerts for a user"""
        query = """
            SELECT 
                pa.*,
                p.product_name,
                p.image_url,
                pl.platform,
                pl.current_price,
                pl.url
            FROM price_alerts pa
            JOIN product_listings pl ON pa.listing_id = pl.id
            JOIN products p ON pl.product_id = p.id
            WHERE pa.user_id = %s
        """
        
        if active_only:
            query += " AND pa.is_active = TRUE"
        
        query += " ORDER BY pa.created_at DESC"
        
        return Database.fetch_all(query, (user_id,))
    
    @staticmethod
    def check_triggered_alerts():
        """Check for alerts that should be triggered"""
        query = """
            SELECT 
                pa.*,
                u.email,
                u.full_name,
                p.product_name,
                pl.platform,
                pl.current_price,
                pl.url
            FROM price_alerts pa
            JOIN product_listings pl ON pa.listing_id = pl.id
            JOIN products p ON pl.product_id = p.id
            JOIN users u ON pa.user_id = u.id
            WHERE pa.is_active = TRUE 
            AND pl.current_price <= pa.target_price
        """
        return Database.fetch_all(query)
    
    @staticmethod
    def trigger_alert(alert_id):
        """Mark alert as triggered"""
        query = """
            UPDATE price_alerts 
            SET is_active = FALSE, triggered_at = NOW()
            WHERE id = %s
        """
        Database.execute_query(query, (alert_id,))
        return PriceAlert.find_by_id(alert_id)
    
    @staticmethod
    def delete_alert(alert_id):
        """Delete a price alert"""
        query = "DELETE FROM price_alerts WHERE id = %s"
        Database.execute_query(query, (alert_id,))
        return True
    
    @staticmethod
    def deactivate_alert(alert_id):
        """Deactivate a price alert"""
        query = """
            UPDATE price_alerts 
            SET is_active = FALSE
            WHERE id = %s
        """
        Database.execute_query(query, (alert_id,))
        return PriceAlert.find_by_id(alert_id)