// menu.js
// Alke Wallet Coquimbo

document.addEventListener("DOMContentLoaded", () => {

  // Mostrar saldo
$(document).ready(function () {

  let balance = localStorage.getItem("balance");

  if (!balance) {
    balance = 60000;
    localStorage.setItem("balance", balance);
  }

  $("#balance")
    .hide()
    .text(`$${parseInt(balance).toLocaleString("es-CL")}`)
    .fadeIn(800);

});

  // Logout (solo si existe el botón)
  const logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
      alert("Sesión cerrada. ¡Hasta pronto!");
      window.location.href = "login.html";
    });
  }

});
