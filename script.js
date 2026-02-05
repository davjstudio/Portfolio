document.addEventListener("DOMContentLoaded", () => {
    
    // 1. EFECTO SHRINK DEL HEADER Y HERO
    const header = document.getElementById('header');
    const hero = document.getElementById('hero-section');

    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            header.classList.add('shrink');
            hero.classList.add('shrink');
        } else {
            header.classList.remove('shrink');
            hero.classList.remove('shrink');
        }
    });

    // 2. EFECTO DE IMÁGENES QUE SUBEN Y RESALTADO DE TEXTO
    const steps = document.querySelectorAll('.step-card');
    const images = document.querySelectorAll('.step-img');

    const observerOptions = {
        root: null,
        threshold: 0.6 
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stepIndex = parseInt(entry.target.getAttribute('data-step')) - 1;

                // CAMBIO: Resaltar el texto actual y apagar los otros (Estilo Wing)
                steps.forEach(step => step.style.opacity = "0.3"); // Apaga todos
                entry.target.style.opacity = "1"; // Enciende el actual

                // Cambiar la imagen
                images.forEach(img => img.classList.remove('img-active'));
                if (images[stepIndex]) {
                    images[stepIndex].classList.add('img-active');

                if (window.innerWidth < 768) {
                steps.forEach(s => s.style.opacity = "1"); // En móvil, que todo se vea siempre
                }
                }
            }
        });
    }, observerOptions);

    steps.forEach(step => observer.observe(step));
});