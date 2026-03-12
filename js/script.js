
// 1. Lógica do Menu Hamburger (Mobile)
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const links = document.querySelectorAll('.nav-links li a');

hamburger.addEventListener('click', () => {
    // Alterna a classe 'active' para abrir/fechar o menu
    navLinks.classList.toggle('active');
    // Alterna a classe 'toggle' para a animação em 'X' do hamburger
    hamburger.classList.toggle('toggle');
});

// Fecha o menu mobile quando um link é clicado
links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('toggle');
    });
});

// 2. Efeito de sombra e cor no Menu ao Rolar a Página (Sticky Navbar)
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

/**
 * 3. Animações de Scroll Reveal (Revelar ao rolar)
 * Usando Intersection Observer para melhor performance
 */
const reveals = document.querySelectorAll('.reveal');

const revealOptions = {
    threshold: 0.2, // O elemento precisa estar 20% visível
    rootMargin: "0px 0px -50px 0px"
};

const revealOnScroll = new IntersectionObserver(function (entries, observer) {
    entries.forEach(entry => {
        if (!entry.isIntersecting) {
            return; // Se não estiver na tela, não faz nada
        } else {
            // Adiciona a classe 'active' para disparar a animação CSS
            entry.target.classList.add('active');
            // Para de observar o elemento após animar a primeira vez
            observer.unobserve(entry.target);
        }
    });
}, revealOptions);

reveals.forEach(reveal => {
    revealOnScroll.observe(reveal);
});

