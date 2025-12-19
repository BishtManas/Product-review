from flask import Blueprint, request, jsonify
from services.scraper import scrape_amazon, scrape_flipkart

search_bp = Blueprint("search", __name__)

@search_bp.route("/search", methods=["GET"])
def search_product():
    query = request.args.get("q")

    if not query:
        return jsonify({"error": "Query missing"}), 400

    results = []
    results += scrape_amazon(query)
    results += scrape_flipkart(query)

    return jsonify(results)
