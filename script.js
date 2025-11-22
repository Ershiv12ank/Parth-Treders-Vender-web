// --- Global Data Store Simulation (localStorage) ---

const ADMIN_PASS = "parth123"; // **SECURITY WARNING: DO NOT USE IN PRODUCTION!**
const WHATSAPP_NUMBER = "919876543210"; // Replace with Parth Traders' number (International format without '+' or '00')
const WHATSAPP_MSG = encodeURIComponent("Hello Parth Traders, I am interested in the following product:");

// Initial products for demonstration
let products = [
    { id: 1, title: "River Sand (Balu)", price: 4500, image: "https://via.placeholder.com/300x200?text=River+Sand", description: "High-quality river sand, ideal for concrete and plastering." },
    { id: 2, title: "Cement Bags (50kg)", price: 380, image: "https://via.placeholder.com/300x200?text=Cement+Bag", description: "OPC 53 Grade Cement bags for robust construction." },
    { id: 3, title: "Iron Rods (TMT)", price: 65000, image: "https://via.placeholder.com/300x200?text=Iron+Rods", description: "TMT Steel Rebars of various diameters (per ton)." }
];

// Load products from localStorage or use defaults
if (localStorage.getItem('parthTradersProducts')) {
    products = JSON.parse(localStorage.getItem('parthTradersProducts'));
} else {
    localStorage.setItem('parthTradersProducts', JSON.stringify(products));
}

// --- Common Functions ---

// Saves products to the simulated database (localStorage)
function saveProducts() {
    localStorage.setItem('parthTradersProducts', JSON.stringify(products));
}

// Renders all product cards for the public view
function renderProducts() {
    const container = document.getElementById('product-cards-container');
    container.innerHTML = '';
    
    products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.title}">
            <div class="card-content">
                <h3>${product.title}</h3>
                <p class="description">${product.description.substring(0, 70)}...</p>
                <p class="price">₹${product.price.toLocaleString('en-IN')}</p>
                <button onclick="contactProduct('${product.title}')">Inquire/Order</button>
            </div>
        `;
        container.appendChild(card);
    });
}

// Handles the WhatsApp contact for a specific product
function contactProduct(title) {
    const message = encodeURIComponent(`I am interested in the product: ${title}. Could you please share the final price and delivery details?`);
    window.open(`https://wa.me/${7722818056}?text=${message}`, '_blank');
}

// --- Admin Panel Functions ---

// Toggles visibility of the admin panel
document.getElementById('admin-toggle').addEventListener('click', () => {
    document.getElementById('admin-panel').classList.toggle('hidden');
    // If showing, make sure content is hidden until login
    if (!document.getElementById('admin-panel').classList.contains('hidden')) {
        document.getElementById('admin-content').classList.add('hidden');
        document.getElementById('admin-login-form').classList.remove('hidden');
        document.getElementById('admin-password').value = ''; // Clear password
    }
});

// Admin Login Logic
function loginAdmin() {
    const password = document.getElementById('admin-password').value;
    if (password === ADMIN_PASS) {
        document.getElementById('admin-login-form').classList.add('hidden');
        document.getElementById('admin-content').classList.remove('hidden');
        renderAdminProducts();
        alert('Admin login successful!');
    } else {
        alert('Incorrect password!');
    }
}

// Renders the list of products in the Admin panel
function renderAdminProducts() {
    const adminList = document.getElementById('admin-product-list');
    adminList.innerHTML = '';
    
    products.forEach(product => {
        const item = document.createElement('div');
        item.innerHTML = `
            <h4>${product.title} (ID: ${product.id}) - ₹${product.price.toLocaleString('en-IN')}</h4>
            <button onclick="editProduct(${product.id})">Edit</button>
            <button onclick="deleteProduct(${product.id})">Delete</button>
            <hr>
        `;
        adminList.appendChild(item);
    });
}

// Loads product data into the form for editing
function editProduct(id) {
    const product = products.find(p => p.id === id);
    if (product) {
        document.getElementById('product-id').value = product.id;
        document.getElementById('product-title').value = product.title;
        document.getElementById('product-price').value = product.price;
        document.getElementById('product-image').value = product.image;
        document.getElementById('product-description').value = product.description;
        // Scroll to form to make it visible
        document.getElementById('admin-content').scrollIntoView({ behavior: 'smooth' });
    }
}

// Handles form submission for adding or updating a product
document.getElementById('product-form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const id = document.getElementById('product-id').value;
    const title = document.getElementById('product-title').value;
    const price = parseInt(document.getElementById('product-price').value);
    const image = document.getElementById('product-image').value;
    const description = document.getElementById('product-description').value;

    if (id) {
        // Update existing product
        const index = products.findIndex(p => p.id === parseInt(id));
        if (index > -1) {
            products[index] = { id: parseInt(id), title, price, image, description };
            alert(`Product ID ${id} updated!`);
        }
    } else {
        // Add new product
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
        products.push({ id: newId, title, price, image, description });
        alert(`New product added with ID ${newId}!`);
    }

    saveProducts();
    renderProducts();
    renderAdminProducts();
    document.getElementById('product-form').reset(); // Clear the form
    document.getElementById('product-id').value = ''; // Clear ID field
});

// Deletes a product
function deleteProduct(id) {
    if (confirm(`Are you sure you want to delete product ID ${id}?`)) {
        products = products.filter(p => p.id !== id);
        saveProducts();
        renderProducts();
        renderAdminProducts();
        alert('Product deleted!');
    }
}

// --- Payment & Contact Integration (Mock) ---

document.getElementById('contact-whatsapp').addEventListener('click', (e) => {
    e.preventDefault();
    // General contact link with a general message
    window.open(`https://wa.me/${7722818056}?text=${encodeURIComponent("Hello Parth Traders, I have a general inquiry.")}`, '_blank');
});

// Function to simulate basic payment status
function checkDueStatus(customerId) {
    // In a real application, this would call a backend API to check the database
    // For this demo, we can only direct the user to the WhatsApp contact
    alert("For 'Payment System' and 'Due/Payment Management', please contact the Admin directly on WhatsApp.");
    window.open(`https://wa.me/${7722818056}?text=${encodeURIComponent("I need to check my payment and due status.")}`, '_blank');
}


// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    renderProducts();
});