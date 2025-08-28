// Perfume products
const perfumes = [
    { id: 1, name: "Peace Blossom", brand: "Sophie Scent", price: 15000, image: "https://via.placeholder.com/250x200?text=Peace+Blossom" },
    { id: 2, name: "Midnight Elegance", brand: "Sophie Scent", price: 18500, image: "https://via.placeholder.com/250x200?text=Midnight+Elegance" },
    { id: 3, name: "Ocean Breeze", brand: "Sophie Scent", price: 12000, image: "https://via.placeholder.com/250x200?text=Ocean+Breeze" },
    { id: 4, name: "Golden Aura", brand: "Sophie Scent", price: 20000, image: "https://via.placeholder.com/250x200?text=Golden+Aura" }
];

// Render products
const productList = document.getElementById("product-list");
const cartItemsDiv = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

let cart = [];

// Display Products
perfumes.forEach(perfume => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
    <img src="${perfume.image}" alt="${perfume.name}">
    <h3>${perfume.name}</h3>
    <p><strong>Brand:</strong> ${perfume.brand}</p>
    <p><strong>₦${perfume.price.toLocaleString()}</strong></p>
    <button onclick="addToCart(${perfume.id})">Add to Cart</button>
  `;

    productList.appendChild(card);
});

// Add to Cart
function addToCart(id) {
    const product = perfumes.find(p => p.id === id);
    cart.push(product);
    renderCart();
}

// Remove from Cart
function removeFromCart(index) {
    cart.splice(index, 1);
    renderCart();
}

// Render Cart
function renderCart() {
    cartItemsDiv.innerHTML = "";
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;

        const div = document.createElement("div");
        div.classList.add("cart-item");
        div.innerHTML = `
      <span>${item.name} - ₦${item.price.toLocaleString()}</span>
      <button onclick="removeFromCart(${index})">Remove</button>
    `;
        cartItemsDiv.appendChild(div);
    });

    cartTotal.innerHTML = `<strong>Total:</strong> ₦${total.toLocaleString()}`;
}


// Checkout
document.getElementById("checkout-btn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty.");
        return;
    }
    alert("Thank you for shopping at Sophie Scent! Your order is being processed.");
    cart = [];
    renderCart();
});