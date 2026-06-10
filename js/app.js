/* ═══════════════════════════════════════
   TITAN MODE — App Logic
   Replace SHEETS_URL with your Google Apps Script Web App URL
   (Deploy → New Deployment → Web App → copy URL)
═══════════════════════════════════════ */

const SHEETS_URL = 'https://script.google.com/macros/s/AKfycbxHS0EtrcUe1wWA5glUWdCUqqB3EQNYX-1khIe57R189rRGgMNYnh5nHutLe9I0rpo/exec'; // ← paste your URL here

// ── State ──
let cart          = [];
let activeTab     = 'All';
let activeBeltTab = 'all';
let currentProd   = null;
let galIdx        = 0;
let selectedSize  = null;
const carouselTimers = {};

// ── Category metadata ──
const ALL_CATS = [...new Set(PRODUCTS.map(p => p.cat))];
const BELT_SUBCATS = ['Lever Belts', 'Prong Belts'];

/* ═══════════════════════════════════════
   SPLASH
═══════════════════════════════════════ */
function enterSite() {
  document.getElementById('splash').classList.add('hide');
  document.body.style.overflow = '';
}
// Auto-dismiss after 3.2s
setTimeout(enterSite, 3200);
document.body.style.overflow = 'hidden';

/* ═══════════════════════════════════════
   CAROUSEL
═══════════════════════════════════════ */
function startCarousel(id, total) {
  if (total <= 1) return;
  if (carouselTimers[id]) clearInterval(carouselTimers[id]);
  let i = 0;
  carouselTimers[id] = setInterval(() => {
    i = (i + 1) % total;
    setSlide(id, i);
  }, 2500);
}

function setSlide(id, i) {
  const track = document.getElementById('ct-' + id);
  if (!track) return;
  track.style.transform = `translateX(-${i * 100}%)`;
  document.querySelectorAll('.cdot-' + id).forEach((d, j) => d.classList.toggle('on', j === i));
}

/* ═══════════════════════════════════════
   NAVIGATION
═══════════════════════════════════════ */
function renderTopNav() {
  const links = [
    ['#gym-belts',  'Belts'],
    ['#all-products', 'Straps',     'Lifting Straps'],
    ['#all-products', 'Wrist Wraps','Anime Wrist Wraps'],
    ['#all-products', 'Gloves',     'Gym Gloves'],
    ['#all-products', 'Active Wear','Active Wear'],
    ['#all-products', 'Knee',       'Knee Sleeves'],
  ];
  document.getElementById('topNav').innerHTML = links.map(([href, label, cat]) => {
    const onclick = cat
      ? `filterCat('${cat}'); goTo('#all-products')`
      : `goTo('${href}')`;
    return `<a href="${href}" onclick="event.preventDefault();${onclick}">${label}</a>`;
  }).join('');
}

function renderSidebar() {
  document.getElementById('sbNav').innerHTML = `
    <a href="#home"        onclick="closeSB();goTo('#home')">Home</a>
    <a href="#gym-belts"   onclick="closeSB();goTo('#gym-belts')">Gym Belts</a>
    <a href="#gym-belts"   class="sub" onclick="closeSB();goTo('#gym-belts');setBeltTab('Lever Belts',null)">— Lever Belts</a>
    <a href="#gym-belts"   class="sub" onclick="closeSB();goTo('#gym-belts');setBeltTab('Prong Belts',null)">— Prong Belts</a>
    ${['Lifting Straps','Anime Wrist Wraps','Basic Wrist Wraps','Gym Gloves','Grip Pads','Knee Sleeves','Knee/Wrist Cuff','Shaker Bottles'].map(c =>
      `<a href="#all-products" onclick="closeSB();filterCat('${c}');goTo('#all-products')">${c}</a>`
    ).join('')}
    <a href="#all-products" onclick="closeSB();filterCat('Active Wear');goTo('#all-products')">
      Active Wear <span class="sb-new">New</span>
    </a>
  `;
}

function openSB() {
  document.getElementById('sidebar').classList.add('on');
  document.getElementById('sbOverlay').classList.add('on');
  document.body.style.overflow = 'hidden';
}
function closeSB() {
  document.getElementById('sidebar').classList.remove('on');
  document.getElementById('sbOverlay').classList.remove('on');
  document.body.style.overflow = '';
}

/* ═══════════════════════════════════════
   HERO
═══════════════════════════════════════ */
function renderHero() {
  const el = document.getElementById('heroImgs');
  const picks = PRODUCTS.filter(p => p.imgs && p.imgs.length > 0).slice(0, 2);
  if (el && picks.length) {
    el.innerHTML = picks.map(p => `<img src="${p.imgs[0]}" alt="${p.name}">`).join('');
  }
}

/* ═══════════════════════════════════════
   CATEGORY GRID
═══════════════════════════════════════ */
function renderCatGrid() {
  const grid = document.getElementById('catGrid');
  grid.innerHTML = ALL_CATS.map(cat => {
    const prods = PRODUCTS.filter(p => p.cat === cat);
    const img   = prods.find(p => p.imgs && p.imgs.length)?.imgs[0];
    return `<div class="cat-card" onclick="filterCat('${cat.replace(/'/g,"\\'")}');goTo('#all-products')">
      ${img ? `<img src="${img}" alt="${cat}" loading="lazy">` : ''}
      ${cat === 'Active Wear' ? '<div class="cat-new-badge">New</div>' : ''}
      <div class="cat-body">
        <div class="cat-name">${cat}</div>
        <div class="cat-count">${prods.length} product${prods.length !== 1 ? 's' : ''}</div>
      </div>
    </div>`;
  }).join('');
}

/* ═══════════════════════════════════════
   GYM BELTS — SUBCATEGORIES
═══════════════════════════════════════ */
function setBeltTab(tab, btn) {
  activeBeltTab = tab;
  // Update tab button styles
  document.querySelectorAll('.sc-tab').forEach(b => {
    const label = b.textContent.trim().toLowerCase();
    b.classList.toggle('on',
      tab === 'all' ? label.includes('all') : label.includes(tab.toLowerCase())
    );
  });
  if (btn) {
    document.querySelectorAll('.sc-tab').forEach(b => b.classList.remove('on'));
    btn.classList.add('on');
  }
  renderBelts();
}

function renderBelts() {
  const con       = document.getElementById('beltSubcats');
  const beltProds = PRODUCTS.filter(p => p.cat === 'Gym Belts');
  const subcats   = activeBeltTab === 'all' ? BELT_SUBCATS : [activeBeltTab];

  // Clear old timers for belt cards
  beltProds.forEach(p => { if (carouselTimers[p.id]) { clearInterval(carouselTimers[p.id]); delete carouselTimers[p.id]; } });

  con.innerHTML = subcats.map(sc => {
    const prods = beltProds.filter(p => p.subcat === sc);
    if (!prods.length) return '';
    return `<div class="subcat-section">
      <div class="subcat-label">${sc}</div>
      <div class="prod-grid">${prods.map(p => prodCardHTML(p)).join('')}</div>
    </div>`;
  }).join('');

  beltProds.forEach(p => { if (p.imgs && p.imgs.length > 1) startCarousel(p.id, p.imgs.length); });
}

/* ═══════════════════════════════════════
   FEATURED
═══════════════════════════════════════ */
function renderFeatured() {
  const feat  = document.getElementById('featGrid');
  const picks = [
    PRODUCTS.find(p => p.id === 'berserk2'),
    PRODUCTS.find(p => p.id === 'ds_berserk'),
    PRODUCTS.find(p => p.id === 'ww_berserk_full'),
  ].filter(Boolean);

  if (!picks.length) { feat.style.display = 'none'; return; }

  const [main, ...sides] = picks;
  feat.innerHTML = `
    <div class="feat-main" onclick="openProduct('${main.id}')">
      ${main.imgs?.[0] ? `<img src="${main.imgs[0]}" alt="${main.name}" loading="lazy">` : ''}
      <div class="feat-body">
        <span class="feat-tag">Bestseller</span>
        <div class="feat-title">${main.name}</div>
        <div class="feat-price">৳${main.price.toLocaleString()} + Delivery</div>
      </div>
    </div>
    <div class="feat-side">
      ${sides.map(p => `
        <div class="feat-mini" onclick="openProduct('${p.id}')">
          ${p.imgs?.[0] ? `<img src="${p.imgs[0]}" alt="${p.name}" loading="lazy">` : ''}
          <div class="feat-body">
            <div class="feat-title">${p.name}</div>
            <div class="feat-price">৳${p.price.toLocaleString()} + Delivery</div>
          </div>
        </div>`).join('')}
    </div>`;
}

/* ═══════════════════════════════════════
   ALL PRODUCTS
═══════════════════════════════════════ */
function renderTabs() {
  document.getElementById('catTabs').innerHTML =
    `<button class="ctab ${activeTab === 'All' ? 'on' : ''}" onclick="filterCat('All')">All (${PRODUCTS.length})</button>` +
    ALL_CATS.map(c => {
      const n = PRODUCTS.filter(p => p.cat === c).length;
      return `<button class="ctab ${activeTab === c ? 'on' : ''}" onclick="filterCat('${c.replace(/'/g, "\\'")}')">${c} (${n})</button>`;
    }).join('');
}

function filterCat(cat) {
  activeTab = cat;
  renderTabs();
  renderProducts();
}

function prodCardHTML(p) {
  const imgs = p.imgs || [];
  const slides = imgs.length
    ? imgs.map(img => `<div class="c-slide"><img src="${img}" alt="${p.name}" loading="lazy"></div>`).join('')
    : `<div class="c-slide"><div class="c-no-img">📦</div></div>`;
  const dots = imgs.length > 1
    ? `<div class="c-dots">${imgs.map((_, i) =>
        `<div class="cdot cdot-${p.id} ${i === 0 ? 'on' : ''}" onclick="event.stopPropagation();setSlide('${p.id}',${i})"></div>`
      ).join('')}</div>` : '';
  const badge      = p.badge ? `<div class="c-badge ${['Anime','anime'].includes(p.badge) ? 'anime' : p.badge === 'Premium' ? 'premium' : ''}">${p.badge}</div>` : '';
  const outOverlay = p.stock === 'out' ? `<div class="out-overlay"><div class="out-lbl">Out of Stock</div></div>` : '';
  const subLine    = p.subcat ? `<div class="p-subcat">${p.subcat}</div>` : '';

  return `<div class="prod-card" onclick="openProduct('${p.id}')">
    <div class="carousel" id="c-${p.id}">
      <div class="c-track" id="ct-${p.id}">${slides}</div>
      ${dots}${badge}${outOverlay}
    </div>
    <div class="prod-info">
      <div class="p-cat">${p.cat}</div>${subLine}
      <div class="p-name">${p.name}</div>
      <div class="p-price-row">
        <span class="p-price">৳${p.price.toLocaleString()}</span>
        <div class="p-btns">
          <button class="cart-add-btn" title="Add to cart" ${p.stock === 'out' ? 'disabled' : ''} onclick="event.stopPropagation();addToCart('${p.id}')">+</button>
          <button class="view-btn" onclick="event.stopPropagation();openProduct('${p.id}')" ${p.stock === 'out' ? 'disabled' : ''}>View</button>
        </div>
      </div>
    </div>
  </div>`;
}

function renderProducts() {
  // Stop all non-belt carousels
  const beltIds = PRODUCTS.filter(p => p.cat === 'Gym Belts').map(p => p.id);
  Object.keys(carouselTimers).forEach(id => {
    if (!beltIds.includes(id)) { clearInterval(carouselTimers[id]); delete carouselTimers[id]; }
  });

  const list = activeTab === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.cat === activeTab);
  const grid = document.getElementById('prodGrid');

  if (!list.length) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--dim)">No products found.</div>`;
    return;
  }
  grid.innerHTML = list.map(p => prodCardHTML(p)).join('');
  list.forEach(p => { if (p.imgs && p.imgs.length > 1) startCarousel(p.id, p.imgs.length); });
}

/* ═══════════════════════════════════════
   PRODUCT MODAL
═══════════════════════════════════════ */
function openProduct(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) return;
  currentProd  = p;
  galIdx       = 0;
  selectedSize = null;

  const imgs = p.imgs || [];
  document.getElementById('galTrack').innerHTML = imgs.length
    ? imgs.map(img => `<div class="gal-slide"><img src="${img}" alt="${p.name}"></div>`).join('')
    : `<div class="gal-slide" style="display:flex;align-items:center;justify-content:center;background:var(--mid);height:100%;min-height:300px;font-size:60px">📦</div>`;

  const thumbs = document.getElementById('galThumbs');
  thumbs.innerHTML = imgs.length > 1
    ? imgs.map((img, i) => `<div class="gal-thumb ${i === 0 ? 'on' : ''}" onclick="goGal(${i})"><img src="${img}" alt="" loading="lazy"></div>`).join('')
    : '';
  thumbs.style.display = imgs.length > 1 ? 'flex' : 'none';
  updateGalCounter();

  const sizes     = p.sizes && p.sizes.trim() !== '' ? p.sizes.split(',').map(s => s.trim()) : [];
  const stockMap  = { in: 'In Stock', low: 'Low Stock', out: 'Out of Stock' };
  const sizeHTML  = sizes.length ? `
    <div class="sz-label">Select Size</div>
    <div class="sz-btns">${sizes.map(s => `<button class="sz-btn" onclick="selectSz(this,'${s}')">${s}</button>`).join('')}</div>` : '';
  const scHTML    = p.sizeChart ? `
    <button class="sc-toggle" onclick="toggleSC(this)">View Size Chart ▾</button>
    <div class="sc-box">
      <table>
        <thead><tr><th>Size</th><th>Chest</th><th>Waist</th><th>Hip</th></tr></thead>
        <tbody>
          <tr><td>S</td><td>36–38"</td><td>30–32"</td><td>36–38"</td></tr>
          <tr><td>M</td><td>38–40"</td><td>32–34"</td><td>38–40"</td></tr>
          <tr><td>L</td><td>40–42"</td><td>34–36"</td><td>40–42"</td></tr>
          <tr><td>XL</td><td>42–44"</td><td>36–38"</td><td>42–44"</td></tr>
        </tbody>
      </table>
    </div>` : '';

  document.getElementById('pmodInfo').innerHTML = `
    <div class="pmod-cat">${p.cat}${p.subcat ? ' — ' + p.subcat : ''}</div>
    <div class="pmod-name">${p.name}</div>
    <div class="pmod-sub">${p.sub}</div>
    <div class="pmod-price">৳${p.price.toLocaleString()} <span>+ Delivery</span></div>
    <span class="pmod-stock ${p.stock}">${stockMap[p.stock] || 'Unknown'}</span>
    <div class="pmod-desc">${p.desc}</div>
    ${sizeHTML}${scHTML}
    <div class="pmod-actions">
      <button class="pmod-cart-btn" ${p.stock === 'out' ? 'disabled' : ''} onclick="addToCart('${p.id}');closePMod()">Add to Cart</button>
      <button class="pmod-order-btn" ${p.stock === 'out' ? 'disabled' : ''} onclick="addToCart('${p.id}');closePMod();openCart()">Buy Now</button>
    </div>`;

  document.getElementById('pmodOverlay').classList.add('on');
  document.body.style.overflow = 'hidden';
}

function closePMod() {
  document.getElementById('pmodOverlay').classList.remove('on');
  document.body.style.overflow = '';
  currentProd = null;
}

function goGal(i) {
  const total = currentProd?.imgs?.length || 1;
  galIdx = Math.max(0, Math.min(i, total - 1));
  document.getElementById('galTrack').style.transform = `translateX(-${galIdx * 100}%)`;
  document.querySelectorAll('.gal-thumb').forEach((t, j) => t.classList.toggle('on', j === galIdx));
  updateGalCounter();
}
function galMove(dir) { const t = currentProd?.imgs?.length || 1; goGal((galIdx + dir + t) % t); }
function updateGalCounter() { document.getElementById('galCounter').textContent = `${galIdx + 1}/${currentProd?.imgs?.length || 1}`; }
function selectSz(btn, s) { selectedSize = s; document.querySelectorAll('.sz-btn').forEach(b => b.classList.remove('on')); btn.classList.add('on'); }
function toggleSC(btn) { const b = btn.nextElementSibling; b.classList.toggle('on'); btn.textContent = b.classList.contains('on') ? 'Hide Size Chart ▴' : 'View Size Chart ▾'; }

// Swipe gallery
let tsX = 0;
document.getElementById('galTrack').addEventListener('touchstart', e => { tsX = e.touches[0].clientX; }, { passive: true });
document.getElementById('galTrack').addEventListener('touchend',   e => { const d = tsX - e.changedTouches[0].clientX; if (Math.abs(d) > 40) galMove(d > 0 ? 1 : -1); });

/* ═══════════════════════════════════════
   CART
═══════════════════════════════════════ */
function addToCart(id) {
  const p = PRODUCTS.find(x => x.id === id);
  if (!p || p.stock === 'out') return;
  const sz  = selectedSize || '';
  const key = id + '|' + sz;
  const ex  = cart.find(x => x.key === key);
  if (ex) ex.qty++;
  else cart.push({ key, id, name: p.name, price: p.price, img: p.imgs?.[0] || null, size: sz, qty: 1 });
  updateCartBadge();
  renderCartItems();
  toast(`Added: ${p.name}`);
}

function updateCartBadge() {
  const n  = cart.reduce((s, x) => s + x.qty, 0);
  const el = document.getElementById('cartCount');
  el.textContent = n;
  el.classList.toggle('on', n > 0);
}

function renderCartItems() {
  const el   = document.getElementById('cartItems');
  const foot = document.getElementById('cartFoot');
  document.getElementById('cartItemCount').textContent = cart.length ? `(${cart.reduce((s,x)=>s+x.qty,0)} items)` : '';

  if (!cart.length) {
    el.innerHTML = `<div class="cart-empty"><div class="big">🛒</div><p>Your cart is empty.</p></div>`;
    foot.style.display = 'none';
    return;
  }
  foot.style.display = 'block';
  el.innerHTML = cart.map(it => `
    <div class="cart-item">
      ${it.img
        ? `<img class="cart-item-img" src="${it.img}" alt="${it.name}">`
        : `<div class="cart-item-img" style="display:flex;align-items:center;justify-content:center;font-size:20px">📦</div>`}
      <div class="cart-item-info" style="flex:1">
        <div class="ci-name">${it.name}</div>
        <div class="ci-meta">${it.size ? 'Size: ' + it.size : 'One Size'}</div>
        <div class="ci-price">৳${(it.price * it.qty).toLocaleString()}</div>
        <div class="ci-qty">
          <button class="qty-btn" onclick="changeQty('${it.key}',-1)">−</button>
          <span class="qty-val">${it.qty}</span>
          <button class="qty-btn" onclick="changeQty('${it.key}',1)">+</button>
        </div>
      </div>
      <button class="ci-remove" onclick="removeItem('${it.key}')">×</button>
    </div>`).join('');
  document.getElementById('cartTotal').textContent = '৳' + cart.reduce((s,x) => s + x.price * x.qty, 0).toLocaleString();
}

function changeQty(key, d) { const it = cart.find(x => x.key === key); if (!it) return; it.qty = Math.max(1, it.qty + d); updateCartBadge(); renderCartItems(); }
function removeItem(key)    { cart = cart.filter(x => x.key !== key); updateCartBadge(); renderCartItems(); }
function openCart()  { document.getElementById('cartDrawer').classList.add('on'); document.getElementById('cartOverlay').classList.add('on'); document.body.style.overflow = 'hidden'; }
function closeCart() { document.getElementById('cartDrawer').classList.remove('on'); document.getElementById('cartOverlay').classList.remove('on'); document.body.style.overflow = ''; }

/* ═══════════════════════════════════════
   CHECKOUT
═══════════════════════════════════════ */
function openCheckout() {
  if (!cart.length) return;
  closeCart();
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
  document.getElementById('chkBody').innerHTML = `
    <div class="chk-summary">
      <div class="chk-sum-title">Order Summary</div>
      ${cart.map(it => `<div class="chk-sum-item"><span>${it.name}${it.size ? ' (' + it.size + ')' : ''} ×${it.qty}</span><span>৳${(it.price*it.qty).toLocaleString()}</span></div>`).join('')}
      <div class="chk-sum-item total"><span>Total</span><span>৳${total.toLocaleString()} + Delivery</span></div>
    </div>
    <div class="form-row">
      <div><div class="flbl">Full Name *</div><input class="finput" id="cName" placeholder="Your name"></div>
      <div><div class="flbl">Phone *</div><input class="finput" id="cPhone" placeholder="01xxxxxxxxx" type="tel"></div>
    </div>
    <div class="form-row full"><div><div class="flbl">Email (optional)</div><input class="finput" id="cEmail" placeholder="your@email.com" type="email"></div></div>
    <div class="form-row full"><div><div class="flbl">Delivery Address *</div><input class="finput" id="cAddress" placeholder="District / Thana / Area"></div></div>
    <div class="form-row">
      <div><div class="flbl">Payment</div>
        <select class="fselect" id="cPayment">
          <option>Cash on Delivery</option><option>bKash</option><option>Nagad</option><option>Rocket</option>
        </select>
      </div>
      <div><div class="flbl">Promo Code</div><input class="finput" id="cPromo" placeholder="TITANMODE10"></div>
    </div>
    <div class="form-row full"><div><div class="flbl">Notes</div><textarea class="ftextarea" id="cNote" placeholder="Color, special requests..."></textarea></div></div>`;
  document.getElementById('chkFoot').innerHTML = `
    <button class="btn-cancel" onclick="closeCheckout()">Cancel</button>
    <button class="btn-place" id="placeBtn" onclick="placeOrder()">Place Order →</button>`;
  document.getElementById('chkOverlay').classList.add('on');
  document.body.style.overflow = 'hidden';
}

function closeCheckout() { document.getElementById('chkOverlay').classList.remove('on'); document.body.style.overflow = ''; }

async function placeOrder() {
  const name    = document.getElementById('cName')?.value.trim();
  const phone   = document.getElementById('cPhone')?.value.trim();
  const address = document.getElementById('cAddress')?.value.trim();
  if (!name)    { toast('Please enter your name');    return; }
  if (!phone)   { toast('Please enter your phone');   return; }
  if (!address) { toast('Please enter your address'); return; }

  const btn = document.getElementById('placeBtn');
  btn.disabled = true; btn.textContent = 'Placing...';

  const total      = cart.reduce((s, x) => s + x.price * x.qty, 0);
  const promoCode  = document.getElementById('cPromo')?.value.trim() || '';
  const promoDisc  = promoCode ? 100 : 0;
  const orderId    = generateOrderId();
  const orderDate  = new Date().toLocaleString('en-BD', {
    timeZone: 'Asia/Dhaka', year: 'numeric', month: 'short',
    day: 'numeric', hour: '2-digit', minute: '2-digit'
  });

  // Format items as a readable string for the sheet
  const itemsText = cart.map(it =>
    `${it.name}${it.size ? ' (' + it.size + ')' : ''} x${it.qty} = ৳${(it.price * it.qty).toLocaleString()}`
  ).join('\n');

  const payload = {
    orderId,
    date:          orderDate,
    name,
    phone,
    email:         document.getElementById('cEmail')?.value.trim() || '',
    address,
    payment:       document.getElementById('cPayment')?.value || 'Cash on Delivery',
    items:         itemsText,
    total,
    promoCode,
    promoDiscount: promoDisc,
    notes:         document.getElementById('cNote')?.value.trim() || '',
  };

  try {
    const res = await fetch(SHEETS_URL, {
      method:  'POST',
      // Google Apps Script requires no-cors OR a CORS proxy
      // Using no-cors means we can't read the response — that's OK,
      // we optimistically show success if the request doesn't throw
      mode:    'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify(payload),
    });

    // no-cors always gives opaque response — treat as success
    onOrderSuccess(name, phone, orderId);

  } catch (err) {
    console.error('Order error:', err);
    toast('Network error. Please check your connection.');
    btn.disabled = false;
    btn.textContent = 'Place Order →';
  }
}

function generateOrderId() {
  const d    = new Date();
  const date = d.getFullYear().toString().slice(-2) +
    String(d.getMonth() + 1).padStart(2, '0') +
    String(d.getDate()).padStart(2, '0');
  const rand = Math.floor(Math.random() * 9000) + 1000;
  return `TM-${date}-${rand}`;
}

function onOrderSuccess(name, phone, orderId) {
  cart = [];
  updateCartBadge();
  renderCartItems();

  document.getElementById('chkBody').innerHTML = `
    <div class="success-box">
      <div class="success-icon">✅</div>
      <div class="success-title">Order Placed!</div>
      <div class="success-sub">
        Thank you, <strong>${name}</strong>!<br><br>
        Your order <strong>${orderId}</strong> has been received.<br>
        We will contact you at <strong>${phone}</strong> to confirm delivery.
      </div>
    </div>`;
  document.getElementById('chkFoot').innerHTML =
    `<button class="btn-place" onclick="closeCheckout()">Done</button>`;
}

/* ═══════════════════════════════════════
   UTILITIES
═══════════════════════════════════════ */
function goTo(sel) {
  const el = document.querySelector(sel.split('?')[0]);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function copyCode() {
  navigator.clipboard.writeText('TITANMODE10').then(() => toast('Code copied: TITANMODE10'));
}

let toastTimer;
function toast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('on'), 3000);
}

// Close modals on overlay click
document.getElementById('pmodOverlay').addEventListener('click', e => { if (e.target === e.currentTarget) closePMod(); });
document.getElementById('chkOverlay').addEventListener('click',  e => { if (e.target === e.currentTarget) closeCheckout(); });

// Keyboard
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closePMod(); closeCheckout(); closeSB(); }
  if (document.getElementById('pmodOverlay').classList.contains('on')) {
    if (e.key === 'ArrowLeft')  galMove(-1);
    if (e.key === 'ArrowRight') galMove(1);
  }
});

/* ═══════════════════════════════════════
   INIT
═══════════════════════════════════════ */
renderTopNav();
renderSidebar();
renderHero();
renderCatGrid();
renderBelts();
renderFeatured();
renderTabs();
renderProducts();
renderCartItems();
