window.onload = function () {
  const btnOutra = document.getElementById("btnOutra");
  btnOutra.style.display = "none";
};

let palavraGerada = "";
let estado = "gerar"; // controla o estado do botão

function acaoBotao() {
  const botao = document.getElementById("botao");
  const caixa = document.getElementById("caixaTexto");
  const palavra = document.getElementById("palavra");
  const entrada = document.getElementById("entrada");
  const resultado = document.getElementById("resultado");
  const btnOutra = document.getElementById("btnOutra");

  const palavras = [
    "https://asdfrtghhj.com",
    "https://asikngijansih.com",
    "https://peaspawojisadss.com",
    "https://qwihbquwhitsad.com",
    "https://sdnigndsiknhhds.com"
  ];

  if (estado === "gerar") {
    const aleatoria = Math.floor(Math.random() * palavras.length);
    palavraGerada = palavras[aleatoria];

    palavra.textContent = palavraGerada;
    caixa.style.display = "flex";
    entrada.value = "";
    resultado.textContent = "";

    botao.textContent = "Enviar";
    btnOutra.style.display = "none";
    estado = "enviar";

  } else {
    if (entrada.value.trim().toLowerCase() === palavraGerada.toLowerCase()) {
      resultado.textContent = "✅ Acertou!";
      resultado.style.color = "green";
    } else {
      resultado.textContent = "❌ Errou!";
      resultado.style.color = "red";
    }

    btnOutra.style.display = "block";
  }
}

function gerarOutra() {
  const botao = document.getElementById("botao");
  const entrada = document.getElementById("entrada");
  const resultado = document.getElementById("resultado");
  const btnOutra = document.getElementById("btnOutra");
  const palavra = document.getElementById("palavra");

  const palavras = [
    "https://asdfrtghhj.com",
    "https://asikngijansih.com",
    "https://peaspawojisadss.com",
    "https://qwihbquwhitsad.com",
    "https://sdnigndsiknhhds.com"
  ];

  const aleatoria = Math.floor(Math.random() * palavras.length);
  palavraGerada = palavras[aleatoria];
  palavra.textContent = palavraGerada;

  entrada.value = "";
  resultado.textContent = "";
  btnOutra.style.display = "none";

  botao.textContent = "Enviar";
  estado = "enviar";
}

btnOutra.style.display = "block";