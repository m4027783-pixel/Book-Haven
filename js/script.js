
/* =================================
   BOOK HAVEN - JAVASCRIPT
================================= */

// 1. ADD TO CART

let cartCount = Number(localStorage.getItem("cartCount")) || 0;

function updateCart() {
    const cart = document.getElementById("cartCount");

    if (cart) {
        cart.textContent = cartCount;
    }
}

function addToCart() {
    cartCount++;

    localStorage.setItem("cartCount", cartCount);

    updateCart();

    alert("Book added to cart successfully!");
}


// 2. LOAD CART COUNT

document.addEventListener("DOMContentLoaded", function () {

    updateCart();


    // 3. ORDER FORM

    const orderForm = document.querySelector("form");

    if (orderForm) {

        orderForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name = document.querySelector(
                'input[name="name"]'
            ).value;

            const book = document.querySelector(
                'select[name="book"]'
            ).value;

            const quantity = document.querySelector(
                'input[name="Quantity"]'
            ).value;

            alert(
                "Thank you, " + name + "!\n\n" +
                "Book: " + book + "\n" +
                "Quantity: " + quantity + "\n\n" +
                "Your demo order has been validated."
            );

            orderForm.reset();
        });
    }

});
