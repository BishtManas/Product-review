from playwright.sync_api import sync_playwright
import time

def scrape_amazon(product):
    results = []

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
        )

        page.goto(f"https://www.amazon.in/s?k={product}", timeout=60000)
        page.wait_for_selector("div.s-main-slot")

        items = page.query_selector_all("div.s-result-item")

        for item in items[:5]:
            
            title = item.query_selector("h2 span")
            price = item.query_selector(".a-price-whole")
            link = item.query_selector("h2 a")

            if title and price and link:
                results.append({
                    "platform": "Amazon",
                    "title": title.inner_text(),
                    "price": price.inner_text().replace(",", ""),
                    "link": "https://www.amazon.in" + link.get_attribute("href")
                })

        browser.close()
    return results


def scrape_flipkart(product):
    results = []

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page(
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
        )

        page.goto(f"https://www.flipkart.com/search?q={product}")
        page.wait_for_timeout(5000)

        items = page.query_selector_all("div._1AtVbE")

        for item in items[:5]:
            title = item.query_selector("div._4rR01T")
            price = item.query_selector("div._30jeq3")
            link = item.query_selector("a")

            if title and price and link:
                results.append({
                    "platform": "Flipkart",
                    "title": title.inner_text(),
                    "price": price.inner_text().replace("₹", "").replace(",", ""),
                    "link": "https://www.flipkart.com" + link.get_attribute("href")
                })

        browser.close()
    return results


def scrape_myntra(product):
    results = []

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=False)
        page = browser.new_page()

        page.goto(f"https://www.myntra.com/{product}")
        page.wait_for_timeout(6000)

        items = page.query_selector_all("li.product-base")

        for item in items[:5]:
            title = item.query_selector("h3")
            price = item.query_selector("span.product-discountedPrice")
            link = item.query_selector("a")

            if title and price and link:
                results.append({
                    "platform": "Myntra",
                    "title": title.inner_text(),
                    "price": price.inner_text(),
                    "link": "https://www.myntra.com" + link.get_attribute("href")
                })

        browser.close()
    return results