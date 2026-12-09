const API_URL = "https://dummyjson.com/products";
const CATEGORY_URL = "https://dummyjson.com/products/category-list";


async function getCategories() {
    const categoryContainer = document.getElementById("categoryContainer");

    if (!categoryContainer) return;

    try {
        const response = await fetch(CATEGORY_URL);
        const categories = await response.json();
        displayCategories(categories);
    }

    catch (error) {
        console.error("Error fetching categories:", error);
        categoryContainer.innerHTML = "<p>Unable to load categories.</p>";
    }
}


function displayCategories(categories) {
    const categoryContainer = document.getElementById("categoryContainer");
    if (!categoryContainer) return;

    categoryContainer.innerHTML = "";

    categories.slice(0, 8).forEach(function (category) {
        const categoryCard = document.createElement("div");
        categoryCard.className = "category-card";
        categoryCard.innerHTML = ` <h3>${escapeHTML(category)}</h3> `;

        // Open products page with selected category
        categoryCard.addEventListener("click", function () {
            window.location.href = "products.html?category=" + encodeURIComponent(category);
        });

        categoryContainer.appendChild(categoryCard);
    });
}


async function getFeaturedProducts() {
    const featuredProducts = document.getElementById("featuredProducts");

    if (!featuredProducts) return;

    try {
        const response = await fetch(API_URL + "?limit=8");
        const data = await response.json();
        const products = data.products;

        displayFeaturedProducts(products);
    }

    catch (error) {
        console.error("Error fetching products:", error);
        featuredProducts.innerHTML = "<p>Unable to load products. Please try again.</p>";
    }
}


function displayFeaturedProducts(products) {
    const featuredProducts = document.getElementById("featuredProducts");
    if (!featuredProducts) return;

    featuredProducts.innerHTML = "";
    products.forEach(function (product) {
        const productCard = document.createElement("div");
        productCard.className = "product-card";
        productCard.innerHTML = ` <img  src="${escapeHTML(product.thumbnail)}"  alt="${escapeHTML(product.title)}" >

            <div class="product-info">
                <h3>${escapeHTML(product.title)}</h3>
                <p class="product-description"> ${escapeHTML(product.description)} </p>
                <p class="product-price"> ${formatPrice(product.price)}</p>

                <button  class="primary-btn add-cart-btn" data-id="${product.id}" > Add to Cart </button>

                <a href="product-details.html?id=${product.id}" class="mt-3 block text-center font-semibold text-blue-600 hover:underline" >
                    View Details
                </a>

            </div>
        `;

        featuredProducts.appendChild(productCard);

        // Add to cart button functionality
        const addButton =productCard.querySelector(".add-cart-btn");
        addButton.addEventListener("click", function () {
            addToCart(product);
        });
    });
}

getCategories();

getFeaturedProducts();