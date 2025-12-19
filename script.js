// Script para la página de juegos Steam

// Smooth scrolling para navegación
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Animación al hacer scroll
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Observar elementos para animación
document.querySelectorAll('.card, .game-card, .step').forEach(el => {
    el.classList.add('animate-on-scroll');
    observer.observe(el);
});

// Botón de WhatsApp flotante al hacer scroll
window.addEventListener('scroll', function() {
    const floatingBtn = document.querySelector('.floating-btn');
    if (window.scrollY > 300) {
        floatingBtn.style.opacity = '1';
        floatingBtn.style.visibility = 'visible';
    } else {
        floatingBtn.style.opacity = '0';
        floatingBtn.style.visibility = 'hidden';
    }
});

// Inicializar botón flotante
document.addEventListener('DOMContentLoaded', function() {
    const floatingBtn = document.querySelector('.floating-btn');
    floatingBtn.style.opacity = '0';
    floatingBtn.style.visibility = 'hidden';
});
