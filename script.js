// ============================================
// PORTAFOLIO TEO ORTIZ - SCRIPT.JS
// Interactividad y funcionalidades optimizadas
// ============================================

/**
 * Inicialización del DOM
 * Se ejecuta cuando el documento HTML está completamente cargado
 */
document.addEventListener('DOMContentLoaded', () => {
    initYear();
    initNavigation();
    initSmoothScroll();
    initScrollAnimations();
    initSkillTagsInteraction();
    initProjectFilter();
});

/**
 * Inicializa el año actual en el footer
 */
function initYear() {
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

/**
 * Inicializa la navegación responsive
 * Controla el menú hamburguesa en dispositivos móviles
 */
function initNavigation() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');

    if (menuToggle && navMenu) {
        // Toggle del menú al hacer clic en el botón hamburguesa
        menuToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
        });

        // Cerrar menú al hacer clic en un enlace de navegación
        const navLinks = navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            });
        });

        // Cerrar menú al hacer clic fuera
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.navbar')) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
            }
        });

        // Cerrar menú al hacer scroll
        window.addEventListener('scroll', debounce(() => {
            navMenu.classList.remove('active');
            menuToggle.classList.remove('active');
        }, 100));
    }
}

/**
 * Inicializa el scroll suave para los enlaces de navegación
 * Proporciona una experiencia de navegación fluida
 */
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');

            // Validar que sea un ancla válida
            if (href === '#') return;

            const target = document.querySelector(href);

            if (target) {
                e.preventDefault();

                const offsetTop = target.offsetTop - 80;
                const currentScroll = window.pageYOffset;
                const distance = offsetTop - currentScroll;
                const duration = 800;
                let start = null;

                // Función de animación usando requestAnimationFrame
                function animation(currentTime) {
                    if (start === null) start = currentTime;
                    const elapsed = currentTime - start;
                    const progress = Math.min(elapsed / duration, 1);

                    // Función de easing (ease-in-out-cubic)
                    const easeProgress = progress < 0.5
                        ? 4 * progress * progress * progress
                        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

                    window.scrollTo(0, currentScroll + distance * easeProgress);

                    if (progress < 1) {
                        requestAnimationFrame(animation);
                    }
                }

                requestAnimationFrame(animation);
            }
        });
    });
}

/**
 * Inicializa animaciones al hacer scroll
 * Añade efectos visuales cuando los elementos entran en el viewport
 */
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Aplicar animación a tarjetas de proyectos
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = `opacity 0.6s ease-out ${index * 0.1}s, transform 0.6s ease-out ${index * 0.1}s`;
        observer.observe(card);
    });

    // Aplicar animación a categorías de habilidades
    const skillCategories = document.querySelectorAll('.skill-category');
    skillCategories.forEach((category, index) => {
        category.style.opacity = '0';
        category.style.transform = 'translateY(20px)';
        category.style.transition = `opacity 0.6s ease-out ${index * 0.15}s, transform 0.6s ease-out ${index * 0.15}s`;
        observer.observe(category);
    });
}

/**
 * Inicializa interactividad de los tags de habilidades
 * Añade retroalimentación visual al hacer hover
 */
function initSkillTagsInteraction() {
    const skillTags = document.querySelectorAll('.skill-tag');

    skillTags.forEach(tag => {
        // Evento al hacer clic (feedback adicional)
        tag.addEventListener('click', () => {
            createParticleEffect(tag);
        });
    });

    // Inyectar la animación CSS para los tags si no existe
    if (!document.getElementById('tag-animations')) {
        const style = document.createElement('style');
        style.id = 'tag-animations';
        style.textContent = `
            @keyframes tagPulse {
                0% { transform: scale(1); }
                50% { transform: scale(1.05); }
                100% { transform: scale(1); }
            }

            @keyframes particleFloat {
                0% {
                    opacity: 1;
                    transform: translate(0, 0) scale(1);
                }
                100% {
                    opacity: 0;
                    transform: translate(var(--tx), var(--ty)) scale(0);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

/**
 * Inicializa el filtro de proyectos por categoría
 * Permite filtrar proyectos haciendo clic en los botones de categoría
 */
function initProjectFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');

            // Actualizar estado activo del botón
            filterBtns.forEach(b => b.classList.remove('filter-active'));
            btn.classList.add('filter-active');

            // Animar proyectos
            projectCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                if (filter === 'todos' || category === filter) {
                    card.style.display = 'flex';
                    card.style.animation = 'fadeIn 0.5s ease-in-out';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 10);
                } else {
                    card.style.animation = 'fadeOut 0.3s ease-in-out forwards';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });

            // Rastrear filtrado
            trackEvent('filter_used', {
                filter_category: filter
            });
        });
    });
}

/**
 * Crea un efecto de partículas cuando se hace clic en un tag
 * @param {HTMLElement} element - El elemento donde crear las partículas
 */
function createParticleEffect(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Crear 5 partículas
    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';
        particle.style.width = '8px';
        particle.style.height = '8px';
        particle.style.background = getComputedStyle(element).borderColor;
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';

        const angle = (i / 5) * Math.PI * 2;
        const velocity = 50 + Math.random() * 50;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        particle.style.setProperty('--tx', tx + 'px');
        particle.style.setProperty('--ty', ty + 'px');
        particle.style.animation = 'particleFloat 0.8s ease-out forwards';

        document.body.appendChild(particle);

        // Remover el elemento después de la animación
        setTimeout(() => particle.remove(), 800);
    }
}

/**
 * Mejorar accesibilidad: Permitir navegación con teclado
 * Presionar 'Escape' para cerrar el menú
 */
document.addEventListener('keydown', (e) => {
    // Presionar 'Escape' para cerrar el menú
    if (e.key === 'Escape') {
        const navMenu = document.getElementById('navMenu');
        const menuToggle = document.getElementById('menuToggle');
        if (navMenu && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            menuToggle?.classList.remove('active');
        }
    }

    // Presionar 'Home' para ir al inicio
    if (e.key === 'Home') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // Presionar 'End' para ir al final
    if (e.key === 'End') {
        e.preventDefault();
        window.scrollTo({
            top: document.body.scrollHeight,
            behavior: 'smooth'
        });
    }
});

/**
 * Función para mejorar el rendimiento: Debouncing
 * Útil para optimizar eventos que se disparan frecuentemente
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Rastrear eventos analíticos personalizados
 * Útil para rastrear interacciones del usuario
 */
function trackEvent(eventName, eventData = {}) {
    if (typeof gtag !== 'undefined') {
        gtag('event', eventName, eventData);
    } else {
        console.log(`Event: ${eventName}`, eventData);
    }
}

/**
 * Rastrear clics en enlaces externos
 */
document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('a[target="_blank"]').forEach(link => {
        link.addEventListener('click', () => {
            trackEvent('external_link_click', {
                link_url: link.href,
                link_text: link.textContent
            });
        });
    });

    // Rastrear clics en proyectos
    document.querySelectorAll('.project-card').forEach((card, index) => {
        card.addEventListener('click', () => {
            const title = card.querySelector('.project-title').textContent;
            trackEvent('project_viewed', {
                project_index: index + 1,
                project_name: title
            });
        });
    });
});

/**
 * Optimización: Log de carga
 */
window.addEventListener('load', () => {
    console.log('✨ Portafolio cargado exitosamente');
});

// ============================================
// FIN DEL SCRIPT
// ============================================
