import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { initialProducts, sampleUsers } from './seedData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const STORE_PATH = path.join(DATA_DIR, 'store.json');

export class Database {
  constructor() {
    this.data = {
      users: [],
      products: [],
      cartItems: [],
      orders: [],
      events: [],
      metrics: {
        recImpressions: 450,
        recClicks: 112,
        totalSales: 18450.00
      }
    };
    this.init();
  }

  init() {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (fs.existsSync(STORE_PATH)) {
      try {
        const raw = fs.readFileSync(STORE_PATH, 'utf-8');
        this.data = JSON.parse(raw);
        console.log('[Database] Loaded persisted store from disk.');
      } catch (err) {
        console.warn('[Database] Corrupted store found, re-seeding...', err);
        this.seed();
      }
    } else {
      this.seed();
    }
  }

  save() {
    try {
      fs.writeFileSync(STORE_PATH, JSON.stringify(this.data, null, 2), 'utf-8');
    } catch (err) {
      console.error('[Database] Failed to write store to disk:', err);
    }
  }

  seed() {
    console.log('[Database] Seeding initial products, users, and interaction history...');
    this.data.products = [...initialProducts];
    this.data.users = [...sampleUsers];
    this.data.cartItems = [
      { userId: "usr-shopper1", productId: "prod-1", qty: 1 }
    ];

    // Seed realistic past orders for analytics
    this.data.orders = [
      {
        id: "ord-1001",
        userId: "usr-shopper1",
        total: 398.00,
        status: "Delivered",
        items: [
          { productId: "prod-1", name: "Sony WH-1000XM5", qty: 1, unitPrice: 398.00 }
        ],
        shippingAddress: { street: "742 Evergreen Terrace", city: "Springfield", state: "OR", zip: "97477" },
        paymentMethod: "Credit Card (Simulated)",
        createdAt: "2026-02-10T14:22:00Z"
      },
      {
        id: "ord-1002",
        userId: "usr-shopper2",
        total: 1498.99,
        status: "Shipped",
        items: [
          { productId: "prod-7", name: "Samsung Galaxy S24 Ultra", qty: 1, unitPrice: 1299.99 },
          { productId: "prod-16", name: "Keychron Q1 Pro", qty: 1, unitPrice: 199.00 }
        ],
        shippingAddress: { street: "456 Silicon Way", city: "San Jose", state: "CA", zip: "95110" },
        paymentMethod: "UPI / Digital Wallet",
        createdAt: "2026-02-18T10:15:00Z"
      },
      {
        id: "ord-1003",
        userId: "usr-shopper1",
        total: 449.99,
        status: "Processing",
        items: [
          { productId: "prod-11", name: "Sony PlayStation 5 Slim", qty: 1, unitPrice: 449.99 }
        ],
        shippingAddress: { street: "742 Evergreen Terrace", city: "Springfield", state: "OR", zip: "97477" },
        paymentMethod: "Credit Card (Simulated)",
        createdAt: "2026-02-22T19:40:00Z"
      }
    ];

    // Seed events for recommender cold-start training
    const sampleEvents = [];
    const eventTypes = ["view", "view", "view", "add_to_cart", "purchase"];
    const now = Date.now();

    for (let i = 0; i < 180; i++) {
      const u = (i % 2 === 0) ? "usr-shopper1" : "usr-shopper2";
      const p = initialProducts[i % initialProducts.length].id;
      const type = eventTypes[i % eventTypes.length];
      const timeOffset = (180 - i) * 3600 * 1000;

      sampleEvents.push({
        id: `ev-${i + 1}`,
        userId: u,
        productId: p,
        type: type,
        sessionId: `sess-${(i % 10) + 1}`,
        ts: new Date(now - timeOffset).toISOString()
      });
    }

    this.data.events = sampleEvents;
    this.data.metrics = {
      recImpressions: 485,
      recClicks: 124,
      totalSales: 2346.98
    };

    this.save();
  }

  // User operations
  getUsers() { return this.data.users; }
  getUserById(id) { return this.data.users.find(u => u.id === id); }
  getUserByEmail(email) { return this.data.users.find(u => u.email.toLowerCase() === email.toLowerCase()); }
  createUser(user) {
    this.data.users.push(user);
    this.save();
    return user;
  }

  // Product operations
  getProducts() { return this.data.products; }
  getProductById(id) { return this.data.products.find(p => p.id === id); }
  createProduct(product) {
    this.data.products.push(product);
    this.save();
    return product;
  }
  updateProduct(id, updates) {
    const idx = this.data.products.findIndex(p => p.id === id);
    if (idx === -1) return null;
    this.data.products[idx] = { ...this.data.products[idx], ...updates };
    this.save();
    return this.data.products[idx];
  }
  deleteProduct(id) {
    const idx = this.data.products.findIndex(p => p.id === id);
    if (idx === -1) return false;
    this.data.products.splice(idx, 1);
    this.save();
    return true;
  }
  importProducts(products) {
    this.data.products = [...products];
    this.save();
    return this.data.products;
  }

  // Cart operations
  getCart(userId) {
    const items = this.data.cartItems.filter(ci => ci.userId === userId);
    return items.map(ci => {
      const product = this.getProductById(ci.productId);
      return {
        ...ci,
        product
      };
    }).filter(ci => ci.product);
  }
  addToCart(userId, productId, qty = 1) {
    const existing = this.data.cartItems.find(ci => ci.userId === userId && ci.productId === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      this.data.cartItems.push({ userId, productId, qty });
    }
    this.save();
    return this.getCart(userId);
  }
  updateCartQty(userId, productId, qty) {
    const idx = this.data.cartItems.findIndex(ci => ci.userId === userId && ci.productId === productId);
    if (idx !== -1) {
      if (qty <= 0) {
        this.data.cartItems.splice(idx, 1);
      } else {
        this.data.cartItems[idx].qty = qty;
      }
      this.save();
    }
    return this.getCart(userId);
  }
  removeFromCart(userId, productId) {
    this.data.cartItems = this.data.cartItems.filter(ci => !(ci.userId === userId && ci.productId === productId));
    this.save();
    return this.getCart(userId);
  }
  clearCart(userId) {
    this.data.cartItems = this.data.cartItems.filter(ci => ci.userId !== userId);
    this.save();
    return [];
  }

  // Order operations
  getOrders(userId = null) {
    if (userId) {
      return this.data.orders.filter(o => o.userId === userId);
    }
    return this.data.orders;
  }
  getOrderById(id) {
    return this.data.orders.find(o => o.id === id);
  }
  createOrder(order) {
    this.data.orders.unshift(order);
    this.data.metrics.totalSales += order.total;
    this.save();
    return order;
  }

  // Event operations (Behaviour tracking)
  getEvents() { return this.data.events; }
  logEvent(event) {
    const newEvent = {
      id: `ev-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      ts: new Date().toISOString(),
      ...event
    };
    this.data.events.push(newEvent);

    // Track recommendation impressions / clicks for CTR analytics
    if (event.type === 'rec_impression') {
      this.data.metrics.recImpressions = (this.data.metrics.recImpressions || 0) + 1;
    } else if (event.type === 'rec_click') {
      this.data.metrics.recClicks = (this.data.metrics.recClicks || 0) + 1;
    }

    this.save();
    return newEvent;
  }

  getMetrics() {
    const impressions = this.data.metrics.recImpressions || 1;
    const clicks = this.data.metrics.recClicks || 0;
    const ctr = parseFloat(((clicks / impressions) * 100).toFixed(2));
    const totalOrders = this.data.orders.length;
    const totalRevenue = this.data.orders.reduce((sum, o) => sum + (o.total || 0), 0);

    return {
      impressions,
      clicks,
      ctr: `${ctr}%`,
      rawCtr: ctr,
      totalOrders,
      totalRevenue: parseFloat(totalRevenue.toFixed(2)),
      totalProducts: this.data.products.length,
      totalEvents: this.data.events.length
    };
  }
}
