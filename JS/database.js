const sodas = {
    cocaCola: [
        {name: "Coca Cola", size: "33cl", img: "../images/läsk/cola-33cl-og.png", alt: "Coca Cola Original", fallback: "https://via.placeholder.com/150x250?text=Coca+Cola"},
        {name: "Coca Cola Zero", size: "33cl", img: "../images/läsk/cola-33cl-zero.png", alt: "Coca Cola Zero", fallback: "https://via.placeholder.com/150x250?text=Coca+Cola+Zero"},
        {name: "Coca Cola Vanilj", size: "33cl", img: "../images/läsk/cola-v-33cl.png", alt: "Coca Cola Vanilj", fallback: "https://via.placeholder.com/150x250?text=Coca+Cola+Vanilj", outOfStock: true},
        {name: "Coca Cola Vanilj Zero", size: "33cl", img: "../images/läsk/cola-v-33cl-zero.png", alt: "Coca Cola Vanilj Zero", fallback: "https://via.placeholder.com/150x250?text=Coca+Cola+Vanilj+Zero"},
        {name: "Coca Cola Cherry", size: "33cl", img: "../images/läsk/cola-cherry-33cl.png", alt: "Coca Cola Cherry", fallback: "https://via.placeholder.com/150x250?text=Coca+Cola+Cherry", outOfStock: true},
        {name: "Coca Cola Cherry Zero", size: "33cl", img: "../images/läsk/cola-cherry-33cl-z.png", alt: "Coca Cola Cherry Zero", fallback: "https://via.placeholder.com/150x250?text=Coca+Cola+Cherry+Zero", outOfStock: true},

        {name: "Coca Cola", size: "50cl", img: "../images/läsk/cola-50cl-og.png", alt: "Coca Cola 50cl", fallback: "https://via.placeholder.com/150x250?text=Coca+Cola+50cl"},
        {name: "Coca Cola Zero", size: "50cl", img: "../images/läsk/cola-50cl-zero.png", alt: "Coca Cola Zero 50cl", fallback: "https://via.placeholder.com/150x250?text=Coca+Cola+Zero+50cl"},

        {name: "Coca Cola", size: "1.5L", img: "../images/läsk/cola-1.5l-og.png", alt: "Coca Cola 1.5L", fallback: "https://via.placeholder.com/150x250?text=Coca+Cola+1.5L", hidden: true},
        {name: "Coca Cola Zero", size: "1.5L", img: "../images/läsk/cola-1.5l-zero.png", alt: "Coca Cola Zero 1.5L", fallback: "https://via.placeholder.com/150x250?text=Coca+Cola+Zero+1.5L", hidden: true},
    ],
    pepsi: [
        {name: "Pepsi", size: "33cl", img: "../images/läsk/pepsi-33cl.png", alt: "Pepsi", fallback: "https://via.placeholder.com/150x250?text=Pepsi"},
        {name: "Pepsi Max", size: "33cl", img: "../images/läsk/pepsi-max-33cl.png", alt: "Pepsi Max", fallback: "https://via.placeholder.com/150x250?text=Pepsi+Max"},
        {name: "Pepsi Max Tropical", size: "33cl", img: "../images/läsk/pepsi max tropical.png", alt: "Pepsi Wild Tropical", fallback: "https://via.placeholder.com/150x250?text=Pepsi+Max+Tropical"},

        {name: "Pepsi", size: "50cl", img: "../images/läsk/pepsi-50cl.png", alt: "Pepsi 50cl", fallback: "https://via.placeholder.com/150x250?text=Pepsi+50cl"},
        {name: "Pepsi Max", size: "50cl", img: "../images/läsk/pepsi-max-50cl.png", alt: "Pepsi Max 50cl", fallback: "https://via.placeholder.com/150x250?text=Pepsi+Max+50cl"},

        {name: "Pepsi", size: "1.5L", img: "../images/läsk/pepsi-1.5l.png", alt: "Pepsi 1.5L", fallback: "https://via.placeholder.com/150x250?text=Pepsi+1.5L", hidden: true},
        {name: "Pepsi Max", size: "1.5L", img: "../images/läsk/pepsi-max-1.5l.png", alt: "Pepsi Max 1.5L", fallback: "https://via.placeholder.com/150x250?text=Pepsi+Max+1.5L", hidden: true},
    ],
    fanta: [
        {name: "Fanta", size: "33cl", img: "../images/läsk/fanta-33cl.png", alt: "Fanta", fallback: "https://via.placeholder.com/150x250?text=Fanta"},
        {name: "Fanta Zero", size: "33cl", img: "../images/läsk/fanta-zero-33cl.png", alt: "Fanta Zero", fallback: "https://via.placeholder.com/150x250?text=Fanta+Zero", hidden: true},
        {name: "Fanta Exotic", size: "33cl", img: "../images/läsk/fanta-exotic-33cl.png", alt: "Fanta Exotic", fallback: "https://via.placeholder.com/150x250?text=Fanta+Exotic", outOfStock: true},
        {name: "Fanta Exotic Zero", size: "33cl", img: "../images/läsk/fanta-exotic-33cl-zero.png", alt: "Fanta Exotic Zero", fallback: "https://via.placeholder.com/150x250?text=Fanta+Exotic+Zero", hidden: true},
        {name: "Fanta Lemon", size: "33cl", img: "../images/läsk/fanta-lemon-33cl.png", alt: "Fanta Lemon", fallback: "https://via.placeholder.com/150x250?text=Fanta+Lemon", hidden: true},
        {name: "Fanta Lemon Zero", size: "33cl", img: "../images/läsk/fanta-lemon-33cl-zero.png", alt: "Fanta Lemon Zero", fallback: "https://via.placeholder.com/150x250?text=Fanta+Lemon+Zero", hidden: true},
        {name: "Fanta Raspberry", size: "33cl", img: "../images/läsk/fanta-raspberry-33cl.png", alt: "Fanta Raspberry", fallback: "https://via.placeholder.com/150x250?text=Fanta+Raspberry"},
        {name: "Fanta Strawberry Kiwi", size: "33cl", img: "../images/läsk/fanta-strawberry-kiwi-33cl.png", alt: "Fanta Strawberry Kiwi", fallback: "https://via.placeholder.com/150x250?text=Fanta+Strawberry+Kiwi"},

        {name: "Fanta", size: "50cl", img: "../images/läsk/fanta-50cl.png", alt: "Fanta 50cl", fallback: "https://via.placeholder.com/150x250?text=Fanta+50cl", outOfStock: true},
        {name: "Fanta Zero", size: "50cl", img: "../images/läsk/fanta-zero-50cl.png", alt: "Fanta Zero 50cl", fallback: "https://via.placeholder.com/150x250?text=Fanta+Zero+50cl", outOfStock: true},
        {name: "Fanta Exotic", size: "50cl", img: "../images/läsk/fanta-exotic-50cl.png", alt: "Fanta Exotic 50cl", fallback: "https://via.placeholder.com/150x250?text=Fanta+Exotic+50cl", hidden: true},
        {name: "Fanta Lemon", size: "50cl", img: "../images/läsk/fanta-lemon-50cl.png", alt: "Fanta Lemon 50cl", fallback: "https://via.placeholder.com/150x250?text=Fanta+Lemon+50cl", hidden: true},
        {name: "Fanta Raspberry", size: "50cl", img: "../images/läsk/fanta-raspberry-50cl.png", alt: "Fanta Raspberry 50cl", fallback: "https://via.placeholder.com/150x250?text=Fanta+Raspberry+50cl", hidden: true},
        {name: "Fanta Chrimson Cherry", size: "50cl", img: "../images/läsk/fanta-chrimson-cherry-50cl.png", alt: "Fanta Chrimson Cherry 50cl", fallback: "https://via.placeholder.com/150x250?text=Fanta+Chrimson+Cherry+50cl"},

        {name: "Fanta", size: "1.5L", img: "../images/läsk/fanta-1.5l.png", alt: "Fanta 1.5L", fallback: "https://via.placeholder.com/150x250?text=Fanta+1.5L", hidden: true},
        {name: "Fanta Zero", size: "1.5L", img: "../images/läsk/fanta-zero-1.5l.png", alt: "Fanta Zero 1.5L", fallback: "https://via.placeholder.com/150x250?text=Fanta+Zero+1.5L", hidden: true},
    ],
    sprite: [
        {name: "Sprite", size: "33cl", img: "../images/läsk/sprite-33cl.png", alt: "Sprite", fallback: "https://via.placeholder.com/150x250?text=Sprite", outOfStock: true},
        {name: "Sprite Zero", size: "33cl", img: "../images/läsk/sprite-zero-33cl.png", alt: "Sprite Zero", fallback: "https://via.placeholder.com/150x250?text=Sprite+Zero", outOfStock: true},
    ],
    sevenUp: [
        {name: "7 Up", size: "33cl", img: "../images/läsk/7up-33cl.png", alt: "7 Up", fallback: "https://via.placeholder.com/150x250?text=7+Up", outOfStock: true},
        {name: "7 Up Zero", size: "33cl", img: "../images/läsk/7up-free-33cl.png", alt: "7 Up Zero", fallback: "https://via.placeholder.com/150x250?text=7+Up+Zero", outOfStock: true},
        {name: "7 Up Pink Lemonade", size: "33cl", img: "../images/läsk/7up-pink-lemonade-33cl.png", alt: "7 Up Pink Lemonade", fallback: "https://via.placeholder.com/150x250?text=7+Up+Pink+Lemonade"},

        {name: "7 Up", size: "50cl", img: "../images/läsk/7up-50cl.png", alt: "7 Up 50cl", fallback: "https://via.placeholder.com/150x250?text=7+Up+50cl", hidden: true},
        {name: "7 Up Zero", size: "50cl", img: "../images/läsk/7up-free-50cl.png", alt: "7 Up Zero 50cl", fallback: "https://via.placeholder.com/150x250?text=7+Up+Zero+50cl", hidden: true},
    ],
};

function renderSodas(items, containerId) {
    const container = document.getElementById(containerId);
    if (!container || !Array.isArray(items)) return;

    container.innerHTML = items
        .filter(soda => !soda.hidden)
        .map(soda => {
            const groupClass = soda.outOfStock ? "product-group out-of-stock" : "product-group";
            const textClass = soda.tallText ? "product-text tall-text" : "product-text";

            return `
                <div class="${groupClass}">
                    <div class="product-images">
                        <img src="${soda.img}" alt="${soda.alt}" onerror="this.src='${soda.fallback}'">
                    </div>
                    <p class="${textClass}">${soda.name}<br>${soda.size}</p>
                </div>
            `;
        }).join("");
}

renderSodas(sodas.cocaCola, "coca-cola-row");
renderSodas(sodas.pepsi, "pepsi-row");
renderSodas(sodas.fanta, "fanta-row");
renderSodas(sodas.sprite, "sprite-row");
renderSodas(sodas.sevenUp, "sevenup-row");