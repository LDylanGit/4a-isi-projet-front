const form = document.getElementById("productForm");
const message = document.getElementById("message");
const list = document.getElementById("adminProducts");

async function showAdminProducts() {
    const products = await getProducts();

    list.innerHTML = products.map(p =>
        `<article class="card">
            <h3>${p.name}</h3>
            <p>${p.description || ""}</p>
            <strong>${Number(p.price).toFixed(2)} €</strong>
            <p>Stock : ${p.stock ?? "-"}</p>
        </article>`
    ).join("");
}

form.addEventListener("submit", async e => {
    e.preventDefault();

    const f = new FormData(form);

    const product = {
        name: f.get("name"),
        description: f.get("description"),
        price: Number(f.get("price")),
        stock: Number(f.get("stock"))
    };

    await createProduct(product);

    message.textContent = "Produit ajouté (ou ajouté en mode démo).";
    form.reset();

    showAdminProducts();
});

showAdminProducts();