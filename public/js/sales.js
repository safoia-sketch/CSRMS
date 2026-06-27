let cart = [];

const cartBody = document.getElementById("cartBody");
const grandTotal = document.getElementById("grandTotal");
const cartData = document.getElementById("cartData");
const searchProduct = document.getElementById("searchProduct");

// Add product buttons
document.querySelectorAll(".add-btn").forEach((button) => {
    button.addEventListener("click", () => {
        const product = {
            productId: button.dataset.id,
            productName: button.dataset.name,
            price: Number(button.dataset.price),
            stock: Number(button.dataset.stock),
            quantity: 1
        };

        addToCart(product);
    });
});

function addToCart(product) {
    const existingItem = cart.find(
        item => item.productId === product.productId
    );

    if (existingItem) {
        if (existingItem.quantity < existingItem.stock) {
            existingItem.quantity++;
        } else {
            alert("Not enough stock available");
        }
    } else {
        cart.push(product);
    }

    displayCart();
}

function displayCart() {
    cartBody.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartBody.innerHTML += `
            <tr>
                <td>${item.productName}</td>
                <td>
                    <input 
                        type="number"
                        min="1"
                        max="${item.stock}"
                        value="${item.quantity}"
                        onchange="updateQuantity(${index}, this.value)"
                    >
                </td>
                <td>${item.price}</td>
                <td>${itemTotal}</td>
                <td>
                    <button type="button" onclick="removeItem(${index})">
                        Remove
                    </button>
                </td>
            </tr>
        `;
    });

    grandTotal.textContent = total;
    cartData.value = JSON.stringify(cart);
}

function updateQuantity(index, newQuantity) {
    newQuantity = Number(newQuantity);

    if (newQuantity < 1) {
        newQuantity = 1;
    }

    if (newQuantity > cart[index].stock) {
        alert("Quantity is more than available stock");
        newQuantity = cart[index].stock;
    }

    cart[index].quantity = newQuantity;
    displayCart();
}

function removeItem(index) {
    cart.splice(index, 1);
    displayCart();
}

// Search products in the table
if (searchProduct) {
    searchProduct.addEventListener("keyup", () => {
        const searchValue = searchProduct.value.toLowerCase();
        const rows = document.querySelectorAll(".products-box tbody tr");

        rows.forEach(row => {
            const productName = row.children[0].textContent.toLowerCase();

            if (productName.includes(searchValue)) {
                row.style.display = "";
            } else {
                row.style.display = "none";
            }
        });
    });
}