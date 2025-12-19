print("✅ products_bp loaded")

from flask import Blueprint, request, jsonify
from services.scraper import scrape_amazon, scrape_flipkart, scrape_myntra

products_bp = Blueprint("products", __name__)

@products_bp.route("/products/search", methods=["POST"])
def search_products():
    data = request.get_json()

    query = data.get("query")
    platforms = data.get("platforms", [])

    if not query:
        return jsonify({"success": False, "message": "Query required"}), 400

    results = []

    if "amazon" in platforms:
        results += scrape_amazon(query)

    if "flipkart" in platforms:
        results += scrape_flipkart(query)

    if "myntra" in platforms:
        results += scrape_myntra(query)

    return jsonify({
        "success": True,
        "data": results
    })
