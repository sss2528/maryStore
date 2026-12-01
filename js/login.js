
const loginForm = document.getElementById("login-form");

const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const loginButton = document.getElementById("login-button");
const loginMessage = document.getElementById("login-message");

loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    loginButton.disabled = true;
    loginButton.textContent = "Entrando...";

    loginMessage.textContent = "";
    loginMessage.className = "message";

    try {
        const { data, error } = await supabaseClient.auth.signInWithPassword({
            email,
            password
        });

        if (error) {
            console.error("Erro Supabase:", error);

            loginMessage.textContent = error.message;
            loginMessage.classList.add("error");

            return;
        }

        console.log("Login realizado:", data.user);

        window.location.href = "estoque.html";

    } catch (error) {
        console.error("Erro inesperado:", error);

        loginMessage.textContent = "Erro ao conectar com o sistema.";
        loginMessage.classList.add("error");

    } finally {
        loginButton.disabled = false;
        loginButton.textContent = "Entrar";
    }
});
