const container = document.querySelector('section');
const botao = document.querySelector('button');
const urlDigitada = document.querySelector('input');
const qrCodeImg = document.querySelector('img');
const linkDownload = document.querySelector('.botao-baixar');

let blobUrlAtual = null;

async function gerarQrCode() {

    const texto = urlDigitada.value.trim();

    if (!texto) return;

    botao.textContent = 'Gerando código...';

    const url = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(texto)}`;

    try {
        const resposta = await fetch(url); // pede a imagem a API e espera a reposta

        if (!resposta.ok) throw new Error('Falha ao gerar o QR Code');

        const blob = await resposta.blob(); // transforma essa resposta em um arquivo na memória

        if (blobUrlAtual) URL.revokeObjectURL(blobUrlAtual); // remove a url antiga que estará no blobUrlAtual

        blobUrlAtual = URL.createObjectURL(blob); // cria uma nova url temporaria da imagem

        linkDownload.href = blobUrlAtual; // : gera um endereço temporário (algo como blob:http://...) que aponta pra esse arquivo

        qrCodeImg.src = blobUrlAtual;

        linkDownload.download = `qrcode.png`;

        container.classList.add('ativo');
        botao.textContent = 'Código criado!';

    } catch (error) {
        console.error(error);
        botao.textContent = 'Erro ao gerar, tente de novo';
    }

    setTimeout(() => {
        botao.textContent = 'Gerar QR Code';
    }, 2000);
}

botao.addEventListener('click', gerarQrCode)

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