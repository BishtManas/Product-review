ecommerce-price-tracker/
│
├── backend/
│   │
│   ├── app/
│   │   │
│   │   ├── __init__.py
│   │   ├── main.py              # Flask app entry point
│   │   ├── config.py            # App & JWT configuration
│   │   ├── database.py          # DB connection
│   │   │
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   ├── user.py
│   │   │   ├── product.py
│   │   │   ├── price_history.py
│   │   │   └── order.py
│   │   │
│   │   ├── routes/
│   │   │   ├── __init__.py
│   │   │   ├── auth.py
│   │   │   ├── products.py
│   │   │   ├── search.py
│   │   │   └── orders.py
│   │   │
│   │   ├── services/
│   │   │   ├── __init__.py
│   │   │   ├── scraper.py
│   │   │   ├── price_tracker.py
│   │   │   ├── image_search.py
│   │   │   └── review_analyzer.py
│   │   │
│   │   ├── utils/
│   │   │   ├── __init__.py
│   │   │   ├── helpers.py
│   │   │   └── validators.py
│   │
│   ├── requirements.txt
│   └── .env
│
├── frontend/
│   │
│   ├── public/
│   │   ├── index.html
│   │   ├── login.html
│   │   ├── register.html
│   │   ├── profile.html
│   │   ├── search.html
│   │   ├── product.html
│   │   ├── compare.html
│   │   ├── orders.html
│   │   ├── image-search.html
│   │   └── 404.html
│   │
│   ├── assets/
│   │   ├── images/
│   │   │   ├── logo.png
│   │   │   ├── banner.jpg
│   │   │   └── placeholder.png
│   │   │
│   │   ├── icons/
│   │   │   ├── search.svg
│   │   │   ├── cart.svg
│   │   │   ├── user.svg
│   │   │   └── compare.svg
│   │   │
│   │   └── fonts/
│   │
│   ├── css/
│   │   ├── base.css             # reset, variables
│   │   ├── layout.css           # header, footer, grid
│   │   ├── auth.css
│   │   ├── products.css
│   │   ├── search.css
│   │   ├── orders.css
│   │   ├── profile.css
│   │   └── responsive.css
│   │
│   ├── js/
│   │   ├── app.js               # app initialization
│   │   ├── config.js            # API base URL
│   │   ├── auth.js
│   │   ├── products.js
│   │   ├── search.js
│   │   ├── compare.js
│   │   ├── orders.js
│   │   ├── imageSearch.js
│   │   ├── profile.js
│   │   │
│   │   └── utils/
│   │       ├── api.js            # fetch wrapper
│   │       ├── authGuard.js
│   │       ├── storage.js
│   │       └── helpers.js
│   │
│   └── components/
│       ├── header.js
│       ├── footer.js
│       ├── productCard.js
│       ├── loader.js
│       ├── modal.js
│       └── toast.js
│
└── README.md
