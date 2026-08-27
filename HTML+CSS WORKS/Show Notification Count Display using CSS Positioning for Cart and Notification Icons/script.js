let cartCount = 3;
let bellCount = 2;

const cartBadge = document.getElementById('cartBadge');
const bellBadge = document.getElementById('bellBadge');
const cartWrapper = document.getElementById('cartWrapper');
const bellWrapper = document.getElementById('bellWrapper');
const cartDropdown = document.getElementById('cartDropdown');
const bellDropdown = document.getElementById('bellDropdown');

// Updates UI numbers and hides badge if counter is zero
function updateBadges() {
  cartBadge.textContent = cartCount;
  cartBadge.classList.toggle('hidden', cartCount <= 0);

  bellBadge.textContent = bellCount;
  bellBadge.classList.toggle('hidden', bellCount <= 0);
}

// Dropdown click handlers
bellWrapper.addEventListener('click', (e) => {
  e.stopPropagation();
  cartDropdown.classList.remove('active');
  bellDropdown.classList.toggle('active');
});

cartWrapper.addEventListener('click', (e) => {
  e.stopPropagation();
  bellDropdown.classList.remove('active');
  cartDropdown.classList.toggle('active');
});

window.addEventListener('click', () => {
  bellDropdown.classList.remove('active');
  cartDropdown.classList.remove('active');
});

// Counter button controls
document.getElementById('addCartBtn').addEventListener('click', () => {
  cartCount++;
  updateBadges();
});

document.getElementById('removeCartBtn').addEventListener('click', () => {
  if (cartCount > 0) cartCount--;
  updateBadges();
});

document.getElementById('addNotifBtn').addEventListener('click', () => {
  bellCount++;
  updateBadges();
});

document.getElementById('removeNotifBtn').addEventListener('click', () => {
  if (bellCount > 0) bellCount--;
  updateBadges();
});

// Clear buttons inside dropdowns
document.getElementById('clearNotifs').addEventListener('click', (e) => {
  e.stopPropagation();
  bellCount = 0;
  document.getElementById('notifList').innerHTML = '<li style="color:#999;">No new notifications</li>';
  updateBadges();
});

document.getElementById('clearCart').addEventListener('click', (e) => {
  e.stopPropagation();
  cartCount = 0;
  document.getElementById('cartList').innerHTML = '<li style="color:#999;">Cart is empty</li>';
  updateBadges();
});

updateBadges();