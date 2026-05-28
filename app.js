const products = [
  {
    id: 1,
    name: "PsyCube Micro - Genesis",
    category: "Microdose",
    price: 65.00,
    image: "assets/product_jar.png",
    shortDesc: "Sub-perceptual formula for enhanced creativity and focus.",
    longDesc: "The Genesis blend is meticulously formulated for daily integration. It offers a sub-perceptual experience designed to boost neuroplasticity, enhance creative problem solving, and alleviate mental fog. Ideal for entrepreneurs and creatives seeking a subtle cognitive lift without the intense psychoactive effects.",
    dosage: "125mg per capsule, 30 capsules per jar.",
    effects: ["Creativity", "Focus", "Elevated Mood"]
  },
  {
    id: 2,
    name: "PsyCube Macro - Zenith",
    category: "Macrodose",
    price: 110.00,
    image: "assets/product_jar.png",
    shortDesc: "A profound blend for introspective, guided journeys.",
    longDesc: "Zenith is curated for deep, introspective exploration. Best utilized in a safe, intentional setting, this blend provides an extended, meaningful journey into the self. Expect profound shifts in perspective and enhanced emotional processing. Consult our Educational Hub for Set & Setting protocols before use.",
    dosage: "500mg per capsule, 10 capsules per jar.",
    effects: ["Introspection", "Spiritual Connection", "Emotional Release"]
  },
  {
    id: 3,
    name: "PsyCube Cacao - Dark Roast",
    category: "Chocolate",
    price: 45.00,
    image: "assets/product_chocolate.png",
    shortDesc: "Premium artisanal dark chocolate integrated with functional blends.",
    longDesc: "A luxurious marriage of high-grade Ecuadorian cacao and our proprietary cognitive blend. The rich, earthy notes of the dark chocolate mask the natural earthiness of the active ingredients, offering a smooth, palatable entry into your journey. Divided into easily measurable geometric squares for precise dosing.",
    dosage: "4g total active compound. 10 geometric squares of 400mg each.",
    effects: ["Euphoria", "Sensory Enhancement", "Relaxation"]
  },
  {
    id: 4,
    name: "PsyCube Micro - Flow State",
    category: "Microdose",
    price: 70.00,
    image: "assets/product_jar.png",
    shortDesc: "Designed for deep work and sustained mental clarity.",
    longDesc: "Flow State combines our core microdose formula with complementary natural adaptogens to sustain prolonged periods of high concentration and reduce mental fatigue during demanding tasks.",
    dosage: "150mg per capsule, 30 capsules per jar.",
    effects: ["Flow", "Stamina", "Clarity"]
  },
  {
    id: 5,
    name: "Beginner Microdose Pack",
    category: "Pills",
    price: 24.99,
    image: "https://psilocybecubensisonline.com/wp-content/uploads/2025/10/tenweb_media_shr9o1pif-600x600.webp",
    shortDesc: "A selection of small, precisely measured capsules designed for newcomers.",
    longDesc: "This beginner microdose pack includes a selection of small, precisely measured capsules designed for newcomers to mindful exploration. The pack offers a gentle introduction to psilocybin, supporting safe and positive experiences. Each capsule is crafted with care, using sustainably sourced ingredients to promote wellness and personal growth. Ideal for those starting their journey, this pack encourages safe exploration and self-discovery.",
    dosage: "1 capsule per mindful session.",
    effects: ["Gentle Introduction", "Self-Discovery", "Personal Growth"]
  },
  {
    id: 6,
    name: "Enhanced Dose Capsules – Albino",
    category: "Pills",
    price: 33.99,
    image: "https://psilocybecubensisonline.com/wp-content/uploads/2025/10/tenweb_media_s88tibsrs.webp",
    shortDesc: "A potent experience for seasoned explorers seeking deeper insights.",
    longDesc: "These enhanced dose capsules contain Albino strain psilocybin, offering a more potent experience for seasoned explorers. Crafted for those with experience, they provide a stronger, more profound journey into mindfulness and self-awareness. The capsules are made with high-grade ingredients, ensuring purity and consistency. They are ideal for users seeking deeper insights and therapeutic benefits in a discreet form. (Original price: $44.99)",
    dosage: "For experienced users. Consult our exploration guidelines before use.",
    effects: ["Deeper Insights", "Therapeutic Benefits", "Self-Awareness"]
  },
  {
    id: 7,
    name: "Microdose Capsules – Golden Teacher",
    category: "Pills",
    price: 22.99,
    image: "https://psilocybecubensisonline.com/wp-content/uploads/2025/10/tenweb_media_swh17fbmp.webp",
    shortDesc: "Precisely measured doses designed to promote gentle, mindful exploration.",
    longDesc: "These microdose capsules contain precisely measured doses of Golden Teacher strain, designed to promote gentle, mindful exploration. Ideal for beginners and experienced users seeking subtle insights, they support personal growth and creative thinking. The capsules are made with high-quality, sustainably sourced ingredients to ensure safety and efficacy. Perfect for daily use or as part of a mindful routine, these capsules offer a discreet and convenient way to explore your journey. (Original price: $29.99)",
    dosage: "Perfect for daily use or as part of a mindful routine.",
    effects: ["Mindful Exploration", "Creative Thinking", "Personal Growth"]
  },
  {
    id: 8,
    name: "Standard Dose Pills – B+ Strain",
    category: "Pills",
    price: 26.99,
    image: "https://psilocybecubensisonline.com/wp-content/uploads/2025/10/tenweb_media_stywdyeyw.webp",
    shortDesc: "A balanced strain offering moderate, mindful journeys.",
    longDesc: "These standard dose pills feature the popular B+ strain, known for its balanced effects and reliable experience. Designed for users seeking a moderate, mindful journey, they are ideal for both recreational and therapeutic exploration. The pills are manufactured with precision, ensuring consistent potency and quality. Packaged discreetly, they provide a safe and effective way to enhance your personal growth and creative pursuits. (Original price: $34.99)",
    dosage: "For users seeking moderate journeys. Please read our guidelines before exploring.",
    effects: ["Balanced Experience", "Creative Pursuits", "Therapeutic Exploration"]
  }
];

let cart = [];

// --- Routing & Navigation ---
function navigate() {
  const hash = window.location.hash || '#home';
  let sectionId = hash;

  // Handle /#product?id=1
  if (hash.startsWith('#product')) {
    sectionId = '#product';
    const params = new URLSearchParams(hash.split('?')[1]);
    const productId = parseInt(params.get('id'));
    if (productId) renderProductDetail(productId);
  }

  // Update active section
  document.querySelectorAll('.page-section').forEach(sec => {
    sec.classList.remove('active');
  });
  const targetSection = document.querySelector(sectionId);
  if (targetSection) targetSection.classList.add('active');

  // Update active nav link
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === hash.split('?')[0]) {
      link.classList.add('active');
    }
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

window.addEventListener('hashchange', navigate);
window.addEventListener('DOMContentLoaded', () => {
  renderShop();
  navigate();
});

// --- Shop Rendering ---
function renderShop(filter = 'All') {
  const grid = document.getElementById('productGrid');
  grid.innerHTML = '';

  const filtered = filter === 'All'
    ? products
    : products.filter(p => p.category === filter);

  filtered.forEach(p => {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.onclick = () => window.location.hash = `#product?id=${p.id}`;
    card.innerHTML = `
      <img src="${p.image}" alt="${p.name}" class="product-img">
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <h3 class="product-name">${p.name}</h3>
        <div class="product-price" id="grid-price-${p.id}">$${p.price.toFixed(2)}</div>
        <div class="product-footer">
          <p style="font-size:0.9rem; color: var(--text-muted);">${p.shortDesc}</p>
        </div>
        <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 1rem;" onclick="event.stopPropagation()">
          <div style="display: flex; align-items: center; border: 1px solid var(--border-glass); border-radius: 6px; overflow: hidden; background: rgba(0,0,0,0.2);">
            <button onclick="updateQty('grid', ${p.id}, -1, ${p.price})" style="background: transparent; border: none; color: #fff; padding: 0.4rem 0.8rem; cursor: pointer;">-</button>
            <input type="number" id="grid-qty-${p.id}" value="1" min="1" onchange="updatePrice('grid', ${p.id}, ${p.price})" style="width: 40px; text-align: center; background: transparent; border: none; color: #fff; outline: none; -moz-appearance: textfield;">
            <button onclick="updateQty('grid', ${p.id}, 1, ${p.price})" style="background: transparent; border: none; color: #fff; padding: 0.4rem 0.8rem; cursor: pointer;">+</button>
          </div>
          <button class="btn btn-secondary" style="padding: 0.4rem 1rem;" onclick="addToCart(${p.id}, document.getElementById('grid-qty-${p.id}').value)">Add</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

// Filter listeners
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    e.target.classList.add('active');
    renderShop(e.target.innerText);
  });
});

// --- Product Detail Rendering ---
function renderProductDetail(id) {
  const p = products.find(prod => prod.id === id);
  const container = document.getElementById('productDetailContainer');
  if (!p) return;

  const relatedList = products.filter(prod => prod.category === p.category && prod.id !== p.id).slice(0, 4);
  let upsellHtml = '';
  if (relatedList.length > 0) {
    upsellHtml = `
      <div class="upsell-section">
        <h2>You Might Also Like</h2>
        <div class="upsell-grid">
          ${relatedList.map(r => `
            <div class="product-card" onclick="window.location.hash = '#product?id=${r.id}'; window.scrollTo(0, 0);">
              <img src="${r.image}" alt="${r.name}" class="product-img" style="height: 200px; width: 100%; object-fit: cover;">
              <div class="product-info" style="padding: 1rem;">
                <h3 class="product-name" style="font-size: 1.1rem; margin-bottom: 0.5rem;">${r.name}</h3>
                <div class="product-price" style="margin-bottom: 0;">$${r.price.toFixed(2)}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  container.innerHTML = `
    <div class="detail-img-wrapper">
      <img src="${p.image}" alt="${p.name}">
    </div>
    <div class="detail-info">
      <div class="product-category">${p.category}</div>
      <h1 class="detail-title">${p.name}</h1>
      <div class="detail-price" id="detail-price-${p.id}">$${p.price.toFixed(2)}</div>
      <p class="detail-desc">${p.longDesc}</p>
      
      <div style="display: flex; flex-wrap: wrap; gap: 1rem; align-items: center; margin-bottom: 2rem;">
        <div style="display: flex; align-items: center; border: 1px solid var(--border-glass); border-radius: 8px; overflow: hidden; background: rgba(0,0,0,0.2);">
          <button onclick="updateQty('detail', ${p.id}, -1, ${p.price})" style="background: transparent; border: none; color: #fff; padding: 0.8rem 1.2rem; cursor: pointer; font-size: 1.2rem;">-</button>
          <input type="number" id="detail-qty-${p.id}" value="1" min="1" onchange="updatePrice('detail', ${p.id}, ${p.price})" style="width: 50px; text-align: center; background: transparent; border: none; color: #fff; font-size: 1.1rem; outline: none; -moz-appearance: textfield;">
          <button onclick="updateQty('detail', ${p.id}, 1, ${p.price})" style="background: transparent; border: none; color: #fff; padding: 0.8rem 1.2rem; cursor: pointer; font-size: 1.2rem;">+</button>
        </div>
        <button class="btn btn-primary" onclick="addToCart(${p.id}, document.getElementById('detail-qty-${p.id}').value)">Add to Order — Discrete Shipping</button>
      </div>
  
      <div class="trust-badges" style="margin-bottom: 2rem; opacity: 1;">
        <span class="trust-badge">📦 100% Discreet Packaging</span>
        <span class="trust-badge">🔬 Lab Tested for Purity</span>
      </div>

      <div class="accordion">
        <div class="accordion-item active">
          <div class="accordion-header" onclick="toggleAccordion(this)">
            <span>Intended Experience</span>
            <span>-</span>
          </div>
          <div class="accordion-content" style="display:block;">
            ${p.effects.map(e => `• ${e}`).join('<br>')}
          </div>
        </div>
        <div class="accordion-item">
          <div class="accordion-header" onclick="toggleAccordion(this)">
            <span>Usage & Dosage</span>
            <span>+</span>
          </div>
          <div class="accordion-content">
            ${p.dosage}
            <br><br>
            <em>Start low, go slow. Allow up to 90 minutes for full integration before considering additional intake.</em>
          </div>
        </div>
        <div class="accordion-item">
          <div class="accordion-header" onclick="toggleAccordion(this)">
            <span>Safety & Mindset (Set & Setting)</span>
            <span>+</span>
          </div>
          <div class="accordion-content">
            We highly recommend visiting our Educational Hub before embarking on any macro-journey. Ensure you are in a safe, comfortable environment, free of immediate obligations, and ideally with a trusted guide or sitter.
          </div>
          </div>
        </div>
      </div>
    </div>
    ${upsellHtml}
  `;
}

function toggleAccordion(header) {
  const item = header.parentElement;
  const content = item.querySelector('.accordion-content');
  const icon = header.querySelectorAll('span')[1];

  if (item.classList.contains('active')) {
    item.classList.remove('active');
    content.style.display = 'none';
    icon.innerText = '+';
  } else {
    item.classList.add('active');
    content.style.display = 'block';
    icon.innerText = '-';
  }
}

// --- Cart Logic ---
function updateQty(type, id, delta, basePrice) {
  if (window.event) window.event.stopPropagation();
  const input = document.getElementById(`${type}-qty-${id}`);
  if (!input) return;
  let val = parseInt(input.value) || 1;
  val += delta;
  if (val < 1) val = 1;
  input.value = val;
  updatePrice(type, id, basePrice);
}

function updatePrice(type, id, basePrice) {
  if (window.event && window.event.type !== 'change') window.event.stopPropagation();
  const input = document.getElementById(`${type}-qty-${id}`);
  const priceDisplay = document.getElementById(type === 'grid' ? `grid-price-${id}` : `detail-price-${id}`);
  if (!input || !priceDisplay) return;
  let val = parseInt(input.value) || 1;
  if (val < 1) { val = 1; input.value = 1; }
  priceDisplay.innerText = '$' + (basePrice * val).toFixed(2);
}

function toggleCart() {
  document.getElementById('cartModal').classList.toggle('open');
  document.querySelector('.cart-overlay').classList.toggle('open');
}

function addToCart(id, qtyStr = '1') {
  if (window.event) window.event.stopPropagation();
  const p = products.find(prod => prod.id === id);
  const existing = cart.find(item => item.id === id);
  const qty = parseInt(qtyStr) || 1;
  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({ ...p, qty: qty });
  }
  updateCart();
  toggleCart();
}

function updateCart() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelector('.cart-count').innerText = count;

  const container = document.getElementById('cartItemsContainer');
  const totalEl = document.getElementById('cartTotalPrice');

  if (cart.length === 0) {
    container.innerHTML = '<p style="color: var(--text-muted);">Your cart is empty.</p>';
    totalEl.innerText = '$0.00';
    return;
  }

  let total = 0;
  container.innerHTML = cart.map(item => {
    total += item.price * item.qty;
    return `
      <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem; align-items: center;">
        <img src="${item.image}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 8px;">
        <div style="flex-grow: 1;">
          <h4 style="font-size: 1rem; margin-bottom: 0.2rem;">${item.name}</h4>
          <div style="color: var(--text-muted); font-size: 0.9rem;">Qty: ${item.qty}</div>
        </div>
        <div style="font-weight: 600;">$${(item.price * item.qty).toFixed(2)}</div>
        <button onclick="removeFromCart(${item.id})" style="background: none; border: none; color: var(--text-muted); cursor: pointer; font-size: 1.2rem;">✕</button>
      </div>
    `;
  }).join('');

  totalEl.innerText = `$${total.toFixed(2)}`;

  const checkoutContainer = document.getElementById('checkoutSummary');
  if (checkoutContainer) {
    if (cart.length === 0) {
      checkoutContainer.innerHTML = `
        <h3 style="margin-bottom: 1.5rem; font-size: 1.5rem;">Order Summary</h3>
        <p style="color: var(--text-muted);">Your cart is empty.</p>
      `;
    } else {
      let checkoutHtml = `<h3 style="margin-bottom: 1.5rem; font-size: 1.5rem;">Order Summary</h3>`;
      cart.forEach(item => {
        checkoutHtml += `
          <div style="display: flex; justify-content: space-between; margin-bottom: 1rem; align-items: center;">
            <div style="display: flex; gap: 0.8rem; align-items: center;">
              <img src="${item.image}" style="width: 40px; height: 40px; border-radius: 6px; object-fit: cover;">
              <span style="color: var(--text-muted); font-size: 0.95rem;">${item.name} <span style="color: #fff;">x ${item.qty}</span></span>
            </div>
            <span>$${(item.price * item.qty).toFixed(2)}</span>
          </div>
        `;
      });
      checkoutHtml += `
        <div style="border-top: 1px solid var(--border-glass); padding-top: 1rem; margin-top: 1rem; display: flex; justify-content: space-between; font-weight: 600; font-size: 1.2rem;">
          <span>Total</span>
          <span style="color: var(--accent-purple);">$${total.toFixed(2)}</span>
        </div>
      `;
      checkoutContainer.innerHTML = checkoutHtml;
    }
  }
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCart();
}

// --- Crypto Payment Logic ---
function completeOrder() {
  if (cart.length === 0) {
    alert("Your cart is empty. Please add items before checking out.");
    return;
  }
  
  // Generate random BTC address (mock format)
  const chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
  let addr = 'bc1q';
  for(let i=0; i<38; i++) {
    addr += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  
  document.getElementById('generatedCryptoAddress').innerText = addr;
  document.getElementById('cryptoModal').classList.add('open');
  document.getElementById('cryptoOverlay').classList.add('open');
}

function closeCryptoModal() {
  document.getElementById('cryptoModal').classList.remove('open');
  document.getElementById('cryptoOverlay').classList.remove('open');
}

function copyCryptoAddress() {
  const addr = document.getElementById('generatedCryptoAddress').innerText;
  navigator.clipboard.writeText(addr).then(() => {
    alert("Crypto address copied to clipboard!");
  }).catch(err => {
    console.error('Failed to copy', err);
    // Fallback
    const textArea = document.createElement("textarea");
    textArea.value = addr;
    document.body.appendChild(textArea);
    textArea.select();
    try {
      document.execCommand('copy');
      alert("Crypto address copied to clipboard!");
    } catch (e) {
      alert("Please manually copy the address.");
    }
    document.body.removeChild(textArea);
  });
}
