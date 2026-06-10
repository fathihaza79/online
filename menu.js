let currentCategory = 'all';

function renderMenu() {
    const filtered = currentCategory === 'all' ? menuItems : menuItems.filter(i => i.category === currentCategory);
    const categories = ['all', ...new Set(menuItems.map(i => i.category))];
    
    const tabsHtml = categories.map(cat => `
        <button class="cat-btn ${currentCategory === cat ? 'active' : ''}" onclick="setCategory('${cat}')">
            ${cat === 'all' ? 'All' : '🍔 ' + cat.charAt(0).toUpperCase() + cat.slice(1)}
        </button>
    `).join('');
    
    const foodHtml = filtered.map(item => `
        <div class="food-card">
            <div class="food-img" style="background-image: url('${item.img}');"></div>
            <div class="food-info">
                <h3>${item.name}</h3>
                <div class="price">Rs ${item.price}</div>
                <button class="add-btn" onclick="addToCart(${item.id})">🛒 Add to Cart</button>
            </div>
        </div>
    `).join('');
    
    document.getElementById('pageContent').innerHTML = `
        <div class="category-tabs">${tabsHtml}</div>
        <div class="food-grid">${foodHtml}</div>
    `;
    updateCartBadge();
}

function setCategory(cat) {
    currentCategory = cat;
    renderMenu();
}

function addToCart(id) {
    cart[id] = (cart[id] || 0) + 1;
    updateCartBadge();
    showToast("✓ Added to cart!");
}

document.querySelectorAll('.sidebar nav a[data-page]').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const page = link.dataset.page;
        if (page === 'home') window.location.href = 'home.html';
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

renderMenu();