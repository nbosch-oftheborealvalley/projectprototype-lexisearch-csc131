let products = [];
let cart = [];

const $ = (id) => document.getElementById(id);

function normalizeCategory(product) {
    const text = product.title.toLowerCase();

    if (text.includes("dress")) return "Dresses";
    if (text.includes("jean") || text.includes("pant")) return "Jeans";
    if (text.includes("jacket") || text.includes("coat")) return "Jackets";

    return "Shirts";
}

function isClothingProduct(product) {
    const clothingCategories = [
        "mens-shirts",
        "womens-dresses",
        "tops"
    ];

    return clothingCategories.includes(product.category);
}

function convertProduct(product, index) {
    const colors = ["Black", "Blue", "White", "Red", "Green"];
    const sizes = ["Small", "Medium", "Large", "XL"];

    return {
        id: product.id,
        name: product.title,
        category: normalizeCategory(product),
        color: colors[index % colors.length],
        size: sizes[index % sizes.length],
        brand: product.brand || "Lexi",
        price: product.price,
        quantity: product.stock || 0,
        description: product.description,
        image: product.thumbnail,
        newest: index
    };
}

async function loadProducts() {
    $("productGrid").innerHTML = `
        <div class="empty">
            <h3>Loading Products...</h3>
            <p>LexiSearch is retrieving clothing products.</p>
        </div>
    `;

    try {
        products = await fetchProducts();

        renderProducts();

    } catch (error) {
        $("productGrid").innerHTML = `
            <div class="empty">
                <h3>Unable to Load Products</h3>
                <p>${error.message}</p>
                <button class="primary" onclick="loadProducts()">
                    Try Again
                </button>
            </div>
        `;
    }
}

function getResults() {
    const query = $("searchInput").value;
    const category = $("categoryFilter").value.toLowerCase();
    const color = $("colorFilter").value.toLowerCase();
    const size = $("sizeFilter").value.toLowerCase();
    const maxPrice = Number($("priceFilter").value) || Infinity;

    return searchProducts(
        products, query, category, color, size, maxPrice
    );
}
function renderProducts() {
    let results = getResults();
    const sortOption = $("sortSelect").value;

    results = sortProducts(results, sortOption);

    $("productGrid").innerHTML = "";

    $("resultTitle").textContent = $("searchInput").value
        ? `Search results for “${$("searchInput").value}”`
        : "Featured Clothing";

    if (!results.length) {
        $("productGrid").innerHTML = `
      <div class="empty">
        <h3>No Results Found</h3>
        <p>Try another keyword or use the LegendKey.</p>
      </div>
    `;

        showSuggestions();
        return;
    }

    $("suggestions").style.display = "none";

    results.forEach((product) => {
        $("productGrid").innerHTML += `
      <article class="card">
        <div class="product-image">
          <img
            src="${product.image}"
            alt="${product.name}"
            style="width:100%;height:100%;object-fit:cover;"
          />
        </div>

        <div class="card-content">
          <h3>${product.name}</h3>

          <div class="meta">
            ${product.brand} · ${product.category} ·
            ${product.color} · Size ${product.size}
          </div>

          <div class="price">$${product.price.toFixed(2)}</div>

          <div class="availability ${product.quantity ? "in-stock" : "out-stock"}">
            ${product.quantity
            ? `${product.quantity} available`
            : "Out of stock"
        }
          </div>

          <div class="card-actions">
            <button onclick="viewDetails(${product.id})">
              Details
            </button>

            <button
              ${product.quantity ? "" : "disabled"}
              onclick="addToCart(${product.id})"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </article>
    `;
    });
}

function showSuggestions() {
    $("suggestions").style.display = "block";

    $("suggestions").innerHTML = `
    Related keywords:
    <button onclick="useSuggestion('shirt')">shirt</button>
    <button onclick="useSuggestion('jeans')">jeans</button>
    <button onclick="useSuggestion('dress')">dress</button>
    <button onclick="useSuggestion('jacket')">jacket</button>
  `;
}

function useSuggestion(word) {
    $("searchInput").value = word;
    renderProducts();
}

function viewDetails(id) {
    const product = products.find((item) => item.id === id);

    $("detailContent").innerHTML = `
    <div class="product-image">
      <img
        src="${product.image}"
        alt="${product.name}"
        style="width:100%;height:100%;object-fit:cover;"
      />
    </div>

    <h2>${product.name}</h2>

    <p>
      ${product.brand} · ${product.category} ·
      ${product.color} · Size ${product.size}
    </p>

    <p>${product.description}</p>

    <h2>$${product.price.toFixed(2)}</h2>

    <p class="${product.quantity ? "in-stock" : "out-stock"}">
      ${product.quantity
        ? `${product.quantity} available`
        : "Out of stock"
    }
    </p>

    <button
      class="primary"
      ${product.quantity ? "" : "disabled"}
      onclick="addToCart(${product.id}); closeBox('detailModal')"
    >
      Add to Cart
    </button>
  `;

    $("detailModal").classList.add("active");
}

function addToCart(id) {
    const product = products.find((item) => item.id === id);

    if (!product || !product.quantity) {
        return;
    }

    cart.push(product);
    product.quantity--;

    $("cartCount").textContent = cart.length;

    renderProducts();
}

function openCart() {
    const cartItems = $("cartItems");

    if (!cart.length) {
        cartItems.innerHTML = `
      <p class="muted">Your cart is empty.</p>
    `;
    } else {
        cartItems.innerHTML = cart
            .map(
                (product) => `
          <div class="cart-item">
            <span>${product.name}</span>
            <b>$${product.price.toFixed(2)}</b>
          </div>
        `
            )
            .join("");
    }

    const total = cart.reduce((sum, product) => sum + product.price, 0);

    $("cartTotal").textContent = `$${total.toFixed(2)}`;
    $("cartDrawer").classList.add("active");
}

function closeBox(id) {
    $(id).classList.remove("active");
}

function addProduct() {
    const name = $("newName").value.trim();
    const price = Number($("newPrice").value);

    if (!name || !price) {
        alert("Enter a product name and price.");
        return;
    }

    products.push({
        id: Date.now(),
        name: name,
        category: $("newCategory").value,
        color: $("newColor").value || "Black",
        size: $("newSize").value || "Medium",
        brand: "Lexi",
        price: price,
        quantity: 10,
        description: "A new product added by the administrator.",
        image:
            "https://dummyjson.com/image/300x200/2f80ed/ffffff?text=New+Product",
        newest: 10
    });

    $("newName").value = "";
    $("newColor").value = "";
    $("newSize").value = "";
    $("newPrice").value = "";

    renderProducts();

    alert("Product added to the temporary product list.");
}

$("searchBtn").onclick = renderProducts;

$("searchInput").onkeydown = (event) => {
    if (event.key === "Enter") {
        renderProducts();
    }
};

$("filterBtn").onclick = () => {
    $("filters").classList.toggle("active");
};

$("sortSelect").onchange = renderProducts;

["categoryFilter", "colorFilter", "sizeFilter", "priceFilter"].forEach(
    (id) => {
        $(id).oninput = renderProducts;
    }
);

$("legendBtn").onclick = () => {
    $("legendModal").classList.add("active");
};

$("cartBtn").onclick = openCart;

$("adminBtn").onclick = () => {
    $("adminPanel").classList.toggle("active");
};

$("addProductBtn").onclick = addProduct;

document.querySelectorAll("[data-close]").forEach((button) => {
    button.onclick = () => closeBox(button.dataset.close);
});

loadProducts();