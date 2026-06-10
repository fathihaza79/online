// Food Database
const menuItems = [
    { id: 1, name: "Grilled Chicken Burger", price: 150, category: "burger", img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=150&fit=crop" },
    { id: 2, name: "Margherita Pizza", price: 259, category: "pizza", img: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=300&h=150&fit=crop" },
    { id: 3, name: "Chicken Biryani", price: 219, category: "biryani", img: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=300&h=150&fit=crop" },
    { id: 4, name: "Kulfi Falooda", price: 119, category: "dessert", img: "https://images.unsplash.com/photo-1584278860047-22db9ff82bed?w=300&h=150&fit=crop" },
    { id: 5, name: "Oreo Milkshake", price: 139, category: "drink", img: "https://images.unsplash.com/photo-1577805947697-89e18249d767?w=300&h=150&fit=crop" },
    { id: 6, name: "Double Cheese Burger", price: 189, category: "burger", img: "https://images.unsplash.com/photo-1603064753806-1c0976edb8c6?w=300&h=150&fit=crop" },
    { id: 7, name: "Pepperoni Pizza", price: 349, category: "pizza", img: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=300&h=150&fit=crop" },
    { id: 8, name: "Mutton Biryani", price: 299, category: "biryani", img: "https://images.unsplash.com/photo-1563379091339-03b21bb6b1cc?w=300&h=150&fit=crop" }
];

window.menuItems = menuItems;

let cart = JSON.parse(localStorage.getItem('flavorCart')) || {};
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || { name: "Guest", phone: "", address: "" };

const ADMIN_PHONE = "94756330068";
const RESTAURANT_NAME = "FlavorHub";

function showToast(msg) {
    let toast = document.getElementById('toastMsg');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toastMsg';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.innerText = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
}

function updateCartBadge() {
    const count = Object.values(cart).reduce((sum, qty) => sum + qty, 0);
    const badge = document.getElementById('cartCount');
    if (badge) badge.innerText = count;
    localStorage.setItem('flavorCart', JSON.stringify(cart));
}

function sendWhatsApp(phone, message) {
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
}