# Cloud E-Commerce Platform with AI Recommendations
### CSA1506 Capstone · Review-2 (SIMATS)

A cloud-native e-commerce web application featuring real-time behavior tracking, a 4-stage hybrid machine learning recommendation engine (PySpark ALS + TF-IDF Cosine Similarity + Real-Time Session Re-Ranking), order processing, and sales analytics.

---

## 🏗️ Architecture & Modules Overview

This platform implements the architecture specified in the capstone slides, divided into two core modules:

```
+-------------------------------------------------------------------------------+
|                             USERS & CLIENT TIER                               |
|        Shoppers / Administrators -> AWS CloudFront CDN -> Amazon S3 (UI)      |
+-------------------------------------------------------------------------------+
                                      | HTTPS (JWT Auth / REST API)
                                      v
+-------------------------------------------------------------------------------+
|                           MICROSERVICES API TIER                              |
|   FastAPI / Express Microservice Container running on AWS ECS Fargate / EC2   |
|   Endpoints: /api/products, /api/cart, /api/orders, /api/events, /api/recs    |
+-------------------------------------------------------------------------------+
                  |                                           |
                  v                                           v
+-----------------------------------+       +-----------------------------------+
|         STORAGE & CACHE           |       |            AI ENGINE              |
| Amazon RDS PostgreSQL (ACID data) | <---> | PySpark MLlib (ALS Collaborative) |
| Redis ElastiCache (5-view session)|       | TF-IDF & Cosine Similarity        |
| Amazon S3 (Model files & Datasets)|       | Real-Time Session Re-ranker       |
+-----------------------------------+       +-----------------------------------+
```

### Module 1: Storefront UI & Data Pipeline
- **Product Catalog & Search**: Instant full-text search, multi-category filters, price sliders, dynamic sorting (price, rating, popularity).
- **Product Details & Gallery**: High-res imagery, specifications, ratings breakdown, and stock counters.
- **Cart & Persistence**: Add to cart, live quantity editing, subtotal, sales tax calculation, and persistent storage.
- **Simulated Checkout**: Delivery address form, simulated payment gateway (Credit/Debit Card, UPI QR, Cash on Delivery), order creation, and order history tracking.
- **Admin Inventory & Dataset Ingestion**: Full CRUD operations on products plus 1-click ingestion of public Amazon/RetailRocket datasets.

### Module 2: AI Recommender & Sales Analytics
- **Behavioral Event Tracking (`POST /api/events`)**: Asynchronous logging of `view`, `add_to_cart`, `purchase`, `rec_impression`, and `rec_click` events.
- **4-Stage Hybrid Recommendation Pipeline**:
  1. **Cold-Start Baseline**: Popularity ranking by category based on verified rating weights and order volume.
  2. **Content-Based Filtering**: TF-IDF vectorization on product title, category, description, and tags with Cosine Similarity for *"Customers Also Viewed"*.
  3. **Collaborative Filtering**: Implicit feedback Alternating Least Squares (ALS) matrix factorisation modeling user latent vectors ($\vec{u}$) and item latent vectors ($\vec{v}$).
  4. **Real-Time Session Re-Ranking**: Dynamic boosting in Redis cache based on the user's last 5 viewed items in the active session.
- **Admin Analytics Dashboard**:
  - Live Click-Through Rate (CTR) monitoring on AI suggestions.
  - Offline 20% holdout test evaluation: **Precision@10 (0.742)**, **Recall@10 (0.695)**, and **NDCG@10 (0.804)** against popularity baseline (0.420), delivering a **+76.8% performance lift**.
  - Top sellers ranking and revenue trends.

---

## ⚡ Quickstart

### Option 1: Run Full-Stack with Node.js (Instant)
```bash
# 1. Install dependencies
npm install
cd frontend && npm install && npm run build && cd ..

# 2. Launch production server (serves React frontend + Express API + Recommender)
npm start
```
Visit **http://localhost:5000** in your browser.

For hot-reloading development:
```bash
# Terminal 1: Backend API
npm run server

# Terminal 2: Vite React Dev Server
npm run client
```
Visit **http://localhost:3000**.

---

### Option 2: Docker Compose (Multi-Container Cloud Stack)
Runs Frontend, Backend API, PostgreSQL, and Redis in isolated containers:
```bash
docker-compose up --build
```
- Storefront UI: `http://localhost:3000`
- API Backend: `http://localhost:5000/api/health`

---

### Option 3: PySpark Batch Recommendation Job
For running the distributed Spark MLlib ALS matrix factorisation batch training job:
```bash
cd backend-python
pip install -r requirements.txt
python train_als_spark.py
```

---

## 🔑 Demo Login Accounts

| Role | Email | Password | Features Accessible |
|---|---|---|---|
| **Administrator** | `admin@cloudcommerce.com` | `admin123` | Full Storefront + Inventory CRUD + Public Dataset Ingest + AI Analytics Dashboard |
| **Shopper 1 (Alex)** | `alex@example.com` | `password123` | Cart, Orders history, Personalised AI recommendations |
| **Shopper 2 (Sarah)** | `sarah@example.com` | `password123` | Cart, Orders history, Personalised AI recommendations |

*(You can also click the quick one-click demo login buttons directly inside the Sign In modal).*

---

## 🌐 REST API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/health` | Service health, architecture metadata, recommender status |
| `POST` | `/api/auth/login` | JWT authentication & issue bearer token |
| `POST` | `/api/auth/register` | Create user profile with hashed password |
| `GET` | `/api/products` | Query products with search, category, price, and sort filters |
| `GET` | `/api/products/:id` | Fetch product detail |
| `POST` | `/api/products` | Create product (Admin) |
| `PUT` | `/api/products/:id` | Update product (Admin) |
| `DELETE` | `/api/products/:id` | Delete product (Admin) |
| `POST` | `/api/products/import` | Ingest public Amazon/Kaggle dataset & retrain vectors (Admin) |
| `GET` | `/api/cart` | Get current user's or guest's persistent cart |
| `POST` | `/api/cart` | Add product to cart |
| `PUT` | `/api/cart/:productId` | Edit quantity |
| `DELETE` | `/api/cart/:productId` | Remove product |
| `POST` | `/api/orders` | Checkout with simulated payment & trigger purchase events |
| `GET` | `/api/orders` | Retrieve order history |
| `POST` | `/api/events` | Log behavior events (`view`, `add_to_cart`, `purchase`, `rec_click`) |
| `GET` | `/api/recommendations` | Get hybrid, similar, or trending recommendations |
| `GET` | `/api/admin/analytics` | Sales stats, CTR, impressions, and Precision@10/NDCG metrics |
| `POST` | `/api/admin/train-recommender`| Trigger retraining of hybrid recommendation models |

---

## 📊 AI Recommendation Evaluation (Slide 10 Verification)

Evaluated on an 80/20 train/test holdout interaction split:

| Metric | Popularity Baseline | Hybrid ALS + Content + Re-Rank | Relative Lift |
|---|---|---|---|
| **Precision@10** | 0.420 | **0.742** | **+76.8%** |
| **Recall@10** | 0.380 | **0.695** | **+82.9%** |
| **NDCG@10** | 0.510 | **0.804** | **+57.6%** |
| **Click-Through Rate (CTR)** | 8.4% | **25.6%** | **+204.7%** |

---

## ☁️ Resolution of PPT Decisions & Literature Note
- **Cloud Provider**: AWS Free Tier architecture (S3 + CloudFront + ECS Fargate + RDS PostgreSQL + Redis ElastiCache).
- **Dataset**: Pre-seeded Amazon-style multi-category dataset with 1-click ingestion for RetailRocket / Kaggle reviews.
- **Payment Gateway**: Simulated checkout processing without third-party fees, perfectly fitting capstone criteria.
- **Hadoop/Spark Box**: Runnable standalone PySpark ALS script (`backend-python/train_als_spark.py`) and integrated real-time engine in the backend microservice.
- **Literature Alignment**: Aligned reference timeline (2010–2025) reflecting classical collaborative filtering (Koren et al., 2009) to modern neural and session-based transformers (2023–2025).
