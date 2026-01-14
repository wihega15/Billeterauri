// PASO 5 – Lógica de Login (Alke Wallet Coquimbo)

// Usuario simulado (Región de Coquimbo)
const USER_EMAIL = "admin@alke.cl";
const USER_PASSWORD = "coquimbo123";

// Evento del formulario de login
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("loginMessage");

  // Validación básica
  if (email === USER_EMAIL && password === USER_PASSWORD) {
    // Guardar sesión simulada
    localStorage.setItem("user", email);

    // Inicializar saldo si no existe
    if (!localStorage.getItem("balance")) {
      localStorage.setItem("balance", 60000);
    }

    message.textContent = "Ingreso exitoso ✔ Bienvenido a tu billetera en Coquimbo";
    message.className = "text-success";

    // Redirección al menú
    setTimeout(() => {
      window.location.href = "menu.html";
    }, 1200);
  } else {
    message.textContent = "Credenciales incorrectas ❌";
    message.className = "text-danger";
  }
});