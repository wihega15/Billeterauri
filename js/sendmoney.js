// sendmoney.js
// Transferencias simuladas - Alke Wallet Coquimbo

document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("sendForm");
  const recipientInput = document.getElementById("recipient");
  const amountInput = document.getElementById("amount");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const recipient = recipientInput.value.trim();
    const amount = parseInt(amountInput.value);

    if (recipient === "" || isNaN(amount) || amount <= 0) {
      alert("Complete los datos correctamente");
      return;
    }

    let balance = parseInt(localStorage.getItem("balance")) || 0;

    if (amount > balance) {
      alert("Saldo insuficiente");
      return;
    }

    // Descontar saldo
    balance -= amount;
    localStorage.setItem("balance", balance);

    // Registrar transacción
    const transaction = {
      type: "Transferencia enviada",
      amount: amount,
      recipient: recipient,
      date: new Date().toLocaleString("es-CL")
    };

    let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
    transactions.push(transaction);
    localStorage.setItem("transactions", JSON.stringify(transactions));

    alert(`Transferencia enviada a ${recipient} 💸`);

    window.location.href = "menu.html";
  });
$(document).ready(function () {

  const contacts = [
    "Juan Pérez - Coquimbo",
    "Ana Rojas - La Serena",
    "Pedro González - Ovalle",
    "María Torres - Illapel"
  ];

  $("#recipient").on("keyup", function () {
    const value = $(this).val().toLowerCase();
    $("#suggestions").empty();

    if (value === "") return;

    contacts
      .filter(c => c.toLowerCase().includes(value))
      .forEach(contact => {
        $("#suggestions").append(
          `<li class="list-group-item suggestion-item">${contact}</li>`
        );
      });
  });

  $(document).on("click", ".suggestion-item", function () {
    $("#recipient").val($(this).text());
    $("#suggestions").empty();
  });

});

});
