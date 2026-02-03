// Escreva seu script aqui

function botaoAzul() {
    if(document.body.classList.contains("botaoAzul")) {
        (document.body.classList.replace("quadradoVermelho", "quadradoAzul"));
    }
    else if(document.body.classList.contains("botaoVermelho")) {
        (document.body.classList.replace("quadradoAzul", "quadradoVermelho"));
    }
}