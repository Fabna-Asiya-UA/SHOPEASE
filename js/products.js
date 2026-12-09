const PRODUCTS_API = "https://dummyjson.com/products?limit=100";

// Store all products
let allProducts = [];

// Store filtered products
let filteredProducts = [];


async function getProducts() {
    const productsContainer =  document.getElementById("productsContainer");

    try {
        const response = await fetch(PRODUCTS_API);
        if (!response.ok) {
            throw new Error("Failed to fetch products");
        }

        const data = await response.json();
        allProducts = data.products;

        filteredProducts = [...allProducts];

        displayProducts(filteredProducts);
        loadCategoryOptions();
        applyInitialCategory();

    }

    catch (error) {
        console.error("Error:", error);
        productsContainer.innerHTML ="<p>Unable to load products. Please try again.</p>";
    }
}




function displayProducts(products) {
    const productsContainer = document.getElementById("productsContainer");
    const productCount = document.getElementById("productCount");

    // Clear previous products
    productsContainer.innerHTML = "";

    // Update product count
    productCount.textContent = products.length;

    // Check if products are available
    if (products.length === 0) {
        productsContainer.innerHTML = "<p class='col-span-full text-center text-gray-500'>No products found.</p>";
        return;
    }


    // Loop through products
    products.forEach(function (product) {
        const productCard = document.createElement("div");
        productCard.className = "product-card";
        productCard.innerHTML = `
            <img src="${escapeHTML(product.thumbnail)}" alt="${escapeHTML(product.title)}" >

            <div class="product-info">
                <h3>  ${escapeHTML(product.title)} </h3>
                <p class="product-description"> ${escapeHTML(product.description)} </p>
                <p class="product-price">${formatPrice(product.price)} </p>

                <button class="primary-btn add-cart-btn" > Add to Cart </button>

                <a href="product-details.html?id=${product.id}" class="mt-3 block text-center font-semibold text-blue-600 hover:underline">
                    View Details
                </a>

            </div>
        `;


        // Add product card to container
        productsContainer.appendChild(productCard);


        // Add to cart event
        const addButton = productCard.querySelector(".add-cart-btn");

        addButton.addEventListener("click", function () {
            addToCart(product);
        });
    });
}




function loadCategoryOptions() {
    const categoryFilter = document.getElementById("categoryFilter");

    // Get unique categories from products
    const categories = [ ...new Set(allProducts.map(product => product.category)) ];

    categories.forEach(function (category) {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
    });
}




function searchProducts() {
    const searchInput =document.getElementById("searchInput");
    const searchValue =searchInput.value.toLowerCase().trim();

    filteredProducts = allProducts.filter(function (product) {
        return product.title .toLowerCase().includes(searchValue);
    });

    applyFilters();
}




function filterProducts() {
    applyFilters();
}




function applyFilters() {
    const searchValue = document.getElementById("searchInput").value.toLowerCase().trim();
    const selectedCategory = document.getElementById("categoryFilter").value;

    filteredProducts = allProducts.filter(function (product) {
        const matchesSearch = product.title.toLowerCase().includes(searchValue);
        const matchesCategory = selectedCategory === "all" || product.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    sortProducts();

}



function sortProducts() {
    const sortValue = document.getElementById("sortFilter").value;
    let sortedProducts = [...filteredProducts];

    if (sortValue === "low-high") {
        sortedProducts.sort(function (a, b) {
            return a.price - b.price;
        });
    }

    else if (sortValue === "high-low") {
        sortedProducts.sort(function (a, b) {
            return b.price - a.price;
        });
    }

    else if (sortValue === "name") {
        sortedProducts.sort(function (a, b) {
            return a.title.localeCompare(b.title);
        });
    }

    displayProducts(sortedProducts);
}



function applyInitialCategory() {
    const urlParams = new URLSearchParams( window.location.search );
    const category = urlParams.get("category");
    const categoryFilter = document.getElementById("categoryFilter");

    if (category) {
        const categoryExists = allProducts.some( product => product.category === category  );

        if (categoryExists) {
            categoryFilter.value = category;
            applyFilters();
        }
    }
}


document.getElementById("searchInput") .addEventListener("input", searchProducts);
document.getElementById("categoryFilter").addEventListener("change", filterProducts);
document.getElementById("sortFilter").addEventListener("change", sortProducts);

getProducts();
