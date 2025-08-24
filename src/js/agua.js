const pesoAgua = document.getElementById("pesoAgua");
const valorAgua = document.getElementById("valorAgua");

document.getElementById("btnCalcularAgua").addEventListener("click", () => {
  const p = parseFloat(pesoAgua.value);
  if (isNaN(p) || p <= 0) {
    valorAgua.textContent = "Informe um peso válido!";
    return;
  }
  const litros = (p * 35) / 1000; // ml → litros
  valorAgua.textContent = litros.toFixed(2) + " L/dia";
});

document.getElementById("btnLimparAgua").addEventListener("click", () => {
  pesoAgua.value = "";
  valorAgua.textContent = "—";
});
