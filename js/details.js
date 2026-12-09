// Get the product ID from the URL
const urlParams = new URLSearchParams(window.location.search);

// Store the ID
const productId = urlParams.get("id");

async function getProductDetails() {
    const productDetails = document.getElementById("productDetails");

    // Check whether product ID exists
    if (!productId) {
        productDetails.innerHTML = `<p class="col-span-full text-center text-red-500"> Product ID not found. </p>  `;
        return;
    }

    try {

        // Fetch selected product
        const response = await fetch( `https://dummyjson.com/products/${productId}` );

        if (!response.ok) {
            throw new Error("Product not found");
        }

        const product = await response.json();
        displayProductDetails(product);
    }

    catch (error) {
        console.error("Error:", error);

        productDetails.innerHTML = ` <p class="col-span-full text-center text-red-500"> Unable to load product details.</p> `;
    }
}


function displayProductDetails(product) {
    const productDetails = document.getElementById("productDetails");
    productDetails.innerHTML = `
        <div class="flex justify-center rounded-xl bg-gray-100 p-6">
            <img
                src="${escapeHTML(product.thumbnail)}"
                alt="${escapeHTML(product.title)}"
                class="max-h-[400px] w-full object-contain"
            >
        </div>

        <div>
            <p class="mb-3 text-sm font-semibold uppercase text-blue-600"> ${escapeHTML(product.category)} </p>
            <h1 class="mb-4 text-3xl font-bold"> ${escapeHTML(product.title)} </h1>
            <p class="mb-4 text-yellow-500">⭐ ${product.rating} / 5 </p>
            <p class="mb-6 leading-7 text-gray-500"> ${escapeHTML(product.description)} </p>
            <h2 class="mb-6 text-3xl font-bold text-blue-600"> ${formatPrice(product.price)}</h2>
            <p class="mb-6 text-sm text-gray-500">Available Stock: ${product.stock}</p>

            <button id="addToCartButton"  class="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 md:w-auto" >
                Add to Cart
            </button>

        </div>
    `;

    const addButton = document.getElementById("addToCartButton");
    addButton.addEventListener("click", function () {
        addToCart(product);
    });
}


getProductDetails();
