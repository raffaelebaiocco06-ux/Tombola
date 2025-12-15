const numeri = [];
for (i = 1; i <= 90; i++) {
  numeri[i - 1] = i;
}
console.log(numeri);
function generatombola() {
  const tombola = document.getElementById("container");
  for (let i = 0; i < numeri.length; i++) {
    const div = document.createElement("div");
    div.classList.add("dcasella");
    const valorecella = document.createElement("h3");
    valorecella.textContent = numeri[i];
    div.appendChild(valorecella);
    tombola.appendChild(div);
  }
}
generatombola();
//estraggo
const bottone = document.getElementById("Estrai");
bottone.addEventListener("click", estrainumero);
//ressetto
const reset = document.getElementById("Reset");
reset.addEventListener("click", function () {
  location.reload();
});

// funzione estraip numero
function estrainumero() {
  if (numeri.length === 0) {
    alert("Tutti i numeri sono stati estratti!");
    return;
  }
  const indice = Math.floor(Math.random() * numeri.length);
  const numeroEstratto = numeri[indice];

  console.log(numeroEstratto);
  numeri.splice(indice, 1);
  const casella = document.querySelectorAll(".dcasella");
  casella[numeroEstratto - 1].classList.add("ucasella");
  const estratto = document.getElementById("Estratto");
  estratto.textContent = numeroEstratto;
}
//tabellina
/*
function Tabellina() {
    const prompt1=window.prompt("che tabellina vuoi?");
    const numero=parseInt(prompt1);
  const tabellina = document.getElementById("tabellina");
  for (let i = 0; i < numeri.length; i++) {
    const div = document.createElement("div");
    div.classList.add("dcasella");
    const valorecella = document.createElement("h3");
    valorecella.textContent = numeri[i];
    div.appendChild(valorecella);
    tombola.appendChild(div);
  }
}
Tabellina();
*/
