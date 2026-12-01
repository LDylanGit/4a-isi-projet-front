async function displayOrders() {
    const box = document.getElementById("orders");
    if (!box) return;

    const orders = await getOrders();

    if (!orders.length) {
        box.innerHTML = "<p>Aucune commande pour le moment.</p>";
        return;
    }

    box.innerHTML = orders.map(o =>
        `<div class="order-row"><strong>Commande #${o.id}</strong> · ${o.date || o.created_at || ""} · ${o.status || o.state || "Enregistrée"}</div>`
    ).join("");
}

displayOrders();