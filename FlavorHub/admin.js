const adminMenuItems = [
    { id: 1, name: "Grilled Chicken Burger" }, { id: 2, name: "Margherita Pizza" },
    { id: 3, name: "Chicken Biryani" }, { id: 4, name: "Kulfi Falooda" },
    { id: 5, name: "Oreo Milkshake" }, { id: 6, name: "Double Cheese Burger" },
    { id: 7, name: "Pepperoni Pizza" }, { id: 8, name: "Mutton Biryani" }
];

function loadAdminOrders() {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const container = document.getElementById('adminOrders');
    
    if (orders.length === 0) {
        container.innerHTML = '<p style="padding:2rem; text-align:center;">No orders yet.</p>';
        return;
    }
    
    container.innerHTML = `
        <table>
            <thead>
                <tr><th>Order ID</th><th>Customer</th><th>Phone</th><th>Address</th><th>Items</th><th>Total</th><th>Status</th><th>Action</th></tr>
            </thead>
            <tbody>
                ${orders.map(order => `
                    <tr>
                        <td>#${order.id}</td>
                        <td>${order.customer}</td>
                        <td>${order.phone}</td>
                        <td>${order.address}</td>
                        <td>${Object.keys(order.items).map(id => {
                            const item = adminMenuItems.find(i => i.id == id);
                            return item ? `${item.name} x ${order.items[id]}` : id;
                        }).join(', ')}</td>
                        <td>Rs ${order.total}</td>
                        <td><span class="status-${order.status}">${order.status}</span></td>
                        <td>${order.status === 'pending' ? `<button class="confirm-btn" onclick="updateOrderStatus(${order.id}, 'confirmed')">Confirm</button>` : '✓ Confirmed'}</td>
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;
}

function updateOrderStatus(orderId, status) {
    let orders = JSON.parse(localStorage.getItem('orders') || '[]');
    orders = orders.map(o => o.id === orderId ? { ...o, status: status } : o);
    localStorage.setItem('orders', JSON.stringify(orders));
    loadAdminOrders();
    
    let toast = document.getElementById('toastMsg');
    toast.innerText = `Order #${orderId} ${status}!`;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
}

document.getElementById('logoutAdmin').onclick = () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('currentUserType');
    localStorage.removeItem('flavorCart');
    window.location.href = 'index.html';
};

loadAdminOrders();