let cart = [];

function showGiftCards() {
  document.getElementById('main-content').style.display = 'none';
  document.getElementById('gift-page').style.display = 'block';
  document.getElementById('gift-cards-tab').classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showMain() {
  document.getElementById('gift-page').style.display = 'none';
  document.getElementById('main-content').style.display = 'block';
  document.getElementById('gift-cards-tab').classList.remove('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function selectAmt(btn) {
  const siblings = btn.closest('.gc-amounts').querySelectorAll('.gc-amt-btn');
  siblings.forEach(b => b.classList.remove('selected'));
  btn.classList.add('selected');
}

function addGiftCard(btn) {
  const body = btn.closest('.gc-body');
  const amountsEl = body.querySelector('.gc-amounts');
  const selected = amountsEl.querySelector('.gc-amt-btn.selected');
  if (!selected) {
    amountsEl.style.outline = '2px solid #c40000';
    amountsEl.style.borderRadius = '3px';
    setTimeout(() => { amountsEl.style.outline = ''; }, 1500);
    return;
  }
  const name = amountsEl.dataset.name;
  const price = parseFloat(selected.textContent.replace('$', ''));
  addToCart(`🎁 ${name} ($${price})`, price);
}

function addToCart(name, price) {
  const existing = cart.find(i => i.name === name);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name, price, qty: 1 });
  }
  renderCart();
  document.getElementById('cart-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function removeFromCart(index) {
  cart.splice(index, 1);
  renderCart();
}

function renderCart() {
  const container = document.getElementById('cart-items');
  const totalEl = document.getElementById('cart-total');
  const countEl = document.getElementById('cart-count');
  const subtotalEl = document.getElementById('cart-subtotal');
  const itemCountEl = document.getElementById('item-count');
  const pluralEl = document.getElementById('item-plural');

  if (cart.length === 0) {
    container.innerHTML = '<p style="font-size:14px;color:#555;padding:10px 0">Your cart is empty.</p>';
    totalEl.style.display = 'none';
    countEl.textContent = '0';
    return;
  }

  let total = 0;
  let totalQty = 0;
  container.innerHTML = cart.map((item, i) => {
    total += item.price * item.qty;
    totalQty += item.qty;
    return `
      <div class="cart-item">
        <div class="cart-item-info">
          <div class="cart-item-title">${item.name}</div>
          <div class="cart-item-stock">In Stock</div>
          <div class="cart-item-price">$${(item.price * item.qty).toFixed(2)}</div>
          <div class="cart-item-actions">
            <span>Qty: ${item.qty} ▾</span>
            <span onclick="removeFromCart(${i})">Delete</span>
            <span>Save for later</span>
          </div>
        </div>
      </div>`;
  }).join('');

  totalEl.style.display = 'block';
  countEl.textContent = totalQty;
  subtotalEl.textContent = '$' + total.toFixed(2);
  itemCountEl.textContent = totalQty;
  pluralEl.textContent = totalQty === 1 ? '' : 's';
}

function listProduct() {
  const nameEl = document.getElementById('pname');
  const priceEl = document.getElementById('pprice');
  const imgUrl = document.getElementById('pimg').value.trim();
  const desc = document.getElementById('pdesc').value.trim();
  const name = nameEl.value.trim();
  const price = parseFloat(priceEl.value.trim());

  let valid = true;
  [nameEl, priceEl].forEach(el => { el.style.borderColor = '#a6a6a6'; el.style.boxShadow = ''; });

  if (!name) {
    nameEl.style.borderColor = '#c40000';
    nameEl.style.boxShadow = '0 0 3px 2px rgba(196,0,0,.3)';
    nameEl.focus();
    valid = false;
  }
  if (!priceEl.value.trim() || isNaN(price) || price <= 0) {
    priceEl.style.borderColor = '#c40000';
    priceEl.style.boxShadow = '0 0 3px 2px rgba(196,0,0,.3)';
    if (valid) priceEl.focus();
    valid = false;
  }
  if (!valid) return;

  const grid = document.getElementById('products-grid');
  const div = document.createElement('div');
  div.className = 'product';
  div.innerHTML = `
    <span class="product-badge">New</span>
    <img src="${imgUrl || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=80'}" alt="${name}" />
    <div class="product-title">${name}</div>
    ${desc ? `<div class="product-title" style="color:#565959">${desc}</div>` : ''}
    <div class="product-stars">★★★★★ (0)</div>
    <div class="product-price">$${price.toFixed(2)}</div>
    <button class="add-btn" onclick="addToCart('${name.replace(/'/g,"\\'")}', ${price})">Add to cart</button>
  `;
  grid.appendChild(div);
  div.scrollIntoView({ behavior: 'smooth', block: 'center' });

  document.getElementById('pname').value = '';
  document.getElementById('pprice').value = '';
  document.getElementById('pimg').value = '';
  document.getElementById('pdesc').value = '';
}

/* ── CHECKOUT ── */

const pages = ['main-content', 'gift-page', 'checkout-shipping', 'checkout-review', 'checkout-confirm'];

function showOnly(id) {
  // hide main-content and gift-page
  document.getElementById('main-content').style.display = 'none';
  document.getElementById('gift-page').style.display = 'none';
  // hide all checkout pages
  document.querySelectorAll('.checkout-page').forEach(el => el.classList.remove('active'));
  // show target
  const target = document.getElementById(id);
  if (target.classList.contains('checkout-page')) {
    target.classList.add('active');
  } else {
    target.style.display = 'block';
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showCart() {
  document.getElementById('main-content').style.display = 'block';
  document.getElementById('gift-page').style.display = 'none';
  document.querySelectorAll('.checkout-page').forEach(el => el.classList.remove('active'));
  document.getElementById('gift-cards-tab').classList.remove('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  setTimeout(() => {
    document.getElementById('cart-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

function showCheckout() {
  if (cart.length === 0) return;
  showOnly('checkout-shipping');
}

function goToShipping() {
  showOnly('checkout-shipping');
}

function goToReview() {
  // validate required fields
  const fields = [
    { id: 's-fname', label: 'First name' },
    { id: 's-lname', label: 'Last name' },
    { id: 's-addr',  label: 'Street address' },
    { id: 's-city',  label: 'City' },
    { id: 's-zip',   label: 'ZIP code' },
  ];
  let valid = true;
  fields.forEach(f => {
    const el = document.getElementById(f.id);
    el.style.borderColor = '#a6a6a6';
    el.style.boxShadow = '';
    if (!el.value.trim()) {
      el.style.borderColor = '#c40000';
      el.style.boxShadow = '0 0 3px 2px rgba(196,0,0,.3)';
      if (valid) el.focus();
      valid = false;
    }
  });
  if (!valid) return;

  // build address display
  const fname   = document.getElementById('s-fname').value.trim();
  const lname   = document.getElementById('s-lname').value.trim();
  const addr    = document.getElementById('s-addr').value.trim();
  const addr2   = document.getElementById('s-addr2').value.trim();
  const city    = document.getElementById('s-city').value.trim();
  const zip     = document.getElementById('s-zip').value.trim();
  const country = document.getElementById('s-country').value.trim();
  const phone   = document.getElementById('s-phone').value.trim();

  document.getElementById('review-address').innerHTML =
    `<strong>${fname} ${lname}</strong><br>
     ${addr}${addr2 ? ', ' + addr2 : ''}<br>
     ${city}, ${zip}<br>
     ${country}
     ${phone ? '<br>' + phone : ''}`;

  // build order summary
  let total = 0;
  document.getElementById('review-items').innerHTML = cart.map(item => {
    const line = item.price * item.qty;
    total += line;
    return `<div class="checkout-summary-item">
      <span>${item.name} × ${item.qty}</span>
      <span>$${line.toFixed(2)}</span>
    </div>`;
  }).join('');
  document.getElementById('review-total').textContent = '$' + total.toFixed(2);

  showOnly('checkout-review');
}

function placeOrder() {
  const orderNum = 'AMZ-' + Date.now().toString().slice(-8);
  const fname = document.getElementById('s-fname').value.trim();
  const lname = document.getElementById('s-lname').value.trim();
  const city  = document.getElementById('s-city').value.trim();

  document.getElementById('confirm-order-num').textContent = 'Order #' + orderNum;
  document.getElementById('confirm-address').textContent =
    `Shipping to ${fname} ${lname} in ${city}`;

  cart = [];
  renderCart();
  showOnly('checkout-confirm');
}

function continueShopping() {
  showOnly('main-content');
  document.getElementById('main-content').style.display = 'block';
  document.querySelectorAll('.checkout-page').forEach(el => el.classList.remove('active'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
