let allProducts = [];
let favorites = JSON.parse(localStorage.getItem('quickshop_favs')) || [];
let cart = JSON.parse(localStorage.getItem('quickshop_cart')) || [];
let activeCategory = 'all';

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const itemCountDisplay = document.getElementById('itemCountDisplay');
const searchInput = document.getElementById('searchInput');
const categoryButtons = document.querySelectorAll('.filter-btn');

const favToggleBtn = document.getElementById('favToggleBtn');
const favCountBadge = document.getElementById('favCount');
const favDrawerOverlay = document.getElementById('favDrawerOverlay');
const closeFavDrawer = document.getElementById('closeFavDrawer');
const favItemsList = document.getElementById('favItemsList');

const cartToggleBtn = document.getElementById('cartToggleBtn');
const cartCountBadge = document.getElementById('cartCount');
const cartDrawerOverlay = document.getElementById('cartDrawerOverlay');
const closeCartDrawer = document.getElementById('closeCartDrawer');
const cartItemsList = document.getElementById('cartItemsList');
const cartTotalPrice = document.getElementById('cartTotalPrice');

// Fetch Products from API (with reliable fallback)
async function fetchProducts() {
  try {
    const res = await fetch('https://fakestoreapi.com/products');
    allProducts = await res.json();
  } catch (error) {
    allProducts = [
      { id: 1, title: 'Fjallraven - Foldsack No. 1 Backpack', price: 109.95, category: "men's clothing", image: 'https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg', rating: { rate: 3.9, count: 120 } },
      { id: 2, title: 'Mens Casual Premium Slim Fit T-Shirts', price: 22.3, category: "men's clothing", image: 'https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg', rating: { rate: 4.1, count: 259 } },
      { id: 3, title: 'John Hardy Women\'s Legends Naga Gold & Silver Dragon', price: 695, category: 'jewelery', image: 'https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg', rating: { rate: 4.6, count: 400 } },
      { id: 4, title: 'WD 2TB Elements Portable External Hard Drive', price: 64, category: 'electronics', image: 'https://fakestoreapi.com/img/61IBBVJvSDL._AC_SY879_.jpg', rating: { rate: 3.3, count: 203 } },
      { id: 5, title: 'SanDisk SSD PLUS 1TB Internal SSD', price: 109, category: 'electronics', image: 'https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_.jpg', rating: { rate: 2.9, count: 470 } },
      { id: 6, title: 'BIYLACLESEN Women\'s 3-in-1 Snowboard Jacket', price: 56.99, category: "women's clothing", image: 'https://fakestoreapi.com/img/51Y5NI-I5jL._AC_UX679_.jpg', rating: { rate: 2.6, count: 235 } }
    ];
  }
  renderProducts();
  updateBadges();
}

// Render Products Grid
function renderProducts() {
  const searchTerm = searchInput.value.toLowerCase().trim();

  const filtered = allProducts.filter((product) => {
    const matchesCat = activeCategory === 'all' || product.category.toLowerCase() === activeCategory.toLowerCase();
    const matchesSearch = product.title.toLowerCase().includes(searchTerm);
    return matchesCat && matchesSearch;
  });

  itemCountDisplay.textContent = `Showing ${filtered.length} products`;

  if (filtered.length === 0) {
    productsGrid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px;color:#64748b;">No products found matching your search.</div>`;
    return;
  }

  productsGrid.innerHTML = filtered.map((product) => {
    const isFav = favorites.some((fav) => fav.id === product.id);
    return `
      <article class="product-card">
        <div class="img-container">
          <img src="${product.image}" alt="${product.title}">
          <button class="fav-btn ${isFav ? 'is-fav' : ''}" onclick="toggleFavorite(${product.id})">
            <i class="${isFav ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
          </button>
        </div>
        <div class="card-details">
          <span class="item-cat">${product.category}</span>
          <h4 class="item-title" title="${product.title}">${product.title}</h4>
          <div class="item-rating">
            <i class="fa-solid fa-star"></i>
            <span>${product.rating ? product.rating.rate : '4.5'} (${product.rating ? product.rating.count : '50+'})</span>
          </div>
          <div class="card-bottom">
            <span class="item-price">$${Number(product.price).toFixed(2)}</span>
            <button class="btn-add-cart" onclick="addToCart(${product.id})">
              <i class="fa-solid fa-cart-plus"></i> Add
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// Favorites Functionality
window.toggleFavorite = function(productId) {
  const product = allProducts.find((p) => p.id === productId);
  const existsIndex = favorites.findIndex((fav) => fav.id === productId);

  if (existsIndex > -1) {
    favorites.splice(existsIndex, 1);
  } else if (product) {
    favorites.push(product);
  }

  localStorage.setItem('quickshop_favs', JSON.stringify(favorites));
  updateBadges();
  renderProducts();
  renderFavoritesDrawer();
};

function renderFavoritesDrawer() {
  if (favorites.length === 0) {
    favItemsList.innerHTML = `<p class="empty-msg">No favorites added yet.</p>`;
    return;
  }

  favItemsList.innerHTML = favorites.map((item) => `
    <div class="drawer-item">
      <img src="${item.image}" alt="${item.title}">
      <div class="drawer-item-info">
        <h5 class="drawer-item-title">${item.title}</h5>
        <span class="drawer-item-price">$${Number(item.price).toFixed(2)}</span>
      </div>
      <button class="remove-item-btn" onclick="toggleFavorite(${item.id})">
        <i class="fa-solid fa-trash"></i>
      </button>
    </div>
  `).join('');
}

// Cart Functionality
window.addToCart = function(productId) {
  const product = allProducts.find((p) => p.id === productId);
  if (product) {
    cart.push(product);
    localStorage.setItem('quickshop_cart', JSON.stringify(cart));
    updateBadges();
    renderCartDrawer();
  }
};

window.removeFromCart = function(index) {
  cart.splice(index, 1);
  localStorage.setItem('quickshop_cart', JSON.stringify(cart));
  updateBadges();
  renderCartDrawer();
};

function renderCartDrawer() {
  if (cart.length === 0) {
    cartItemsList.innerHTML = `<p class="empty-msg">Your cart is currently empty.</p>`;
    cartTotalPrice.textContent = '$0.00';
    return;
  }

  let total = 0;
  cartItemsList.innerHTML = cart.map((item, index) => {
    total += Number(item.price);
    return `
      <div class="drawer-item">
        <img src="${item.image}" alt="${item.title}">
        <div class="drawer-item-info">
          <h5 class="drawer-item-title">${item.title}</h5>
          <span class="drawer-item-price">$${Number(item.price).toFixed(2)}</span>
        </div>
        <button class="remove-item-btn" onclick="removeFromCart(${index})">
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>
    `;
  }).join('');

  cartTotalPrice.textContent = `$${total.toFixed(2)}`;
}

// Badges Updater
function updateBadges() {
  favCountBadge.textContent = favorites.length;
  cartCountBadge.textContent = cart.length;
}

// Filter and Search Events
categoryButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    categoryButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeCategory = btn.getAttribute('data-category');
    renderProducts();
  });
});

searchInput.addEventListener('input', renderProducts);

// Drawer Events
favToggleBtn.addEventListener('click', () => {
  renderFavoritesDrawer();
  favDrawerOverlay.classList.add('active');
});

closeFavDrawer.addEventListener('click', () => favDrawerOverlay.classList.remove('active'));
favDrawerOverlay.addEventListener('click', (e) => {
  if (e.target === favDrawerOverlay) favDrawerOverlay.classList.remove('active');
});

cartToggleBtn.addEventListener('click', () => {
  renderCartDrawer();
  cartDrawerOverlay.classList.add('active');
});

closeCartDrawer.addEventListener('click', () => cartDrawerOverlay.classList.remove('active'));
cartDrawerOverlay.addEventListener('click', (e) => {
  if (e.target === cartDrawerOverlay) cartDrawerOverlay.classList.remove('active');
});

document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (cart.length === 0) return alert('Your cart is empty!');
  alert('Order placed successfully!');
  cart = [];
  localStorage.setItem('quickshop_cart', JSON.stringify(cart));
  updateBadges();
  renderCartDrawer();
  cartDrawerOverlay.classList.remove('active');
});

// Initialization
fetchProducts();