"""
Product search and comparison routes
"""
from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from models.product import Product, ProductListing
from models.price_history import PriceHistory
from services.scraper import scrape_product
from utils.helpers import success_response, error_response

# Create blueprint
products_bp = Blueprint('products', __name__, url_prefix='/api/products')

@products_bp.route('/search', methods=['POST'])
@jwt_required()
def search_products():
    """Search products across multiple platforms"""
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
        if not data:
            return jsonify(error_response("No data provided", 400))
        
        query = data.get('query', '').strip()
        platforms = data.get('platforms', ['amazon', 'flipkart', 'myntra'])
        
        if not query:
            return jsonify(error_response("Search query is required", 400))
        
        print(f"🔍 Searching for: {query} on platforms: {platforms}")
        
        # Search across selected platforms
        results = []
        for platform in platforms:
            try:
                # Scrape products from the platform
                products = scrape_product(query, platform)
                results.extend(products)
            except Exception as e:
                print(f"Error scraping {platform}: {e}")
                continue
        
        if not results:
            return jsonify(error_response("No products found", 404))
        
        return jsonify(success_response({
            "products": results,
            "total": len(results),
            "query": query
        }, "Products found successfully"))
        
    except Exception as e:
        print(f"Search error: {e}")
        return jsonify(error_response("Search failed", 500))


@products_bp.route('/compare', methods=['POST'])
@jwt_required()
def compare_products():
    """Compare products across platforms"""
    try:
        user_id = get_jwt_identity()
        data = request.get_json()
        
        if not data:
            return jsonify(error_response("No data provided", 400))
        
        product_ids = data.get('product_ids', [])
        
        if not product_ids:
            return jsonify(error_response("Product IDs are required", 400))
        
        # Get products from database
        products = []
        for product_id in product_ids:
            listing = ProductListing.find_by_id(product_id)
            if listing:
                products.append(listing)
        
        if not products:
            return jsonify(error_response("No products found", 404))
        
        # Find best deal
        best_deal = min(products, key=lambda x: float(x['current_price']))
        worst_deal = max(products, key=lambda x: float(x['current_price']))
        
        savings = float(worst_deal['current_price']) - float(best_deal['current_price'])
        savings_percentage = (savings / float(worst_deal['current_price'])) * 100
        
        comparison = {
            "products": products,
            "best_deal": {
                "platform": best_deal['platform'],
                "price": float(best_deal['current_price']),
                "url": best_deal['url'],
                "product_name": best_deal['product_name']
            },
            "worst_deal": {
                "platform": worst_deal['platform'],
                "price": float(worst_deal['current_price'])
            },
            "savings": {
                "amount": round(savings, 2),
                "percentage": round(savings_percentage, 2)
            },
            "recommendation": f"Buy from {best_deal['platform']} to save ₹{round(savings, 2)}"
        }
        
        return jsonify(success_response(comparison, "Comparison successful"))
        
    except Exception as e:
        print(f"Compare error: {e}")
        return jsonify(error_response("Comparison failed", 500))


@products_bp.route('/details/<int:product_id>', methods=['GET'])
@jwt_required()
def get_product_details(product_id):
    """Get detailed product information"""
    try:
        listing = ProductListing.find_by_id(product_id)
        
        if not listing:
            return jsonify(error_response("Product not found", 404))
        
        # Get price history
        price_history = PriceHistory.get_price_history(product_id, days=30)
        price_trend = PriceHistory.get_price_trend(product_id, days=7)
        recommendation = PriceHistory.predict_best_time_to_buy(product_id)
        
        details = {
            "product": listing,
            "price_history": price_history,
            "price_trend": price_trend,
            "recommendation": recommendation
        }
        
        return jsonify(success_response(details, "Product details fetched"))
        
    except Exception as e:
        print(f"Product details error: {e}")
        return jsonify(error_response("Failed to fetch details", 500))