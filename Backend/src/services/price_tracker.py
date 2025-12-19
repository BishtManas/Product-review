def get_cheapest(products):
    for p in products:
        p["price"] = int(p["price"])

    return min(products, key=lambda x: x["price"])
