let vermelho = document.getElementById("vermelho");
let amarelo = document.getElementById("amarelo");
let verde = document.getElementById("verde");
let resultado = document.getElementById("resultado");

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

async function acenderVermelho() {
    vermelho.style.filter = "brightness(1.5)";
    amarelo.style.filter = "brightness(0.5)";
    verde.style.filter = "brightness(0.5)";
    for(i = 0; i < 5; i++) {
        resultado.innerText = (5 - i);
        await sleep(1000);
    }
}

async function acenderAmarelo() {
    vermelho.style.filter = "brightness(0.5)";
    amarelo.style.filter = "brightness(1.5)";
    verde.style.filter = "brightness(0.5)";
     for(i = 0; i < 5; i++) {
        resultado.innerText = (5 - i);
        await sleep(1000);
    }
}
async function acenderVerde() {
    vermelho.style.filter = "brightness(0.5)";
    amarelo.style.filter = "brightness(0.5)";
    verde.style.filter = "brightness(1.5)";
     for(i = 0; i < 5; i++) {
        resultado.innerText = (5 - i);
        await sleep(1000);
    }
}

async function cicloSemaforo() {
    while (true) {
        await acenderVermelho();
        await acenderAmarelo();
        await acenderVerde();
    }
}

cicloSemaforo();
