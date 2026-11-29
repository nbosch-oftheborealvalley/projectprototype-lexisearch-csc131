const API_URL = "https://dummyjson.com/products?limit=0";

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

async function fetchProducts() {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("The product database could not be reached.");
    }

    const data = await response.json();

    const clothingProducts = data.products.filter(isClothingProduct);

    const results = clothingProducts.map(convertProduct);

    if (!results.length) {
        throw new Error("No clothing products were found.");
    }

    return results;
}