let cart = [];
let total = 0;

function toggleCart() {
    document.getElementById("cart").classList.toggle("open");
}

function addToCart(name, price) {
    // ✅ Confirmation before adding
    let confirmAdd = confirm(`Do you want to add "${name}" to your cart for ₱${price}?`);
    if (!confirmAdd) {
        return; // Stop if user cancels
    }

    cart.push({ name, price });
    total += price;
    updateCartDisplay();
}

function updateCartDisplay() {
    const cartItems = document.getElementById("cart-items");
    const cartTotal = document.getElementById("cart-total");
    const cartCount = document.getElementById("cart-count");

    cartItems.innerHTML = "";
    cart.forEach((item, index) => {
        const div = document.createElement("div");
        div.className = "cart-item";
        div.innerHTML = `${item.name} - ₱${item.price} <button onclick="removeFromCart(${index})">X</button>`;
        cartItems.appendChild(div);
    });

    cartTotal.textContent = total;
    cartCount.textContent = cart.length;
}

function removeFromCart(index) {
    total -= cart[index].price;
    cart.splice(index, 1);
    updateCartDisplay();
}

function clearCart() {
    cart = [];
    total = 0;
    updateCartDisplay();
}

function buyNow(name, price) {
    alert(`Purchased ${name} for ₱${price}`);
}

function buyCartItems() {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    alert(`You have purchased ${cart.length} item(s) for ₱${total}`);
    clearCart();
}
