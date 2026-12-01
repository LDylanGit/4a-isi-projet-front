// Point d'entrée des appels API. À ajuster lorsque les routes FastAPI sont fixées.
const API_URL = "http://localhost:8000";

const demoProducts = [
    {
        id: 1,
        name: "Bowl végétal",
        description: "Quinoa, légumes de saison et sauce maison.",
        price: 8.5,
        stock: 12
    },
    {
        id: 2,
        name: "Sandwich du jour",
        description: "Pain frais, garniture du marché.",
        price: 6.5,
        stock: 8
    },
    {
        id: 3,
        name: "Soupe maison",
        description: "Une soupe chaude selon les arrivages.",
        price: 4,
        stock: 15
    },
    {
        id: 4,
        name: "Menu gourmand",
        description: "Plat, accompagnement et dessert.",
        price: 10,
        stock: 6
    }
];

function getDemoProducts() {
    return JSON.parse(localStorage.getItem("demoProducts") || "null") || demoProducts;
}

function saveDemoProducts(products) {
    localStorage.setItem("demoProducts", JSON.stringify(products));
}

async function apiRequest(path, options = {}) {
    const token = localStorage.getItem("token");
    const headers = {
        "Content-Type": "application/json",
        ...(options.headers || {})
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(API_URL + path, {
        ...options,
        headers
    });

    if (!response.ok) {
        throw new Error(await response.text() || `Erreur ${response.status}`);
    }

    if (response.status === 204) return null;

    return response.json();
}

// Mode démo local pour pouvoir travailler avant la disponibilité du Back-End.
async function getProducts() {
    try {
        return await apiRequest("/products");
    } catch {
        return getDemoProducts();
    }
}

async function createProduct(product) {
    try {
        return await apiRequest("/products", {
            method: "POST",
            body: JSON.stringify(product)
        });
    } catch {
        const items = getDemoProducts();
        product.id = Date.now();
        items.push(product);
        saveDemoProducts(items);

        return product;
    }
}

async function createOrder(productId) {
    try {
        return await apiRequest("/orders", {
            method: "POST",
            body: JSON.stringify({ product_id: productId })
        });
    } catch {
        let orders = JSON.parse(localStorage.getItem("demoOrders") || "[]");

        orders.push({
            id: Date.now(),
            product_id: productId,
            date: new Date().toLocaleDateString("fr-FR"),
            status: "Réservée"
        });

        localStorage.setItem("demoOrders", JSON.stringify(orders));

        return orders.at(-1);
    }
}

async function getOrders() {
    try {
        return await apiRequest("/orders");
    } catch {
        return JSON.parse(localStorage.getItem("demoOrders") || "[]");
    }
}

async function login(username, password) {
    const data = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ username, password })
    });

    if (data.access_token) {
        localStorage.setItem("token", data.access_token);
    }

    localStorage.setItem("username", username);

    return data;
}

async function register(username) {
    try {
        return await apiRequest("/users", {
            method: "POST",
            body: JSON.stringify({ username })
        });
    } catch {
        return {
            demo: true,
            generated_password: "demo-1234"
        };
    }
}