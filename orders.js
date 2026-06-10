function renderOrders() {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const currentPhone = currentUser.phone || "";
    const myOrders = orders.filter(o => o.phone === currentPhone);
    
    let html = '<div class="cart-panel"><h3>📋 My Orders</h3>';
    if (myOrders.length === 0) {
        html += '<p style="text-align:center; padding:2rem;">No orders yet. Start ordering! 🍔</p>';
    } else {
        myOrders.forEach(o => {
            html += `
                <div class="cart-item">
                    <div><strong>Order #${o.id}</strong> - ${o.time}</div>
                    <div>Items: ${Object.keys(o.items).map(id => {
                        const item = menuItems.find(i => i.id == id);
                        return item ? `${item.name} x ${o.items[id]}` : id;
                    }).join(', ')}</div>
                    <div>Total: Rs ${o.total} | Status: <span class="status-${o.status}">${o.status}</span></div>
                </div>
            `;
        });
    }
    html += '</div>';
    document.getElementById('pageContent').innerHTML = html;
    updateCartBadge();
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

renderOrders();