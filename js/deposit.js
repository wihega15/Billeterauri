// deposit.js
// Lógica de depósitos - Alke Wallet Coquimbo

document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("depositForm");
  const amountInput = document.getElementById("amount");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const amount = parseInt(amountInput.value);

    // Validación básica
    if (amount <= 0 || isNaN(amount)) {
      alert("Ingrese un monto válido");
      return;
    }

    // Obtener saldo actual
    let balance = parseInt(localStorage.getItem("balance")) || 0;

    // Sumar depósito
    balance += amount;

    // Guardar nuevo saldo
    localStorage.setItem("balance", balance);

    // Guardar transacción
    const transaction = {
      type: "Depósito",
      amount: amount,
      date: new Date().toLocaleString("es-CL")
    };

    let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
    transactions.push(transaction);
    localStorage.setItem("transactions", JSON.stringify(transactions));

    alert("Depósito realizado con éxito 🌊");

    // Volver al menú
    window.location.href = "menu.html";
  });

});
