// ---------- 1. MENÚ RESPONSIVE (MÓVIL) ----------
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

const cerrarMenuMovil = () => {
    if (!menuToggle || !navLinks) {
        return;
    }
    navLinks.classList.remove('is-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Abrir menú de navegación');
};

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        const estaAbierto = menuToggle.getAttribute('aria-expanded') === 'true';
        const nuevoEstado = !estaAbierto;

        menuToggle.setAttribute('aria-expanded', String(nuevoEstado));
        menuToggle.setAttribute(
            'aria-label',
            nuevoEstado ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
        );
        navLinks.classList.toggle('is-open', nuevoEstado);
    });

    // Cerrar el menú con la tecla Escape para accesibilidad
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
            cerrarMenuMovil();
            menuToggle.focus();
        }
    });
}

// ---------- 2. NAVEGACIÓN SUAVE ----------
const desplazarASeccion = (selector) => {
    if (!selector || selector === '#') {
        return;
    }
    const target = document.querySelector(selector);
    if (!target) {
        return;
    }
    target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
    if (selector === '#contenido-principal') {
        target.focus({ preventScroll: true });
    }
};

document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (!href || href === '#') {
            return;
        }
        const target = document.querySelector(href);
        if (target) {
            e.preventDefault();
            desplazarASeccion(href);
            cerrarMenuMovil();
        }
    });
});

// Botón CTA del Hero ("Ver Proyectos")
document.querySelectorAll('[data-scroll-target]').forEach((button) => {
    button.addEventListener('click', function () {
        const targetSelector = this.getAttribute('data-scroll-target');
        desplazarASeccion(targetSelector);
    });
});

// ---------- 3. ANIMACIÓN DE BARRAS DE HABILIDADES ----------
const animateSkills = () => {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach((bar) => {
        const percentage = bar.getAttribute('data-percentage');
        if (percentage !== null) {
            bar.style.width = percentage + '%';
        }
    });
};

const skillsSection = document.querySelector('#habilidades');

if (skillsSection) {
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver(
            (entries, obs) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        animateSkills();
                        obs.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.25 }
        );
        observer.observe(skillsSection);
    } else {
        // Respaldo para navegadores sin IntersectionObserver
        animateSkills();
    }
}

// ---------- 4. VALIDACIÓN DEL FORMULARIO DE CONTACTO ----------
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');

function validarEmail(email) {
    // Expresión regular corregida del ejemplo de la pág. 6 del módulo
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

const mostrarErrorCampo = (input, errorSpan, mensajeError) => {
    if (!input || !errorSpan) {
        return;
    }
    input.setAttribute('aria-invalid', 'true');
    errorSpan.textContent = mensajeError;
};

const limpiarErrorCampo = (input, errorSpan) => {
    if (!input || !errorSpan) {
        return;
    }
    input.setAttribute('aria-invalid', 'false');
    errorSpan.textContent = '';
};

const mostrarFeedbackFormulario = (mensaje, tipo) => {
    if (!formFeedback) {
        return;
    }
    formFeedback.textContent = mensaje;
    formFeedback.classList.remove('is-hidden', 'is-success', 'is-error');
    formFeedback.setAttribute('role', tipo === 'error' ? 'alert' : 'status');

    if (tipo === 'success') {
        formFeedback.classList.add('is-success');
    } else {
        formFeedback.classList.add('is-error');
    }
};

if (contactForm) {
    const campoNombre = contactForm.nombre;
    const campoEmail = contactForm.email;
    const campoMensaje = contactForm.mensaje;

    const errorNombre = document.getElementById('error-nombre');
    const errorEmail = document.getElementById('error-email');
    const errorMensaje = document.getElementById('error-mensaje');

    // Limpiar el error de cada campo mientras el usuario escribe
    campoNombre.addEventListener('input', () => {
        if (campoNombre.value.trim() !== '') {
            limpiarErrorCampo(campoNombre, errorNombre);
        }
    });

    campoEmail.addEventListener('input', () => {
        if (validarEmail(campoEmail.value.trim())) {
            limpiarErrorCampo(campoEmail, errorEmail);
        }
    });

    campoMensaje.addEventListener('input', () => {
        if (campoMensaje.value.trim() !== '') {
            limpiarErrorCampo(campoMensaje, errorMensaje);
        }
    });

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const nombre = campoNombre.value.trim();
        const email = campoEmail.value.trim();
        const mensaje = campoMensaje.value.trim();

        let esValido = true;
        let primerCampoInvalido = null;

        limpiarErrorCampo(campoNombre, errorNombre);
        limpiarErrorCampo(campoEmail, errorEmail);
        limpiarErrorCampo(campoMensaje, errorMensaje);

        if (nombre === '') {
            mostrarErrorCampo(campoNombre, errorNombre, 'Por favor ingresa tu nombre.');
            esValido = false;
            primerCampoInvalido = primerCampoInvalido || campoNombre;
        }

        if (email === '') {
            mostrarErrorCampo(campoEmail, errorEmail, 'Por favor ingresa tu email.');
            esValido = false;
            primerCampoInvalido = primerCampoInvalido || campoEmail;
        } else if (!validarEmail(email)) {
            mostrarErrorCampo(campoEmail, errorEmail, 'Por favor ingresa un email válido.');
            esValido = false;
            primerCampoInvalido = primerCampoInvalido || campoEmail;
        }

        if (mensaje === '') {
            mostrarErrorCampo(campoMensaje, errorMensaje, 'Por favor escribe tu mensaje.');
            esValido = false;
            primerCampoInvalido = primerCampoInvalido || campoMensaje;
        }

        if (!esValido) {
            mostrarFeedbackFormulario('Por favor revisa los campos señalados antes de enviar.', 'error');
            if (primerCampoInvalido) {
                primerCampoInvalido.focus();
            }
            return;
        }

        // Simulación de envío (según se indica en la pág. 6 y 7 del módulo)
        mostrarFeedbackFormulario(
            `¡Mensaje enviado exitosamente, ${nombre}! (Simulación de envío en el navegador)`,
            'success'
        );
        this.reset();
    });
}

// ---------- 5. NAVBAR CAMBIA AL HACER SCROLL ----------
const navbar = document.querySelector('.navbar');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
const secciones = document.querySelectorAll('header[id], section[id]');

const actualizarNavbar = () => {
    if (!navbar) {
        return;
    }
    // Se usa window.scrollY (corrigiendo window.scrolly de la pág. 6 del módulo)
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Resaltar enlace activo según la sección visible
    const posicion = window.scrollY + 140;
    let seccionActual = 'inicio';

    secciones.forEach((seccion) => {
        if (posicion >= seccion.offsetTop) {
            seccionActual = seccion.getAttribute('id');
        }
    });

    navAnchors.forEach((link) => {
        const esActiva = link.getAttribute('href') === `#${seccionActual}`;
        link.classList.toggle('active', esActiva);
    });
};

window.addEventListener('scroll', actualizarNavbar);
actualizarNavbar();