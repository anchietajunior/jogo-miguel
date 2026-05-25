const CENAS = [
    { imagem: 'imgs/01.png', respostaCorreta: 'errado' },
    { imagem: 'imgs/02.jpeg', respostaCorreta: 'certo' },
    { imagem: 'imgs/03.jpeg', respostaCorreta: 'certo' },
    { imagem: 'imgs/04.png', respostaCorreta: 'errado' },
    { imagem: 'imgs/05.jpeg', respostaCorreta: 'certo' },
];

const imagemJogo = document.getElementById('imagem-jogo');
const botoes = document.querySelectorAll('.btn[data-resposta]');
const modal = document.getElementById('modal');
const modalConteudo = modal.querySelector('.modal');
const modalMensagem = document.getElementById('modal-mensagem');
const btnFechar = document.getElementById('btn-fechar');
const confettiContainer = document.getElementById('confetti-container');
const telaInicial = document.getElementById('tela-inicial');
const telaJogo = document.getElementById('tela-jogo');
const btnIniciar = document.getElementById('btn-iniciar');

const CONFETTI_CORES = ['#ff595e', '#ffca3a', '#8ac926', '#1982c4', '#6a4c93', '#ff7aa2'];

let cenaAtual = 0;
let acertos = 0;

btnIniciar.addEventListener('click', iniciarJogo);

botoes.forEach(botao => {
    botao.addEventListener('click', () => {
        const resposta = botao.dataset.resposta;
        const acertou = resposta === CENAS[cenaAtual].respostaCorreta;
        if (acertou) acertos++;
        mostrarResultado(acertou);
    });
});

btnFechar.addEventListener('click', fecharModal);

modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        fecharModal();
    }
});

function mostrarResultado(acertou) {
    modalConteudo.classList.remove('acerto', 'erro');

    if (acertou) {
        modalMensagem.textContent = 'Você acertou!';
        modalConteudo.classList.add('acerto');
        dispararConfetes();
    } else {
        modalMensagem.textContent = 'Não foi dessa vez, tente novamente';
        modalConteudo.classList.add('erro');
    }

    modal.hidden = false;
}

function fecharModal() {
    modal.hidden = true;
    avancarCena();
}

function avancarCena() {
    if (cenaAtual + 1 >= CENAS.length) {
        finalizarJogo();
        return;
    }
    cenaAtual++;
    imagemJogo.src = CENAS[cenaAtual].imagem;
}

function iniciarJogo() {
    telaInicial.hidden = true;
    telaJogo.hidden = false;
    cenaAtual = 0;
    acertos = 0;
    imagemJogo.src = CENAS[0].imagem;
}

function finalizarJogo() {
    telaJogo.hidden = true;

    const telaFinal = document.getElementById('tela-final');
    const mensagemFinal = document.getElementById('mensagem-final');

    if (acertos === CENAS.length) {
        mensagemFinal.innerHTML = 'Você <strong>acertou tudo</strong>! 🏆';
        dispararConfetes(200);
    } else {
        mensagemFinal.innerHTML = `Você acertou <strong>${acertos}</strong> de <strong>${CENAS.length}</strong> imagens!`;
        if (acertos > 0) dispararConfetes(80);
    }

    telaFinal.hidden = false;
}

document.getElementById('btn-jogar-novamente').addEventListener('click', () => {
    document.getElementById('tela-final').hidden = true;
    iniciarJogo();
});

function dispararConfetes(quantidade = 120) {
    for (let i = 0; i < quantidade; i++) {
        const confete = document.createElement('span');
        confete.className = 'confetti';

        const cor = CONFETTI_CORES[Math.floor(Math.random() * CONFETTI_CORES.length)];
        const esquerda = Math.random() * 100;
        const drift = (Math.random() - 0.5) * 300;
        const spin = (Math.random() * 1080 + 360) * (Math.random() < 0.5 ? -1 : 1);
        const duracao = Math.random() * 1.5 + 2;
        const atraso = Math.random() * 0.4;
        const tamanho = Math.random() * 6 + 6;

        confete.style.left = `${esquerda}vw`;
        confete.style.width = `${tamanho}px`;
        confete.style.height = `${tamanho * 1.4}px`;
        confete.style.background = cor;
        confete.style.setProperty('--drift', `${drift}px`);
        confete.style.setProperty('--spin', `${spin}deg`);
        confete.style.animationDuration = `${duracao}s`;
        confete.style.animationDelay = `${atraso}s`;

        confete.addEventListener('animationend', () => confete.remove());
        confettiContainer.appendChild(confete);
    }
}
