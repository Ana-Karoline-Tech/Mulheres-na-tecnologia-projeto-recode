const alternador = document.getElementById('alternador');
const body = document.body;
const htmlElement = document.documentElement;

// Função para aplicar o tema
function aplicarTema(tema) {
    if (tema === 'dark') {
        body.classList.remove('tema-claro');
        body.classList.add('tema-escuro');
        htmlElement.setAttribute('data-tema', 'escuro');
        htmlElement.setAttribute('data-bs-theme', 'dark');
        if (alternador) alternador.checked = true;
    } else {
        body.classList.remove('tema-escuro');
        body.classList.add('tema-claro');
        htmlElement.setAttribute('data-tema', 'claro');
        htmlElement.setAttribute('data-bs-theme', 'light');
        if (alternador) alternador.checked = false;
    }
}

// 1. Carregar tema salvo ao abrir a página
const temaSalvo = localStorage.getItem('tema');
if (temaSalvo) {
    aplicarTema(temaSalvo);
}

// 2. Ouvir a mudança no interruptor
if (alternador) {
    alternador.addEventListener('change', function() {
        const novoTema = this.checked ? 'dark' : 'light';
        aplicarTema(novoTema);
        localStorage.setItem('tema', novoTema);
    });
}

// Script para alternar entre login e cadastro
const botaoLogin = document.getElementById('botao-login');
const conteudoCadastro = document.querySelector('.conteudo-cadastro');

if (botaoLogin && conteudoCadastro) {
    botaoLogin.addEventListener('click', function() {
        conteudoCadastro.classList.toggle('conteudo-login-js');
    });
}