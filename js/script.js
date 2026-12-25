
/* =====================================
   BOOK HAVEN - COMPLETE JAVASCRIPT
===================================== */

// 1. LOAD CART

let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("bookCart")) || [];
    if (!Array.isArray(cart)) cart = [];
} catch (error) {
    cart = [];
}


// 2. SAVE CART

function saveCart() {
    localStorage.setItem("bookCart", JSON.stringify(cart));
}


// 3. UPDATE CART COUNT

function updateCartCount() {

    const count = cart.reduce(
        (sum, item) => sum + item.quantity, 0
    );

    const element = document.getElementById("cartCount");

    if (element) {
        element.textContent = count;
    }
}


// 4. ADD TO CART

function addToCart(name, price) {

    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name: name,
            price: Number(price),
            quantity: 1
        });
    }

    saveCart();
    updateCartCount();

    alert(name + " added to cart successfully!");
}


// 5. BUY NOW

function buyNow(name, price) {

    const existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity++;
    } else {
        cart.push({
            name: name,
            price: Number(price),
            quantity: 1
        });
    }

    saveCart();

    window.location.href = "orderbook.html";
}


// 6. DISPLAY CART

function displayCart() {

    const container = document.getElementById("cartItems");

    if (!container) return;

    container.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {

        container.innerHTML = `
            <div class="empty">
                <h2>Your Cart is Empty!</h2>
                <p>Please add some books.</p>
                <a href="book.html">Explore Books</a>
            </div>
        `;

        document.getElementById("totalAmount").textContent = 0;

        updateCartCount();
        return;
    }

    cart.forEach((item, index) => {

        const subtotal = item.price * item.quantity;

        total += subtotal;

        const div = document.createElement("div");
        div.className = "cart-item";

        const heading = document.createElement("h3");
        heading.textContent = item.name;

        const price = document.createElement("p");
        price.textContent = "Price: Rs." + item.price;

        const quantity = document.createElement("p");
        quantity.textContent = "Quantity: " + item.quantity;

        const subtotalText = document.createElement("p");
        subtotalText.textContent = "Subtotal: Rs." + subtotal;

        const minus = document.createElement("button");
        minus.textContent = "-";
        minus.onclick = () => changeQuantity(index, -1);

        const plus = document.createElement("button");
        plus.textContent = "+";
        plus.onclick = () => changeQuantity(index, 1);

        const remove = document.createElement("button");
        remove.textContent = "Remove";
        remove.onclick = () => removeItem(index);

        div.append(
            heading, price, minus, quantity,
            plus, subtotalText, remove
        );

        container.appendChild(div);
    });

    document.getElementById("totalAmount").textContent = total;

    updateCartCount();
}


// 7. CHANGE QUANTITY

function changeQuantity(index, change) {

    if (!cart[index]) return;

    cart[index].quantity += change;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }

    saveCart();
    displayCart();
}


// 8. REMOVE ITEM

function removeItem(index) {

    if (!cart[index]) return;

    cart.splice(index, 1);

    saveCart();
    displayCart();
}


// 9. CLEAR CART

function clearCart() {

    if (cart.length === 0) {
        alert("Cart is already empty!");
        return;
    }

    if (confirm("Clear all books from cart?")) {

        cart = [];

        saveCart();
        displayCart();
    }
}


// 10. CHECKOUT

function goToCheckout() {

    if (cart.length === 0) {
        alert("Please add books first!");
        return;
    }

    window.location.href = "orderbook.html";
}


// 11. ORDER SUMMARY

function displayOrderSummary() {

    const summary = document.getElementById("orderSummary");

    if (!summary) return;

    summary.innerHTML = "";

    let total = 0;

    cart.forEach(item => {

        const subtotal = item.price * item.quantity;
        total += subtotal;

        const p = document.createElement("p");

        p.textContent =
            item.name + " x " + item.quantity +
            " = Rs." + subtotal;

        summary.appendChild(p);
    });

    document.getElementById("orderTotal").textContent = total;
}


// 12. ORDER FORM

function setupOrderForm() {

    const form = document.getElementById("orderForm");

    if (!form) return;

    const bookSelect = document.getElementById("bookSelect");
    const quantityInput = document.getElementById("quantity");

    // Manual selection only when cart is empty
    if (cart.length > 0) {

        bookSelect.required = false;
        quantityInput.required = false;

        bookSelect.disabled = true;
        quantityInput.disabled = true;

    } else {

        bookSelect.required = true;
        quantityInput.required = true;
    }

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const email = document.getElementById("email").value.trim();
        const address = document.getElementById("address").value.trim();

        const payment = document.querySelector(
            'input[name="payment"]:checked'
        );

        if (!name || !email || !address || !payment) {
            alert("Please fill all required fields!");
            return;
        }

        let orderItems = [];
        let total = 0;

        if (cart.length > 0) {

            orderItems = cart.map(item => ({
                name: item.name,
                quantity: item.quantity,
                price: item.price
            }));

            total = cart.reduce(
                (sum, item) => sum + item.price * item.quantity, 0
            );

        } else {

            const selectedBook = bookSelect.value;
            const quantity = Number(quantityInput.value);

            if (!selectedBook || !Number.isInteger(quantity) || quantity < 1) {
                alert("Please select a valid book and quantity!");
                return;
            }

            const prices = {
                "C++ Basics": 399,
                "Python": 449,
                "HTML and CSS": 399,
                "Atomic Habits": 299,
                "Biology": 269,
                "Physics": 359,
                "Chemistry": 199,
                "C": 599,
                "Accountant": 799,
                "Statistics": 569
            };

            const price = prices[selectedBook];

            if (!price) {
                alert("Invalid book selection!");
                return;
            }

            orderItems.push({
                name: selectedBook,
                quantity: quantity,
                price: price
            });

            total = price * quantity;
        }

        const details = orderItems.map(item =>
            item.name + " x " + item.quantity
        ).join("\n");

        alert(
            "DEMO ORDER SUCCESSFULLY VALIDATED!\n\n" +
            "Name: " + name + "\n" +
            "Email: " + email + "\n" +
            "Books:\n" + details + "\n\n" +
            "Total: Rs." + total + "\n" +
            "Payment: " + payment.value + "\n\n" +
            "Thank you for choosing Book Haven!"
        );

        cart = [];
        saveCart();

        window.location.href = "book.html";
    });
}


// 13. INITIALIZE

document.addEventListener("DOMContentLoaded", function() {

    updateCartCount();
    displayCart();
    displayOrderSummary();
    setupOrderForm();

    console.log("Book Haven JavaScript Loaded Successfully!");

});
