// Product Data
const products = [
    { id: 1, name: 'Mickey Mouse Balloon Set', character: 'Mickey Mouse', category: 'balloons', price: 15.99, emoji: '🎈', description: 'Pack of 10 colorful Mickey balloons' },
    { id: 2, name: 'Frozen Birthday Candles', character: 'Frozen', category: 'candles', price: 8.99, emoji: '🕯️', description: 'Set of 5 Elsa & Anna themed candles' },
    { id: 3, name: 'Spiderman Paper Plates', character: 'Spiderman', category: 'tableware', price: 12.99, emoji: '🍽️', description: '20-piece party plate set' },
    { id: 4, name: 'Princess Party Banner', character: 'Princess', category: 'decorations', price: 14.99, emoji: '🎊', description: 'Beautiful princess-themed banner' },
    { id: 5, name: 'Unicorn Balloon Bouquet', character: 'Unicorn', category: 'balloons', price: 19.99, emoji: '🎈', description: 'Magical unicorn balloon set' },
    { id: 6, name: 'Dinosaur Cupcake Toppers', character: 'Dinosaur', category: 'decorations', price: 9.99, emoji: '🎊', description: '12 adorable dino toppers' },
    { id: 7, name: 'Superhero Party Cups', character: 'Superhero', category: 'tableware', price: 11.99, emoji: '🍽️', description: '16-pack superhero cups' },
    { id: 8, name: 'Mickey Mouse Napkins', character: 'Mickey Mouse', category: 'tableware', price: 7.99, emoji: '🍽️', description: '30 premium napkins' },
    { id: 9, name: 'Frozen Party Favors', character: 'Frozen', category: 'party-favors', price: 16.99, emoji: '🎁', description: '10 gift bags with toys' },
    { id: 10, name: 'Spiderman Balloons', character: 'Spiderman', category: 'balloons', price: 13.99, emoji: '🎈', description: '8 large Spiderman balloons' },
    { id: 11, name: 'Princess Table Cover', character: 'Princess', category: 'tableware', price: 9.99, emoji: '🍽️', description: 'Elegant table cover' },
    { id: 12, name: 'Unicorn Party Hats', character: 'Unicorn', category: 'decorations', price: 12.99, emoji: '🎊', description: 'Set of 8 sparkly hats' },
    { id: 13, name: 'Dinosaur Balloons', character: 'Dinosaur', category: 'balloons', price: 14.99, emoji: '🎈', description: 'T-Rex and Triceratops balloons' },
    { id: 14, name: 'Superhero Party Favors', character: 'Superhero', category: 'party-favors', price: 18.99, emoji: '🎁', description: 'Action-packed goodie bags' },
    { id: 15, name: 'Mickey Mouse Candles', character: 'Mickey Mouse', category: 'candles', price: 6.99, emoji: '🕯️', description: 'Number candles 0-9' },
    { id: 16, name: 'Frozen Balloons', character: 'Frozen', category: 'balloons', price: 17.99, emoji: '🎈', description: 'Snowflake balloon set' },
    { id: 17, name: 'Spiderman Party Favors', character: 'Spiderman', category: 'party-favors', price: 15.99, emoji: '🎁', description: 'Web-slinger goodie bags' },
    { id: 18, name: 'Princess Party Plates', character: 'Princess', category: 'tableware', price: 13.99, emoji: '🍽️', description: 'Royal dining plates' },
    { id: 19, name: 'Unicorn Tablecloth', character: 'Unicorn', category: 'tableware', price: 10.99, emoji: '🍽️', description: 'Rainbow unicorn design' },
    { id: 20, name: 'Dinosaur Party Banner', character: 'Dinosaur', category: 'decorations', price: 11.99, emoji: '🎊', description: 'Prehistoric party banner' },
    { id: 21, name: 'Superhero Napkins', character: 'Superhero', category: 'tableware', price: 8.99, emoji: '🍽️', description: '25-pack hero napkins' },
    { id: 22, name: 'Frozen Table Cover', character: 'Frozen', category: 'tableware', price: 9.99, emoji: '🍽️', description: 'Ice castle design' },
    { id: 23, name: 'Princess Birthday Candles', character: 'Princess', category: 'candles', price: 7.99, emoji: '🕯️', description: 'Crown-shaped candles' },
    { id: 24, name: 'Unicorn Party Favors', character: 'Unicorn', category: 'party-favors', price: 19.99, emoji: '🎁', description: 'Magical surprise bags' }
];

// State
let cart = JSON.parse(localStorage.getItem('birthdayCart')) || [];
let filteredProducts = [...products];
let currentCharacter = 'all';
let currentCategory = 'all';

// DOM Elements
const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartItems = document.getElementById('cartItems');
const totalPrice = document.getElementById('totalPrice');
const checkoutBtn = document.getElementById('checkoutBtn');
const checkoutModal = document.getElementById('checkoutModal');
const closeCheckout = document.getElementById('closeCheckout');
const checkoutForm = document.getElementById('checkoutForm');
const successModal = document.getElementById('successModal');
const closeSuccess = document.getElementById('closeSuccess');
const searchInput = document.getElementById('searchInput');
const productsCount = document.getElementById('productsCount');

// Initialize
function init() {
    renderProducts();
    updateCart();
    setupEventListeners();
}

// Event Listeners
function setupEventListeners() {
    // Character filters
    document.querySelectorAll('#characterFilters .filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#characterFilters .filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCharacter = btn.dataset.character;
            filterProducts();
        });
    });

    // Category filters
    document.querySelectorAll('#categoryFilters .category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('#categoryFilters .category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentCategory = btn.dataset.category;
            filterProducts();
        });
    });

    // Search
    searchInput.addEventListener('input', (e) => {
        filterProducts(e.target.value);
    });

    // Cart
    cartBtn.addEventListener('click', openCart);
    closeCart.addEventListener('click', closeCartSidebar);
    cartOverlay.addEventListener('click', closeCartSidebar);

    // Checkout
    checkoutBtn.addEventListener('click', openCheckout);
    closeCheckout.addEventListener('click', closeCheckoutModal);
    checkoutForm.addEventListener('submit', handleCheckout);
    closeSuccess.addEventListener('click', closeSuccessModal);
}

// Filter Products
function filterProducts(searchTerm = '') {
    filteredProducts = products.filter(product => {
        const matchesCharacter = currentCharacter === 'all' || product.character === currentCharacter;
        const matchesCategory = currentCategory === 'all' || product.category === currentCategory;
        const matchesSearch = searchTerm === '' || 
            product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.character.toLowerCase().includes(searchTerm.toLowerCase()) ||
            product.category.toLowerCase().includes(searchTerm.toLowerCase());
        
        return matchesCharacter && matchesCategory && matchesSearch;
    });

    updateProductsCount();
    renderProducts();
}

// Update Products Count
function updateProductsCount() {
    const count = filteredProducts.length;
    productsCount.textContent = `Showing ${count} product${count !== 1 ? 's' : ''}`;
}

// Render Products
function renderProducts() {
    productsGrid.innerHTML = filteredProducts.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image">
                ${product.emoji}
                <span class="product-badge">${product.category}</span>
            </div>
            <div class="product-info">
                <div class="product-character">${product.character}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCart();
    
    // Show cart briefly
    openCart();
}

// Update Cart
function updateCart() {
    cartCount.textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="empty-cart">Your cart is empty</p>';
        checkoutBtn.disabled = true;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-image">${item.emoji}</div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-actions">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                        <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
                    </div>
                </div>
            </div>
        `).join('');
        checkoutBtn.disabled = false;
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    totalPrice.textContent = `$${total.toFixed(2)}`;
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            updateCart();
        }
    }
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCart();
}

// Save Cart
function saveCart() {
    localStorage.setItem('birthdayCart', JSON.stringify(cart));
}

// Cart Modal Functions
function openCart() {
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('show');
}

function closeCartSidebar() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('show');
}

// Checkout Functions
function openCheckout() {
    if (cart.length === 0) return;
    
    // Update order summary
    const orderSummary = document.getElementById('orderSummary');
    orderSummary.innerHTML = cart.map(item => `
        <div class="summary-item">
            <span>${item.name} x ${item.quantity}</span>
            <span>$${(item.price * item.quantity).toFixed(2)}</span>
        </div>
    `).join('');

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('finalTotal').textContent = `$${total.toFixed(2)}`;

    checkoutModal.classList.add('show');
    closeCartSidebar();
}

function closeCheckoutModal() {
    checkoutModal.classList.remove('show');
}

function handleCheckout(e) {
    e.preventDefault();
    
    // In a real app, this would send data to a server
    closeCheckoutModal();
    successModal.classList.add('show');
    
    // Clear cart
    cart = [];
    saveCart();
    updateCart();
}

function closeSuccessModal() {
    successModal.classList.remove('show');
}

// Initialize the app
init();