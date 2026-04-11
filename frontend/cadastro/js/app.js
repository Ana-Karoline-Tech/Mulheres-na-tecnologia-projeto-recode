var btnSignin = document.querySelector("#signin");
var btnSignup = document.querySelector("#signup");
var body = document.querySelector("body");

// Função para manter o tema ao trocar de tela
function manterTema() {
    const temaSalvo = localStorage.getItem('tema');
    if (temaSalvo === 'dark') {
        body.classList.add('tema-escuro');
        body.classList.add('dark-mode');
        document.documentElement.setAttribute('data-bs-theme', 'dark');
    } else {
        body.classList.remove('tema-escuro');
        body.classList.remove('dark-mode');
        document.documentElement.setAttribute('data-bs-theme', 'light');
    }
}

btnSignin.addEventListener("click", function () {
    // Remove a classe oposta e adiciona a nova sem apagar o tema
    body.classList.remove("sign-up-js");
    body.classList.add("sign-in-js");
    manterTema(); // Garante que o tema persiste após a troca
});

btnSignup.addEventListener("click", function () {
    body.classList.remove("sign-in-js");
    body.classList.add("sign-up-js");
    manterTema(); // Garante que o tema persiste após a troca
});

// Executa ao carregar a página
document.addEventListener('DOMContentLoaded', manterTema);