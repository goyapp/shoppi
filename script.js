// Data Definitions
const CATEGORIES = [
    { name: "Electronics", icon: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=100&h=100" },
    { name: "Fashion", icon: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=100&h=100" },
    { name: "Home & Living", icon: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?auto=format&fit=crop&q=80&w=100&h=100" },
    { name: "Beauty", icon: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=100&h=100" },
    { name: "Baby & Toys", icon: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?auto=format&fit=crop&q=80&w=100&h=100" },
    { name: "Sports", icon: "https://images.unsplash.com/photo-1461896704690-4844394cd30e?auto=format&fit=crop&q=80&w=100&h=100" },
    { name: "Groceries", icon: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=100&h=100" },
    { name: "Automotive", icon: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=100&h=100" },
    { name: "Watches", icon: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=100&h=100" },
    { name: "Mobiles", icon: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&q=80&w=100&h=100" }
];

const PRODUCTS = [
    { title: "Wireless Bluetooth Earbuds Pro Max with Noise Cancelling", price: "29.90", sold: "1.2k", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=300&h=300", mall: true },
    { title: "Smart Watch Series 7 Waterproof Fitness Tracker", price: "89.00", sold: "850", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=300&h=300", mall: false },
    { title: "Premium Cotton T-Shirt Unisex Over-sized Fit", price: "15.50", sold: "3.4k", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=300&h=300", mall: true },
    { title: "Mini Portable Air Humidifier with LED Night Light", price: "12.80", sold: "2.1k", image: "https://images.unsplash.com/photo-1585336261022-6b3f94788c6e?auto=format&fit=crop&q=80&w=300&h=300", mall: false },
    { title: "Nespresso Coffee Machine Espresso Maker", price: "499.00", sold: "150", image: "https://images.unsplash.com/photo-1534040385115-33dcb3acba5b?auto=format&fit=crop&q=80&w=300&h=300", mall: true },
    { title: "Leather Wallet for Men RFID Blocking Slim Design", price: "45.00", sold: "920", image: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=300&h=300", mall: false },
    { title: "Dyson V11 Cordless Vacuum Cleaner Powerful Suction", price: "2599.00", sold: "45", image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&q=80&w=300&h=300", mall: true },
    { title: "Stainless Steel Water Bottle 1L Vacuum Insulated", price: "32.00", sold: "2.8k", image: "https://images.unsplash.com/photo-1602143307185-8a15204480c7?auto=format&fit=crop&q=80&w=300&h=300", mall: false },
    { title: "Mechanical Keyboard RGB Backlit Brown Switches", price: "129.00", sold: "410", image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?auto=format&fit=crop&q=80&w=300&h=300", mall: true },
    { title: "Canvas Tote Bag Eco-Friendly Shopping Bag", price: "8.90", sold: "5.6k", image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=300&h=300", mall: false },
    { title: "Electric Toothbrush Sonic Technology Rechargeable", price: "55.00", sold: "1.1k", image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&q=80&w=300&h=300", mall: true },
    { title: "Yoga Mat Non-Slip Extra Thick for Exercise", price: "39.00", sold: "2.3k", image: "https://images.unsplash.com/photo-1592432678899-2917d84815a5?auto=format&fit=crop&q=80&w=300&h=300", mall: false }
];

// DOM Elements
const categoryGrid = document.querySelector('.category-grid');
const flashGrid = document.getElementById('flash-items');
const dailyGrid = document.getElementById('daily-grid');
const mainHeader = document.getElementById('main-header');
const searchInput = document.querySelector('.search-bar input');

// Initialize Website Content
function init() {
    renderCategories();
    renderProducts(PRODUCTS.slice(0, 6), flashGrid, true);
    renderProducts(PRODUCTS, dailyGrid, false);
    setupTimer();
    setupScrollEffects();
    setupSearchInteractions();
    setupCarousel();
}

function renderCategories() {
    CATEGORIES.forEach(cat => {
        const div = document.createElement('div');
        div.className = 'category-item';
        div.innerHTML = `
            <img src="${cat.icon}" alt="${cat.name}" class="category-icon">
            <span>${cat.name}</span>
        `;
        categoryGrid.appendChild(div);
    });
}

function renderProducts(data, container, isFlash = false) {
    data.forEach(prod => {
        const card = document.createElement('div');
        card.className = 'product-card';

        const soldPercentage = Math.floor(Math.random() * 70) + 20; // Simulated sold percentage

        card.innerHTML = `
            <div class="product-img-container">
                <img src="${prod.image}" alt="${prod.title}" class="product-img" loading="lazy">
                ${prod.mall ? '<span class="mall-badge">Mall</span>' : ''}
            </div>
            <div class="product-info">
                <h3 class="product-title">${prod.title}</h3>
                <div class="product-meta">
                    <span class="price">${prod.price}</span>
                    ${isFlash ? `
                        <div class="sold-bar">
                            <div class="sold-fill" style="width: ${soldPercentage}%"></div>
                            <span class="sold-text">${soldPercentage}% SOLD</span>
                        </div>
                    ` : `<span class="sold-info">${prod.sold} sold</span>`}
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

// Flash Sale Timer
function setupTimer() {
    let hours = 2, minutes = 45, seconds = 0;
    const timerEl = document.getElementById('countdown');

    function updateTimer() {
        if (seconds > 0) seconds--;
        else if (minutes > 0) { seconds = 59; minutes--; }
        else if (hours > 0) { seconds = 59; minutes = 59; hours--; }

        timerEl.innerHTML = `
            <span>${String(hours).padStart(2, '0')}</span> :
            <span>${String(minutes).padStart(2, '0')}</span> :
            <span>${String(seconds).padStart(2, '0')}</span>
        `;
    }

    setInterval(updateTimer, 1000);
}

// Scroll Effects
function setupScrollEffects() {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            mainHeader.classList.add('scrolled');
        } else {
            mainHeader.classList.remove('scrolled');
        }
    });
}

// Search Focus Interactions
function setupSearchInteractions() {
    searchInput.addEventListener('focus', () => {
        document.querySelector('.search-bar').style.boxShadow = '0 0 8px rgba(0,0,0,0.1)';
    });

    searchInput.addEventListener('blur', () => {
        document.querySelector('.search-bar').style.boxShadow = '0 1px 1px rgba(0, 0, 0, 0.05)';
    });
}

// Mobile-friendly Carousel simulation
function setupCarousel() {
    const heroImg = document.getElementById('hero-img');
    const banners = [
        "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=1200&h=450",
        "https://images.unsplash.com/photo-1607082349566-187342175e2f?auto=format&fit=crop&q=80&w=1200&h=450",
        "https://images.unsplash.com/photo-1607083213305-647df4c9419a?auto=format&fit=crop&q=80&w=1200&h=450"
    ];
    let currentIdx = 0;

    document.querySelector('.next').addEventListener('click', () => {
        currentIdx = (currentIdx + 1) % banners.length;
        heroImg.style.opacity = '0';
        setTimeout(() => {
            heroImg.src = banners[currentIdx];
            heroImg.style.opacity = '1';
        }, 300);
    });

    document.querySelector('.prev').addEventListener('click', () => {
        currentIdx = (currentIdx - 1 + banners.length) % banners.length;
        heroImg.style.opacity = '0';
        setTimeout(() => {
            heroImg.src = banners[currentIdx];
            heroImg.style.opacity = '1';
        }, 300);
    });

    // Auto-swipe
    setInterval(() => {
        document.querySelector('.next').click();
    }, 5000);
}

// Run Initialization
document.addEventListener('DOMContentLoaded', init);
