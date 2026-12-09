function displayCartItems() {

    // Get cart products from LocalStorage
    const cart = getCart();
    const cartItems = document.getElementById("cartItems");
    if (!cartItems) return;

    // Clear previous content
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = `
         <div class="py-10 text-center">
                <h2 class="mb-3 text-xl font-bold">Your Cart is Empty! </h2>
                <p class="mb-5 text-gray-500"> Add some products to your shopping cart. </p>
                <a href="products.html" class="inline-block rounded-lg bg-blue-600 px-6 py-3 text-white"> Start Shopping </a>
            </div>
        `;

        updateCartSummary();
        return;
    }


    // Display each cart product
    cart.forEach(function (product) {
        const cartItem = document.createElement("div");
        cartItem.className = "flex flex-col gap-5 rounded-xl border border-gray-200 p-5 sm:flex-row sm:items-center";

        cartItem.innerHTML = `
            <!-- Product Image -->
            <img
                src="${escapeHTML(product.thumbnail)}"
                alt="${escapeHTML(product.title)}"
                class="h-28 w-full rounded-lg bg-gray-100 object-contain sm:w-28"
            >


            <!-- Product Information -->
            <div class="flex-1">

                <h3 class="mb-2 font-bold"> ${escapeHTML(product.title)} </h3>
                <p class="mb-3 font-semibold text-blue-600">  ${formatPrice(product.price)}  </p>

                <!-- Quantity Controls -->
                <div class="flex items-center gap-3">

                    <button  class="quantity-btn rounded bg-gray-200 px-3 py-1"  data-id="${product.id}"  data-change="-1">
                        -
                    </button>

                    <span class="font-semibold">${product.quantity} </span>

                    <button
                        class="quantity-btn rounded bg-gray-200 px-3 py-1"
                        data-id="${product.id}"
                        data-change="1">
                        +
                    </button>
                </div>
            </div>


            <!-- Remove Button -->
            <button
                class="remove-btn font-semibold text-red-500 hover:text-red-700"
                data-id="${product.id}">
                Remove
            </button>
        `;

        cartItems.appendChild(cartItem);
    });


    // Attach quantity button events
    document.querySelectorAll(".quantity-btn").forEach(function (button) {
        button.addEventListener("click", function () {
            const productId = Number(button.dataset.id);
            const change = Number(button.dataset.change);
            updateQuantity(productId, change);
            displayCartItems();
        });

    });

    // Attach remove button events
    document.querySelectorAll(".remove-btn").forEach(function (button) {
        button.addEventListener("click", function () {
            const productId = Number(button.dataset.id);
            removeFromCart(productId);
            displayCartItems();
        });
    });

    updateCartSummary();

}


function updateCartSummary() {
    const cart = getCart();

    // Calculate subtotal using reduce()
    const subtotal = cart.reduce(function (total, product) {
        return total + product.price * product.quantity;
    }, 0);

    // Display subtotal
    const cartSubtotal = document.getElementById("cartSubtotal");

    if (cartSubtotal) {
        cartSubtotal.textContent = formatPrice(subtotal);
    }


    // Shipping is free
    const shipping = 0;

    // Calculate final total
    const total = subtotal + shipping;

    // Display total
    const cartTotal = document.getElementById("cartTotal");

    if (cartTotal) {
        cartTotal.textContent = formatPrice(total);
    }
}



const checkoutButton = document.getElementById("checkoutButton");
if (checkoutButton) {
    checkoutButton.addEventListener("click", function () {
        const cart = getCart();
        if (cart.length === 0) {
            alert("Your cart is empty!");
        }

        else {
            alert("Checkout Procceed");
        }
    });
}


displayCartItems();
