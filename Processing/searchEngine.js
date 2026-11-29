function searchProducts(products, query, category, color, size, maxPrice) {
    const words = query.toLowerCase().trim().split(/\s+/).filter(Boolean);

    return products.filter((product) => {
        const searchableText = `
            ${product.name}
            ${product.category}
            ${product.color}
            ${product.size}
            ${product.brand}
            ${product.description}
        `.toLowerCase();

        const matchesSearch = words.every(
            (word) => searchableText.includes(word)
        );

        return (
            matchesSearch &&
            (!category || product.category.toLowerCase() === category) &&
            (!color || product.color.toLowerCase() === color) &&
            (!size || product.size.toLowerCase() === size) &&
            product.price <= maxPrice
        );
    });
}

function sortProducts(products, sortOption) {
    const results = [...products];

    if (sortOption === "priceLow") {
        results.sort((a, b) => a.price - b.price);
    }

    if (sortOption === "priceHigh") {
        results.sort((a, b) => b.price - a.price);
    }

    if (sortOption === "newest") {
        results.sort((a, b) => b.newest - a.newest);
    }

    return results;
}