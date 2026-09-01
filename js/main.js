// Global State Management
let cart = JSON.parse(localStorage.getItem('giftshop_cart')) || [];
let wishlist = JSON.parse(localStorage.getItem('giftshop_wishlist')) || [];
let currentTheme = localStorage.getItem('giftshop_theme') || 'light';
let currentDirection = localStorage.getItem('giftshop_dir') || 'ltr';

// Initialize Theme & RTL on script load
document.documentElement.classList.toggle('dark', currentTheme === 'dark');
document.documentElement.dir = currentDirection;

document.addEventListener('DOMContentLoaded', () => {
  initThemeAndRTL();
  initHeaderAndMobileNav();
  initCartAndWishlist();
  initSearch();
  initBackToTop();
  initToast();
  initAccordions();
  initQuickViewModal();
  renderCartDrawer();
  renderWishlistDrawer();
  updateBadges();

  // Page Specific Inits
  if (document.getElementById('featured-products-grid')) {
    renderFeaturedProducts();
  }
  if (document.getElementById('shop-products-grid')) {
    initShopCatalog();
  }
  if (document.getElementById('testimonial-slider')) {
    initTestimonialSlider();
  }
  if (document.getElementById('personalization-form')) {
    initPersonalizationForm();
  }
  if (document.getElementById('contact-form')) {
    initContactForm();
  }
  if (document.getElementById('newsletter-form')) {
    initNewsletterForm();
  }
});

/* Theme & RTL Initialization */
function initThemeAndRTL() {
  const themeBtns = document.querySelectorAll('.theme-toggle-btn');
  const rtlBtns = document.querySelectorAll('.rtl-toggle-btn');

  themeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentTheme = currentTheme === 'light' ? 'dark' : 'light';
      localStorage.setItem('giftshop_theme', currentTheme);
      document.documentElement.classList.toggle('dark', currentTheme === 'dark');
      showToast(`Switched to ${currentTheme.toUpperCase()} mode!`, 'info');
    });
  });

  rtlBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      currentDirection = currentDirection === 'ltr' ? 'rtl' : 'ltr';
      localStorage.setItem('giftshop_dir', currentDirection);
      document.documentElement.dir = currentDirection;
      showToast(`Layout orientation: ${currentDirection.toUpperCase()}`, 'info');
    });
  });
}

/* Header & Mobile Drawer Navigation */
function initHeaderAndMobileNav() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const closeMobileMenuBtn = document.getElementById('close-mobile-menu');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const xButton = document.querySelector('#mobile-drawer .fa-xmark')?.closest('button');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileDrawer.classList.remove('translate-x-full');
      mobileDrawer.classList.remove('-translate-x-full');
    });
  }

  const closeMenu = () => {
    const isRtl = document.documentElement.dir === 'rtl';
    if (isRtl) {
      mobileDrawer.classList.add('-translate-x-full');
    } else {
      mobileDrawer.classList.add('translate-x-full');
    }
  };

  if (closeMobileMenuBtn && mobileDrawer) {
    closeMobileMenuBtn.addEventListener('click', closeMenu);
  }
  
  if (xButton && mobileDrawer) {
    xButton.addEventListener('click', closeMenu);
  }
}

/* Cart & Wishlist Drawers */
function initCartAndWishlist() {
  const cartTrigger = document.querySelectorAll('.cart-trigger-btn');
  const cartClose = document.getElementById('close-cart-drawer');
  const cartDrawer = document.getElementById('cart-drawer');

  const wishlistTrigger = document.querySelectorAll('.wishlist-trigger-btn');
  const wishlistClose = document.getElementById('close-wishlist-drawer');
  const wishlistDrawer = document.getElementById('wishlist-drawer');

  cartTrigger.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (cartDrawer) cartDrawer.classList.remove('hidden');
    });
  });

  if (cartClose && cartDrawer) {
    cartClose.addEventListener('click', () => cartDrawer.classList.add('hidden'));
  }

  wishlistTrigger.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      if (wishlistDrawer) wishlistDrawer.classList.remove('hidden');
    });
  });

  if (wishlistClose && wishlistDrawer) {
    wishlistClose.addEventListener('click', () => wishlistDrawer.classList.add('hidden'));
  }
}

function updateBadges() {
  const cartCountBadges = document.querySelectorAll('.cart-count-badge');
  const wishlistCountBadges = document.querySelectorAll('.wishlist-count-badge');

  const cartTotalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  cartCountBadges.forEach(b => {
    b.textContent = cartTotalItems;
    b.classList.toggle('hidden', cartTotalItems === 0);
  });

  wishlistCountBadges.forEach(b => {
    b.textContent = wishlist.length;
    b.classList.toggle('hidden', wishlist.length === 0);
  });
}

function addToCart(productId, quantity = 1, customNote = '') {
  const product = PRODUCTS_DATA.find(p => p.id === productId);
  if (!product) return;

  const existingIndex = cart.findIndex(item => item.id === productId && item.customNote === customNote);
  if (existingIndex > -1) {
    cart[existingIndex].quantity += quantity;
  } else {
    cart.push({
      ...product,
      quantity,
      customNote
    });
  }

  localStorage.setItem('giftshop_cart', JSON.stringify(cart));
  updateBadges();
  renderCartDrawer();
  showToast(`Added "${product.name}" to cart!`, 'success');
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem('giftshop_cart', JSON.stringify(cart));
  updateBadges();
  renderCartDrawer();
  showToast('Item removed from cart', 'info');
}

function updateCartQuantity(index, delta) {
  if (cart[index]) {
    cart[index].quantity += delta;
    if (cart[index].quantity <= 0) {
      cart.splice(index, 1);
    }
    localStorage.setItem('giftshop_cart', JSON.stringify(cart));
    updateBadges();
    renderCartDrawer();
  }
}

function toggleWishlist(productId) {
  const index = wishlist.findIndex(id => id === productId);
  const product = PRODUCTS_DATA.find(p => p.id === productId);

  if (index > -1) {
    wishlist.splice(index, 1);
    showToast(`Removed "${product ? product.name : 'item'}" from wishlist`, 'info');
  } else {
    wishlist.push(productId);
    showToast(`Added "${product ? product.name : 'item'}" to wishlist!`, 'success');
  }

  localStorage.setItem('giftshop_wishlist', JSON.stringify(wishlist));
  updateBadges();
  renderWishlistDrawer();
  updateWishlistIconState();
}

function updateWishlistIconState() {
  const buttons = document.querySelectorAll('[data-wishlist-id]');
  buttons.forEach(btn => {
    const id = btn.getAttribute('data-wishlist-id');
    const isWishlisted = wishlist.includes(id);
    const icon = btn.querySelector('svg');
    if (icon) {
      if (isWishlisted) {
        icon.setAttribute('fill', '#FF6B6B');
        icon.setAttribute('stroke', '#FF6B6B');
      } else {
        icon.setAttribute('fill', 'none');
        icon.setAttribute('stroke', 'currentColor');
      }
    }
  });
}

function renderCartDrawer() {
  const container = document.getElementById('cart-items-container');
  const subtotalEl = document.getElementById('cart-subtotal');
  const totalEl = document.getElementById('cart-total');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="text-center py-12">
        <div class="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"></path></svg>
        </div>
        <p class="text-gray-500 dark:text-gray-400 font-medium">Your cart is empty</p>
        <a href="shop.html" class="inline-block mt-4 text-sm font-semibold text-coral hover:underline">Explore Products &rarr;</a>
      </div>
    `;
    if (subtotalEl) subtotalEl.textContent = '$0.00';
    if (totalEl) totalEl.textContent = '$0.00';
    return;
  }

  let subtotal = 0;
  container.innerHTML = cart.map((item, idx) => {
    const itemTotal = item.price * item.quantity;
    subtotal += itemTotal;
    return `
      <div class="flex items-center gap-4 py-4 border-b border-gray-100 dark:border-gray-800">
        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded-xl shadow-sm">
        <div class="flex-1 min-w-0">
          <h4 class="text-sm font-semibold text-gray-900 dark:text-white truncate">${item.name}</h4>
          <p class="text-xs text-gray-500 dark:text-gray-400">$${item.price.toFixed(2)} each</p>
          ${item.customNote ? `<p class="text-xs text-coral font-medium mt-1">Note: "${item.customNote}"</p>` : ''}
          <div class="flex items-center gap-2 mt-2">
            <button onclick="updateCartQuantity(${idx}, -1)" class="w-6 h-6 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 flex items-center justify-center font-bold hover:bg-gray-200 dark:hover:bg-gray-700">-</button>
            <span class="text-xs font-semibold px-2">${item.quantity}</span>
            <button onclick="updateCartQuantity(${idx}, 1)" class="w-6 h-6 rounded-md bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 flex items-center justify-center font-bold hover:bg-gray-200 dark:hover:bg-gray-700">+</button>
          </div>
        </div>
        <div class="text-right">
          <p class="text-sm font-bold text-gray-900 dark:text-white">$${itemTotal.toFixed(2)}</p>
          <button onclick="removeFromCart(${idx})" class="text-xs text-red-500 hover:underline mt-2 inline-block">Remove</button>
        </div>
      </div>
    `;
  }).join('');

  const shipping = subtotal > 50 ? 0 : 4.99;
  if (subtotalEl) subtotalEl.textContent = `$${subtotal.toFixed(2)}`;
  if (totalEl) totalEl.textContent = `$${(subtotal + (subtotal > 0 ? shipping : 0)).toFixed(2)}`;
}

function renderWishlistDrawer() {
  const container = document.getElementById('wishlist-items-container');
  if (!container) return;

  const wishlistedProducts = PRODUCTS_DATA.filter(p => wishlist.includes(p.id));

  if (wishlistedProducts.length === 0) {
    container.innerHTML = `
      <div class="text-center py-12">
        <div class="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-600 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
          <svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.684a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
        </div>
        <p class="text-gray-500 dark:text-gray-400 font-medium">Your wishlist is empty</p>
      </div>
    `;
    return;
  }

  container.innerHTML = wishlistedProducts.map(p => `
    <div class="flex items-center gap-4 py-4 border-b border-gray-100 dark:border-gray-800">
      <img src="${p.image}" alt="${p.name}" class="w-16 h-16 object-cover rounded-xl shadow-sm">
      <div class="flex-1 min-w-0">
        <h4 class="text-sm font-semibold text-gray-900 dark:text-white truncate">${p.name}</h4>
        <p class="text-xs font-bold text-coral">$${p.price.toFixed(2)}</p>
      </div>
      <div class="flex flex-col gap-2">
        <button onclick="addToCart('${p.id}')" class="px-3 py-1 bg-forest text-white text-xs rounded-full font-medium shadow-sm hover:opacity-90">Add to Cart</button>
        <button onclick="toggleWishlist('${p.id}')" class="text-xs text-gray-400 hover:text-red-500">Remove</button>
      </div>
    </div>
  `).join('');
}

/* Quick View Modal */
function initQuickViewModal() {
  const modal = document.getElementById('quick-view-modal');
  const closeBtn = document.getElementById('close-quick-view');
  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
  }
}

function openQuickView(productId) {
  const product = PRODUCTS_DATA.find(p => p.id === productId);
  const modal = document.getElementById('quick-view-modal');
  const content = document.getElementById('quick-view-content');

  if (!product || !modal || !content) return;

  content.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
      <div class="rounded-2xl overflow-hidden shadow-md">
        <img src="${product.image}" alt="${product.name}" class="w-full h-72 md:h-80 object-cover">
      </div>
      <div class="space-y-4">
        <span class="badge-coral">${product.badge}</span>
        <h3 class="text-2xl font-bold font-heading text-gray-900 dark:text-white">${product.name}</h3>
        <div class="flex items-center gap-2">
          <div class="flex text-amber-400">
            ${'★'.repeat(Math.floor(product.rating))}
          </div>
          <span class="text-xs font-semibold text-gray-600 dark:text-gray-300">${product.rating} (${product.reviewsCount} reviews)</span>
        </div>
        <div class="flex items-baseline gap-3">
          <span class="text-2xl font-extrabold text-gray-900 dark:text-white">$${product.price.toFixed(2)}</span>
          <span class="text-sm line-through text-gray-400">$${product.originalPrice.toFixed(2)}</span>
        </div>
        <p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">${product.description}</p>
        
        ${product.isPersonalized ? `
          <div class="pt-2">
            <label class="block text-xs font-bold text-gray-700 dark:text-gray-300 mb-1">Custom Name / Message Engraving (Optional)</label>
            <input type="text" id="quick-custom-note" placeholder="e.g. Happy Anniversary Sarah & Mark 2026" class="w-full px-3 py-2 text-sm rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white focus:outline-none focus:border-coral">
          </div>
        ` : ''}

        <div class="flex items-center gap-4 pt-4">
          <button onclick="addToCartFromQuickView('${product.id}')" class="btn-coral flex-1 py-3 text-sm font-semibold">
            Add to Shopping Cart
          </button>
          <button onclick="toggleWishlist('${product.id}')" class="p-3 rounded-full border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 text-coral">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.684a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
          </button>
        </div>
      </div>
    </div>
  `;

  modal.classList.remove('hidden');
}

function addToCartFromQuickView(productId) {
  const noteInput = document.getElementById('quick-custom-note');
  const note = noteInput ? noteInput.value.trim() : '';
  addToCart(productId, 1, note);
  const modal = document.getElementById('quick-view-modal');
  if (modal) modal.classList.add('hidden');
}

/* Home Page Product Cards Renderer */
function renderFeaturedProducts() {
  const grid = document.getElementById('featured-products-grid');
  if (!grid) return;

  const featured = PRODUCTS_DATA.slice(0, 6);
  grid.innerHTML = featured.map(p => createProductCardHTML(p)).join('');
  updateWishlistIconState();
}

function createProductCardHTML(p) {
  return `
    <div class="glass-panel rounded-3xl overflow-hidden card-hover flex flex-col justify-between group relative border border-gray-100 dark:border-gray-800 sm:[&:last-child:nth-child(odd)]:col-span-2 lg:[&:last-child:nth-child(odd)]:col-span-1 sm:[&:last-child:nth-child(odd)]:w-[calc(50%-0.75rem)] lg:[&:last-child:nth-child(odd)]:w-full sm:[&:last-child:nth-child(odd)]:mx-auto lg:[&:last-child:nth-child(odd)]:mx-0">
      <div class="relative overflow-hidden aspect-square">
        <img src="${p.image}" alt="${p.name}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">
        <div class="absolute top-4 left-4 z-10">
          <span class="badge-coral shadow-sm">${p.badge}</span>
        </div>
        <button data-wishlist-id="${p.id}" onclick="toggleWishlist('${p.id}')" class="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-md text-gray-700 dark:text-gray-200 hover:text-coral transition-colors">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.684a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
        </button>
        <div class="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
          <button onclick="openQuickView('${p.id}')" class="px-4 py-2 bg-white text-gray-900 rounded-full font-semibold text-xs shadow-lg hover:bg-coral hover:text-white transition-all">Quick View</button>
        </div>
      </div>
      <div class="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400 mb-2">
            <span>${p.category}</span>
            <div class="flex items-center gap-1 text-amber-400 font-semibold">
              ★ <span>${p.rating}</span>
            </div>
          </div>
          <h3 class="font-bold text-base text-gray-900 dark:text-white mb-2 line-clamp-1 group-hover:text-coral transition-colors">${p.name}</h3>
        </div>
        <div class="pt-3 border-t border-gray-100 dark:border-gray-800 flex items-center justify-between mt-3">
          <div>
            <span class="text-lg font-extrabold text-gray-900 dark:text-white">$${p.price.toFixed(2)}</span>
            <span class="text-xs line-through text-gray-400 ml-1">$${p.originalPrice.toFixed(2)}</span>
          </div>
          <button onclick="addToCart('${p.id}')" class="btn-forest text-xs py-2 px-4 font-semibold shadow-sm hover:scale-105">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  `;
}

/* Shop Catalog Page Search, Filters & Sorting */
function initShopCatalog() {
  const grid = document.getElementById('shop-products-grid');
  const searchInput = document.getElementById('shop-search-input');
  const categoryFilter = document.getElementById('shop-category-filter');
  const occasionFilter = document.getElementById('shop-occasion-filter');
  const sortFilter = document.getElementById('shop-sort-filter');
  const priceRange = document.getElementById('shop-price-range');
  const priceValueDisplay = document.getElementById('price-value-display');
  const countDisplay = document.getElementById('results-count');

  if (!grid) return;

  function filterAndRender() {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const selectedCategory = categoryFilter ? categoryFilter.value : 'all';
    const selectedOccasion = occasionFilter ? occasionFilter.value : 'all';
    const sortVal = sortFilter ? sortFilter.value : 'default';
    const maxPrice = priceRange ? parseFloat(priceRange.value) : 100;

    if (priceValueDisplay) priceValueDisplay.textContent = `$${maxPrice}`;

    let filtered = PRODUCTS_DATA.filter(p => {
      const matchSearch = p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query);
      const matchCat = selectedCategory === 'all' || p.category === selectedCategory;
      const matchOccasion = selectedOccasion === 'all' || p.occasion === selectedOccasion;
      const matchPrice = p.price <= maxPrice;
      return matchSearch && matchCat && matchOccasion && matchPrice;
    });

    if (sortVal === 'price-low') filtered.sort((a, b) => a.price - b.price);
    if (sortVal === 'price-high') filtered.sort((a, b) => b.price - a.price);
    if (sortVal === 'rating') filtered.sort((a, b) => b.rating - a.rating);

    if (countDisplay) countDisplay.textContent = `${filtered.length} products found`;

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="col-span-full text-center py-16">
          <p class="text-xl font-bold text-gray-700 dark:text-gray-300">No matching gifts found</p>
          <p class="text-sm text-gray-500 dark:text-gray-400 mt-2">Try clearing your filters or search terms.</p>
        </div>
      `;
    } else {
      grid.innerHTML = filtered.map(p => createProductCardHTML(p)).join('');
      updateWishlistIconState();
    }
  }

  if (searchInput) searchInput.addEventListener('input', filterAndRender);
  if (categoryFilter) categoryFilter.addEventListener('change', filterAndRender);
  if (occasionFilter) occasionFilter.addEventListener('change', filterAndRender);
  if (sortFilter) sortFilter.addEventListener('change', filterAndRender);
  if (priceRange) priceRange.addEventListener('input', filterAndRender);

  filterAndRender();
}

/* Header Live Search Overlay */
function initSearch() {
  const searchInputs = document.querySelectorAll('.header-search-input');
  searchInputs.forEach(input => {
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const val = input.value.trim();
        window.location.href = `shop.html?search=${encodeURIComponent(val)}`;
      }
    });
  });
}

/* Testimonial Carousel Slider */
function initTestimonialSlider() {
  const container = document.getElementById('testimonial-slider');
  const prevBtn = document.getElementById('prev-testimonial');
  const nextBtn = document.getElementById('next-testimonial');
  if (!container) return;

  let currentIndex = 0;

  function renderSlide() {
    const review = REVIEWS_DATA[currentIndex];
    container.innerHTML = `
      <div class="glass-panel rounded-3xl p-8 md:p-12 text-center max-w-3xl mx-auto shadow-xl relative border border-gray-100 dark:border-gray-800">
        <div class="flex justify-center text-amber-400 mb-4 text-lg">
          ${'★'.repeat(review.rating)}
        </div>
        <p class="text-lg md:text-xl font-medium text-gray-800 dark:text-gray-200 italic mb-8 leading-relaxed">
          "${review.text}"
        </p>
        <div class="flex items-center justify-center gap-4">
          <img src="${review.avatar}" alt="${review.name}" class="w-14 h-14 rounded-full object-cover ring-4 ring-coral/20">
          <div class="text-left">
            <h4 class="font-bold text-gray-900 dark:text-white font-heading">${review.name}</h4>
            <p class="text-xs text-forest dark:text-emerald-400 font-semibold">${review.role} • ${review.date}</p>
          </div>
        </div>
      </div>
    `;
  }

  if (prevBtn) {
    prevBtn.addEventListener('click', () => {
      currentIndex = (currentIndex - 1 + REVIEWS_DATA.length) % REVIEWS_DATA.length;
      renderSlide();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % REVIEWS_DATA.length;
      renderSlide();
    });
  }

  renderSlide();
  setInterval(() => {
    currentIndex = (currentIndex + 1) % REVIEWS_DATA.length;
    renderSlide();
  }, 6000);
}

/* Accordions (FAQ) */
function initAccordions() {
  const accordionBtns = document.querySelectorAll('.accordion-btn');
  accordionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const content = btn.nextElementSibling;
      const icon = btn.querySelector('.accordion-icon');
      if (content) {
        content.classList.toggle('hidden');
      }
      if (icon) {
        icon.classList.toggle('rotate-180');
      }
    });
  });
}

/* Forms Submissions Feedback */
function initPersonalizationForm() {
  const form = document.getElementById('personalization-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Your custom inquiry has been submitted! We will reach out within 24h.', 'success');
    form.reset();
  });
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Thank you for contacting us! Message sent successfully.', 'success');
    form.reset();
  });
}

function initNewsletterForm() {
  const forms = document.querySelectorAll('.newsletter-form');
  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Subscribed! Check your inbox for your 15% discount coupon.', 'success');
      form.reset();
    });
  });
}

/* Back to Top Floating Button */
function initBackToTop() {
  const btn = document.getElementById('back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      btn.classList.remove('opacity-0', 'pointer-events-none');
      btn.classList.add('opacity-100');
    } else {
      btn.classList.add('opacity-0', 'pointer-events-none');
      btn.classList.remove('opacity-100');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* Toast Notifications */
function initToast() {
  if (!document.getElementById('toast-container')) {
    const div = document.createElement('div');
    div.id = 'toast-container';
    div.className = 'fixed bottom-6 right-6 z-50 flex flex-col gap-3 pointer-events-none';
    document.body.appendChild(div);
  }
}

function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  const bg = type === 'success' ? 'bg-forest text-white' : 'bg-gray-900 text-white dark:bg-gray-100 dark:text-gray-900';
  toast.className = `${bg} px-5 py-3.5 rounded-2xl shadow-xl font-medium text-sm transition-all duration-300 transform translate-y-4 opacity-0 pointer-events-auto flex items-center gap-3`;
  toast.innerHTML = `
    <span class="w-2.5 h-2.5 rounded-full ${type === 'success' ? 'bg-coral' : 'bg-emerald-400'} animate-ping"></span>
    <span>${message}</span>
  `;

  container.appendChild(toast);
  requestAnimationFrame(() => {
    toast.classList.remove('translate-y-4', 'opacity-0');
  });

  setTimeout(() => {
    toast.classList.add('translate-y-4', 'opacity-0');
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
