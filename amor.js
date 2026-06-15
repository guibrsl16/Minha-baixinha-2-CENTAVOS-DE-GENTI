const DATA_INICIO = new Date('2026-04-14T20:00:00');

function navegarPara(secaoId) {
    document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
    document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));

    const secao = document.getElementById(secaoId);
    if (secao) {
        secao.classList.add('active');
    }

    const link = document.querySelector(`.nav-link[data-section="${secaoId}"]`);
    if (link) {
        link.classList.add('active');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const secao = link.getAttribute('data-section');
        navegarPara(secao);
    });
});

function atualizarContador() {
    const agora = new Date();
    const diff = agora - DATA_INICIO;

    if (diff < 0) {
        document.getElementById('contador-texto').textContent = 'em breve...';
        return;
    }

    const dias = Math.floor(diff / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutos = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const segundos = Math.floor((diff % (1000 * 60)) / 1000);

    const texto = `${dias} dias, ${horas} horas, ${minutos} minutos e ${segundos} segundos.`;
    document.getElementById('contador-texto').textContent = texto;
}

atualizarContador();
setInterval(atualizarContador, 1000);

const botoesFiltro = document.querySelectorAll('.filtro-btn');
const fotos = document.querySelectorAll('.foto-item');

botoesFiltro.forEach(botao => {
    botao.addEventListener('click', () => {
        botoesFiltro.forEach(b => b.classList.remove('active'));
        botao.classList.add('active');

        const filtro = botao.getAttribute('data-filtro');

        fotos.forEach(foto => {
            const categoria = foto.getAttribute('data-categoria');
            if (filtro === 'todos' || categoria === filtro) {
                foto.classList.remove('escondida');
            } else {
                foto.classList.add('escondida');
            }
        });
    });
});

function criarEstrelas() {
    const containerEstrelas = document.getElementById('stars');
    const quantidade = 150;

    for (let i = 0; i < quantidade; i++) {
        const estrela = document.createElement('div');
        estrela.className = 'star';

        const tamanho = Math.random() * 2.5 + 0.5;
        estrela.style.width = `${tamanho}px`;
        estrela.style.height = `${tamanho}px`;
        estrela.style.left = `${Math.random() * 100}%`;
        estrela.style.top = `${Math.random() * 100}%`;
        estrela.style.animationDuration = `${Math.random() * 3 + 2}s`;
        estrela.style.animationDelay = `${Math.random() * 5}s`;

        containerEstrelas.appendChild(estrela);
    }
}

criarEstrelas();

const CONTAINER_CAI = document.getElementById('elementos-container');

const ELEMENTOS_QUIMICOS = [
    { s: 'H', n: 1 },  { s: 'C', n: 6 },  { s: 'N', n: 7 },  { s: 'O', n: 8 },
    { s: 'Na', n: 11 }, { s: 'Mg', n: 12 }, { s: 'P', n: 15 }, { s: 'S', n: 16 },
    { s: 'Cl', n: 17 }, { s: 'K', n: 19 }, { s: 'Ca', n: 20 }, { s: 'Fe', n: 26 },
    { s: 'Zn', n: 30 }, { s: 'I', n: 53 }
];

function aplicarQueda(elemento, duracaoMin, duracaoExtra, delayMax) {
    const duracao = Math.random() * duracaoExtra + duracaoMin;
    const delay = Math.random() * delayMax;

    elemento.style.left = `${Math.random() * 100}%`;
    elemento.style.animationDuration = `${duracao}s`;
    elemento.style.animationDelay = `${delay}s`;

    CONTAINER_CAI.appendChild(elemento);

    setTimeout(() => elemento.remove(), (duracao + delay) * 1000);
}

function criarCoracao() {
    const coracao = document.createElement('div');
    coracao.className = 'coracao-cai';
    coracao.textContent = '💕';
    coracao.style.fontSize = `${Math.random() * 16 + 18}px`;
    aplicarQueda(coracao, 10, 8, 2);
}

function criarFolha() {
    const folha = document.createElement('div');
    folha.className = 'folha-cai';
    folha.textContent = '🍃';
    folha.style.fontSize = `${Math.random() * 12 + 18}px`;
    aplicarQueda(folha, 11, 8, 2);
}

function criarElemento() {
    const dado = ELEMENTOS_QUIMICOS[Math.floor(Math.random() * ELEMENTOS_QUIMICOS.length)];
    const atomo = document.createElement('div');
    atomo.className = 'elemento-cai';
    atomo.innerHTML = `<span class="el-num">${dado.n}</span><span class="el-simbolo">${dado.s}</span>`;

    const escala = Math.random() * 0.35 + 0.8;
    atomo.style.transform = `scale(${escala})`;
    aplicarQueda(atomo, 12, 9, 2.5);
}

setInterval(criarCoracao, 900);
setInterval(criarFolha, 1700);
setInterval(criarElemento, 2600);

for (let i = 0; i < 7; i++) setTimeout(criarCoracao, i * 450);
for (let i = 0; i < 4; i++) setTimeout(criarFolha, i * 800);
for (let i = 0; i < 3; i++) setTimeout(criarElemento, i * 1100);

function reanimarSecao(secaoId) {
    const secao = document.getElementById(secaoId);
    if (!secao) return;
    secao.style.animation = 'none';
    setTimeout(() => {
        secao.style.animation = '';
    }, 10);
}

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        const secao = link.getAttribute('data-section');
        setTimeout(() => reanimarSecao(secao), 50);
    });
});

const cartinhaModal = document.getElementById('cartinha-modal');
const cartinhaConteudo = document.getElementById('cartinha-modal-conteudo');
const cartinhaPapel = cartinhaModal ? cartinhaModal.querySelector('.cartinha-modal-papel') : null;

function abrirCartinha(id) {
    const fonte = document.getElementById('carta-' + id);
    if (!fonte || !cartinhaModal) return;

    const clone = fonte.cloneNode(true);
    clone.removeAttribute('id');
    cartinhaConteudo.innerHTML = '';
    cartinhaConteudo.appendChild(clone);

    cartinhaModal.classList.add('aberto');
    cartinhaModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    if (cartinhaPapel) cartinhaPapel.scrollTop = 0;
}

function fecharCartinha() {
    if (!cartinhaModal || !cartinhaModal.classList.contains('aberto')) return;

    cartinhaModal.classList.remove('aberto');
    cartinhaModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
}

document.querySelectorAll('.cartinha-card').forEach(card => {
    card.addEventListener('click', () => {
        abrirCartinha(card.getAttribute('data-cartinha'));
    });
});

document.querySelectorAll('[data-fechar]').forEach(el => {
    el.addEventListener('click', fecharCartinha);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') fecharCartinha();
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', fecharCartinha);
});
