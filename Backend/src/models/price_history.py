from database import Database
from datetime import datetime, timedelta

class PriceHistory:
    """Price history model for tracking price changes over time"""
    
    @staticmethod
    def record_price(listing_id, price):
        """Record a price point"""
        query = """
            INSERT INTO price_history (listing_id, price)
            VALUES (%s, %s)
        """
        history_id = Database.execute_query(query, (listing_id, price))
        return history_id
    
    @staticmethod
    def get_price_history(listing_id, days=30):
        """Get price history for a listing"""
        query = """
            SELECT * FROM price_history 
            WHERE listing_id = %s 
            AND recorded_at >= DATE_SUB(NOW(), INTERVAL %s DAY)
            ORDER BY recorded_at ASC
        """
        return Database.fetch_all(query, (listing_id, days))
    
    @staticmethod
    def get_price_trend(listing_id, days=7):
        """Get price trend (increasing/decreasing/stable)"""
        history = PriceHistory.get_price_history(listing_id, days)
        
        if len(history) < 2:
            return {
                'trend': 'insufficient_data',
                'change_percentage': 0,
                'lowest_price': None,
                'highest_price': None
            }
        
        prices = [record['price'] for record in history]
        first_price = float(prices[0])
        last_price = float(prices[-1])
        lowest_price = min(prices)
        highest_price = max(prices)
        
        change_percentage = ((last_price - first_price) / first_price) * 100
        
        if change_percentage > 5:
            trend = 'increasing'
        elif change_percentage < -5:
            trend = 'decreasing'
        else:
            trend = 'stable'
        
        return {
            'trend': trend,
            'change_percentage': round(change_percentage, 2),
            'lowest_price': float(lowest_price),
            'highest_price': float(highest_price),
            'current_price': float(last_price),
            'data_points': len(history)
        }
    
    @staticmethod
    def get_lowest_price_ever(listing_id):
        """Get the lowest price ever recorded for a listing"""
        query = """
            SELECT MIN(price) as lowest_price, recorded_at
            FROM price_history 
            WHERE listing_id = %s
            GROUP BY listing_id
        """
        result = Database.fetch_one(query, (listing_id,))
        return result
    
    @staticmethod
    def get_price_drop_opportunities(min_drop_percentage=10):
        """Find listings with significant price drops"""
        query = """
            WITH recent_prices AS (
                SELECT 
                    listing_id,
                    price,
                    recorded_at,
                    ROW_NUMBER() OVER (PARTITION BY listing_id ORDER BY recorded_at DESC) as rn
                FROM price_history
                WHERE recorded_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)
            ),
            old_prices AS (
                SELECT 
                    listing_id,
                    price,
                    recorded_at,
                    ROW_NUMBER() OVER (PARTITION BY listing_id ORDER BY recorded_at ASC) as rn
                FROM price_history
                WHERE recorded_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)
            )
            SELECT 
                rp.listing_id,
                op.price as old_price,
                rp.price as new_price,
                ((op.price - rp.price) / op.price * 100) as drop_percentage
            FROM recent_prices rp
            JOIN old_prices op ON rp.listing_id = op.listing_id
            WHERE rp.rn = 1 AND op.rn = 1
            HAVING drop_percentage >= %s
            ORDER BY drop_percentage DESC
        """
        return Database.fetch_all(query, (min_drop_percentage,))
    
    @staticmethod
    def get_average_price(listing_id, days=30):
        """Get average price over a period"""
        query = """
            SELECT AVG(price) as avg_price
            FROM price_history 
            WHERE listing_id = %s 
            AND recorded_at >= DATE_SUB(NOW(), INTERVAL %s DAY)
        """
        result = Database.fetch_one(query, (listing_id, days))
        return float(result['avg_price']) if result and result['avg_price'] else None
    
    @staticmethod
    def predict_best_time_to_buy(listing_id):
        """Simple prediction based on historical data"""
        # Get 30 days of history
        history = PriceHistory.get_price_history(listing_id, 30)
        
        if len(history) < 7:
            return {
                'recommendation': 'insufficient_data',
                'confidence': 0,
                'message': 'Not enough historical data to make a prediction'
            }
        
        prices = [float(record['price']) for record in history]
        current_price = prices[-1]
        avg_price = sum(prices) / len(prices)
        min_price = min(prices)
        
        # Calculate if current price is good
        if current_price <= min_price * 1.05:  # Within 5% of lowest
            return {
                'recommendation': 'buy_now',
                'confidence': 90,
                'message': 'Current price is near the lowest recorded. Good time to buy!',
                'current_price': current_price,
                'lowest_price': min_price
            }
        elif current_price <= avg_price * 0.95:  # 5% below average
            return {
                'recommendation': 'buy_now',
                'confidence': 75,
                'message': 'Current price is below average. Decent time to buy.',
                'current_price': current_price,
                'average_price': avg_price
            }
        elif current_price >= avg_price * 1.1:  # 10% above average
            return {
                'recommendation': 'wait',
                'confidence': 80,
                'message': 'Price is higher than usual. Consider waiting for a drop.',
                'current_price': current_price,
                'average_price': avg_price
            }
        else:
            return {
                'recommendation': 'neutral',
                'confidence': 50,
                'message': 'Price is around average. Set a price alert if you want to wait.',
                'current_price': current_price,
                'average_price': avg_price
            }