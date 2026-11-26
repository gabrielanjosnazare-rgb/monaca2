const FAIXAS = [
  { max: 18.5, nome: "Abaixo do peso" },
  { max: 25,   nome: "Peso normal" },
  { max: 30,   nome: "Sobrepeso" },
  { max: 35,   nome: "Obesidade grau I" },
  { max: 40,   nome: "Obesidade grau II" },
  { max: Infinity, nome: "Obesidade grau III" }
];

function calcularIMC(pesoKg, alturaCm) {
  const alturaM = alturaCm / 100;
  return pesoKg / (alturaM * alturaM);
}

function classificarIMC(imc) {
  return FAIXAS.find(f => imc < f.max).nome;
}

function posicaoNaBarra(imc) {
  const min = 15, max = 45;
  const p = ((Math.min(Math.max(imc, min), max) - min) / (max - min)) * 100;
  return p;
}

function lerNumero(id) {
  return parseFloat(document.getElementById(id).value.replace(",", "."));
}

function mostrar() {
  const peso = lerNumero("peso");
  const altura = lerNumero("altura");
  const box = document.getElementById("resultado");
  const valor = document.getElementById("valor");
  const classe = document.getElementById("classe");
  const marcador = document.getElementById("marcador");

  box.hidden = false;

  if (!(peso > 0) || !(altura > 0)) {
    box.classList.add("erro");
    valor.textContent = "";
    classe.textContent = "Preencha peso e altura com valores maiores que zero.";
    marcador.parentElement.style.display = "none";
    return;
  }

  box.classList.remove("erro");
  marcador.parentElement.style.display = "";
  const imc = calcularIMC(peso, altura);
  valor.textContent = imc.toFixed(1).replace(".", ",");
  classe.textContent = classificarIMC(imc);
  marcador.style.left = posicaoNaBarra(imc) + "%";
}

function limpar() {
  document.getElementById("peso").value = "";
  document.getElementById("altura").value = "";
  document.getElementById("resultado").hidden = true;
}

function iniciar() {
  document.getElementById("calcular").addEventListener("click", mostrar);
  document.getElementById("limpar").addEventListener("click", limpar);
}

let iniciado = false;
function iniciarUmaVez() { if (!iniciado) { iniciado = true; iniciar(); } }
document.addEventListener("deviceready", iniciarUmaVez, false);
document.addEventListener("DOMContentLoaded", iniciarUmaVez, false);
