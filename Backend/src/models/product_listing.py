from database import Database

class ProductListing:

    @staticmethod
    def search_with_all_platforms(search_name):
        query = """
        SELECT
            p.id AS product_id,
            p.product_name,
            p.category,
            p.brand,
            p.image_url,
            pp.website,
            pp.price,
            pp.product_link,
            CASE
                WHEN pp.price = (
                    SELECT MIN(price)
                    FROM product_prices
                    WHERE product_id = p.id
                ) THEN 1 ELSE 0
            END AS is_cheapest
        FROM products p
        JOIN product_prices pp ON p.id = pp.product_id
        WHERE p.product_name LIKE %s
        ORDER BY p.id, pp.price ASC
        """

        db = Database()
        db.connect()
        return db.fetch_all(query, (f"%{search_name}%",))
