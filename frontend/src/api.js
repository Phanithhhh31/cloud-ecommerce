// API Client with automatic session tracking and auth headers

const BASE_URL = '/api';

// Generate or retrieve persistent Session ID for real-time recommendation re-ranking
const getSessionId = () => {
  let sid = localStorage.getItem('ecomm_session_id');
  if (!sid) {
    sid = 'sess-' + Math.random().toString(36).substring(2, 9) + '-' + Date.now();
    localStorage.setItem('ecomm_session_id', sid);
  }
  return sid;
};

const getAuthHeaders = () => {
  const token = localStorage.getItem('ecomm_token');
  const headers = {
    'Content-Type': 'application/json',
    'x-session-id': getSessionId()
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
};

export const api = {
  // Health
  getHealth: async () => {
    const res = await fetch(`${BASE_URL}/health`);
    return res.json();
  },

  // Auth
  login: async (email, password) => {
    const res = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Login failed');
    localStorage.setItem('ecomm_token', data.token);
    return data;
  },

  register: async (userData) => {
    const res = await fetch(`${BASE_URL}/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Registration failed');
    localStorage.setItem('ecomm_token', data.token);
    return data;
  },

  getMe: async () => {
    const res = await fetch(`${BASE_URL}/auth/me`, {
      headers: getAuthHeaders()
    });
    if (!res.ok) return null;
    return res.json();
  },

  logout: () => {
    localStorage.removeItem('ecomm_token');
  },

  // Products
  getProducts: async (params = {}) => {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${BASE_URL}/products?${query}`);
    return res.json();
  },

  getProduct: async (id) => {
    const res = await fetch(`${BASE_URL}/products/${id}`);
    if (!res.ok) throw new Error('Product not found');
    return res.json();
  },

  createProduct: async (productData) => {
    const res = await fetch(`${BASE_URL}/products`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(productData)
    });
    if (!res.ok) throw new Error('Failed to create product');
    return res.json();
  },

  updateProduct: async (id, productData) => {
    const res = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(productData)
    });
    if (!res.ok) throw new Error('Failed to update product');
    return res.json();
  },

  deleteProduct: async (id) => {
    const res = await fetch(`${BASE_URL}/products/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    if (!res.ok) throw new Error('Failed to delete product');
    return res.json();
  },

  importDataset: async (dataset) => {
    const res = await fetch(`${BASE_URL}/products/import`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ dataset })
    });
    if (!res.ok) throw new Error('Failed to import dataset');
    return res.json();
  },

  // Cart
  getCart: async () => {
    const res = await fetch(`${BASE_URL}/cart?guestId=${getSessionId()}`, {
      headers: getAuthHeaders()
    });
    return res.json();
  },

  addToCart: async (productId, qty = 1) => {
    const res = await fetch(`${BASE_URL}/cart`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ productId, qty, guestId: getSessionId() })
    });
    return res.json();
  },

  updateCartQty: async (productId, qty) => {
    const res = await fetch(`${BASE_URL}/cart/${productId}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ qty, guestId: getSessionId() })
    });
    return res.json();
  },

  removeFromCart: async (productId) => {
    const res = await fetch(`${BASE_URL}/cart/${productId}?guestId=${getSessionId()}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return res.json();
  },

  // Orders
  getOrders: async () => {
    const res = await fetch(`${BASE_URL}/orders?guestId=${getSessionId()}`, {
      headers: getAuthHeaders()
    });
    return res.json();
  },

  createOrder: async (orderData) => {
    const res = await fetch(`${BASE_URL}/orders`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ ...orderData, guestId: getSessionId() })
    });
    if (!res.ok) throw new Error('Failed to create order');
    return res.json();
  },

  // Events & Behaviour Tracking (Module 2)
  logEvent: async (productId, type) => {
    try {
      await fetch(`${BASE_URL}/events`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          productId,
          type,
          sessionId: getSessionId()
        })
      });
    } catch (err) {
      console.warn('Failed to log event', err);
    }
  },

  // Recommendations (Module 2)
  getRecommendations: async (params = {}) => {
    const query = new URLSearchParams({
      sessionId: getSessionId(),
      ...params
    }).toString();
    const res = await fetch(`${BASE_URL}/recommendations?${query}`, {
      headers: getAuthHeaders()
    });
    return res.json();
  },

  // Analytics (Module 2)
  getAdminAnalytics: async () => {
    const res = await fetch(`${BASE_URL}/admin/analytics`, {
      headers: getAuthHeaders()
    });
    if (!res.ok) throw new Error('Failed to fetch analytics');
    return res.json();
  },

  trainRecommender: async () => {
    const res = await fetch(`${BASE_URL}/admin/train-recommender`, {
      method: 'POST',
      headers: getAuthHeaders()
    });
    if (!res.ok) throw new Error('Failed to trigger training');
    return res.json();
  }
};
