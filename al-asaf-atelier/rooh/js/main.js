/* ====================================================================
   Al-Asaf ATELIER — App Core
   ==================================================================== */

/* ---------------- Shared Header / Footer Markup ---------------- */
const NAV_LINKS = [
  { label:"New In", href:"shop.html?collection=new" },
  { label:"Women", href:"shop.html?collection=women" },
  { label:"Unstitched", href:"shop.html?collection=unstitched" },
  { label:"Festive", href:"shop.html?collection=festive" },
  { label:"Sale", href:"shop.html?collection=sale" },
];

function headerTemplate(){
  return `
  <div class="nav-banner">Complimentary shipping on orders above PKR 15,000 &middot; International delivery available</div>
  <header class="site-header" id="siteHeader">
    <div class="container">
      <div class="nav-row">
        <button class="mobile-toggle icon-btn" id="mobileOpen" aria-label="Open menu">
          <svg viewBox="0 0 24 24" fill="none" stroke-width="1.6" stroke-linecap="round"><path d="M3 6h18M3 12h18M3 18h18"/></svg>
        </button>
        <a href="index.html" class="nav-logo">Al-Asaf</a>
        <nav class="nav-links">
          <div class="nav-item" style="position:relative">
            <a href="shop.html">Shop</a>
            <div class="mega-menu">
              <div class="container">
                <div class="mega-grid">
                  <a href="shop.html?collection=women" class="mega-tile"><img loading="lazy" src="${IMG.woman2}" alt="Women's House"><span>Women's House</span></a>
                  <a href="shop.html?collection=summer" class="mega-tile"><img loading="lazy" src="${IMG.woman3}" alt="Summer Linen"><span>Summer Linen</span></a>
                  <a href="shop.html?collection=unstitched" class="mega-tile"><img loading="lazy" src="${IMG.fabric1b}" alt="Unstitched"><span>Unstitched</span></a>
                  <a href="shop.html?collection=festive" class="mega-tile"><img loading="lazy" src="${IMG.detail1}" alt="Festive"><span>Festive</span></a>
                </div>
              </div>
            </div>
          </div>
          <a href="shop.html?collection=new">New In</a>
          <a href="shop.html?collection=women">Women</a>
          <a href="shop.html?collection=sale">Sale</a>
          <a href="about.html">Our Story</a>
        </nav>
        <div class="nav-actions">
          <button class="icon-btn nav-search-link" id="searchOpen" aria-label="Search">
            <svg viewBox="0 0 24 24" fill="none" stroke-width="1.6"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
          </button>
          <a href="login.html" class="icon-btn hide-mobile" aria-label="Account">
            <svg viewBox="0 0 24 24" fill="none" stroke-width="1.6"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>
          </a>
          <div class="icon-wrap">
            <button class="icon-btn" id="wishOpen" aria-label="Wishlist">
              <svg viewBox="0 0 24 24" fill="none" stroke-width="1.6"><path d="M12 21s-7.5-4.6-10-9.3C0.3 8 2 4 6 4c2.4 0 4.3 1.4 6 3.4C13.7 5.4 15.6 4 18 4c4 0 5.7 4 4 7.7C19.5 16.4 12 21 12 21z"/></svg>
            </button>
            <span class="cart-count" id="wishCount" style="display:none">0</span>
          </div>
          <div class="icon-wrap">
            <button class="icon-btn" id="cartOpen" aria-label="Cart">
              <svg viewBox="0 0 24 24" fill="none" stroke-width="1.6"><path d="M6 7h15l-1.5 9.5a2 2 0 0 1-2 1.7H8.7a2 2 0 0 1-2-1.7L5 4H2"/><circle cx="9" cy="21" r="1"/><circle cx="18" cy="21" r="1"/></svg>
            </button>
            <span class="cart-count" id="cartCount" style="display:none">0</span>
          </div>
        </div>
      </div>
    </div>
  </header>

  <div class="mobile-drawer" id="mobileDrawer">
    <div class="flex justify-between items-center">
      <span class="nav-logo">Al-Asaf</span>
      <button class="icon-btn" id="mobileClose"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.6"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    </div>
    <nav class="mt-4" style="display:flex;flex-direction:column;gap:22px;">
      ${NAV_LINKS.map(l=>`<a href="${l.href}" style="font-family:'Fraunces',serif;font-size:22px;">${l.label}</a>`).join("")}
      <hr class="divider mt-2">
      <a href="about.html">Our Story</a>
      <a href="contact.html">Contact</a>
      <a href="track-order.html">Track Order</a>
      <a href="login.html">Account</a>
    </nav>
  </div>

  <div class="overlay-scrim" id="scrim"></div>

  <!-- Cart Drawer -->
  <div class="drawer" id="cartDrawer">
    <div class="drawer-head">
      <h3 style="font-size:22px;">Your Bag</h3>
      <button class="icon-btn" id="cartClose"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.6"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    </div>
    <div class="drawer-body" id="cartItems"></div>
    <div class="drawer-foot" id="cartFoot"></div>
  </div>

  <!-- Wishlist Drawer -->
  <div class="drawer" id="wishDrawer">
    <div class="drawer-head">
      <h3 style="font-size:22px;">Wishlist</h3>
      <button class="icon-btn" id="wishClose"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.6"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
    </div>
    <div class="drawer-body" id="wishItems"></div>
    <div class="drawer-foot"><a href="wishlist.html" class="btn btn-outline btn-block">View Full Wishlist</a></div>
  </div>

  <!-- Search Popup -->
  <div class="overlay-scrim" id="searchScrim" style="z-index:120;"></div>
  <div id="searchPopup" style="position:fixed;top:0;left:0;width:100%;background:var(--ivory);z-index:121;padding:120px 0 40px;transform:translateY(-100%);transition:transform .5s var(--ease);box-shadow:0 30px 60px -20px rgba(0,0,0,.2);">
    <div class="container">
      <div class="flex items-center gap-2" style="border-bottom:1px solid var(--line);padding-bottom:18px;">
        <svg viewBox="0 0 24 24" fill="none" stroke="var(--ink)" stroke-width="1.6" style="width:24px;height:24px;flex-shrink:0;"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg>
        <input id="searchInput" type="text" placeholder="Search for kurtas, lawn, festive edits..." style="border:none;background:none;font-size:24px;font-family:'Fraunces',serif;width:100%;outline:none;">
        <button class="icon-btn" id="searchClose"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.6"><path d="M6 6l12 12M18 6L6 18"/></svg></button>
      </div>
      <div id="searchResults" class="mt-3"></div>
    </div>
  </div>
  `;
}

function footerTemplate(){
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <a href="index.html" class="nav-logo" style="color:var(--ivory);">Al-Asaf</a>
          <p class="mt-2" style="color:rgba(247,241,232,.65);max-width:32ch;font-size:14px;line-height:1.7;">A modern Pakistani atelier, weaving heritage textiles for the contemporary wardrobe.</p>
          <div class="social-row mt-3">
            <a href="#" aria-label="Instagram"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/></svg></a>
            <a href="#" aria-label="Facebook"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><path d="M14 9h3V6h-3a3 3 0 0 0-3 3v2H8v3h3v6h3v-6h3l1-3h-4V9z"/></svg></a>
            <a href="#" aria-label="Pinterest"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M9 19c1-3 2-7 2-9a3 3 0 1 1 5 0c0 2-1 5-1.5 6"/></svg></a>
          </div>
        </div>
        <div>
          <h5>Shop</h5>
          <a href="shop.html?collection=new">New In</a>
          <a href="shop.html?collection=women">Women</a>
          <a href="shop.html?collection=unstitched">Unstitched</a>
          <a href="shop.html?collection=sale">Sale</a>
        </div>
        <div>
          <h5>Atelier</h5>
          <a href="about.html">Our Story</a>
          <a href="about.html#sustainability">Sustainability</a>
          <a href="contact.html">Contact</a>
          <a href="faq.html">FAQ</a>
        </div>
        <div>
          <h5>Account</h5>
          <a href="login.html">Sign In</a>
          <a href="register.html">Create Account</a>
          <a href="dashboard.html">My Dashboard</a>
          <a href="track-order.html">Track Order</a>
        </div>
        <div>
          <h5>Legal</h5>
          <a href="privacy.html">Privacy Policy</a>
          <a href="terms.html">Terms &amp; Conditions</a>
          <a href="faq.html">Shipping &amp; Returns</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2026 Al-Asaf Atelier. Karachi &middot; Lahore &middot; Dubai.</span>
        <span>Designed with quiet intention.</span>
      </div>
    </div>
  </footer>
  <div id="toast"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.6"><path d="M20 6L9 17l-5-5"/></svg><span id="toastMsg">Added to bag</span></div>
  <div class="cursor-ring" id="cursorRing"></div>
  <div class="cursor-dot" id="cursorDot"></div>
  `;
}

/* ---------------- State (localStorage) ---------------- */
const Store = {
  get(key){ try{ return JSON.parse(localStorage.getItem(key)) || []; }catch(e){ return []; } },
  set(key,val){ localStorage.setItem(key, JSON.stringify(val)); },
  cart(){ return this.get("alasaf_cart"); },
  wishlist(){ return this.get("alasaf_wishlist"); },
  addToCart(id, size, color, qty=1){
    const cart = this.cart();
    const existing = cart.find(i=>i.id===id && i.size===size && i.color===color);
    if(existing){ existing.qty += qty; } else { cart.push({id,size,color,qty}); }
    this.set("alasaf_cart", cart);
    renderCartDrawer(); updateCounts(); showToast("Added to bag");
  },
  removeFromCart(idx){ const cart=this.cart(); cart.splice(idx,1); this.set("alasaf_cart",cart); renderCartDrawer(); updateCounts(); if(window.renderCartPage) renderCartPage(); },
  updateQty(idx, qty){ const cart=this.cart(); if(cart[idx]){ cart[idx].qty=Math.max(1,qty); } this.set("alasaf_cart",cart); renderCartDrawer(); updateCounts(); if(window.renderCartPage) renderCartPage(); },
  toggleWishlist(id){
    let wl = this.wishlist();
    if(wl.includes(id)){ wl = wl.filter(x=>x!==id); } else { wl.push(id); showToast("Saved to wishlist"); }
    this.set("alasaf_wishlist", wl);
    updateCounts(); renderWishDrawer();
    document.querySelectorAll(`[data-wish-id="${id}"]`).forEach(b=>b.classList.toggle("active", wl.includes(id)));
    if(window.renderWishlistPage) renderWishlistPage();
  },
  clearCart(){ this.set("alasaf_cart", []); renderCartDrawer(); updateCounts(); }
};

function cartTotal(){
  return Store.cart().reduce((sum,item)=>{
    const p = getProduct(item.id); if(!p) return sum;
    return sum + (p.sale ? p.price : p.price) * item.qty;
  },0);
}

function updateCounts(){
  const cartCount = Store.cart().reduce((s,i)=>s+i.qty,0);
  const wishCount = Store.wishlist().length;
  const cc = document.getElementById("cartCount"); const wc = document.getElementById("wishCount");
  if(cc){ cc.textContent = cartCount; cc.style.display = cartCount? "flex":"none"; }
  if(wc){ wc.textContent = wishCount; wc.style.display = wishCount? "flex":"none"; }
}

function showToast(msg){
  const t = document.getElementById("toast"); if(!t) return;
  document.getElementById("toastMsg").textContent = msg;
  t.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(()=>t.classList.remove("show"), 2400);
}

/* ---------------- Render: Cart / Wishlist drawers ---------------- */
function cartLineHTML(item, idx){
  const p = getProduct(item.id); if(!p) return "";
  return `
  <div class="flex gap-2" style="padding:16px 0;border-bottom:1px solid var(--line);">
    <a href="product.html?id=${p.id}" style="width:78px;height:96px;border-radius:10px;overflow:hidden;flex-shrink:0;"><img src="${p.img}" alt="${p.name}" style="width:100%;height:100%;object-fit:cover;"></a>
    <div style="flex:1;">
      <div class="flex justify-between"><span style="font-family:'Fraunces',serif;font-size:15px;">${p.name}</span>
        <button onclick="Store.removeFromCart(${idx})" aria-label="Remove" style="color:var(--taupe);">&times;</button>
      </div>
      <div class="small">${item.size} ${item.color? "&middot; "+item.color:""}</div>
      <div class="flex justify-between items-center mt-1">
        <div class="qty-stepper" style="transform:scale(.85);transform-origin:left;">
          <button onclick="Store.updateQty(${idx}, ${item.qty-1})">&minus;</button><span>${item.qty}</span>
          <button onclick="Store.updateQty(${idx}, ${item.qty+1})">&plus;</button>
        </div>
        <strong>${formatPKR(p.price*item.qty)}</strong>
      </div>
    </div>
  </div>`;
}

function renderCartDrawer(){
  const cart = Store.cart();
  const itemsEl = document.getElementById("cartItems"); const footEl = document.getElementById("cartFoot");
  if(!itemsEl) return;
  if(cart.length===0){
    itemsEl.innerHTML = `<div class="empty-state"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.4"><path d="M6 7h15l-1.5 9.5a2 2 0 0 1-2 1.7H8.7a2 2 0 0 1-2-1.7L5 4H2"/></svg><p class="muted">Your bag is empty.</p><a href="shop.html" class="btn btn-outline btn-sm mt-2">Continue Shopping</a></div>`;
    footEl.innerHTML = "";
    return;
  }
  itemsEl.innerHTML = cart.map((item,idx)=>cartLineHTML(item,idx)).join("");
  footEl.innerHTML = `
    <div class="flex justify-between mt-1" style="font-size:15px;"><span>Subtotal</span><strong>${formatPKR(cartTotal())}</strong></div>
    <p class="small mt-1">Shipping &amp; taxes calculated at checkout.</p>
    <a href="checkout.html" class="btn btn-primary btn-block mt-2">Checkout</a>
    <a href="cart.html" class="btn btn-outline btn-block mt-1">View Bag</a>`;
}

function renderWishDrawer(){
  const wl = Store.wishlist();
  const el = document.getElementById("wishItems"); if(!el) return;
  if(wl.length===0){ el.innerHTML = `<div class="empty-state"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.4"><path d="M12 21s-7.5-4.6-10-9.3C0.3 8 2 4 6 4c2.4 0 4.3 1.4 6 3.4C13.7 5.4 15.6 4 18 4c4 0 5.7 4 4 7.7C19.5 16.4 12 21 12 21z"/></svg><p class="muted">Nothing saved yet.</p></div>`; return; }
  el.innerHTML = wl.map(id=>{
    const p = getProduct(id); if(!p) return "";
    return `<div class="flex gap-2" style="padding:14px 0;border-bottom:1px solid var(--line);">
      <a href="product.html?id=${p.id}" style="width:70px;height:88px;border-radius:10px;overflow:hidden;flex-shrink:0;"><img src="${p.img}" style="width:100%;height:100%;object-fit:cover;"></a>
      <div style="flex:1;"><div style="font-family:'Fraunces',serif;font-size:15px;">${p.name}</div><div class="small">${formatPKR(p.price)}</div>
      <button class="btn btn-sm btn-outline mt-1" onclick="Store.addToCart('${p.id}','${p.sizes[0]}','${p.colors[0].name}')">Add to Bag</button></div>
    </div>`;
  }).join("");
}

/* ---------------- Product Card Render ---------------- */
function productCardHTML(p){
  const wished = Store.wishlist().includes(p.id);
  const badgeMap = {new:"New", sale:"Sale", limited:"Limited", bestseller:"Bestseller"};
  return `
  <div class="product-card" data-reveal="fade">
    <div class="product-media">
      ${p.badge? `<span class="badge badge-${p.badge}">${badgeMap[p.badge]}</span>`:""}
      <button class="icon-btn wish-btn ${wished?'active':''}" data-wish-id="${p.id}" onclick="Store.toggleWishlist('${p.id}')" aria-label="Wishlist">
        <svg viewBox="0 0 24 24" fill="none" stroke="var(--ink)" stroke-width="1.6"><path d="M12 21s-7.5-4.6-10-9.3C0.3 8 2 4 6 4c2.4 0 4.3 1.4 6 3.4C13.7 5.4 15.6 4 18 4c4 0 5.7 4 4 7.7C19.5 16.4 12 21 12 21z"/></svg>
      </button>
      <a href="product.html?id=${p.id}" class="qv-btn">Quick View</a>
      <a href="product.html?id=${p.id}"><img class="img-base" loading="lazy" src="${p.img}" alt="${p.name}"><img class="img-hover" loading="lazy" src="${p.imgHover}" alt="${p.name} alternate view"></a>
      <div class="quick-add"><button onclick="Store.addToCart('${p.id}','${p.sizes[0]}','${p.colors[0].name}')">Add to Bag</button></div>
    </div>
    <div class="product-info">
      <span class="product-cat">${p.edit}</span>
      <a href="product.html?id=${p.id}"><h3 class="product-name">${p.name}</h3></a>
      <div class="product-rating">${starsHTML(p.rating)} <span>(${p.reviews})</span></div>
      <div class="product-price">
        ${p.sale? `<span>${formatPKR(p.price)}</span><span class="price-strike">${formatPKR(p.sale)}</span>` : `<span>${formatPKR(p.price)}</span>`}
      </div>
      <div class="swatches">${p.colors.map(c=>`<span class="swatch" style="background:${c.hex}"></span>`).join("")}</div>
    </div>
  </div>`;
}

function starsHTML(rating){
  let s = "";
  for(let i=1;i<=5;i++){ s += `<svg viewBox="0 0 24 24" style="opacity:${i<=Math.round(rating)?1:.25}"><path d="M12 2l3.1 6.6 7.2.9-5.3 5 1.4 7.3L12 18.3 5.6 21.8 7 14.5l-5.3-5 7.2-.9z"/></svg>`; }
  return `<span class="stars">${s}</span>`;
}

function renderGrid(containerId, list){
  const el = document.getElementById(containerId); if(!el) return;
  if(list.length===0){ el.innerHTML = `<div class="empty-state" style="grid-column:1/-1;"><svg viewBox="0 0 24 24" fill="none" stroke-width="1.4"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/></svg><p class="muted">No pieces match these filters yet.</p></div>`; return; }
  el.innerHTML = list.map(productCardHTML).join("");
  observeReveals();
}

/* ---------------- Scroll reveal / counters / parallax ---------------- */
function observeReveals(){
  const els = document.querySelectorAll('[data-reveal]:not(.in), .thread-line:not(.in-view), .counter:not(.done)');
  const obs = new IntersectionObserver((entries)=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        const el = entry.target;
        if(el.classList.contains('thread-line')){ el.classList.add('in-view'); }
        else if(el.classList.contains('counter')){ animateCounter(el); el.classList.add('done'); }
        else { el.classList.add('in'); }
        obs.unobserve(el);
      }
    });
  }, { threshold:0.18 });
  els.forEach(el=>obs.observe(el));
}

function animateCounter(el){
  const target = parseFloat(el.dataset.count || el.textContent);
  const suffix = el.dataset.suffix || "";
  const dur = 1400; const start = performance.now();
  function tick(now){
    const p = Math.min(1,(now-start)/dur);
    const eased = 1 - Math.pow(1-p,3);
    el.textContent = Math.round(target*eased) + suffix;
    if(p<1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

function initParallax(){
  const items = document.querySelectorAll('[data-parallax]');
  if(!items.length) return;
  window.addEventListener('scroll', ()=>{
    const y = window.scrollY;
    items.forEach(el=>{
      const speed = parseFloat(el.dataset.parallax)||0.15;
      el.style.transform = `translateY(${y*speed*-1}px)`;
    });
  }, { passive:true });
}

/* ---------------- Header scroll / mega menu / mobile ---------------- */
function initHeaderBehavior(){
  const header = document.getElementById('siteHeader');
  function onScroll(){ if(window.scrollY>40){ header.classList.add('solid'); } else { header.classList.remove('solid'); } }
  window.addEventListener('scroll', onScroll, { passive:true }); onScroll();

  const mobileOpen = document.getElementById('mobileOpen'); const mobileClose = document.getElementById('mobileClose');
  const mobileDrawer = document.getElementById('mobileDrawer'); const scrim = document.getElementById('scrim');
  function openMobile(){ mobileDrawer.classList.add('open'); scrim.classList.add('open'); }
  function closeMobile(){ mobileDrawer.classList.remove('open'); scrim.classList.remove('open'); }
  mobileOpen && mobileOpen.addEventListener('click', openMobile);
  mobileClose && mobileClose.addEventListener('click', closeMobile);

  const cartOpen=document.getElementById('cartOpen'), cartClose=document.getElementById('cartClose'), cartDrawer=document.getElementById('cartDrawer');
  const wishOpen=document.getElementById('wishOpen'), wishClose=document.getElementById('wishClose'), wishDrawer=document.getElementById('wishDrawer');
  function closeAllDrawers(){ cartDrawer.classList.remove('open'); wishDrawer.classList.remove('open'); scrim.classList.remove('open'); closeMobile(); }
  cartOpen && cartOpen.addEventListener('click', ()=>{ closeAllDrawers(); cartDrawer.classList.add('open'); scrim.classList.add('open'); });
  cartClose && cartClose.addEventListener('click', closeAllDrawers);
  wishOpen && wishOpen.addEventListener('click', ()=>{ closeAllDrawers(); wishDrawer.classList.add('open'); scrim.classList.add('open'); });
  wishClose && wishClose.addEventListener('click', closeAllDrawers);
  scrim && scrim.addEventListener('click', closeAllDrawers);

  // search popup
  const searchOpen=document.getElementById('searchOpen'), searchClose=document.getElementById('searchClose');
  const searchPopup=document.getElementById('searchPopup'), searchScrim=document.getElementById('searchScrim'), searchInput=document.getElementById('searchInput');
  function openSearch(){ searchPopup.style.transform='translateY(0)'; searchScrim.classList.add('open'); setTimeout(()=>searchInput.focus(),300); }
  function closeSearch(){ searchPopup.style.transform='translateY(-100%)'; searchScrim.classList.remove('open'); }
  searchOpen && searchOpen.addEventListener('click', openSearch);
  searchClose && searchClose.addEventListener('click', closeSearch);
  searchScrim && searchScrim.addEventListener('click', closeSearch);
  searchInput && searchInput.addEventListener('keydown', e=>{
    if(e.key==='Enter' && searchInput.value.trim().length>0){ location.href = 'search.html?q=' + encodeURIComponent(searchInput.value.trim()); }
  });
  searchInput && searchInput.addEventListener('input', ()=>{
    const q = searchInput.value.trim().toLowerCase();
    const res = document.getElementById('searchResults');
    if(q.length<2){ res.innerHTML=""; return; }
    const matches = PRODUCTS.filter(p=>p.name.toLowerCase().includes(q)||p.edit.toLowerCase().includes(q));
    res.innerHTML = matches.length? `<div class="product-grid" style="margin-top:10px;">${matches.slice(0,4).map(productCardHTML).join("")}</div>` : `<p class="muted mt-2">No pieces found for "${q}". Try "lawn", "festive" or "linen".</p>`;
  });
}

/* ---------------- Magnetic buttons + ripple + custom cursor ---------------- */
function initMicroInteractions(){
  document.querySelectorAll('.magnetic').forEach(btn=>{
    btn.addEventListener('mousemove', e=>{
      const r = btn.getBoundingClientRect();
      const x = e.clientX - r.left - r.width/2; const y = e.clientY - r.top - r.height/2;
      btn.style.transform = `translate(${x*0.25}px, ${y*0.35}px)`;
    });
    btn.addEventListener('mouseleave', ()=>{ btn.style.transform = 'translate(0,0)'; });
  });

  document.querySelectorAll('.btn').forEach(btn=>{
    btn.addEventListener('click', function(e){
      const r = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className='ripple';
      ripple.style.left = (e.clientX-r.left-8)+'px'; ripple.style.top = (e.clientY-r.top-8)+'px';
      ripple.style.width = ripple.style.height = '16px';
      this.appendChild(ripple);
      setTimeout(()=>ripple.remove(), 650);
    });
  });

  const dot=document.getElementById('cursorDot'), ring=document.getElementById('cursorRing');
  if(dot && window.matchMedia('(min-width:980px)').matches){
    window.addEventListener('mousemove', e=>{
      dot.style.transform = `translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%)`;
      ring.style.transform = `translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%)`;
    });
    document.querySelectorAll('a,button').forEach(el=>{
      el.addEventListener('mouseenter', ()=>{ ring.style.width='52px'; ring.style.height='52px'; });
      el.addEventListener('mouseleave', ()=>{ ring.style.width='34px'; ring.style.height='34px'; });
    });
  }
}

/* ---------------- Init on every page ---------------- */
function mountShared(){
  document.getElementById('headerMount').innerHTML = headerTemplate();
  document.getElementById('footerMount').innerHTML = footerTemplate();
  initHeaderBehavior();
  renderCartDrawer(); renderWishDrawer(); updateCounts();
  initMicroInteractions();
  initParallax();
  observeReveals();
  // mark active nav
  const path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links > a, .nav-links .nav-item > a').forEach(a=>{
    if(a.getAttribute('href') && a.getAttribute('href').split('?')[0]===path) a.classList.add('active');
  });
}

window.addEventListener('DOMContentLoaded', ()=>{
  mountShared();
  const pre = document.getElementById('preloader');
  if(pre){ setTimeout(()=>pre.classList.add('hide'), 900); }
  if(typeof pageInit==='function') pageInit();
});
