const pesoBulking = document.getElementById("pesoBulking");
const atividadeBulking = document.getElementById("atividadeBulking");
const valorBulking = document.getElementById("valorBulking");

document.getElementById("btnCalcularBulking").addEventListener("click", () => {
  const p = parseFloat(pesoBulking.value);
  const fator = parseFloat(atividadeBulking.value);

  if (isNaN(p) || p <= 0) {
    valorBulking.textContent = "Informe um peso válido!";
    return;
  }

  const tmb = p * 22 * fator; // aproximação
  const bulking = tmb * 1.15; // +15% superávit
  valorBulking.textContent = Math.round(bulking) + " kcal/dia";
});

document.getElementById("btnLimparBulking").addEventListener("click", () => {
  pesoBulking.value = "";
  valorBulking.textContent = "—";
});
