const container = document.querySelector('section');
const botao = document.querySelector('button');
const urlDigitada = document.querySelector('input');
const qrCodeImg = document.querySelector('img');


function gerarQrCode() {

    if (!urlDigitada.value.trim()) return;

    botao.textContent = 'Gerando código...';

    qrCodeImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${urlDigitada.value.trim()}`;

    qrCodeImg.addEventListener('load', () => {
        container.classList.add('ativo');
        botao.textContent = 'Código criado!';
    });

    setTimeout(() => {
        botao.textContent = 'Gerar QR Code';
    }, 1500);
};

botao.addEventListener('click', () => {
    gerarQrCode();
});

urlDigitada.addEventListener('keydown', (e) => {
    if (e.code === 'Enter') {
        gerarQrCode();
    }
});

urlDigitada.addEventListener('keyup', () => {
    if (!urlDigitada.value) {
        container.classList.remove('ativo');
        botao.textContent = 'Gerar QR Code';
    }
});