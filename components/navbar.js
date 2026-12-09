export function createNavbar() {

    return `
        <header class="navbar sticky top-0 z-50 bg-white shadow-sm">

            <div class="container mx-auto flex min-h-[75px] items-center justify-between px-4">

                <!-- Logo -->
                <a href="index.html" class="text-2xl font-bold text-blue-600">
                    ShopEase
                </a>


                <nav id="navMenu" class="nav-links flex items-center gap-8">

                    <a href="index.html" class="font-semibold hover:text-blue-600">
                        Home
                    </a>

                    <a href="products.html" class="font-semibold hover:text-blue-600">
                        Products
                    </a>

                    <a href="contact.html" class="font-semibold hover:text-blue-600">
                        Contact
                    </a>

                    <a href="cart.html" class="font-semibold hover:text-blue-600">
                        Cart

                        <span id="cartCount"
                            class="rounded-full bg-blue-600 px-2 py-1 text-xs text-white">
                            0
                        </span>

                    </a>
                </nav>

      
                <div class="flex items-center gap-4">

                    <button id="themeToggle"  class="theme-btn text-xl">
                        🌙
                    </button>


               
                    <button id="menuToggle" class="menu-btn text-2xl">
                        ☰
                    </button>

                </div>

            </div>

        </header>
    `;

}
