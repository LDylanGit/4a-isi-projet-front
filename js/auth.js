const message = document.getElementById("message");
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async e => {
        e.preventDefault();

        const f = new FormData(loginForm);

        try {
            await login(f.get("username"), f.get("password"));
            message.textContent = "Connexion réussie.";
            location.href = "index.html";
        } catch (err) {
            message.textContent = "Connexion impossible : vérifiez les identifiants et l'API.";
        }
    });
}

const registerForm = document.getElementById("registerForm");

if (registerForm) {
    registerForm.addEventListener("submit", async e => {
        e.preventDefault();

        const f = new FormData(registerForm);

        try {
            const result = await register(f.get("username"));
            message.textContent = result.generated_password
                ? `Compte démo créé. Mot de passe provisoire : ${result.generated_password}`
                : "Compte créé. Consultez la réponse du serveur pour le mot de passe.";
        } catch (err) {
            message.textContent = "Création impossible. Vérifiez la connexion au serveur.";
        }
    });
}