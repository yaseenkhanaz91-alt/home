// ===== Global State =====
let products = [];
let cart = [];

// ===== Initialize =====
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
    loadCart();
    initializeEventListeners();
    
    // Page-specific initialization
    if (window.location.pathname.includes('shop.html')) {
        initializeShopPage();
    } else if (window.location.pathname.includes('product.html')) {
        initializeProductPage();
    } else if (window.location.pathname.includes('cart.html')) {
        initializeCartPage();
    } else if (window.location.pathname.includes('checkout.html')) {
        initializeCheckoutPage();
    } else {
        initializeHomePage();
    }
});

// ===== Data Loading =====
async function loadProducts() {
    try {
        // Determine base path based on current URL
        const basePath = window.location.pathname.includes('/pages/') ? '../data/' : 'data/';
        const response = await fetch(basePath + 'products.json');
        const data = await response.json();
        products = data.products;
    } catch (error) {
        console.error('Error loading products:', error);
    }
}

function loadCart() {
    const savedCart = localStorage.getItem('aiHomeStoreCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartCount();
    }
}

function saveCart() {
    localStorage.setItem('aiHomeStoreCart', JSON.stringify(cart));
    updateCartCount();
}

// ===== Event Listeners =====
function initializeEventListeners() {
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');
    
    if (mobileMenuBtn && navMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });
    }

    // Search functionality
    const searchBtn = document.getElementById('search-btn');
    const searchOverlay = document.getElementById('search-overlay');
    const searchClose = document.getElementById('search-close');
    const searchInput = document.getElementById('search-input');

    if (searchBtn && searchOverlay) {
        searchBtn.addEventListener('click', () => {
            searchOverlay.classList.add('active');
            searchInput?.focus();
        });
    }

    if (searchClose && searchOverlay) {
        searchClose.addEventListener('click', () => {
            searchOverlay.classList.remove('active');
        });
    }

    if (searchOverlay) {
        searchOverlay.addEventListener('click', (e) => {
            if (e.target === searchOverlay) {
                searchOverlay.classList.remove('active');
            }
        });
    }

    // Cart button
    const cartBtn = document.getElementById('cart-btn');
    if (cartBtn) {
        cartBtn.addEventListener('click', () => {
            window.location.href = 'pages/cart.html';
        });
    }

    // Sticky navbar effect
    const navbar = document.getElementById('navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }

    // Newsletter form
    const newsletterForm = document.getElementById('newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Thank you for subscribing! Check your email for exclusive deals.');
            newsletterForm.reset();
        });
    }
}

// ===== Cart Functions =====
function updateCartCount() {
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
    }
}

function addToCart(productId, quantity = 1) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity
        });
    }

    saveCart();
    showNotification('Product added to cart!', 'success');
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    renderCart();
    showNotification('Product removed from cart', 'info');
}

function updateCartQuantity(productId, quantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        if (quantity <= 0) {
            removeFromCart(productId);
        } else {
            item.quantity = quantity;
            saveCart();
            renderCart();
        }
    }
}

function getCartTotal() {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

function clearCart() {
    cart = [];
    saveCart();
}

// ===== Notification System =====
function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 15px 25px;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);

// ===== Home Page =====
function initializeHomePage() {
    renderCategories();
    renderTrendingProducts();
    renderBestSellers();
    setupProductSlider();
}

function renderCategories() {
    const categoryGrid = document.getElementById('category-grid');
    if (!categoryGrid) return;

    const categories = [
        { name: 'Kitchen Essentials', image: 'https://picsum.photos/seed/cat-kitchen/300/200' },
        { name: 'Bathroom Essentials', image: 'https://picsum.photos/seed/cat-bathroom/300/200' },
        { name: 'Home Storage', image: 'https://picsum.photos/seed/cat-storage/300/200' },
        { name: 'Furniture', image: 'https://picsum.photos/seed/cat-furniture/300/200' },
        { name: 'Floor Mats', image: 'https://picsum.photos/seed/cat-mats/300/200' },
        { name: 'Kids Essentials', image: 'https://picsum.photos/seed/cat-kids/300/200' }
    ];

    categoryGrid.innerHTML = categories.map(cat => `
        <div class="category-card" onclick="window.location.href='pages/shop.html?category=${encodeURIComponent(cat.name)}'">
            <img src="${cat.image}" alt="${cat.name}">
            <h3>${cat.name}</h3>
        </div>
    `).join('');
}

function renderTrendingProducts() {
    const slider = document.getElementById('trending-slider');
    if (!slider) return;

    const trending = products.slice(0, 10);
    slider.innerHTML = trending.map(product => createProductCard(product)).join('');
}

function renderBestSellers() {
    const grid = document.getElementById('best-sellers-grid');
    if (!grid) return;

    const bestSellers = products
        .sort((a, b) => b.reviews - a.reviews)
        .slice(0, 8);
    
    grid.innerHTML = bestSellers.map(product => createProductCard(product)).join('');
}

function createProductCard(product) {
    return `
        <div class="product-card">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}">
                <span class="product-badge">${product.discount}% OFF</span>
                <div class="product-actions">
                    <button class="product-action-btn" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                    <button class="product-action-btn">
                        <i class="fas fa-heart"></i>
                    </button>
                    <button class="product-action-btn" onclick="window.location.href='pages/product.html?id=${product.id}'">
                        <i class="fas fa-eye"></i>
                    </button>
                </div>
            </div>
            <div class="product-info">
                <p class="product-category">${product.category}</p>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <span class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
                    <span class="rating-count">(${product.reviews})</span>
                </div>
                <div class="product-price">
                    <span class="current-price">$${product.price}</span>
                    <span class="original-price">$${product.originalPrice}</span>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">Add to Cart</button>
            </div>
        </div>
    `;
}

function setupProductSlider() {
    const slider = document.getElementById('trending-slider');
    const prevBtn = document.getElementById('trending-prev');
    const nextBtn = document.getElementById('trending-next');

    if (slider && prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            slider.scrollBy({ left: -300, behavior: 'smooth' });
        });

        nextBtn.addEventListener('click', () => {
            slider.scrollBy({ left: 300, behavior: 'smooth' });
        });
    }
}

// ===== Shop Page =====
function initializeShopPage() {
    renderShopProducts(products);
    setupShopFilters();
    
    // Check for category filter in URL
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    if (category) {
        filterByCategory(category);
    }
}

function renderShopProducts(productsToRender) {
    const grid = document.getElementById('shop-products-grid');
    const count = document.getElementById('results-count');
    
    if (!grid) return;

    if (productsToRender.length === 0) {
        grid.innerHTML = '<p class="no-products">No products found matching your criteria.</p>';
        if (count) count.textContent = '0 products';
        return;
    }

    grid.innerHTML = productsToRender.map(product => createProductCard(product)).join('');
    if (count) count.textContent = `${productsToRender.length} products`;
}

function setupShopFilters() {
    const searchInput = document.getElementById('shop-search');
    const categorySelect = document.getElementById('category-filter');
    const priceSelect = document.getElementById('price-filter');
    const sortSelect = document.getElementById('sort-filter');

    let filteredProducts = [...products];

    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            filteredProducts = filterProducts(e.target.value, categorySelect?.value, priceSelect?.value, sortSelect?.value);
            renderShopProducts(filteredProducts);
        });
    }

    if (categorySelect) {
        // Populate categories
        const categories = [...new Set(products.map(p => p.category))];
        categorySelect.innerHTML = '<option value="">All Categories</option>' +
            categories.map(cat => `<option value="${cat}">${cat}</option>`).join('');
        
        categorySelect.addEventListener('change', () => {
            filteredProducts = filterProducts(searchInput?.value, categorySelect.value, priceSelect?.value, sortSelect?.value);
            renderShopProducts(filteredProducts);
        });
    }

    if (priceSelect) {
        priceSelect.addEventListener('change', () => {
            filteredProducts = filterProducts(searchInput?.value, categorySelect?.value, priceSelect.value, sortSelect?.value);
            renderShopProducts(filteredProducts);
        });
    }

    if (sortSelect) {
        sortSelect.addEventListener('change', () => {
            filteredProducts = filterProducts(searchInput?.value, categorySelect?.value, priceSelect?.value, sortSelect.value);
            renderShopProducts(filteredProducts);
        });
    }
}

function filterProducts(search = '', category = '', price = '', sort = '') {
    let filtered = [...products];

    // Search filter
    if (search) {
        const searchLower = search.toLowerCase();
        filtered = filtered.filter(p => 
            p.name.toLowerCase().includes(searchLower) ||
            p.category.toLowerCase().includes(searchLower) ||
            p.description.toLowerCase().includes(searchLower)
        );
    }

    // Category filter
    if (category) {
        filtered = filtered.filter(p => p.category === category);
    }

    // Price filter
    if (price) {
        switch(price) {
            case '0-50':
                filtered = filtered.filter(p => p.price <= 50);
                break;
            case '50-100':
                filtered = filtered.filter(p => p.price > 50 && p.price <= 100);
                break;
            case '100-500':
                filtered = filtered.filter(p => p.price > 100 && p.price <= 500);
                break;
            case '500-1000':
                filtered = filtered.filter(p => p.price > 500 && p.price <= 1000);
                break;
            case '1000+':
                filtered = filtered.filter(p => p.price > 1000);
                break;
        }
    }

    // Sort
    if (sort) {
        switch(sort) {
            case 'price-asc':
                filtered.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                filtered.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                filtered.sort((a, b) => b.rating - a.rating);
                break;
            case 'reviews':
                filtered.sort((a, b) => b.reviews - a.reviews);
                break;
        }
    }

    return filtered;
}

function filterByCategory(category) {
    const categorySelect = document.getElementById('category-filter');
    if (categorySelect) {
        categorySelect.value = category;
        const filtered = filterProducts('', category, '', '');
        renderShopProducts(filtered);
    }
}

// ===== Product Page =====
function initializeProductPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    
    if (!productId) {
        window.location.href = 'shop.html';
        return;
    }

    const product = products.find(p => p.id === productId);
    if (!product) {
        window.location.href = 'shop.html';
        return;
    }

    renderProductDetail(product);
}

function renderProductDetail(product) {
    const mainImage = document.getElementById('product-main-image');
    const thumbnails = document.getElementById('product-thumbnails');
    const category = document.getElementById('product-detail-category');
    const name = document.getElementById('product-detail-name');
    const rating = document.getElementById('product-detail-rating');
    const price = document.getElementById('product-detail-price');
    const description = document.getElementById('product-detail-description');
    const quantityInput = document.getElementById('quantity-input');
    const addToCartBtn = document.getElementById('product-add-to-cart');

    if (mainImage) {
        mainImage.src = product.image;
    }

    if (thumbnails) {
        // Generate placeholder thumbnails
        thumbnails.innerHTML = [1, 2, 3, 4].map((i, index) => `
            <div class="thumbnail ${index === 0 ? 'active' : ''}" onclick="changeImage(this, '${product.image}')">
                <img src="${product.image}" alt="${product.name}">
            </div>
        `).join('');
    }

    if (category) category.textContent = product.category;
    if (name) name.textContent = product.name;
    if (rating) {
        rating.innerHTML = `
            <span class="stars">${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}</span>
            <span class="rating-count">${product.rating} (${product.reviews} reviews)</span>
        `;
    }
    if (price) {
        price.innerHTML = `
            <span class="current-price">$${product.price}</span>
            <span class="original-price">$${product.originalPrice}</span>
            <span class="product-badge">${product.discount}% OFF</span>
        `;
    }
    if (description) description.textContent = product.description;

    if (addToCartBtn) {
        addToCartBtn.addEventListener('click', () => {
            const quantity = parseInt(quantityInput?.value) || 1;
            addToCart(product.id, quantity);
        });
    }
}

function changeImage(thumbnail, src) {
    const mainImage = document.getElementById('product-main-image');
    if (mainImage) {
        mainImage.src = src;
    }
    
    document.querySelectorAll('.thumbnail').forEach(t => t.classList.remove('active'));
    thumbnail.classList.add('active');
}

// ===== Cart Page =====
function initializeCartPage() {
    renderCart();
}

function renderCart() {
    const cartItemsContainer = document.getElementById('cart-items');
    const cartSummary = document.getElementById('cart-summary');
    const emptyCart = document.getElementById('empty-cart');

    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        if (emptyCart) emptyCart.style.display = 'block';
        if (cartItemsContainer) cartItemsContainer.style.display = 'none';
        if (cartSummary) cartSummary.style.display = 'none';
        return;
    }

    if (emptyCart) emptyCart.style.display = 'none';
    if (cartItemsContainer) cartItemsContainer.style.display = 'block';
    if (cartSummary) cartSummary.style.display = 'block';

    const itemsList = document.getElementById('cart-items-list');
    if (itemsList) {
        itemsList.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <img src="${item.image}" alt="${item.name}">
                    <div>
                        <h4>${item.name}</h4>
                        <p>${item.category}</p>
                    </div>
                </div>
                <div class="quantity-controls">
                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity - 1})">-</button>
                    <input type="number" value="${item.quantity}" min="1" onchange="updateCartQuantity(${item.id}, parseInt(this.value))">
                    <button onclick="updateCartQuantity(${item.id}, ${item.quantity + 1})">+</button>
                </div>
                <div class="item-total">$${(item.price * item.quantity).toFixed(2)}</div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
    }

    const subtotal = getCartTotal();
    const shipping = subtotal > 50 ? 0 : 9.99;
    const total = subtotal + shipping;

    const summaryContent = document.getElementById('cart-summary-content');
    if (summaryContent) {
        summaryContent.innerHTML = `
            <div class="summary-row">
                <span>Subtotal</span>
                <span>$${subtotal.toFixed(2)}</span>
            </div>
            <div class="summary-row">
                <span>Shipping</span>
                <span>${shipping === 0 ? 'FREE' : '$' + shipping.toFixed(2)}</span>
            </div>
            <div class="summary-row total">
                <span>Total</span>
                <span>$${total.toFixed(2)}</span>
            </div>
            ${shipping > 0 ? '<p style="color: var(--secondary-color); font-size: 0.9rem; margin-top: 10px;">Add $' + (50 - subtotal).toFixed(2) + ' more for free shipping!</p>' : ''}
        `;
    }
}

// ===== Checkout Page =====
function initializeCheckoutPage() {
    renderOrderSummary();
    setupCheckoutForm();
}

function renderOrderSummary() {
    const orderItemsList = document.getElementById('order-items-list');
    const orderSubtotal = document.getElementById('order-subtotal');
    const orderShipping = document.getElementById('order-shipping');
    const orderTotal = document.getElementById('order-total');

    if (!orderItemsList) return;

    if (cart.length === 0) {
        window.location.href = 'cart.html';
        return;
    }

    orderItemsList.innerHTML = cart.map(item => `
        <div class="order-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="order-item-info">
                <h4>${item.name}</h4>
                <p>Qty: ${item.quantity}</p>
            </div>
            <div class="order-item-price">$${(item.price * item.quantity).toFixed(2)}</div>
        </div>
    `).join('');

    const subtotal = getCartTotal();
    const shipping = subtotal > 50 ? 0 : 9.99;
    const total = subtotal + shipping;

    if (orderSubtotal) orderSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    if (orderShipping) orderShipping.textContent = shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`;
    if (orderTotal) orderTotal.textContent = `$${total.toFixed(2)}`;
}

function setupCheckoutForm() {
    const checkoutForm = document.getElementById('checkout-form');
    if (!checkoutForm) return;

    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const formData = new FormData(checkoutForm);
        const orderData = Object.fromEntries(formData.entries());
        
        // Validate
        if (!orderData.name || !orderData.email || !orderData.address) {
            showNotification('Please fill in all required fields', 'error');
            return;
        }

        // Simulate order processing
        const submitBtn = checkoutForm.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = 'Processing...';
        }

        setTimeout(() => {
            // Clear cart and show success
            clearCart();
            showNotification('Order placed successfully! Thank you for your purchase.', 'success');
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        }, 2000);
    });
}

// ===== Utility Functions =====
function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        }
    });
});
