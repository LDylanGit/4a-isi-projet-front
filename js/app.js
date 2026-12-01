const productsContainer = document.getElementById("products");

async function displayProducts() {
    if (!productsContainer) return;

    const products = await getProducts();

    productsContainer.innerHTML = products.map(p =>
        `<article class="card">
            <div class="food">${p.emoji || "🍽️"}</div>
            <h3>${p.name}</h3>
            <p class="muted">${p.description || ""}</p>
            <strong>${Number(p.price).toFixed(2)} €</strong>
            <p class="muted">${p.stock ?? ""} disponible(s)</p>
            <button class="btn" onclick="reserve(${p.id})">Réserver</button>
        </article>`
    ).join("");
}

async function reserve(id) {
    if (!localStorage.getItem("token")) {
        alert("Connectez-vous pour réserver.");
        location.href = "connexion.html";
        return;
    }

    try {
        await createOrder(id);
        alert("Réservation enregistrée (ou en mode démo). Vous pouvez consulter vos commandes.");
    } catch (e) {
        alert(e.message);
    }
}

displayProducts();