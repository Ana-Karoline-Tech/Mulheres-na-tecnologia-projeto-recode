var btnSignin = document.querySelector("#signin");
var btnSignup = document.querySelector("#signup");
var body = document.querySelector("body");
var alternador = document.getElementById('alternador');

// Função para aplicar o tema e sincronizar o botão
function aplicarTema(tema) {
    if (tema === 'dark') {
        body.classList.add('tema-escuro');
        body.classList.add('dark-mode');
        document.documentElement.setAttribute('data-bs-theme', 'dark');
        if (alternador) alternador.checked = true;
    } else {
        body.classList.remove('tema-escuro');
        body.classList.remove('dark-mode');
        document.documentElement.setAttribute('data-bs-theme', 'light');
        if (alternador) alternador.checked = false;
    }
}

// 1. Ouvir o clique no botão de troca de tela (Empresas/Alunas)
btnSignin.addEventListener("click", function () {
    body.classList.remove("sign-up-js");
    body.classList.add("sign-in-js");
    // Re-checa o tema para garantir que não sumiu ao trocar de tela
    const temaAtual = localStorage.getItem('tema') || 'light';
    aplicarTema(temaAtual);
});

btnSignup.addEventListener("click", function () {
    body.classList.remove("sign-in-js");
    body.classList.add("sign-up-js");
    const temaAtual = localStorage.getItem('tema') || 'light';
    aplicarTema(temaAtual);
});

// 2. Ouvir a mudança no interruptor de Dark Mode (nesta página)
if (alternador) {
    alternador.addEventListener('change', function() {
        const novoTema = this.checked ? 'dark' : 'light';
        localStorage.setItem('tema', novoTema);
        aplicarTema(novoTema);
    });
}

// 3. Executar ao carregar a página para definir o estado inicial
document.addEventListener('DOMContentLoaded', function() {
    const temaSalvo = localStorage.getItem('tema') || 'light';
    aplicarTema(temaSalvo);
});