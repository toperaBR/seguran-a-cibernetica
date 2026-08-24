const senhaInput = document.getElementById("senha");
const barraForca = document.getElementById("barraForca");
const mensagem = document.getElementById("mensagem");
const combinacoes = document.getElementById("combinacoes");
const tempo = document.getElementById("tempo");

const mostrarSenha = document.getElementById("mostrarSenha");
const gerarSenha = document.getElementById("gerarSenha");

senhaInput.addEventListener("input", analisarSenha);

mostrarSenha.addEventListener("click", () => {
    if (senhaInput.type === "password") {
        senhaInput.type = "text";
        mostrarSenha.textContent = "Ocultar";
    } else {
        senhaInput.type = "password";
        mostrarSenha.textContent = "Mostrar";
    }
});

function analisarSenha() {
    const senha = senhaInput.value;

    if (senha.length === 0) {
        limparResultado();
        return;
    }

    let tamanhoAlfabeto = 0;

    // Letras minúsculas
    if (/[a-z]/.test(senha)) {
        tamanhoAlfabeto += 26;
    }

    // Letras maiúsculas
    if (/[A-Z]/.test(senha)) {
        tamanhoAlfabeto += 26;
    }

    // Números
    if (/[0-9]/.test(senha)) {
        tamanhoAlfabeto += 10;
    }

    // Caracteres especiais
    if (/[^a-zA-Z0-9]/.test(senha)) {
        tamanhoAlfabeto += 32;
    }

    // Fórmula matemática:
    // combinações = tamanhoDoAlfabeto ^ tamanhoDaSenha
    const possibilidades =
        Math.pow(tamanhoAlfabeto, senha.length);

    const bits = senha.length * Math.log2(tamanhoAlfabeto);

    let porcentagem = 0;

    if (bits < 28) {
        porcentagem = 25;
    } else if (bits < 50) {
        porcentagem = 50;
    } else if (bits < 70) {
        porcentagem = 75;
    } else {
        porcentagem = 100;
    }

    barraForca.style.width = porcentagem + "%";

    barraForca.className = "";

    if (porcentagem <= 25) {
        barraForca.classList.add("fraca");
        mensagem.textContent = "Senha fraca ⚠️";
    } else if (porcentagem <= 50) {
        barraForca.classList.add("media");
        mensagem.textContent = "Senha média 🟡";
    } else {
        barraForca.classList.add("forte");
        mensagem.textContent = "Senha forte 🟢";
    }

    combinacoes.textContent =
        `Possibilidades aproximadas: ${formatarNumero(possibilidades)}`;

    tempo.textContent =
        `Entropia aproximada: ${bits.toFixed(2)} bits`;
}

function limparResultado() {
    barraForca.style.width = "0%";
    barraForca.className = "";

    mensagem.textContent =
        "Digite uma senha para começar.";

    combinacoes.textContent = "";
    tempo.textContent = "";
}

function formatarNumero(numero) {
    if (numero >= 1e24) {
        return numero.toExponential(2);
    }

    return numero.toLocaleString("pt-BR");
}

gerarSenha.addEventListener("click", () => {
    const caracteres =
        "ABCDEFGHIJKLMNOPQRSTUVWXYZ" +
        "abcdefghijklmnopqrstuvwxyz" +
        "0123456789" +
        "!@#$%&*";

    let senha = "";

    for (let i = 0; i < 16; i++) {
        const indice = Math.floor(
            Math.random() * caracteres.length
        );

        senha += caracteres[indice];
    }

    senhaInput.value = senha;
    senhaInput.type = "text";
    mostrarSenha.textContent = "Ocultar";

    analisarSenha();
});
