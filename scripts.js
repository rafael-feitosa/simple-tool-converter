// COPIAR PARA ÁREA DE TRANSFERÊNCIA
function copyText() {
    let copiedText = document.getElementById("outputReturn").textContent;
    navigator.clipboard.writeText(copiedText);
}

// TRANSFORMAR EM MAIÚSCULAS
function changeToUppercase() {
    let entradaTexto = document.getElementById("inputText").value;
    let saidaTexto = entradaTexto.toUpperCase();

    document.getElementById("outputReturn").textContent = saidaTexto;
}

// TRANSFORMAR EM MINÚSCULAS
function changeToLowCase() {
    let entradaTexto = document.getElementById("inputText").value;
    let saidaTexto = entradaTexto.toLowerCase();

    document.getElementById("outputReturn").textContent = saidaTexto;
}

// QUANTIDADE DE CARACTERES
function qtdCaracteres() {
    let entradaTexto = document.getElementById("inputText").value;
    let saidaTexto = entradaTexto.length;

    document.getElementById("outputReturn").textContent = `${saidaTexto} caracteres`;
}

// REMOVER ESPAÇOS DUPLICADOS
function removeSpaces() {
    let entradaTexto = document.getElementById("inputText").value;
    let saidaTexto = entradaTexto.replace(/\s+/g, ' ');

    document.getElementById("outputReturn").textContent = saidaTexto;
}

// QUANTIDADE DE PALAVRAS
function countWords() {
    removeSpaces();
    let entradaTexto = document.getElementById("inputText").value;

    // Divide o texto em palavras usando espaço como delimitador
    let wordsArray = entradaTexto.trim().split(' ');

    // Remove quaisquer entradas vazias no array (caso haja múltiplos espaços no início ou no fim)
    wordsArray = wordsArray.filter(word => word !== '');

    // Conta o número de palavras no array
    let numWords = wordsArray.length;

    if (numWords > 1) {
        document.getElementById("outputReturn").textContent = `${numWords} palavras`;
    }
    else {
        document.getElementById("outputReturn").textContent = `${numWords} palavra`;
    }
}

