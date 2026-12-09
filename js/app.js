// Wait until the reusable navbar and footer are inserted
document.addEventListener("componentsLoaded", function () {

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", function () {
            navMenu.classList.toggle("active");
        });
    }


    // DARK MODE / LIGHT MODE
    const themeToggle = document.getElementById("themeToggle");
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-mode");
    } else {
        document.body.classList.remove("dark-mode");
    }


    // Update theme button icon
    if (themeToggle) {
        themeToggle.textContent = savedTheme === "dark" ? "☀️" : "🌙";


        // Change theme when button is clicked
        themeToggle.addEventListener("click", function () {
            document.body.classList.toggle("dark-mode");
            const isDarkMode =  document.body.classList.contains("dark-mode");


            if (isDarkMode) {
                localStorage.setItem("theme", "dark");
                themeToggle.textContent = "☀️";

            } else {
                localStorage.setItem("theme", "light");
                themeToggle.textContent = "🌙";
            }
        });
    }


    // Update cart count after navbar loads
    updateCartCount();

});


function getCart() {
    const cart = localStorage.getItem("cart");
    return cart ? JSON.parse(cart) : [];
}



function saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}



function updateCartCount() {
    const cartCount = document.getElementById("cartCount");
    if (!cartCount) return;
    const cart = getCart();
    const totalQuantity = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    cartCount.textContent = totalQuantity;

}




function addToCart(product) {
    let cart = getCart();
    const existingProduct = cart.find(
        item => item.id === product.id
    );


    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            id: product.id,
            title: product.title,
            price: product.price,
            thumbnail: product.thumbnail,
            quantity: 1
        });
    }

    saveCart(cart);
    alert("Product added to cart successfully!");

}



function removeFromCart(productId) {
    let cart = getCart();
    cart = cart.filter(
        item => item.id !== productId
    );
    saveCart(cart);

}



function updateQuantity(productId, change) {
    let cart = getCart();
    const product = cart.find(
        item => item.id === productId
    );

    if (!product) return;
    product.quantity += change;

    // Remove product if quantity becomes zero
    if (product.quantity <= 0) {
        cart = cart.filter(
            item => item.id !== productId
        );
    }

    saveCart(cart);

}




function formatPrice(price) {
    return "$" + Number(price).toFixed(2);
}



function escapeHTML(value) {
    const element = document.createElement("div");
    element.textContent = String(value ?? "");
    return element.innerHTML;
}
            