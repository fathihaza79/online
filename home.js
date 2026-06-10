function renderHome() {
    const userName = currentUser.name !== "Guest" ? currentUser.name : "Foodie";
    const popularItems = [...menuItems].sort(() => 0.5 - Math.random()).slice(0, 4);
    
    const html = `
        <div class="welcome-message">
            <span>👋 Welcome back, <strong>${userName}</strong>!</span>
            <span>🍕 Craving something delicious?</span>
        </div>
        <div class="hero-section">
            <h1>Craving Flavor? We Deliver!</h1>
            <p>Fresh, hot & authentic dishes straight from our kitchen to your doorstep.</p>
            <button class="cta-button" onclick="window.location.href='menu.html'">🍽️ Explore Menu →</button>
        </div>
        <div class="features-grid">
            <div class="feature-card"><div class="feature-icon">⚡</div><h3>Fast Delivery</h3><p>Hot meals delivered under 35 minutes.</p></div>
            <div class="feature-card"><div class="feature-icon">🍔</div><h3>Premium Quality</h3><p>100% hygienic ingredients.</p></div>
            <div class="feature-card"><div class="feature-icon">💬</div><h3>WhatsApp Support</h3><p>Order updates directly on WhatsApp.</p></div>
        </div>
        <div class="popular-items">
            <h2>🔥 Today's Top Picks</h2>
            <div class="popular-grid">
                ${popularItems.map(item => `
                    <div class="pop-item">
                        <strong>${item.name}</strong><br>
                        <span>Rs ${item.price}</span><br>
                        <button class="add-btn" onclick="addToCartAndRedirect(${item.id})">Quick Add</button>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
    document.getElementById('pageContent').innerHTML = html;
    updateCartBadge();
}

function addToCartAndRedirect(id) {
    cart[id] = (cart[id] || 0) + 1;
    updateCartBadge();
    showToast("✓ Added to cart!");
}

document.querySelectorAll('.sidebar nav a[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.dataset.page;
        if (page === 'home') window.location.href = 'homepage.html';
        else if (page === 'menu') window.location.href = 'menu.html';
        else if (page === 'cart') window.location.href = 'cart.html';
        else if (page === 'orders') window.location.href = 'orders.html';
    });
});

document.getElementById('logoutBtn').onclick = () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('currentUserType');
    localStorage.removeItem('flavorCart');
    window.location.href = 'index.html';
};

renderHome();