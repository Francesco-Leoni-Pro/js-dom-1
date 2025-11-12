// Prendiamo gli elementi dal DOM
const lampadina = document.getElementById("lampadina");
const bottone = document.getElementById("bottone");

// Creiamo una variabile per tenere traccia dello stato
let accesa = false;

// Aggiungiamo l'evento click al bottone
bottone.addEventListener("click", function() {
  if (accesa === false) {
    // Accende la lampadina
    lampadina.src = "./img/yellow_lamp.png";
    lampadina.classList.add("on");
    bottone.textContent = "Spegni";
    accesa = true;
  } else {
    // Spegne la lampadina
    lampadina.src = "./img/white_lamp.png";
    lampadina.classList.remove("on");
    bottone.textContent = "Accendi";
    accesa = false;
  }
});