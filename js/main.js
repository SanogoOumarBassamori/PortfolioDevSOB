/*==================== MENU SHOW/HIDE ====================*/
const navMenu = document.getElementById('nav-menu');
const navToggle = document.getElementById('nav-toggle');
const navClose = document.getElementById('nav-close');

// Afficher le menu
if (navToggle) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu');
    });
}

// Cacher le menu
if (navClose) {
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu');
    });
}

/*==================== FERMER LE MENU MOBILE LORS DU CLIC SUR UN LIEN ====================*/
const navLinks = document.querySelectorAll('.nav__link');

function linkAction() {
    const navMenu = document.getElementById('nav-menu');
    // Fermer le menu mobile quand on clique sur un lien
    navMenu.classList.remove('show-menu');
}
navLinks.forEach(link => link.addEventListener('click', linkAction));

/*==================== CHANGER L'ARRIÈRE-PLAN DU HEADER AU SCROLL ====================*/
function scrollHeader() {
    const header = document.getElementById('header');
    // Si le scroll est supérieur à 50 viewport height, ajouter la classe scroll-header
    if (window.scrollY >= 50) {
        header.classList.add('scroll-header');
    } else {
        header.classList.remove('scroll-header');
    }
}
window.addEventListener('scroll', scrollHeader);

/*==================== ACTIVER LE LIEN DE NAVIGATION SELON LA SECTION ====================*/
const sections = document.querySelectorAll('section[id]');

function scrollActive() {
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute('id');
        const navLink = document.querySelector('.nav__link[href*=' + sectionId + ']');

        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add('active-link');
            } else {
                navLink.classList.remove('active-link');
            }
        }
    });
}
window.addEventListener('scroll', scrollActive);

/*==================== SMOOTH SCROLL ====================*/
// Déjà géré par scroll-behavior: smooth dans le CSS
// Mais on ajoute un offset pour le header fixe
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');

        if (targetId === '#') {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        } else {
            const target = document.querySelector(targetId);
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

/*==================== SHOW SCROLL UP ====================*/
function scrollUp() {
    const scrollUp = document.getElementById('scroll-up');
    // Si le scroll est supérieur à 560 viewport height, afficher le bouton scroll up
    if (window.scrollY >= 560) {
        scrollUp.classList.add('show-scroll');
    } else {
        scrollUp.classList.remove('show-scroll');
    }
}
window.addEventListener('scroll', scrollUp);

/*==================== DARK/LIGHT THEME ====================*/
const themeToggle = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme');

// Vérifier si l'utilisateur a déjà une préférence de thème
if (currentTheme) {
    document.body.classList.toggle('dark-mode', currentTheme === 'dark');
}

// Événement pour changer de thème
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');

        // Sauvegarder le thème dans localStorage
        const theme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
        localStorage.setItem('theme', theme);
    });
}

/*==================== SCROLL REVEAL ANIMATION ====================*/
function reveal() {
    const reveals = document.querySelectorAll('.section');

    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;

        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('show');
        }
    });
}

window.addEventListener('scroll', reveal);
// Appeler reveal au chargement de la page pour les sections déjà visibles
reveal();

/*==================== FILTRES DE PROJETS ====================*/
const filterBtns = document.querySelectorAll('.projects__filter-btn');
const projectCards = document.querySelectorAll('.project__card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Retirer la classe active de tous les boutons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Ajouter la classe active au bouton cliqué
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');

            if (filter === 'all' || category === filter) {
                card.style.display = 'block';
                // Animation d'apparition
                setTimeout(() => {
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                }, 100);
            } else {
                card.style.opacity = '0';
                card.style.transform = 'scale(0.8)';
                setTimeout(() => {
                    card.style.display = 'none';
                }, 300);
            }
        });
    });
});

/*==================== ANIMATION DES BARRES DE COMPÉTENCES ====================*/
function animateSkills() {
    const skillBars = document.querySelectorAll('.skill__percentage');

    skillBars.forEach(bar => {
        const barTop = bar.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;

        if (barTop < windowHeight - 100) {
            // La barre est visible, déclencher l'animation
            bar.style.transition = 'width 1.5s ease';
        }
    });
}

window.addEventListener('scroll', animateSkills);
animateSkills(); // Appeler au chargement

/*==================== FORMULAIRE DE CONTACT ====================*/
const contactForm = document.getElementById('contact-form');
const contactMessage = document.getElementById('contact-message-status');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Récupérer les valeurs du formulaire
        const name = document.getElementById('contact-name').value.trim();
        const email = document.getElementById('contact-email').value.trim();
        const message = document.getElementById('contact-message').value.trim();

        // Validation
        let isValid = true;
        let errorMessage = '';

        if (name === '') {
            isValid = false;
            errorMessage = 'Veuillez entrer votre nom.';
        } else if (!validateEmail(email)) {
            isValid = false;
            errorMessage = 'Veuillez entrer une adresse email valide.';
        } else if (message === '') {
            isValid = false;
            errorMessage = 'Veuillez entrer votre message.';
        }

        if (!isValid) {
            showMessage(errorMessage, 'error');
            return;
        }

        // Si la validation réussit, on a deux options :
        // Option 1 : Ouvrir le client email (mailto:)
        openMailto(name, email, message);

        // Option 2 : Sauvegarder dans localStorage (commenté par défaut)
        // saveToLocalStorage(name, email, message);

        // Réinitialiser le formulaire
        contactForm.reset();
        showMessage('Votre message a été envoyé avec succès !', 'success');
    });
}

// Fonction de validation d'email
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Fonction pour afficher les messages
function showMessage(message, type) {
    contactMessage.textContent = message;
    contactMessage.className = `contact__message ${type}`;
    contactMessage.style.display = 'block';

    // Cacher le message après 5 secondes
    setTimeout(() => {
        contactMessage.style.display = 'none';
    }, 5000);
}

// Option 1 : Ouvrir mailto
function openMailto(name, email, message) {
    const subject = encodeURIComponent(`Message de ${name} - Portfolio`);
    const body = encodeURIComponent(
        `Nom: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
    );

    // Remplacez 'votre.email@example.com' par votre vraie adresse email
    window.location.href = `mailto:votre.email@example.com?subject=${subject}&body=${body}`;
}

// Option 2 : Sauvegarder dans localStorage
function saveToLocalStorage(name, email, message) {
    const formData = {
        name: name,
        email: email,
        message: message,
        date: new Date().toLocaleString('fr-FR')
    };

    // Récupérer les messages existants
    let messages = JSON.parse(localStorage.getItem('contactMessages') || '[]');

    // Ajouter le nouveau message
    messages.push(formData);

    // Sauvegarder dans localStorage
    localStorage.setItem('contactMessages', JSON.stringify(messages));

    console.log('Message sauvegardé:', formData);
}

/*==================== TYPING EFFECT (OPTIONNEL) ====================*/
// Animation de texte qui s'écrit (optionnel, peut être ajouté au titre)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';

    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

// Pour activer l'effet sur le titre (décommenter si souhaité)
// window.addEventListener('load', () => {
//     const title = document.querySelector('.home__title');
//     const originalText = title.textContent;
//     typeWriter(title, originalText, 100);
// });

/*==================== COUNTER ANIMATION ====================*/
// Animation des compteurs dans la section About
function animateCounters() {
    const counters = document.querySelectorAll('.about__stat-number');
    const speed = 200; // Plus le nombre est bas, plus l'animation est rapide

    counters.forEach(counter => {
        const animate = () => {
            const value = counter.getAttribute('data-target') || counter.innerText;
            const target = parseInt(value.replace(/\+/g, ''));
            const data = +counter.innerText.replace(/\+/g, '');

            const increment = target / speed;

            if (data < target) {
                counter.innerText = Math.ceil(data + increment) + '+';
                setTimeout(animate, 1);
            } else {
                counter.innerText = target + '+';
            }
        };

        // Démarrer l'animation quand l'élément est visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Sauvegarder la valeur cible
                    if (!counter.getAttribute('data-target')) {
                        counter.setAttribute('data-target', counter.innerText);
                    }
                    counter.innerText = '0+';
                    animate();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        observer.observe(counter);
    });
}

// Appeler la fonction au chargement
animateCounters();

/*==================== PARTICLES BACKGROUND (OPTIONNEL) ====================*/
// Vous pouvez ajouter une bibliothèque comme particles.js pour un effet de particules
// C'est optionnel et nécessite l'ajout de la bibliothèque particles.js

/*==================== PRELOADER (OPTIONNEL) ====================*/
// Animation de chargement au démarrage du site
window.addEventListener('load', () => {
    const preloader = document.querySelector('.preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
});

/*==================== EASTER EGG - KONAMI CODE (OPTIONNEL) ====================*/
// Easter egg : palette alternative avec le code Konami
let konamiCode = [];
const konamiSequence = [
    'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
    'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
    'b', 'a'
];

document.addEventListener('keydown', (e) => {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-konamiSequence.length);

    if (konamiCode.join(',') === konamiSequence.join(',')) {
        document.body.classList.toggle('alt-theme');
        showMessage('🎉 Palette alternative activée !', 'success');
        konamiCode = [];
    }
});

/*==================== COPY EMAIL TO CLIPBOARD ====================*/
// Ajouter la possibilité de copier l'email en cliquant dessus
const emailLinks = document.querySelectorAll('.contact__detail a[href^="mailto:"]');

emailLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const email = link.href.replace('mailto:', '');

        // Copier dans le presse-papiers
        if (navigator.clipboard) {
            navigator.clipboard.writeText(email).then(() => {
                // Créer une notification temporaire
                const notification = document.createElement('div');
                notification.textContent = 'Email copié !';
                notification.style.cssText = `
                    position: fixed;
                    bottom: 2rem;
                    left: 50%;
                    transform: translateX(-50%);
                    background: var(--primary-color);
                    color: white;
                    padding: 1rem 2rem;
                    border-radius: 0.5rem;
                    box-shadow: var(--shadow-lg);
                    z-index: 1000;
                    animation: fadeInUp 0.3s ease;
                `;
                document.body.appendChild(notification);

                setTimeout(() => {
                    notification.style.opacity = '0';
                    notification.style.transform = 'translateX(-50%) translateY(20px)';
                    notification.style.transition = 'all 0.3s ease';
                    setTimeout(() => notification.remove(), 300);
                }, 2000);
            });
        }
    });
});

/*==================== LAZY LOADING IMAGES ====================*/
// Lazy loading pour les images de projets
document.addEventListener('DOMContentLoaded', () => {
    const images = document.querySelectorAll('img[loading="lazy"]');

    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src || img.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }
});

/*==================== CURSOR TRAIL EFFECT (OPTIONNEL) ====================*/
// Effet de trail de curseur (optionnel, peut être activé)
// function createTrail(e) {
//     const trail = document.createElement('div');
//     trail.className = 'cursor-trail';
//     trail.style.left = e.pageX + 'px';
//     trail.style.top = e.pageY + 'px';
//     document.body.appendChild(trail);
//
//     setTimeout(() => trail.remove(), 1000);
// }
// document.addEventListener('mousemove', createTrail);

/*==================== PERFORMANCE MONITORING ====================*/
// Log du temps de chargement (pour développement)
window.addEventListener('load', () => {
    const loadTime = window.performance.timing.domContentLoadedEventEnd -
                     window.performance.timing.navigationStart;
    console.log(`🚀 Page chargée en ${loadTime}ms`);
});

/*==================== EXPORT FUNCTIONS (pour utilisation externe) ====================*/
// Export des fonctions pour utilisation dans d'autres scripts si nécessaire
window.portfolioFunctions = {
    scrollToSection: (sectionId) => {
        const target = document.querySelector(sectionId);
        if (target) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            window.scrollTo({
                top: target.offsetTop - headerHeight,
                behavior: 'smooth'
            });
        }
    },
    toggleTheme: () => {
        document.body.classList.toggle('dark-mode');
        const theme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
        localStorage.setItem('theme', theme);
    },
    getContactMessages: () => {
        return JSON.parse(localStorage.getItem('contactMessages') || '[]');
    }
};

console.log('✅ Portfolio initialized successfully!');
