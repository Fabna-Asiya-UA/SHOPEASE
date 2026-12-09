
export function createFooter() {

    return `
        <footer class="bg-gray-900 pt-12 text-white">

            <div class="container mx-auto flex flex-col justify-between gap-10 px-4 pb-10 md:flex-row">

                <div>

                    <h2 class="mb-3 text-2xl font-bold">ShopEase  </h2>
                    <p class="text-gray-300">
                        Your simple destination for online shopping.
                    </p>

                </div>


         
                <div class="flex flex-col gap-2">

                    <h3 class="mb-2 text-lg font-semibold">
                        Quick Links
                    </h3>

                    <a href="index.html" class="text-gray-300 hover:text-white">
                        Home
                    </a>

                    <a href="products.html"class="text-gray-300 hover:text-white">
                        Products
                    </a>

                    <a href="contact.html" class="text-gray-300 hover:text-white">
                        Contact
                    </a>

                    <a href="cart.html"class="text-gray-300 hover:text-white">
                        Cart
                    </a>

                </div>

            </div>


    
            <div class="border-t border-gray-700 py-5 text-center">

                <p class="text-sm text-gray-400">
                    &copy; 2026 ShopEase. All rights reserved.
                </p>

            </div>

        </footer>
    `;

}
