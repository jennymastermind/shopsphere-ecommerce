const products = [
    {
        id: 1,
        name: "Wireless Headphones",
        category: "electronics",
        price: 89.99,
        image: "images/headphones.jpg",
        description: "Premium wireless headphones with immersive sound."
    },
    {
        id: 2,
        name: "Smart Watch",
        category: "electronics",
        price: 149.99,
        image: "images/smartwatch.jpg",
        description: "Modern smartwatch with fitness tracking."
    },
    {
        id: 3,
        name: "Running Shoes",
        category: "fashion",
        price: 69.99,
        image: "images/shoes.jpg",
        description: "Comfortable running shoes for everyday training."
    },
    {
        id: 4,
        name: "Leather Backpack",
        category: "accessories",
        price: 54.99,
        image: "images/backpack.jpg",
        description: "Stylish backpack with spacious storage."
    },
    {
        id: 5,
        name: "Programming Book",
        category: "books",
        price: 34.99,
        image: "images/book.jpg",
        description: "Learn modern JavaScript from beginner to advanced."
    },
    {
        id: 6,
        name: "Bluetooth Speaker",
        category: "electronics",
        price: 79.99,
        image: "images/speaker.jpg",
        description: "Portable speaker with powerful bass."
    },
    {
        id: 7,
        name: "Sunglasses",
        category: "accessories",
        price: 29.99,
        image: "images/sunglasses.jpg",
        description: "UV protected stylish sunglasses."
    },
    {
        id: 8,
        name: "Denim Jacket",
        category: "fashion",
        price: 59.99,
        image: "images/jacket.jpg",
        description: "Classic denim jacket for every season."
    },
    {
        id: 9,
        name: "Laptop Sleeve",
        category: "accessories",
        price: 24.99,
        image: "images/laptop-sleeve.jpg",
        description: "Protective sleeve for laptops."
    },
    {
        id: 10,
        name: "Wireless Mouse",
        category: "electronics",
        price: 39.99,
        image: "images/mouse.jpg",
        description: "Ergonomic wireless mouse with silent clicks."
    },
    {
        id: 11,
        name: "Casual T-Shirt",
        category: "fashion",
        price: 19.99,
        image: "images/t-shirt.jpg",
        description: "Soft cotton t-shirt for daily wear."
    },
    {
        id: 12,
        name: "Novel Collection",
        category: "books",
        price: 44.99,
        image: "images/novel.jpg",
        description: "Best-selling novels collection."
    }
];

const STORAGE_KEY = "shopsphere-cart";

let cart;

try{

cart = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

}catch{

cart=[];

}
let filteredProducts = [...products];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const sortSelect = document.getElementById("sortSelect");
const productCount = document.getElementById("productCount");
const loadingState = document.getElementById("loadingState");
const emptyState = document.getElementById("emptyState");

const cartButton = document.getElementById("cartButton");
const cartSection = document.getElementById("cartSection");
const closeCartButton = document.getElementById("closeCartButton");
const clearCartButton = document.getElementById("clearCartButton");

const cartItems = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const totalItems = document.getElementById("totalItems");
const totalPrice = document.getElementById("totalPrice");
const cartEmptyState = document.getElementById("cartEmptyState");

const menuToggle = document.getElementById("menuToggle");
const navigationMenu = document.getElementById("navigationMenu");
const backToTop = document.getElementById("backToTop");

function saveCart() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
}

function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

function updateProductCount() {
    productCount.textContent = filteredProducts.length;
}

function showLoading(show) {
    loadingState.hidden = !show;
}

function showEmptyState(show) {
    emptyState.hidden = !show;
}

function calculateTotals() {

    const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

    const totalAmount = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    cartCount.textContent = totalQuantity;
    totalItems.textContent = totalQuantity;
    totalPrice.textContent = formatPrice(totalAmount);

    cartEmptyState.style.display = cart.length ? "none" : "block";
}

window.addEventListener("load", () => {

    showLoading(false);

});

function renderProducts(list) {

    productGrid.innerHTML = "";

    if (!list.length) {

        showEmptyState(true);
        updateProductCount();
        return;
    }

    showEmptyState(false);

    list.forEach(product => {

        productGrid.insertAdjacentHTML("beforeend", `
            <article class="product-card fade-up">

                <div class="product-image">
                    <img
src="${product.image}"
alt="${product.name}"
loading="lazy">
                </div>

                <div class="product-content">

                    <span class="product-category">
                        ${product.category}
                    </span>

                    <h3 class="product-title">
                        ${product.name}
                    </h3>

                    <p class="product-description">
                        ${product.description}
                    </p>

                    <div class="product-footer">

                        <span class="product-price">
                            ${formatPrice(product.price)}
                        </span>

                        <button
                            class="add-cart-btn"
                            data-id="${product.id}"
                            type="button">

                            Add To Cart

                        </button>

                    </div>

                </div>

            </article>
        `);

    });

    updateProductCount();
}

function renderCart() {

    cartItems.innerHTML = "";

    if (!cart.length) {

        calculateTotals();
        return;
    }

    cart.forEach(item => {

        cartItems.insertAdjacentHTML("beforeend", `
            <article class="cart-item">

                <img
src="${item.image}"
alt="${item.name}"
loading="lazy">

                <div class="cart-item-info">

                    <h4>${item.name}</h4>

                    <p>${formatPrice(item.price)}</p>

                    <small>Qty : ${item.quantity}</small>

                </div>

                <button
                    class="remove-item"
                    data-id="${item.id}"
                    type="button">

                    <i class="fa-solid fa-trash"></i>

                </button>

            </article>
        `);

    });

    calculateTotals();
}

function addToCart(id) {

    const product = products.find(product => product.id === id);

    if (!product) {

        return;
    }

    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({

            ...product,
            quantity: 1

        });

    }

    saveCart();
    renderCart();
}

function filterProducts() {

    const keyword = searchInput.value.trim().toLowerCase();

    const category = categoryFilter.value;

    filteredProducts = products.filter(product => {

        const matchKeyword =
            product.name.toLowerCase().includes(keyword);

        const matchCategory =
            category === "all" ||
            product.category === category;

        return matchKeyword && matchCategory;

    });

    sortProducts();
}

function sortProducts() {

    const option = sortSelect.value;

    switch (option) {

        case "low-high":

            filteredProducts.sort((a, b) => a.price - b.price);

            break;

        case "high-low":

            filteredProducts.sort((a, b) => b.price - a.price);

            break;

        case "a-z":

            filteredProducts.sort((a, b) =>
                a.name.localeCompare(b.name));

            break;

        case "z-a":

            filteredProducts.sort((a, b) =>
                b.name.localeCompare(a.name));

            break;

        default:

            filteredProducts = [...filteredProducts];

    }

    renderProducts(filteredProducts);
}


function removeFromCart(id) {

    cart = cart.filter(item => item.id !== id);

    saveCart();
    renderCart();
}

productGrid.addEventListener("click", event => {

    const button = event.target.closest(".add-cart-btn");

    if (!button) {

        return;
    }

    addToCart(Number(button.dataset.id));

});

cartItems.addEventListener("click", event => {

    const button = event.target.closest(".remove-item");

    if (!button) {

        return;
    }

    removeFromCart(Number(button.dataset.id));

});

clearCartButton.addEventListener("click", () => {

    cart = [];

    saveCart();

    renderCart();

});

searchInput.addEventListener("input", filterProducts);

categoryFilter.addEventListener("change", filterProducts);

sortSelect.addEventListener("change", sortProducts);

cartButton.addEventListener("click", () => {

    cartSection.classList.add("active");

});

closeCartButton.addEventListener("click", () => {

    cartSection.classList.remove("active");

});

menuToggle.addEventListener("click", () => {

    navigationMenu.classList.toggle("active");

    menuToggle.setAttribute(
        "aria-expanded",
        navigationMenu.classList.contains("active")
    );

});

document.querySelectorAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        navigationMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});

const routes = document.querySelectorAll("[data-route]");

function handleRouting() {

    const hash = window.location.hash.replace("#", "") || "home";

    routes.forEach(section => {

        if (section.dataset.route === hash) {

            section.scrollIntoView({

                behavior: "smooth"

            });

        }

    });

}

window.addEventListener("hashchange", handleRouting);

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        backToTop.classList.add("show");

    } else {

        backToTop.classList.remove("show");

    }

});

backToTop.addEventListener("click", () => {

    window.scrollTo({

        top: 0,
        behavior: "smooth"

    });

});

document.getElementById("shopNowButton").addEventListener("click", () => {

    document.getElementById("products").scrollIntoView({

        behavior: "smooth"

    });

});

document.getElementById("exploreButton").addEventListener("click", () => {

    document.getElementById("products").scrollIntoView({

        behavior: "smooth"

    });

});

renderProducts(filteredProducts);

renderCart();

calculateTotals();

handleRouting();