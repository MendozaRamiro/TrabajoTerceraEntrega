document.addEventListener("DOMContentLoaded", () => {
  // Seleccionamos TODAS las cards que ya tenés en el HTML
  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    const btnMas = card.querySelector(".btn-mas");
    const btnMenos = card.querySelector(".btn-menos");
    const num = card.querySelector(".num");

    btnMas.addEventListener("click", () => {
      let cantidad = parseInt(num.textContent);
      cantidad++;
      num.textContent = cantidad;
    });

    btnMenos.addEventListener("click", () => {
      let cantidad = parseInt(num.textContent);
      if (cantidad > 1) {
        cantidad--;
      }
      num.textContent = cantidad;
    });
  });
});
