"""
Test script for database models
Run this after setting up the database
"""
from app.database import db
from app.models import User, Product, ProductListing, PriceHistory, Order, PriceAlert

def test_database_connection():
    """Test database connection"""
    print("\n🔍 Testing Database Connection...")
    connection = db.connect()
    if connection:
        print("✅ Database connected successfully!")
        return True
    else:
        print("❌ Database connection failed!")
        return False

def test_create_tables():
    """Test table creation"""
    print("\n🔍 Creating Database Tables...")
    db.create_tables()
    print("✅ All tables created successfully!")

def test_user_model():
    """Test User model"""
    print("\n🔍 Testing User Model...")
    
    # Create user
    user_id = User.create("test@example.com", "password123", "Test User")
    print(f"✅ User created with ID: {user_id}")
    
    # Find user
    user = User.find_by_email("test@example.com")
    print(f"✅ User found: {user['email']}")
    
    # Verify password
    verified_user = User.verify_password("test@example.com", "password123")
    if verified_user:
        print(f"✅ Password verified for: {verified_user['email']}")
    
    return user_id

def test_product_model():
    """Test Product and ProductListing models"""
    print("\n🔍 Testing Product Model...")
    
    # Create product
    product_id = Product.create(
        "iPhone 15 Pro",
        category="Electronics",
        brand="Apple",
        description="Latest iPhone model"
    )
    print(f"✅ Product created with ID: {product_id}")
    
    # Create listings for different platforms
    platforms = [
        {"platform": "amazon", "price": 99999, "url": "https://amazon.in/iphone15pro"},
        {"platform": "flipkart", "price": 98999, "url": "https://flipkart.com/iphone15pro"},
        {"platform": "myntra", "price": 100999, "url": "https://myntra.com/iphone15pro"}
    ]
    
    listing_ids = []
    for platform_data in platforms:
        listing_id = ProductListing.create(
            product_id,
            platform_data["platform"],
            platform_data["url"],
            platform_data["price"],
            in_stock=True,
            rating=4.5,
            review_count=1250
        )
        listing_ids.append(listing_id)
        print(f"✅ Listing created for {platform_data['platform']}: ID {listing_id}")
    
    # Get lowest price
    lowest = ProductListing.get_lowest_price_listing(product_id)
    print(f"✅ Lowest price found: ₹{lowest['current_price']} on {lowest['platform']}")
    
    return product_id, listing_ids

def test_price_history():
    """Test PriceHistory model"""
    print("\n🔍 Testing Price History Model...")
    
    # Record some price points
    product_id, listing_ids = test_product_model()
    
    for listing_id in listing_ids:
        PriceHistory.record_price(listing_id, 99999)
        print(f"✅ Price recorded for listing {listing_id}")
    
    # Get price trend
    trend = PriceHistory.get_price_trend(listing_ids[0], days=7)
    print(f"✅ Price trend: {trend}")
    
    return listing_ids[0]

def test_order_model(user_id, listing_id):
    """Test Order model"""
    print("\n🔍 Testing Order Model...")
    
    # Create order
    order_id = Order.create(
        user_id,
        listing_id,
        98999,
        "flipkart",
        notes="Got best deal!"
    )
    print(f"✅ Order created with ID: {order_id}")
    
    # Get user orders
    orders = Order.get_user_orders(user_id)
    print(f"✅ Found {len(orders)} orders for user")
    
    return order_id

def test_price_alert(user_id, listing_id):
    """Test PriceAlert model"""
    print("\n🔍 Testing Price Alert Model...")
    
    # Create alert
    alert_id = PriceAlert.create(user_id, listing_id, 95000)
    print(f"✅ Price alert created with ID: {alert_id}")
    
    # Get user alerts
    alerts = PriceAlert.get_user_alerts(user_id)
    print(f"✅ Found {len(alerts)} alerts for user")
    
    return alert_id

def run_all_tests():
    """Run all tests"""
    print("=" * 60)
    print("🚀 Starting Model Tests")
    print("=" * 60)
    
    if not test_database_connection():
        return
    
    test_create_tables()
    user_id = test_user_model()
    product_id, listing_ids = test_product_model()
    listing_id = test_price_history()
    order_id = test_order_model(user_id, listing_ids[0])
    alert_id = test_price_alert(user_id, listing_ids[0])
    
    print("\n" + "=" * 60)
    print("✅ All Model Tests Completed Successfully!")
    print("=" * 60)
    
    print(f"\n📊 Created Test Data:")
    print(f"   User ID: {user_id}")
    print(f"   Product ID: {product_id}")
    print(f"   Listing IDs: {listing_ids}")
    print(f"   Order ID: {order_id}")
    print(f"   Alert ID: {alert_id}")

if __name__ == "__main__":
    run_all_tests()