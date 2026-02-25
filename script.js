/**
 * NightBite — Premium Food Delivery SPA
 * ======================================
 * Architecture: Modular IIFE + Event-driven state management
 * Layers: Data → State → Business Logic → UI → Events
 */

'use strict';

/* ============================================================
   1. DATA LAYER — Menu & Static Data
   ============================================================ */
const MenuData = (() => {
  const MENU = [
    { id: 1,  name: 'Ramen Kurobuta',      category: 'Ramen',    price: 65000,  rating: 4.9, stock: 8,  isPopular: true,  emoji: '🍜', description: 'Ramen premium dengan kaldu tonkotsu 18 jam, chashu babi Kurobuta, telur ajitsuke, dan nori. Rasa umami yang dalam dan tak terlupakan.' },
    { id: 2,  name: 'Sushi Omakase Set',   category: 'Sushi',    price: 120000, rating: 4.8, stock: 5,  isPopular: true,  emoji: '🍣', description: 'Set 12 piece sushi premium pilihan chef: tuna, salmon, yellowtail, dan lainnya. Wasabi segar, kedelai premium.' },
    { id: 3,  name: 'Wagyu Burger Deluxe', category: 'Burger',   price: 95000,  rating: 4.7, stock: 10, isPopular: true,  emoji: '🍔', description: 'Patty wagyu A5 200g, keju gouda smoked, karamelisasi bawang, saus truffle, brioche buatan sendiri.' },
    { id: 4,  name: 'Truffle Pizza',       category: 'Pizza',    price: 85000,  rating: 4.6, stock: 7,  isPopular: false, emoji: '🍕', description: 'Pizza napolitana dengan minyak truffle hitam, mozzarella di bufala, parmesan 24 bulan, dan rucola segar.' },
    { id: 5,  name: 'Pad Thai Jumbo',      category: 'Thai',     price: 45000,  rating: 4.5, stock: 15, isPopular: false, emoji: '🥘', description: 'Pad Thai autentik dengan udang jumbo, tahu krispi, kecambah segar, dan bumbu tamarind rahasia.' },
    { id: 6,  name: 'Salmon Donburi',      category: 'Japanese', price: 72000,  rating: 4.8, stock: 6,  isPopular: true,  emoji: '🐟', description: 'Nasi donburi premium dengan salmon sashimi grade, mentai mayo, ikura, edamame, dan saus tare spesial.' },
    { id: 7,  name: 'Lobster Bisque',      category: 'Soup',     price: 88000,  rating: 4.7, stock: 4,  isPopular: false, emoji: '🦞', description: 'Sup krim lobster gaya Perancis, kaya rasa dengan sentuhan cognac, cream fraîche, dan tarragon segar.' },
    { id: 8,  name: 'Banh Mi Premium',     category: 'Sandwich', price: 38000,  rating: 4.4, stock: 20, isPopular: false, emoji: '🥖', description: 'Baguette renyah dengan daging panggang, pate homemade, acar daikon, ketumbar segar, dan mayo sriracha.' },
    { id: 9,  name: 'Tom Yum Seafood',     category: 'Thai',     price: 55000,  rating: 4.6, stock: 12, isPopular: true,  emoji: '🍲', description: 'Tom Yum pedas asam klasik dengan kombinasi seafood segar: udang, cumi, kerang, dan jamur straw.' },
    { id: 10, name: 'Carbonara Classica',  category: 'Pasta',    price: 62000,  rating: 4.7, stock: 9,  isPopular: false, emoji: '🍝', description: 'Pasta carbonara tradisional Roma: guanciale, pecorino romano DOP, telur kampung, dan lada hitam kasar.' },
    { id: 11, name: 'Matcha Tiramisu',     category: 'Dessert',  price: 42000,  rating: 4.9, stock: 8,  isPopular: true,  emoji: '🍰', description: 'Perpaduan unik matcha Jepang dan tiramisu Italia: mascarpone, matcha ceremonial grade, ladyfinger espresso.' },
    { id: 12, name: 'Korean Fried Chicken',category: 'Korean',   price: 58000,  rating: 4.6, stock: 0,  isPopular: false, emoji: '🍗', description: 'Ayam goreng Korea dua kali goreng, saus gochujang manis pedas, biji wijen, dan acar kimchi.' },
    { id: 13, name: 'Beef Bulgogi Bowl',   category: 'Korean',   price: 68000,  rating: 4.5, stock: 11, isPopular: false, emoji: '🥩', description: 'Daging sapi bulgogi marinate sesame-soy di atas nasi hangat, kimchi, spinach namul, dan telur mata sapi.' },
    { id: 14, name: 'Tteokbokki Cheese',   category: 'Korean',   price: 48000,  rating: 4.4, stock: 14, isPopular: true,  emoji: '🫕', description: 'Kue beras pedas Korea dengan saus gochujang, telur rebus, fish cake, dan lelehan keju mozzarella.' },
    { id: 15, name: 'Nasi Goreng Kambing', category: 'Indonesian',price: 52000,  rating: 4.8, stock: 7,  isPopular: true,  emoji: '🍚', description: 'Nasi goreng dengan daging kambing rempah, kerupuk emping, acar, bawang goreng, dan telur dadar gulung.' },
    { id: 16, name: 'Soto Betawi Royal',   category: 'Indonesian',price: 45000,  rating: 4.7, stock: 10, isPopular: false, emoji: '🥣', description: 'Soto Betawi asli dengan kuah santan murni, daging sapi empuk, jeroan pilihan, emping, dan sambal.' },
    { id: 17, name: 'Strawberry Boba',     category: 'Drinks',   price: 32000,  rating: 4.3, stock: 25, isPopular: false, emoji: '🧋', description: 'Milk tea strawberry dengan boba premium kenyal, topping buah segar, dan es batu salju serut.' },
    { id: 18, name: 'Es Kopi Susu Gula Aren', category: 'Drinks', price: 28000, rating: 4.6, stock: 30, isPopular: true,  emoji: '☕', description: 'Kopi susu khas Indonesia dengan gula aren asli, susu fresh, dan es batu kristal. Manis alami yang memanjakan.' },
  ];

  const CATEGORIES = ['Semua', 'Ramen', 'Sushi', 'Burger', 'Pizza', 'Thai', 'Japanese', 'Soup', 'Sandwich', 'Pasta', 'Korean', 'Indonesian', 'Dessert', 'Drinks'];

  const VOUCHERS = {
    'NIGHTBITE10': { discount: 0.10, label: 'Diskon 10%', type: 'percent' },
    'FIRST50K':    { discount: 50000, label: 'Potongan Rp50.000', type: 'flat' },
    'WELCOME20':   { discount: 0.20, label: 'Diskon 20%', type: 'percent' },
  };

  return { MENU, CATEGORIES, VOUCHERS };
})();

/* ============================================================
   2. STATE MANAGEMENT
   ============================================================ */
const State = (() => {
  let _state = {
    currentPage: 'home',
    currentUser: null,
    cart: [],
    orders: [],
    currentStep: 1,
    selectedCategory: 'Semua',
    searchQuery: '',
    sortBy: 'default',
    voucher: null,
    checkoutData: {},
    paymentMethod: null,
    countdownInterval: null,
    miniCartOpen: false,
    bottomCartOpen: false,
    theme: 'dark',
  };

  const listeners = [];

  function get() { return { ..._state }; }

  function set(partial) {
    _state = { ..._state, ...partial };
    listeners.forEach(fn => fn(_state));
  }

  function subscribe(fn) { listeners.push(fn); }

  return { get, set, subscribe };
})();

/* ============================================================
   3. STORAGE LAYER
   ============================================================ */
const Storage = (() => {
  const KEYS = { user: 'nb_user', cart: 'nb_cart', orders: 'nb_orders', users: 'nb_users', theme: 'nb_theme' };

  function save(key, data) {
    try { localStorage.setItem(key, JSON.stringify(data)); } catch(e) { console.warn('Storage error:', e); }
  }
  function load(key) {
    try { const d = localStorage.getItem(key); return d ? JSON.parse(d) : null; }
    catch(e) { return null; }
  }

  function saveCart(cart) { save(KEYS.cart, cart); }
  function loadCart() { return load(KEYS.cart) || []; }
  function saveOrders(orders) { save(KEYS.orders, orders); }
  function loadOrders() { return load(KEYS.orders) || []; }
  function saveUser(user) { save(KEYS.user, user); }
  function loadUser() { return load(KEYS.user); }
  function saveUsers(users) { save(KEYS.users, users); }
  function loadUsers() { return load(KEYS.users) || []; }
  function saveTheme(theme) { save(KEYS.theme, theme); }
  function loadTheme() { return load(KEYS.theme) || 'dark'; }
  function removeUser() { localStorage.removeItem(KEYS.user); }
  function removeCart() { localStorage.removeItem(KEYS.cart); }

  return { saveCart, loadCart, saveOrders, loadOrders, saveUser, loadUser, saveUsers, loadUsers, saveTheme, loadTheme, removeUser, removeCart };
})();

/* ============================================================
   4. UTILITIES
   ============================================================ */
const Utils = (() => {
  function formatRupiah(n) {
    return 'Rp' + n.toLocaleString('id-ID');
  }

  function generateId() {
    return 'NB-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).slice(2,5).toUpperCase();
  }

  function debounce(fn, delay) {
    let t;
    return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function escapeHtml(str) {
    const d = document.createElement('div');
    d.textContent = str;
    return d.innerHTML;
  }

  function formatDate(ts) {
    return new Date(ts).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  function simulateDelay(ms = 800) {
    return new Promise(r => setTimeout(r, ms));
  }

  function stars(rating) {
    return '⭐ ' + rating.toFixed(1);
  }

  return { formatRupiah, generateId, debounce, validateEmail, escapeHtml, formatDate, simulateDelay, stars };
})();

/* ============================================================
   5. TOAST NOTIFICATION SYSTEM
   ============================================================ */
const Toast = (() => {
  const container = document.getElementById('toast-container');

  function show(message, type = 'info', duration = 3000) {
    const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span>${icons[type]}</span><span>${Utils.escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('leaving');
      setTimeout(() => toast.remove(), 200);
    }, duration);
  }

  return { show, success: m => show(m,'success'), error: m => show(m,'error'), info: m => show(m,'info'), warning: m => show(m,'warning') };
})();

/* ============================================================
   6. LOADING OVERLAY
   ============================================================ */
const Loader = (() => {
  const overlay = document.getElementById('loading-overlay');
  function show() { overlay.classList.remove('hidden'); }
  function hide() { overlay.classList.add('hidden'); }
  return { show, hide };
})();

/* ============================================================
   7. MODAL SYSTEM
   ============================================================ */
const Modal = (() => {
  const overlay = document.getElementById('modal-overlay');
  const content = document.getElementById('modal-content');

  function open(html, onClose) {
    content.innerHTML = html;
    overlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
    // Bind close
    const closeBtns = content.querySelectorAll('[data-modal-close]');
    closeBtns.forEach(btn => btn.addEventListener('click', () => close(onClose)));
    overlay.addEventListener('click', (e) => { if (e.target === overlay) close(onClose); }, { once: true });
  }

  function close(cb) {
    overlay.classList.add('hidden');
    document.body.style.overflow = '';
    content.innerHTML = '';
    if (cb) cb();
  }

  return { open, close, content: () => content };
})();

/* ============================================================
   8. BUSINESS LOGIC — CART
   ============================================================ */
const CartLogic = (() => {
  function addItem(menuItem, qty = 1) {
    let cart = [...State.get().cart];
    const existing = cart.find(i => i.id === menuItem.id);
    const menu = MenuData.MENU.find(m => m.id === menuItem.id);
    const totalInCart = existing ? existing.qty : 0;

    if (totalInCart + qty > menu.stock) {
      Toast.warning('Stok tidak mencukupi!');
      return false;
    }

    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id: menuItem.id, name: menuItem.name, price: menuItem.price, emoji: menuItem.emoji, qty });
    }
    State.set({ cart });
    Storage.saveCart(cart);
    return true;
  }

  function removeItem(id) {
    const cart = State.get().cart.filter(i => i.id !== id);
    State.set({ cart });
    Storage.saveCart(cart);
  }

  function updateQty(id, delta) {
    let cart = [...State.get().cart];
    const item = cart.find(i => i.id === id);
    if (!item) return;
    const menu = MenuData.MENU.find(m => m.id === id);
    const newQty = item.qty + delta;
    if (newQty <= 0) { removeItem(id); return; }
    if (newQty > menu.stock) { Toast.warning('Stok tidak mencukupi!'); return; }
    item.qty = newQty;
    State.set({ cart });
    Storage.saveCart(cart);
  }

  function clearCart() {
    State.set({ cart: [], voucher: null });
    Storage.saveCart([]);
  }

  function getSubtotal() {
    return State.get().cart.reduce((s, i) => s + i.price * i.qty, 0);
  }

  function getTax() { return Math.round(getSubtotal() * 0.10); }
  function getServiceFee() { return 5000; }

  function getDiscount() {
    const { voucher } = State.get();
    if (!voucher) return 0;
    const sub = getSubtotal();
    if (voucher.type === 'percent') return Math.round(sub * voucher.discount);
    return Math.min(voucher.discount, sub);
  }

  function getTotal() {
    return getSubtotal() + getTax() + getServiceFee() - getDiscount();
  }

  function getItemCount() {
    return State.get().cart.reduce((s, i) => s + i.qty, 0);
  }

  function applyVoucher(code) {
    const v = MenuData.VOUCHERS[code.toUpperCase()];
    if (!v) { Toast.error('Kode voucher tidak valid'); return false; }
    State.set({ voucher: { ...v, code } });
    Toast.success(`Voucher "${v.label}" berhasil digunakan!`);
    return true;
  }

  function removeVoucher() {
    State.set({ voucher: null });
    Toast.info('Voucher dihapus');
  }

  return { addItem, removeItem, updateQty, clearCart, getSubtotal, getTax, getServiceFee, getDiscount, getTotal, getItemCount, applyVoucher, removeVoucher };
})();

/* ============================================================
   9. BUSINESS LOGIC — AUTH
   ============================================================ */
const AuthLogic = (() => {
  function register(name, email, password) {
    const users = Storage.loadUsers();
    if (users.find(u => u.email === email)) return { ok: false, msg: 'Email sudah terdaftar' };
    const user = { id: Utils.generateId(), name, email, password, avatar: '👤', joinDate: Date.now() };
    users.push(user);
    Storage.saveUsers(users);
    const safeUser = { ...user }; delete safeUser.password;
    State.set({ currentUser: safeUser });
    Storage.saveUser(safeUser);
    return { ok: true, user: safeUser };
  }

  function login(email, password) {
    const users = Storage.loadUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user) return { ok: false, msg: 'Email atau password salah' };
    const safeUser = { ...user }; delete safeUser.password;
    State.set({ currentUser: safeUser });
    Storage.saveUser(safeUser);
    return { ok: true, user: safeUser };
  }

  function logout() {
    CartLogic.clearCart();
    State.set({ currentUser: null, orders: [], cart: [] });
    Storage.removeUser();
    Storage.removeCart();
    Toast.success('Berhasil logout!');
    Router.navigate('home');
  }

  function updateProfile(data) {
    const users = Storage.loadUsers();
    const idx = users.findIndex(u => u.id === State.get().currentUser.id);
    if (idx === -1) return;
    users[idx] = { ...users[idx], ...data };
    Storage.saveUsers(users);
    const safeUser = { ...users[idx] }; delete safeUser.password;
    State.set({ currentUser: safeUser });
    Storage.saveUser(safeUser);
  }

  function isLoggedIn() { return !!State.get().currentUser; }

  return { register, login, logout, updateProfile, isLoggedIn };
})();

/* ============================================================
   10. BUSINESS LOGIC — ORDERS
   ============================================================ */
const OrderLogic = (() => {
  function placeOrder(deliveryInfo, paymentMethod) {
    const orderId = Utils.generateId();
    const now = Date.now();
    const order = {
      id: orderId,
      items: [...State.get().cart],
      subtotal: CartLogic.getSubtotal(),
      tax: CartLogic.getTax(),
      serviceFee: CartLogic.getServiceFee(),
      discount: CartLogic.getDiscount(),
      total: CartLogic.getTotal(),
      voucher: State.get().voucher,
      deliveryInfo,
      paymentMethod,
      status: 'pending',
      createdAt: now,
      updatedAt: now,
    };

    const orders = [...State.get().orders, order];
    State.set({ orders });
    Storage.saveOrders(orders);

    // Simulate auto status update
    setTimeout(() => updateOrderStatus(orderId, 'processing'), 5000);
    setTimeout(() => updateOrderStatus(orderId, 'completed'), 15000);

    CartLogic.clearCart();
    return order;
  }

  function updateOrderStatus(orderId, status) {
    const orders = Storage.loadOrders();
    const order = orders.find(o => o.id === orderId);
    if (order) {
      order.status = status;
      order.updatedAt = Date.now();
      Storage.saveOrders(orders);
      State.set({ orders });
      if (status === 'processing') Toast.info('🔥 Pesanan sedang dimasak!');
      if (status === 'completed') Toast.success('✅ Pesanan selesai!');
    }
  }

  function getOrders() { return State.get().orders; }

  return { placeOrder, getOrders };
})();

/* ============================================================
   11. ROUTER
   ============================================================ */
const Router = (() => {
  const pages = ['home', 'menu', 'login', 'register', 'checkout', 'success', 'orders', 'profile'];

  function navigate(page, data = {}) {
    if (!pages.includes(page)) page = 'home';

    // Auth guard
    if (['checkout'].includes(page) && !AuthLogic.isLoggedIn()) {
      Toast.warning('Silakan login terlebih dahulu');
      navigate('login');
      return;
    }
    // Redirect if logged in
    if (['login','register'].includes(page) && AuthLogic.isLoggedIn()) {
      navigate('home');
      return;
    }

    State.set({ currentPage: page, ...data });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    renderPage(page);
    updateNavActive(page);
  }

  function renderPage(page) {
    const app = document.getElementById('app');
    const renderers = {
      home:     Pages.renderHome,
      menu:     Pages.renderMenu,
      login:    Pages.renderLogin,
      register: Pages.renderRegister,
      checkout: Pages.renderCheckout,
      success:  Pages.renderSuccess,
      orders:   Pages.renderOrders,
      profile:  Pages.renderProfile,
    };
    if (renderers[page]) renderers[page]();
    else app.innerHTML = '<div class="empty-state"><p>Halaman tidak ditemukan</p></div>';
  }

  function updateNavActive(page) {
    document.querySelectorAll('[data-nav]').forEach(el => {
      el.classList.toggle('active', el.dataset.nav === page);
    });
  }

  return { navigate };
})();

/* ============================================================
   12. UI COMPONENTS
   ============================================================ */
const Components = (() => {
  // Render cart item HTML
  function cartItemHTML(item) {
    return `
      <div class="cart-item" data-id="${item.id}">
        <div class="cart-item-img">${item.emoji}</div>
        <div class="cart-item-info">
          <div class="cart-item-name">${Utils.escapeHtml(item.name)}</div>
          <div class="cart-item-price">${Utils.formatRupiah(item.price * item.qty)}</div>
        </div>
        <div class="cart-item-controls">
          <button class="qty-btn" data-action="dec" data-id="${item.id}">−</button>
          <span class="qty-display">${item.qty}</span>
          <button class="qty-btn" data-action="inc" data-id="${item.id}">+</button>
          <button class="cart-remove" data-action="remove" data-id="${item.id}" title="Hapus">✕</button>
        </div>
      </div>`;
  }

  // Cart summary HTML
  function cartSummaryHTML(withBtn = true) {
    const sub = CartLogic.getSubtotal();
    const tax = CartLogic.getTax();
    const fee = CartLogic.getServiceFee();
    const disc = CartLogic.getDiscount();
    const total = CartLogic.getTotal();
    const { voucher } = State.get();
    return `
      <div class="cart-summary">
        <div class="cart-summary-row"><span>Subtotal</span><span>${Utils.formatRupiah(sub)}</span></div>
        <div class="cart-summary-row"><span>Pajak 10%</span><span>${Utils.formatRupiah(tax)}</span></div>
        <div class="cart-summary-row"><span>Biaya layanan</span><span>${Utils.formatRupiah(fee)}</span></div>
        ${disc > 0 ? `<div class="cart-summary-row"><span>Diskon (${voucher?.label})</span><span class="accent">-${Utils.formatRupiah(disc)}</span></div>` : ''}
        <div class="cart-summary-row total"><span>Total</span><span>${Utils.formatRupiah(total)}</span></div>
      </div>
      ${withBtn ? `<button class="btn btn-primary btn-full" style="margin-top:1rem" data-nav="checkout">Checkout →</button>` : ''}`;
  }

  // Cart empty state
  function cartEmptyHTML() {
    return `<div class="cart-empty"><div class="cart-empty-icon">🛒</div><p>Keranjang masih kosong</p></div>`;
  }

  // Menu card HTML
  function menuCardHTML(item, idx) {
    const delay = (idx % 12) * 0.04;
    return `
      <div class="menu-card ${item.stock === 0 ? 'out-of-stock' : ''}" data-id="${item.id}" style="animation-delay:${delay}s">
        <div class="menu-card-image">
          <div class="menu-card-badges">
            ${item.isPopular ? '<span class="badge badge-accent">🔥 Popular</span>' : ''}
            ${item.stock <= 3 && item.stock > 0 ? '<span class="badge badge-warning">⚡ Sisa sedikit</span>' : ''}
          </div>
          <span style="position:relative;z-index:1">${item.emoji}</span>
        </div>
        <div class="menu-card-body">
          <div class="menu-card-cat">${item.category}</div>
          <div class="menu-card-name">${Utils.escapeHtml(item.name)}</div>
          <div class="menu-card-desc">${Utils.escapeHtml(item.description)}</div>
          <div class="menu-card-footer">
            <div>
              <div class="menu-card-price">${Utils.formatRupiah(item.price)}</div>
              <div class="menu-card-rating">${Utils.stars(item.rating)}</div>
            </div>
            <button class="add-btn" data-id="${item.id}" ${item.stock === 0 ? 'disabled' : ''} title="Tambah ke keranjang">+</button>
          </div>
        </div>
      </div>`;
  }

  // Skeleton cards
  function skeletonGrid(count = 6) {
    return Array.from({length: count}, () => `
      <div class="menu-card">
        <div class="skeleton" style="height:160px;border-radius:0"></div>
        <div class="menu-card-body">
          <div class="skeleton" style="height:12px;width:60%;margin-bottom:.5rem"></div>
          <div class="skeleton" style="height:18px;width:80%;margin-bottom:.5rem"></div>
          <div class="skeleton" style="height:12px;width:100%;margin-bottom:.25rem"></div>
          <div class="skeleton" style="height:12px;width:80%;margin-bottom:1rem"></div>
          <div style="display:flex;justify-content:space-between;align-items:center">
            <div class="skeleton" style="height:24px;width:100px"></div>
            <div class="skeleton" style="height:36px;width:36px;border-radius:50%"></div>
          </div>
        </div>
      </div>`).join('');
  }

  // Order status badge
  function statusBadge(status) {
    const map = { pending: 'badge-warning', processing: 'badge-info', completed: 'badge-success' };
    const label = { pending: '⏳ Pending', processing: '🔥 Diproses', completed: '✅ Selesai' };
    return `<span class="badge ${map[status] || 'badge-info'}">${label[status] || status}</span>`;
  }

  return { cartItemHTML, cartSummaryHTML, cartEmptyHTML, menuCardHTML, skeletonGrid, statusBadge };
})();

/* ============================================================
   13. CART UI
   ============================================================ */
const CartUI = (() => {
  function updateBadge() {
    const count = CartLogic.getItemCount();
    const badge = document.getElementById('cart-badge');
    if (!badge) return;
    if (count > 0) {
      badge.hidden = false;
      badge.textContent = count;
    } else {
      badge.hidden = true;
    }
  }

  function renderMiniCart() {
    const cart = State.get().cart;
    const itemsEl = document.getElementById('mini-cart-items');
    const footerEl = document.getElementById('mini-cart-footer');
    if (!itemsEl || !footerEl) return;

    if (cart.length === 0) {
      itemsEl.innerHTML = Components.cartEmptyHTML();
      footerEl.innerHTML = '';
    } else {
      itemsEl.innerHTML = cart.map(Components.cartItemHTML).join('');
      footerEl.innerHTML = Components.cartSummaryHTML(true);
    }
    bindCartEvents(itemsEl);
    bindCartEvents(footerEl);
  }

  function renderBottomCart() {
    const cart = State.get().cart;
    const itemsEl = document.getElementById('bottom-cart-items');
    const footerEl = document.getElementById('bottom-cart-footer');
    if (!itemsEl || !footerEl) return;

    if (cart.length === 0) {
      itemsEl.innerHTML = Components.cartEmptyHTML();
      footerEl.innerHTML = '';
    } else {
      itemsEl.innerHTML = cart.map(Components.cartItemHTML).join('');
      footerEl.innerHTML = Components.cartSummaryHTML(true);
    }
    bindCartEvents(itemsEl);
    bindCartEvents(footerEl);
  }

  function bindCartEvents(container) {
    if (!container) return;
    container.querySelectorAll('[data-action]').forEach(el => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = parseInt(el.dataset.id);
        const action = el.dataset.action;
        if (action === 'inc') CartLogic.updateQty(id, 1);
        else if (action === 'dec') CartLogic.updateQty(id, -1);
        else if (action === 'remove') { CartLogic.removeItem(id); Toast.info('Item dihapus'); }
        updateAll();
      });
    });
    // Checkout button
    container.querySelectorAll('[data-nav="checkout"]').forEach(el => {
      el.addEventListener('click', () => {
        closeMiniCart();
        closeBottomCart();
        Router.navigate('checkout');
      });
    });
  }

  function openMiniCart() {
    const mini = document.getElementById('mini-cart');
    if (!mini) return;
    State.set({ miniCartOpen: true });
    mini.classList.remove('hidden');
    renderMiniCart();
  }

  function closeMiniCart() {
    const mini = document.getElementById('mini-cart');
    if (!mini) return;
    State.set({ miniCartOpen: false });
    mini.classList.add('hidden');
  }

  function openBottomCart() {
    const cart = document.getElementById('bottom-cart');
    const overlay = document.getElementById('bottom-sheet-overlay');
    State.set({ bottomCartOpen: true });
    cart.classList.remove('hidden');
    overlay.classList.remove('hidden');
    renderBottomCart();
  }

  function closeBottomCart() {
    const cart = document.getElementById('bottom-cart');
    const overlay = document.getElementById('bottom-sheet-overlay');
    State.set({ bottomCartOpen: false });
    cart.classList.add('hidden');
    overlay.classList.add('hidden');
  }

  function updateAll() {
    updateBadge();
    const s = State.get();
    if (s.miniCartOpen) renderMiniCart();
    if (s.bottomCartOpen) renderBottomCart();
    // Update cart page if open
    if (s.currentPage === 'checkout') Pages.renderCheckout();
  }

  return { updateBadge, renderMiniCart, renderBottomCart, openMiniCart, closeMiniCart, openBottomCart, closeBottomCart, updateAll };
})();

/* ============================================================
   14. PAGES
   ============================================================ */
const Pages = (() => {
  const app = () => document.getElementById('app');

  /* ---- HOME ---- */
  function renderHome() {
    const topMenu = MenuData.MENU.filter(m => m.isPopular).slice(0, 8);
    const track = [...topMenu, ...topMenu].map(m => `
      <div class="food-card-mini">
        <div class="food-card-mini-emoji">${m.emoji}</div>
        <div class="food-card-mini-name">${m.name}</div>
        <div class="food-card-mini-price">${Utils.formatRupiah(m.price)}</div>
      </div>`).join('');

    const features = [
      { icon: '⚡', title: 'Pengiriman Cepat', desc: 'Antar dalam 30 menit atau kami ganti. Panas dan fresh tiba di meja Anda.' },
      { icon: '🍽️', title: 'Menu Premium', desc: 'Diseleksi dari restoran terbaik dengan standar bahan baku kualitas tertinggi.' },
      { icon: '🔒', title: 'Pembayaran Aman', desc: 'Transaksi terenkripsi. Berbagai metode pembayaran tersedia untuk kenyamanan Anda.' },
      { icon: '⭐', title: 'Rating Real-time', desc: 'Review autentik dari pelanggan nyata. Pilih yang terbaik dengan percaya diri.' },
      { icon: '🎁', title: 'Voucher & Promo', desc: 'Hemat lebih dengan program voucher eksklusif dan promo member spesial.' },
      { icon: '📱', title: 'Pesan Mudah', desc: 'Antarmuka yang intuitif. Pesan makanan favorit hanya dalam hitungan detik.' },
    ];

    const user = State.get().currentUser;
    const ctaHTML = user
      ? `<button class="btn btn-primary btn-lg" data-nav="menu">Pesan Sekarang 🍽️</button>`
      : `<button class="btn btn-primary btn-lg" data-nav="menu">Mulai Pesan</button>
         <button class="btn btn-ghost btn-lg" data-nav="register">Daftar Gratis</button>`;

    app().innerHTML = `
      <div class="landing-page">
        <!-- HERO -->
        <section class="hero">
          <div class="hero-bg"></div>
          <div class="hero-particles" id="particles"></div>
          <div class="hero-content">
            <div class="hero-tag">🌙 Premium Food Delivery Jakarta</div>
            <h1>Nikmati Kuliner <em>Terbaik</em> Sampai di Pintu Anda</h1>
            <p class="hero-sub">Dari ramen tonkotsu premium hingga omakase sushi — ratusan menu restoran pilihan, diantar dalam 30 menit.</p>
            <div class="hero-cta">${ctaHTML}</div>
            <div class="hero-stats">
              <div class="stat-item"><div class="stat-value">200+</div><div class="stat-label">Menu</div></div>
              <div class="stat-item"><div class="stat-value">50K+</div><div class="stat-label">Pelanggan</div></div>
              <div class="stat-item"><div class="stat-value">4.9</div><div class="stat-label">Rating</div></div>
            </div>
          </div>
        </section>

        <!-- FOOD STRIP -->
        <div class="food-strip">
          <div class="food-track">${track}</div>
        </div>
        <div class="food-strip" style="margin-top:-1rem">
          <div class="food-track food-track-2">${track}</div>
        </div>

        <!-- FEATURES -->
        <section class="features-section">
          <div class="container">
            <div class="section-label">Kenapa NightBite?</div>
            <h2 class="section-title">Pengalaman Makan yang <span class="text-accent">Berbeda</span></h2>
            <p class="section-sub">Kami tidak hanya mengantar makanan. Kami menghadirkan pengalaman kuliner premium langsung ke hadapan Anda.</p>
            <div class="features-grid">
              ${features.map(f => `
                <div class="feature-card">
                  <div class="feature-icon">${f.icon}</div>
                  <div class="feature-title">${f.title}</div>
                  <p class="feature-desc">${f.desc}</p>
                </div>`).join('')}
            </div>
          </div>
        </section>
      </div>`;

    // Spawn particles
    spawnParticles();
    bindNavLinks(app());
  }

  function spawnParticles() {
    const container = document.getElementById('particles');
    if (!container) return;
    for (let i = 0; i < 20; i++) {
      const p = document.createElement('div');
      p.className = 'particle';
      p.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100+100}%;animation-duration:${Math.random()*10+8}s;animation-delay:${Math.random()*8}s;width:${Math.random()*4+1}px;height:${Math.random()*4+1}px`;
      container.appendChild(p);
    }
  }

  /* ---- MENU ---- */
  function renderMenu() {
    const cats = MenuData.CATEGORIES;
    const catCounts = {};
    cats.forEach(c => {
      catCounts[c] = c === 'Semua' ? MenuData.MENU.length : MenuData.MENU.filter(m => m.category === c).length;
    });

    app().innerHTML = `
      <div class="menu-page">
        <div class="container">
          <!-- Desktop Sidebar -->
          <aside class="menu-sidebar">
            <div class="category-list">
              <h4>Kategori</h4>
              ${cats.map(c => `
                <button class="category-btn ${State.get().selectedCategory === c ? 'active' : ''}" data-cat="${c}">
                  ${c === 'Semua' ? '🍽️' : ''}${c} <span class="category-count">${catCounts[c]}</span>
                </button>`).join('')}
            </div>
          </aside>

          <!-- Main Content -->
          <div class="menu-main">
            <div class="menu-header">
              <h2>Menu Kami</h2>
              <p class="text-muted">Pilih dari ${MenuData.MENU.length} menu premium pilihan</p>
              
              <!-- Mobile categories -->
              <div class="category-scroll">
                <div class="category-pills">
                  ${cats.map(c => `<button class="category-pill ${State.get().selectedCategory === c ? 'active' : ''}" data-cat="${c}">${c}</button>`).join('')}
                </div>
              </div>

              <div class="menu-controls">
                <div class="search-box">
                  <span class="search-icon">🔍</span>
                  <input type="text" id="search-input" placeholder="Cari makanan..." value="${Utils.escapeHtml(State.get().searchQuery)}" autocomplete="off" />
                </div>
                <select class="sort-select" id="sort-select">
                  <option value="default" ${State.get().sortBy==='default'?'selected':''}>Urutkan</option>
                  <option value="price-asc" ${State.get().sortBy==='price-asc'?'selected':''}>Harga: Terendah</option>
                  <option value="price-desc" ${State.get().sortBy==='price-desc'?'selected':''}>Harga: Tertinggi</option>
                  <option value="rating" ${State.get().sortBy==='rating'?'selected':''}>Rating Tertinggi</option>
                  <option value="popular" ${State.get().sortBy==='popular'?'selected':''}>Terpopuler</option>
                </select>
              </div>
            </div>

            <div id="menu-grid" class="menu-grid">${Components.skeletonGrid()}</div>
          </div>
        </div>
      </div>`;

    // Bind events
    const searchInput = document.getElementById('search-input');
    const sortSelect = document.getElementById('sort-select');

    const debouncedSearch = Utils.debounce((val) => {
      State.set({ searchQuery: val });
      renderMenuGrid();
    }, 300);

    searchInput.addEventListener('input', e => debouncedSearch(e.target.value));
    sortSelect.addEventListener('change', e => { State.set({ sortBy: e.target.value }); renderMenuGrid(); });

    document.querySelectorAll('[data-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        State.set({ selectedCategory: btn.dataset.cat });
        document.querySelectorAll('[data-cat]').forEach(b => b.classList.toggle('active', b.dataset.cat === btn.dataset.cat));
        renderMenuGrid();
      });
    });

    // Simulate load delay
    setTimeout(() => renderMenuGrid(), 600);
  }

  function getFilteredMenu() {
    let { selectedCategory, searchQuery, sortBy } = State.get();
    let menu = [...MenuData.MENU];
    if (selectedCategory !== 'Semua') menu = menu.filter(m => m.category === selectedCategory);
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      menu = menu.filter(m => m.name.toLowerCase().includes(q) || m.category.toLowerCase().includes(q) || m.description.toLowerCase().includes(q));
    }
    if (sortBy === 'price-asc') menu.sort((a,b) => a.price - b.price);
    else if (sortBy === 'price-desc') menu.sort((a,b) => b.price - a.price);
    else if (sortBy === 'rating') menu.sort((a,b) => b.rating - a.rating);
    else if (sortBy === 'popular') menu.sort((a,b) => (b.isPopular ? 1 : 0) - (a.isPopular ? 1 : 0));
    return menu;
  }

  function renderMenuGrid() {
    const grid = document.getElementById('menu-grid');
    if (!grid) return;
    const menu = getFilteredMenu();
    if (menu.length === 0) {
      grid.innerHTML = `<div class="menu-empty"><div class="menu-empty-icon">🔍</div><h3>Menu tidak ditemukan</h3><p>Coba kata kunci atau kategori lain</p></div>`;
      return;
    }
    grid.innerHTML = menu.map((item, i) => Components.menuCardHTML(item, i)).join('');

    // Bind menu card events
    grid.querySelectorAll('.menu-card').forEach(card => {
      // Click for detail
      card.addEventListener('click', (e) => {
        if (e.target.closest('.add-btn')) return;
        const item = MenuData.MENU.find(m => m.id === parseInt(card.dataset.id));
        if (item) openMenuDetail(item);
      });
    });

    grid.querySelectorAll('.add-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const item = MenuData.MENU.find(m => m.id === parseInt(btn.dataset.id));
        if (!item) return;
        const added = CartLogic.addItem(item, 1);
        if (added) {
          Toast.success(`${item.emoji} ${item.name} ditambahkan!`);
          CartUI.updateAll();
          // Micro animation
          btn.style.transform = 'scale(1.4) rotate(180deg)';
          setTimeout(() => { btn.style.transform = ''; }, 300);
        }
      });
    });
  }

  function openMenuDetail(item) {
    const menu = MenuData.MENU.find(m => m.id === item.id);
    let qty = 1;

    const renderModal = () => `
      <div class="menu-detail">
        <div class="menu-detail-img">
          ${item.isPopular ? '<span class="badge badge-accent" style="position:absolute;top:1rem;left:1rem;z-index:2">🔥 Popular</span>' : ''}
          <span style="position:relative;z-index:1;font-size:5rem">${item.emoji}</span>
          <button class="modal-close" data-modal-close style="position:absolute;top:1rem;right:1rem;z-index:2">✕</button>
        </div>
        <div class="menu-detail-body">
          <div style="font-size:.75rem;text-transform:uppercase;letter-spacing:.08em;color:var(--c-text-muted);font-weight:700">${item.category}</div>
          <h3 style="margin:.25rem 0">${Utils.escapeHtml(item.name)}</h3>
          <div class="menu-detail-meta">
            <span class="meta-item">⭐ ${item.rating}</span>
            <span class="meta-item">📦 Stok: ${item.stock}</span>
            <span class="meta-item" style="color:var(--c-accent);font-weight:700">${Utils.formatRupiah(item.price)}</span>
          </div>
          <p class="menu-detail-desc">${Utils.escapeHtml(item.description)}</p>
          <div class="qty-control">
            <label>Jumlah:</label>
            <div class="qty-stepper">
              <button class="qty-btn" id="modal-dec">−</button>
              <span class="qty-display" id="modal-qty">${qty}</span>
              <button class="qty-btn" id="modal-inc">+</button>
            </div>
          </div>
          <button class="btn btn-primary btn-full btn-lg" id="modal-add-cart" ${item.stock === 0 ? 'disabled' : ''}>
            ${item.stock === 0 ? 'Stok Habis' : `Tambah ke Keranjang — ${Utils.formatRupiah(item.price * qty)}`}
          </button>
        </div>
      </div>`;

    Modal.open(renderModal());

    // Bind qty controls
    const updateModalTotal = () => {
      document.getElementById('modal-qty').textContent = qty;
      const btn = document.getElementById('modal-add-cart');
      if (btn && item.stock > 0) btn.textContent = `Tambah ke Keranjang — ${Utils.formatRupiah(item.price * qty)}`;
    };

    document.getElementById('modal-inc')?.addEventListener('click', () => { if (qty < menu.stock) { qty++; updateModalTotal(); } else Toast.warning('Melebihi stok!'); });
    document.getElementById('modal-dec')?.addEventListener('click', () => { if (qty > 1) { qty--; updateModalTotal(); } });
    document.getElementById('modal-add-cart')?.addEventListener('click', () => {
      const added = CartLogic.addItem(item, qty);
      if (added) {
        Toast.success(`${item.emoji} ${item.name} ×${qty} ditambahkan!`);
        CartUI.updateAll();
        Modal.close();
      }
    });
  }

  /* ---- LOGIN ---- */
  function renderLogin() {
    app().innerHTML = `
      <div class="auth-page">
        <div class="auth-card">
          <div class="auth-header">
            <div class="auth-logo">🌙</div>
            <h2>Selamat Datang</h2>
            <p>Login untuk memesan makanan favorit Anda</p>
          </div>
          <form class="auth-form" id="login-form" novalidate>
            <div class="input-group" id="grp-email">
              <label for="email">Email</label>
              <div class="input-wrapper">
                <span class="input-icon">📧</span>
                <input class="input-field" type="email" id="email" placeholder="nama@email.com" autocomplete="email" />
              </div>
              <span class="field-error" id="err-email">Format email tidak valid</span>
            </div>
            <div class="input-group" id="grp-pass">
              <label for="password">Password</label>
              <div class="input-wrapper">
                <span class="input-icon">🔑</span>
                <input class="input-field" type="password" id="password" placeholder="Min. 6 karakter" autocomplete="current-password" />
                <button type="button" class="password-toggle" id="pass-toggle">👁️</button>
              </div>
              <span class="field-error" id="err-pass">Password minimal 6 karakter</span>
            </div>
            <button type="submit" class="btn btn-primary btn-full btn-lg" id="login-btn">Masuk</button>
          </form>
          <p class="auth-switch">Belum punya akun? <a href="#" data-nav="register">Daftar sekarang</a></p>
        </div>
      </div>`;

    bindAuthForm('login');
    bindNavLinks(app());
  }

  /* ---- REGISTER ---- */
  function renderRegister() {
    app().innerHTML = `
      <div class="auth-page">
        <div class="auth-card">
          <div class="auth-header">
            <div class="auth-logo">🌙</div>
            <h2>Buat Akun Baru</h2>
            <p>Bergabung dan nikmati kuliner premium</p>
          </div>
          <form class="auth-form" id="register-form" novalidate>
            <div class="input-group" id="grp-name">
              <label for="name">Nama Lengkap</label>
              <div class="input-wrapper">
                <span class="input-icon">👤</span>
                <input class="input-field" type="text" id="name" placeholder="Nama lengkap Anda" autocomplete="name" />
              </div>
              <span class="field-error" id="err-name">Nama minimal 2 karakter</span>
            </div>
            <div class="input-group" id="grp-email">
              <label for="email">Email</label>
              <div class="input-wrapper">
                <span class="input-icon">📧</span>
                <input class="input-field" type="email" id="email" placeholder="nama@email.com" autocomplete="email" />
              </div>
              <span class="field-error" id="err-email">Format email tidak valid</span>
            </div>
            <div class="input-group" id="grp-pass">
              <label for="password">Password</label>
              <div class="input-wrapper">
                <span class="input-icon">🔑</span>
                <input class="input-field" type="password" id="password" placeholder="Min. 6 karakter" autocomplete="new-password" />
                <button type="button" class="password-toggle" id="pass-toggle">👁️</button>
              </div>
              <div class="strength-bar"><div class="strength-fill" id="strength-fill"></div></div>
              <span class="field-error" id="err-pass">Password minimal 6 karakter</span>
            </div>
            <button type="submit" class="btn btn-primary btn-full btn-lg" id="register-btn">Daftar Gratis</button>
          </form>
          <p class="auth-switch">Sudah punya akun? <a href="#" data-nav="login">Login</a></p>
        </div>
      </div>`;

    bindAuthForm('register');
    bindNavLinks(app());

    // Password strength
    document.getElementById('password')?.addEventListener('input', e => {
      const pass = e.target.value;
      const strength = getPasswordStrength(pass);
      const fill = document.getElementById('strength-fill');
      if (!fill) return;
      const colors = ['', '#ef4444', '#f97316', '#eab308', '#22c55e'];
      const widths = ['0%', '25%', '50%', '75%', '100%'];
      fill.style.width = widths[strength];
      fill.style.background = colors[strength];
    });
  }

  function getPasswordStrength(pass) {
    let s = 0;
    if (pass.length >= 6) s++;
    if (pass.length >= 10) s++;
    if (/[A-Z]/.test(pass)) s++;
    if (/[0-9!@#$%]/.test(pass)) s++;
    return Math.min(s, 4);
  }

  function bindAuthForm(type) {
    const form = document.getElementById(`${type}-form`);
    if (!form) return;

    // Password toggle
    document.getElementById('pass-toggle')?.addEventListener('click', () => {
      const passInput = document.getElementById('password');
      passInput.type = passInput.type === 'password' ? 'text' : 'password';
    });

    // Real-time validation
    form.addEventListener('input', (e) => {
      const id = e.target.id;
      if (id === 'email') validateField('email', Utils.validateEmail(e.target.value), 'grp-email');
      if (id === 'password') validateField('password', e.target.value.length >= 6, 'grp-pass');
      if (id === 'name') validateField('name', e.target.value.trim().length >= 2, 'grp-name');
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      let valid = true;

      if (type === 'register') {
        const name = document.getElementById('name').value.trim();
        if (!name || name.length < 2) { validateField('name', false, 'grp-name'); valid = false; }
      }
      const email = document.getElementById('email').value.trim();
      const pass = document.getElementById('password').value;
      if (!Utils.validateEmail(email)) { validateField('email', false, 'grp-email'); valid = false; }
      if (pass.length < 6) { validateField('password', false, 'grp-pass'); valid = false; }
      if (!valid) return;

      Loader.show();
      await Utils.simulateDelay(900);
      Loader.hide();

      let result;
      if (type === 'login') {
        result = AuthLogic.login(email, pass);
      } else {
        const name = document.getElementById('name').value.trim();
        result = AuthLogic.register(name, email, pass);
      }

      if (result.ok) {
        Toast.success(type === 'login' ? `Selamat datang, ${result.user.name}! 🎉` : 'Akun berhasil dibuat! 🎉');
        // Load orders for this user
        const orders = Storage.loadOrders().filter(o => true); // all orders
        State.set({ orders });
        updateAuthUI();
        Router.navigate('menu');
      } else {
        Toast.error(result.msg);
      }
    });
  }

  function validateField(field, isValid, groupId) {
    const group = document.getElementById(groupId);
    if (!group) return;
    group.classList.toggle('has-error', !isValid);
    const input = group.querySelector('.input-field');
    if (input) { input.classList.toggle('error', !isValid); input.classList.toggle('valid', isValid); }
  }

  /* ---- CHECKOUT ---- */
  function renderCheckout() {
    const cart = State.get().cart;
    if (cart.length === 0) { Router.navigate('menu'); Toast.warning('Keranjang masih kosong'); return; }

    const step = State.get().currentStep || 1;

    app().innerHTML = `
      <div class="checkout-page">
        <div class="container">
          <h2 style="margin-bottom:var(--sp-xl)">Checkout</h2>

          <!-- Progress -->
          <div class="checkout-progress">
            ${[1,2,3].map((s,i) => `
              <div class="progress-step ${step >= s ? 'active' : ''}">
                <div class="step-circle ${step > s ? 'done' : step === s ? 'active' : ''}">${step > s ? '✓' : s}</div>
                <span class="step-label">${['Pengiriman','Review','Pembayaran'][i]}</span>
              </div>
              ${i < 2 ? `<div class="progress-line ${step > s ? 'done' : ''}"></div>` : ''}`).join('')}
          </div>

          <div class="checkout-layout">
            <!-- Main -->
            <div class="checkout-main" id="checkout-step-content"></div>

            <!-- Sidebar: Order Summary -->
            <div class="checkout-sidebar">
              <div class="order-summary-card">
                <h3>Ringkasan Pesanan</h3>
                ${cart.map(item => `
                  <div class="order-item-mini">
                    <div class="order-item-mini-emoji">${item.emoji}</div>
                    <div class="order-item-mini-name">${Utils.escapeHtml(item.name)} ×${item.qty}</div>
                    <div class="order-item-mini-price">${Utils.formatRupiah(item.price * item.qty)}</div>
                  </div>`).join('')}
                <div class="divider"></div>
                
                <!-- Voucher -->
                <div class="voucher-section">
                  <label>Kode Voucher</label>
                  ${State.get().voucher
                    ? `<div class="voucher-applied"><span>🎉 ${State.get().voucher.label}</span><button class="voucher-remove" id="remove-voucher">Hapus</button></div>`
                    : `<div class="voucher-box">
                        <input class="input-field" type="text" id="voucher-input" placeholder="Masukkan kode..." style="border-radius:var(--r-full)">
                        <button class="btn btn-ghost btn-sm" id="apply-voucher" style="flex-shrink:0">Pakai</button>
                       </div>`}
                </div>

                ${Components.cartSummaryHTML(false)}
              </div>
            </div>
          </div>
        </div>
      </div>`;

    renderCheckoutStep(step);

    // Voucher logic
    document.getElementById('apply-voucher')?.addEventListener('click', () => {
      const code = document.getElementById('voucher-input')?.value.trim();
      if (code) { CartLogic.applyVoucher(code); renderCheckout(); }
    });
    document.getElementById('remove-voucher')?.addEventListener('click', () => { CartLogic.removeVoucher(); renderCheckout(); });
    document.getElementById('voucher-input')?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') { const code = e.target.value.trim(); if (code) { CartLogic.applyVoucher(code); renderCheckout(); } }
    });
  }

  function renderCheckoutStep(step) {
    const container = document.getElementById('checkout-step-content');
    if (!container) return;
    const data = State.get().checkoutData;

    if (step === 1) {
      container.innerHTML = `
        <div class="checkout-section">
          <h3>📍 Informasi Pengiriman</h3>
          <div class="auth-form" id="delivery-form">
            <div class="form-row">
              <div class="input-group" id="grp-fname">
                <label>Nama Depan</label>
                <input class="input-field" id="fname" type="text" value="${Utils.escapeHtml(data.fname||'')}" placeholder="Nama depan" />
                <span class="field-error">Wajib diisi</span>
              </div>
              <div class="input-group" id="grp-lname">
                <label>Nama Belakang</label>
                <input class="input-field" id="lname" type="text" value="${Utils.escapeHtml(data.lname||'')}" placeholder="Nama belakang" />
                <span class="field-error">Wajib diisi</span>
              </div>
            </div>
            <div class="input-group" id="grp-phone">
              <label>Nomor Telepon</label>
              <input class="input-field" id="phone" type="tel" value="${Utils.escapeHtml(data.phone||'')}" placeholder="08xxxxxxxxx" />
              <span class="field-error">Nomor telepon tidak valid</span>
            </div>
            <div class="input-group" id="grp-address">
              <label>Alamat Lengkap</label>
              <input class="input-field" id="address" type="text" value="${Utils.escapeHtml(data.address||'')}" placeholder="Jl. Sudirman No. 1" />
              <span class="field-error">Alamat wajib diisi</span>
            </div>
            <div class="form-row">
              <div class="input-group" id="grp-city">
                <label>Kota</label>
                <input class="input-field" id="city" value="${Utils.escapeHtml(data.city||'')}" placeholder="Jakarta Selatan" />
                <span class="field-error">Wajib diisi</span>
              </div>
              <div class="input-group" id="grp-zip">
                <label>Kode Pos</label>
                <input class="input-field" id="zip" type="text" value="${Utils.escapeHtml(data.zip||'')}" placeholder="12190" />
                <span class="field-error">Wajib diisi</span>
              </div>
            </div>
            <div class="input-group">
              <label>Catatan (Opsional)</label>
              <input class="input-field" id="notes" type="text" value="${Utils.escapeHtml(data.notes||'')}" placeholder="Contoh: Hubungi saat tiba, paket rapuh, dll." />
            </div>
          </div>
          <div class="checkout-nav">
            <button class="btn btn-ghost" data-nav="menu">← Kembali</button>
            <button class="btn btn-primary" id="next-step-1">Lanjut: Review →</button>
          </div>
        </div>`;

      bindNavLinks(container);
      document.getElementById('next-step-1')?.addEventListener('click', () => {
        const fields = [
          { id: 'fname', grp: 'grp-fname', valid: v => v.trim().length >= 1 },
          { id: 'lname', grp: 'grp-lname', valid: v => v.trim().length >= 1 },
          { id: 'phone', grp: 'grp-phone', valid: v => /^[0-9+\-\s]{8,15}$/.test(v.trim()) },
          { id: 'address', grp: 'grp-address', valid: v => v.trim().length >= 5 },
          { id: 'city', grp: 'grp-city', valid: v => v.trim().length >= 2 },
          { id: 'zip', grp: 'grp-zip', valid: v => v.trim().length >= 4 },
        ];
        let ok = true;
        const cd = {};
        fields.forEach(f => {
          const el = document.getElementById(f.id);
          const val = el?.value || '';
          const isValid = f.valid(val);
          document.getElementById(f.grp)?.classList.toggle('has-error', !isValid);
          if (!isValid) ok = false;
          else cd[f.id] = val.trim();
        });
        cd.notes = document.getElementById('notes')?.value || '';
        if (ok) { State.set({ checkoutData: { ...State.get().checkoutData, ...cd }, currentStep: 2 }); renderCheckout(); }
      });
    }

    else if (step === 2) {
      const cart = State.get().cart;
      container.innerHTML = `
        <div class="checkout-section">
          <h3>🧾 Review Pesanan</h3>
          ${cart.map(item => `
            <div class="cart-item" style="margin-bottom:var(--sp-sm)">
              <div class="cart-item-img">${item.emoji}</div>
              <div class="cart-item-info">
                <div class="cart-item-name">${Utils.escapeHtml(item.name)}</div>
                <div class="cart-item-price">×${item.qty} — ${Utils.formatRupiah(item.price * item.qty)}</div>
              </div>
            </div>`).join('')}
        </div>
        <div class="checkout-section">
          <h3>📍 Alamat Pengiriman</h3>
          <div style="font-size:.9rem;line-height:1.8;color:var(--c-text-secondary)">
            <strong style="color:var(--c-text-primary)">${Utils.escapeHtml(data.fname)} ${Utils.escapeHtml(data.lname)}</strong><br>
            ${Utils.escapeHtml(data.address)}<br>
            ${Utils.escapeHtml(data.city)}, ${Utils.escapeHtml(data.zip)}<br>
            📞 ${Utils.escapeHtml(data.phone)}
            ${data.notes ? `<br>📝 ${Utils.escapeHtml(data.notes)}` : ''}
          </div>
        </div>
        <div class="checkout-nav">
          <button class="btn btn-ghost" id="back-step-1">← Edit Alamat</button>
          <button class="btn btn-primary" id="next-step-2">Pilih Pembayaran →</button>
        </div>`;

      document.getElementById('back-step-1')?.addEventListener('click', () => { State.set({ currentStep: 1 }); renderCheckout(); });
      document.getElementById('next-step-2')?.addEventListener('click', () => { State.set({ currentStep: 3 }); renderCheckout(); });
    }

    else if (step === 3) {
      container.innerHTML = `
        <div class="checkout-section">
          <h3>💳 Metode Pembayaran</h3>
          <div class="payment-methods" id="payment-methods">
            ${[
              { id: 'cash',     icon: '💵', label: 'Bayar Tunai', desc: 'Bayar saat pesanan tiba' },
              { id: 'ewallet',  icon: '📱', label: 'E-Wallet', desc: 'GoPay, OVO, DANA, ShopeePay' },
              { id: 'transfer', icon: '🏦', label: 'Transfer Bank', desc: 'BCA, Mandiri, BNI, BRI' },
            ].map(m => `
              <label class="payment-method ${State.get().paymentMethod === m.id ? 'selected' : ''}" data-pay="${m.id}">
                <input type="radio" name="payment" value="${m.id}" ${State.get().paymentMethod === m.id ? 'checked' : ''} />
                <span class="payment-icon">${m.icon}</span>
                <div class="payment-info"><h4>${m.label}</h4><p>${m.desc}</p></div>
                <div class="payment-check">${State.get().paymentMethod === m.id ? '✓' : ''}</div>
              </label>`).join('')}
          </div>
          <div id="transfer-details"></div>
          <div id="countdown-area"></div>
        </div>
        <div class="checkout-nav">
          <button class="btn btn-ghost" id="back-step-2">← Kembali</button>
          <button class="btn btn-primary btn-lg" id="pay-btn">
            Bayar ${Utils.formatRupiah(CartLogic.getTotal())} →
          </button>
        </div>`;

      document.getElementById('back-step-2')?.addEventListener('click', () => { State.set({ currentStep: 2 }); renderCheckout(); });

      // Payment method selection
      document.querySelectorAll('.payment-method').forEach(label => {
        label.addEventListener('click', () => {
          const pay = label.dataset.pay;
          State.set({ paymentMethod: pay });
          document.querySelectorAll('.payment-method').forEach(l => {
            l.classList.toggle('selected', l.dataset.pay === pay);
            l.querySelector('.payment-check').textContent = l.dataset.pay === pay ? '✓' : '';
          });
          if (pay === 'transfer') renderTransferInfo();
          else document.getElementById('transfer-details').innerHTML = '';
        });
      });

      if (State.get().paymentMethod === 'transfer') renderTransferInfo();

      document.getElementById('pay-btn')?.addEventListener('click', async () => {
        if (!State.get().paymentMethod) { Toast.warning('Pilih metode pembayaran'); return; }
        Loader.show();
        await Utils.simulateDelay(1500);
        Loader.hide();
        const order = OrderLogic.placeOrder(State.get().checkoutData, State.get().paymentMethod);
        if (State.get().countdownInterval) { clearInterval(State.get().countdownInterval); State.set({ countdownInterval: null }); }
        State.set({ currentStep: 1, paymentMethod: null, checkoutData: {} });
        CartUI.updateAll();
        Router.navigate('success', { successOrder: order });
      });
    }
  }

  function renderTransferInfo() {
    const container = document.getElementById('transfer-details');
    if (!container) return;
    container.innerHTML = `
      <div class="transfer-info">
        <h4>Transfer ke rekening:</h4>
        ${[
          { name: 'BCA', no: '8880 1234 5678', atas: 'NightBite Indonesia' },
          { name: 'Mandiri', no: '1230 0099 8877', atas: 'NightBite Indonesia' },
        ].map(b => `
          <div class="bank-item">
            <div>
              <div class="bank-name">Bank ${b.name}</div>
              <div style="font-size:.75rem;color:var(--c-text-muted)">a.n. ${b.atas}</div>
            </div>
            <div>
              <div class="bank-number">${b.no}</div>
              <button class="copy-btn" data-num="${b.no}">Salin</button>
            </div>
          </div>`).join('')}
        <div style="margin-top:var(--sp-sm);font-size:.8rem;color:var(--c-text-muted)">Jumlah: <strong style="color:var(--c-accent)">${Utils.formatRupiah(CartLogic.getTotal())}</strong></div>
      </div>`;

    // Countdown
    const countdownArea = document.getElementById('countdown-area');
    if (countdownArea) {
      let remaining = 5 * 60;
      const updateTimer = () => {
        const m = Math.floor(remaining / 60).toString().padStart(2, '0');
        const s = (remaining % 60).toString().padStart(2, '0');
        countdownArea.innerHTML = `
          <div class="countdown-box">
            <div class="countdown-label">⏳ Selesaikan pembayaran dalam</div>
            <div class="countdown-timer">${m}:${s}</div>
          </div>`;
      };
      updateTimer();
      if (State.get().countdownInterval) clearInterval(State.get().countdownInterval);
      const interval = setInterval(() => {
        remaining--;
        if (remaining <= 0) { clearInterval(interval); countdownArea.innerHTML = `<div class="countdown-box"><div class="countdown-timer" style="color:var(--c-error)">EXPIRED</div></div>`; Toast.error('Waktu pembayaran habis'); }
        else updateTimer();
      }, 1000);
      State.set({ countdownInterval: interval });
    }

    // Copy buttons
    container.querySelectorAll('.copy-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        navigator.clipboard?.writeText(btn.dataset.num.replace(/\s/g, ''));
        Toast.success('Nomor rekening disalin!');
        btn.textContent = '✓';
        setTimeout(() => { btn.textContent = 'Salin'; }, 2000);
      });
    });
  }

  /* ---- SUCCESS ---- */
  function renderSuccess() {
    const order = State.get().successOrder;
    if (!order) { Router.navigate('home'); return; }

    const trackSteps = [
      { label: 'Pesanan dikonfirmasi', done: true, time: Utils.formatDate(order.createdAt) },
      { label: 'Pesanan sedang dimasak', done: order.status === 'processing' || order.status === 'completed', time: 'Estimasi 15 menit' },
      { label: 'Pesanan dikirim', done: order.status === 'completed', time: 'Estimasi 30 menit' },
      { label: 'Pesanan diterima', done: order.status === 'completed', time: '' },
    ];

    app().innerHTML = `
      <div class="success-page">
        <div class="success-card">
          <div class="success-icon">🎉</div>
          <h2>Pesanan Berhasil!</h2>
          <p>Terima kasih telah memesan. Makanan Anda sedang kami siapkan.</p>
          <div class="order-id-box">Order ID: ${order.id}</div>
          <div class="order-tracking">
            ${trackSteps.map(t => `
              <div class="track-item">
                <div class="track-dot ${t.done ? 'done' : ''}"></div>
                <div class="track-text" style="color:${t.done ? 'var(--c-text-primary)':'var(--c-text-muted)'}">${t.label}</div>
                ${t.time ? `<div class="track-time">${t.time}</div>` : ''}
              </div>`).join('')}
          </div>
          <div style="display:flex;gap:var(--sp-sm);flex-wrap:wrap">
            <button class="btn btn-primary" data-nav="orders">Lihat Pesanan</button>
            <button class="btn btn-ghost" data-nav="menu">Pesan Lagi</button>
          </div>
        </div>
      </div>`;

    bindNavLinks(app());
  }

  /* ---- ORDERS ---- */
  function renderOrders() {
    if (!AuthLogic.isLoggedIn()) { Router.navigate('login'); return; }
    const orders = [...(State.get().orders)].reverse();

    app().innerHTML = `
      <div class="orders-page">
        <div class="container">
          <h2>Riwayat Pesanan</h2>
          ${orders.length === 0
            ? `<div class="empty-state"><div class="empty-state-icon">📋</div><h3>Belum ada pesanan</h3><p>Yuk, mulai pesan makanan favoritmu!</p><button class="btn btn-primary" data-nav="menu">Lihat Menu</button></div>`
            : orders.map(o => `
                <div class="order-card" style="animation-delay:${orders.indexOf(o)*0.05}s">
                  <div class="order-card-header">
                    <div>
                      <div class="order-id">${o.id}</div>
                      <div class="order-date">${Utils.formatDate(o.createdAt)}</div>
                    </div>
                    ${Components.statusBadge(o.status)}
                  </div>
                  <div class="order-card-items">
                    ${o.items.map(i => `<span class="order-item-chip">${i.emoji} ${Utils.escapeHtml(i.name)} ×${i.qty}</span>`).join('')}
                  </div>
                  <div class="order-card-footer">
                    <div>
                      <div style="font-size:.78rem;color:var(--c-text-muted)">${o.paymentMethod === 'cash' ? '💵 Tunai' : o.paymentMethod === 'ewallet' ? '📱 E-Wallet' : '🏦 Transfer'}</div>
                      <div class="order-total">${Utils.formatRupiah(o.total)}</div>
                    </div>
                    <button class="btn btn-ghost btn-sm" data-order-detail="${o.id}">Detail</button>
                  </div>
                </div>`).join('')}
        </div>
      </div>`;

    bindNavLinks(app());

    document.querySelectorAll('[data-order-detail]').forEach(btn => {
      btn.addEventListener('click', () => {
        const order = orders.find(o => o.id === btn.dataset.orderDetail);
        if (!order) return;
        Modal.open(`
          <div class="modal-header">
            <h3>Detail Pesanan</h3>
            <button class="modal-close" data-modal-close>✕</button>
          </div>
          <div class="modal-body">
            <div style="font-family:monospace;font-size:.85rem;color:var(--c-accent);margin-bottom:var(--sp-md)">${order.id}</div>
            <div style="margin-bottom:var(--sp-md)">${Components.statusBadge(order.status)}</div>
            <div class="divider"></div>
            ${order.items.map(i => `
              <div class="order-item-mini" style="margin-bottom:var(--sp-sm)">
                <div class="order-item-mini-emoji">${i.emoji}</div>
                <div class="order-item-mini-name">${Utils.escapeHtml(i.name)} ×${i.qty}</div>
                <div class="order-item-mini-price">${Utils.formatRupiah(i.price*i.qty)}</div>
              </div>`).join('')}
            <div class="divider"></div>
            <div class="cart-summary">
              <div class="cart-summary-row"><span>Subtotal</span><span>${Utils.formatRupiah(order.subtotal)}</span></div>
              <div class="cart-summary-row"><span>Pajak</span><span>${Utils.formatRupiah(order.tax)}</span></div>
              <div class="cart-summary-row"><span>Biaya layanan</span><span>${Utils.formatRupiah(order.serviceFee)}</span></div>
              ${order.discount > 0 ? `<div class="cart-summary-row"><span>Diskon</span><span style="color:var(--c-success)">-${Utils.formatRupiah(order.discount)}</span></div>` : ''}
              <div class="cart-summary-row total"><span>Total</span><span>${Utils.formatRupiah(order.total)}</span></div>
            </div>
            <div class="divider"></div>
            <div style="font-size:.875rem;color:var(--c-text-secondary)">
              <strong style="color:var(--c-text-primary)">Alamat:</strong><br>
              ${Utils.escapeHtml(order.deliveryInfo?.fname||'')} ${Utils.escapeHtml(order.deliveryInfo?.lname||'')}<br>
              ${Utils.escapeHtml(order.deliveryInfo?.address||'')}, ${Utils.escapeHtml(order.deliveryInfo?.city||'')}
            </div>
          </div>`);
      });
    });
  }

  /* ---- PROFILE ---- */
  function renderProfile() {
    if (!AuthLogic.isLoggedIn()) { Router.navigate('login'); return; }
    const user = State.get().currentUser;

    app().innerHTML = `
      <div class="profile-page">
        <div class="container" style="max-width:680px">
          <!-- Header -->
          <div class="profile-header">
            <div class="profile-avatar">👤</div>
            <div>
              <div class="profile-name">${Utils.escapeHtml(user.name)}</div>
              <div class="profile-email">${Utils.escapeHtml(user.email)}</div>
              <div style="font-size:.75rem;color:var(--c-text-muted);margin-top:.25rem">Member sejak ${Utils.formatDate(user.joinDate)}</div>
            </div>
          </div>

          <!-- Edit Profile -->
          <div class="profile-card">
            <h3>Edit Profil</h3>
            <div class="profile-form">
              <div class="input-group">
                <label>Nama Lengkap</label>
                <input class="input-field" id="pf-name" type="text" value="${Utils.escapeHtml(user.name)}" />
              </div>
              <div class="input-group">
                <label>Email</label>
                <input class="input-field" id="pf-email" type="email" value="${Utils.escapeHtml(user.email)}" />
              </div>
              <div class="input-group">
                <label>Nomor Telepon</label>
                <input class="input-field" id="pf-phone" type="tel" value="${Utils.escapeHtml(user.phone||'')}" placeholder="08xxxxxxxxx" />
              </div>
              <button class="btn btn-primary" id="save-profile">Simpan Perubahan</button>
            </div>
          </div>

          <!-- Menu items -->
          <div class="profile-card">
            <h3>Akun</h3>
            <div class="profile-menu-item" data-nav="orders">
              <div class="profile-menu-icon">📋</div>
              <span class="profile-menu-label">Riwayat Pesanan</span>
              <span class="profile-menu-arrow">›</span>
            </div>
            <div class="profile-menu-item" id="logout-btn">
              <div class="profile-menu-icon" style="background:rgba(239,68,68,.15)">🚪</div>
              <span class="profile-menu-label" style="color:var(--c-error)">Logout</span>
              <span class="profile-menu-arrow">›</span>
            </div>
          </div>
        </div>
      </div>`;

    bindNavLinks(app());

    document.getElementById('save-profile')?.addEventListener('click', async () => {
      const name = document.getElementById('pf-name').value.trim();
      const email = document.getElementById('pf-email').value.trim();
      const phone = document.getElementById('pf-phone').value.trim();
      if (!name || name.length < 2) { Toast.error('Nama minimal 2 karakter'); return; }
      if (!Utils.validateEmail(email)) { Toast.error('Format email tidak valid'); return; }
      Loader.show();
      await Utils.simulateDelay(700);
      Loader.hide();
      AuthLogic.updateProfile({ name, email, phone });
      Toast.success('Profil berhasil diperbarui!');
      renderProfile();
    });

    document.getElementById('logout-btn')?.addEventListener('click', () => {
      Modal.open(`
        <div class="modal-header"><h3>Konfirmasi Logout</h3><button class="modal-close" data-modal-close>✕</button></div>
        <div class="modal-body"><p style="color:var(--c-text-secondary)">Apakah Anda yakin ingin keluar dari akun ini?</p></div>
        <div class="modal-footer">
          <button class="btn btn-ghost" data-modal-close>Batal</button>
          <button class="btn btn-danger" id="confirm-logout">Ya, Logout</button>
        </div>`);
      setTimeout(() => {
        document.getElementById('confirm-logout')?.addEventListener('click', () => { Modal.close(); AuthLogic.logout(); });
      }, 0);
    });
  }

  // Helper: bind data-nav links
  function bindNavLinks(container) {
    if (!container) return;
    container.querySelectorAll('[data-nav]').forEach(el => {
      el.addEventListener('click', (e) => { e.preventDefault(); Router.navigate(el.dataset.nav); });
    });
  }

  return { renderHome, renderMenu, renderLogin, renderRegister, renderCheckout, renderSuccess, renderOrders, renderProfile };
})();

/* ============================================================
   15. AUTH UI UPDATE
   ============================================================ */
function updateAuthUI() {
  const user = State.get().currentUser;
  const authActions = document.getElementById('auth-actions');
  if (!authActions) return;
  if (user) {
    authActions.innerHTML = `
      <div class="btn btn-ghost btn-sm" data-nav="profile" style="cursor:pointer">
        👤 ${Utils.escapeHtml(user.name.split(' ')[0])}
      </div>`;
    authActions.querySelectorAll('[data-nav]').forEach(el => el.addEventListener('click', (e) => { e.preventDefault(); Router.navigate(el.dataset.nav); }));
  } else {
    authActions.innerHTML = `
      <button class="btn btn-ghost btn-sm" data-nav="login">Login</button>
      <button class="btn btn-primary btn-sm" data-nav="register">Daftar</button>`;
    authActions.querySelectorAll('[data-nav]').forEach(el => el.addEventListener('click', () => Router.navigate(el.dataset.nav)));
  }
}

/* ============================================================
   16. GLOBAL EVENT BINDINGS
   ============================================================ */
function bindGlobalEvents() {
  // Header nav links
  document.querySelectorAll('.nav-link[data-nav]').forEach(el => {
    el.addEventListener('click', (e) => { e.preventDefault(); Router.navigate(el.dataset.nav); });
  });
  document.querySelectorAll('.logo[data-nav]').forEach(el => {
    el.addEventListener('click', (e) => { e.preventDefault(); Router.navigate(el.dataset.nav); });
  });

  // Mobile bottom nav
  document.querySelectorAll('.bottom-nav-item[data-nav]').forEach(btn => {
    btn.addEventListener('click', () => Router.navigate(btn.dataset.nav));
  });

  // Cart buttons
  const cartBtn = document.getElementById('cart-btn');
  cartBtn?.addEventListener('click', () => {
    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      const s = State.get();
      s.bottomCartOpen ? CartUI.closeBottomCart() : CartUI.openBottomCart();
    } else {
      const s = State.get();
      s.miniCartOpen ? CartUI.closeMiniCart() : CartUI.openMiniCart();
    }
  });

  document.getElementById('mini-cart-close')?.addEventListener('click', CartUI.closeMiniCart);
  document.getElementById('bottom-cart-close')?.addEventListener('click', CartUI.closeBottomCart);
  document.getElementById('bottom-sheet-overlay')?.addEventListener('click', CartUI.closeBottomCart);

  // Dark mode toggle
  document.getElementById('dark-toggle')?.addEventListener('click', () => {
    const html = document.documentElement;
    const current = html.dataset.theme;
    const next = current === 'dark' ? 'light' : 'dark';
    html.dataset.theme = next;
    State.set({ theme: next });
    Storage.saveTheme(next);
  });

  // Close mini cart on outside click
  document.addEventListener('click', (e) => {
    const mini = document.getElementById('mini-cart');
    const cartBtn = document.getElementById('cart-btn');
    if (mini && !mini.classList.contains('hidden')) {
      if (!mini.contains(e.target) && e.target !== cartBtn && !cartBtn?.contains(e.target)) {
        CartUI.closeMiniCart();
      }
    }
  });
}

/* ============================================================
   17. APP INIT
   ============================================================ */
function init() {
  // Load persisted state
  const user = Storage.loadUser();
  const cart = Storage.loadCart();
  const orders = Storage.loadOrders();
  const theme = Storage.loadTheme();

  State.set({ currentUser: user, cart, orders, theme });
  document.documentElement.dataset.theme = theme;

  // Init UI
  CartUI.updateBadge();
  updateAuthUI();
  bindGlobalEvents();

  // State subscription: auto-update badge
  State.subscribe((state) => {
    CartUI.updateBadge();
    // Sync bottom nav active state
    document.querySelectorAll('.bottom-nav-item').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.nav === state.currentPage);
    });
    document.querySelectorAll('.nav-link').forEach(el => {
      el.classList.toggle('active', el.dataset.nav === state.currentPage);
    });
  });

  // Initial page render
  Router.navigate('home');
}

// Boot
document.addEventListener('DOMContentLoaded', init);
