function renderCart() {
    let total = 0;
    let itemsHtml = '';
    
    for (let id in cart) {
        const item = menuItems.find(i => i.id == parseInt(id));
        if (item) {
            const qty = cart[id];
            const itemTotal = item.price * qty;
            total += itemTotal;
            itemsHtml += `
                <div class="cart-item">
                    <div><strong>${item.name}</strong><br>Rs ${item.price}</div>
                    <div class="cart-qty">
                        <button onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${qty}</span>
                        <button onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                    <div>Rs ${itemTotal}</div>
                </div>
            `;
        }
    }
    
    if (itemsHtml === '') {
        itemsHtml = '<p style="text-align:center; padding:2rem;">Your cart is empty 🛒</p>';
    }
    
    document.getElementById('pageContent').innerHTML = `
        <div class="cart-panel">
            <h3>🛒 Your Cart</h3>
            <div>${itemsHtml}</div>
            <div style="margin-top: 1rem;"><strong>Total: Rs <span id="cartTotal">${total}</span></strong></div>
            <button class="checkout-btn" onclick="placeOrder()">✅ Place Order & Send WhatsApp</button>
        </div>
    `;
    updateCartBadge();
}

function updateQuantity(id, change) {
    const newQty = (cart[id] || 0) + change;
    if (newQty <= 0) {
        delete cart[id];
    } else {
        cart[id] = newQty;
    }
    updateCartBadge();
    renderCart();
}

function placeOrder() {
    if (Object.keys(cart).length === 0) {
        alert("Your cart is empty!");
        return;
    }
    
    let orderDetails = "";
    let total = 0;
    for (let id in cart) {
        const item = menuItems.find(i => i.id == parseInt(id));
        if (item) {
            const qty = cart[id];
            const itemTotal = item.price * qty;
            total += itemTotal;
            orderDetails += `🍔 ${item.name} x ${qty} = Rs ${itemTotal}\n`;
        }
    }
    
    let customerName = currentUser.name;
    let customerPhone = currentUser.phone;
    let customerAddress = currentUser.address;
    
    if (!customerName || customerName === "Guest" || !customerPhone || !customerAddress) {
        customerName = prompt("Enter your name:", customerName !== "Guest" ? customerName : "John Doe") || "John Doe";
        customerPhone = prompt("Enter WhatsApp number (with country code):", customerPhone || "") || "";
        customerAddress = prompt("Enter delivery address:", customerAddress || "") || "";
        if (!customerPhone || !customerAddress) {
            alert("Phone and address required!");
            return;
        }
        currentUser = { name: customerName, phone: customerPhone, address: customerAddress };
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
    }
    
    const confirmSend = confirm(`Send WhatsApp confirmation to ${customerPhone}?\nTotal: Rs ${total}`);
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const newOrder = {
        id: Date.now(),
        customer: customerName,
        phone: customerPhone,
        address: customerAddress,
        items: { ...cart },
        total: total,
        status: 'pending',
        time: new Date().toLocaleString()
    };
    orders.unshift(newOrder);
    localStorage.setItem('orders', JSON.stringify(orders));
    
    if (confirmSend) {
        const customerMsg = `🍽️ ORDER CONFIRMATION - ${RESTAURANT_NAME}\n\nHello ${customerName},\n✅ Order received!\n\n${orderDetails}\n💰 Total: Rs ${total}\n📍 Address: ${customerAddress}\nThank you!`;
        sendWhatsApp(customerPhone, customerMsg);
        setTimeout(() => {
            const adminMsg = `🛎️ NEW ORDER - ${RESTAURANT_NAME}\n👤 ${customerName}\n📞 ${customerPhone}\n📍 ${customerAddress}\n\nItems:\n${orderDetails}\n💰 Rs ${total}`;
            sendWhatsApp(ADMIN_PHONE, adminMsg);
        }, 1000);
        alert(`✅ Order placed! WhatsApp sent.`);
    } else {
        alert(`✅ Order saved.`);
    }
    
    cart = {};
    updateCartBadge();
    window.location.href = 'orders.html';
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

renderCart();