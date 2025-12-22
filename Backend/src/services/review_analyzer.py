@app.route("/analyze", methods=["POST"])
def analyze():
    url = request.json["url"]
    reviews = scrape_reviews(url)
    result = detect_fake_reviews(reviews)
    return jsonify(result)
