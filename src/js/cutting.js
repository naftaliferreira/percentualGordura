const pesoCutting = document.getElementById("pesoCutting");
const atividadeCutting = document.getElementById("atividadeCutting");
const valorCutting = document.getElementById("valorCutting");

document.getElementById("btnCalcularCutting").addEventListener("click", () => {
  const p = parseFloat(pesoCutting.value);
  const fator = parseFloat(atividadeCutting.value);

  if (isNaN(p) || p <= 0) {
    valorCutting.textContent = "Informe um peso válido!";
    return;
  }

  const tmb = p * 22 * fator; // aproximação
  const cutting = tmb * 0.8; // -20% déficit
  valorCutting.textContent = Math.round(cutting) + " kcal/dia";
});

document.getElementById("btnLimparCutting").addEventListener("click", () => {
  pesoCutting.value = "";
  valorCutting.textContent = "—";
});
