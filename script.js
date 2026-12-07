const btnLer = document.getElementById('btn-ler');
const btnPausar = document.getElementById('btn-pausar');
const btnParar = document.getElementById('btn-parar');
const conteudo = document.getElementById('conteudo-principal');

const sintese = window.speechSynthesis;

function atualizarBotoes(lendo, pausado = false) {
    btnLer.disabled = lendo && !pausado;
    btnPausar.disabled = !lendo || pausado;
    btnParar.disabled = !lendo;
}

btnLer.addEventListener('click', () => {
    if (sintese.paused) {
        sintese.resume();
        atualizarBotoes(true, false);
        return;
    }

    sintese.cancel();

    const fala = new SpeechSynthesisUtterance(conteudo.innerText);
    fala.lang = 'pt-BR';
    fala.rate = 1.0;

    fala.onend = () => atualizarBotoes(false);

    sintese.speak(fala);
    atualizarBotoes(true, false);
});

btnPausar.addEventListener('click', () => {
    if (sintese.speaking && !sintese.paused) {
        sintese.pause();
        atualizarBotoes(true, true);
    }
});

btnParar.addEventListener('click', () => {
    sintese.cancel();
    atualizarBotoes(false);
});

window.addEventListener('beforeunload', () => {
    sintese.cancel();
});