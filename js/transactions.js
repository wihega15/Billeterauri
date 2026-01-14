// transactions.js
// Historial de movimientos - Alke Wallet Coquimbo

document.addEventListener("DOMContentLoaded", () => {

  const container = document.getElementById("transactionsList");
  const transactions = JSON.parse(localStorage.getItem("transactions")) || [];

  if (transactions.length === 0) {
    container.innerHTML = `
      <div class="alert alert-info text-center">
        No hay movimientos registrados aún.
      </div>
    `;
    return;
  }

  transactions.reverse().forEach(tx => {
    const card = document.createElement("div");
    card.className = "card mb-3 shadow-sm";

    card.innerHTML = `
      <div class="card-body">
        <h5 class="card-title">${tx.type}</h5>
        <p class="card-text">
          <strong>Monto:</strong> $${tx.amount.toLocaleString("es-CL")}<br>
          <small class="text-muted">${tx.date}</small>
        </p>
      </div>
    `;

    container.appendChild(card);
  });
$(".card").hide().fadeIn(700);

});
