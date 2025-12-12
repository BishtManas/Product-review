# 🚀 PriceTracker — Smart Price Hunter

**Find the lowest price, spot fake reviews, and discover products from any app — instantly.**

> A friendly, fast, and smart price-comparison that watches price fluctuations, collects offers from multiple shopping apps, detects suspicious reviews, and finds clothing or shoes by image or size.

---

## 🔥 Why PriceTracker?

Online shopping is messy: different apps show different prices, offers come and go, and fake reviews make decisions hard. PriceTracker solves that by:

* Showing **where a product is cheapest right now** across stores.
* Tracking **price history & fluctuation** so you know whether it’s a real deal.
* Surfacing **active offers and coupon codes** automatically.
* Flagging **fake or suspicious reviews** using simple explainable AI.
* Letting users **upload a product image** or *enter size* to find matching items across apps.

It’s built for shoppers who want confidence and speed — no more switching between apps trying to compare.

---

## ✨ Key Features

* **Real-time price comparison** across multiple marketplaces and stores.
* **Price history & alerts** — get notified when the price drops below your target.
* **Offer aggregator** — finds active discounts, bank offers, exchange deals and coupons.
* **Fake-review detector** — highlights reviews likely to be inauthentic and explains why.
* **Image-based product search** — upload a photo (clothes/shoes) and find the same or similar items.
* **Size-aware matching** — enter your size and get results filtered to fit (with size-conversion helpers).
* **Clean, developer-friendly API** for apps and browser extensions.
* **Lightweight browser extension** (planned) to compare while you browse shopping sites.

---

## 🧭 Project Vision

Make online shopping transparent and trustworthy for everyone. PriceTracker helps people save money, avoid scams, and find the right fit, fast.

---

## 🧩 Architecture (high level)

1. **Collector** — scrapers & connector services fetch product data and offers from stores.
2. **Processor** — normalizes data, deduplicates items, builds price history.
3. **Search & Rank** — indexes products and runs similarity search for image queries.
4. **ML Services** — fake-review detector + image embedding service.
5. **API Layer** — serves product search, price comparison, alerts, and image-search endpoints.
6. **UI / Extension** — web app + extension that calls the API.

---

## 📸 Image Search & Size Matching (how it works)

* **Image Search:** convert uploaded image to an embedding, then run similarity search against indexed product images to find visually similar items.
* **Size Matching:** user enters a size or selects a profile; the system normalizes sizes across brands and filters results to matching sizes. Includes size-converters (EU/US/UK) and a confidence score.

---

## 🕵️ Fake Review Detection

* Combines simple heuristics (review timing, repeated phrases, reviewer metadata) with a lightweight classifier.
* Provides a short explanation for each flagged review (e.g., "many reviews posted within same hour", "reviewer has <3 purchases").
* Designed to be transparent — not a black box.

---

## 🛡️ Privacy & Ethics

* Do not scrape data where prohibited by a store’s terms of service — prefer official APIs.
* Store only essential user data; encrypt sensitive info and allow deletion requests.
* Make the fake-review detector explainable and let users override incorrect flags.

---

*This README is written to be beginner-friendly and easy to expand.

---

**Happy hunting — may your carts be full and your prices low! 🛍️💸**
