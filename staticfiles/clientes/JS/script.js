const header = document.querySelector('header');

window.addEventListener('scroll', function() {
    header.classList.toggle('sticky', window.scrollY > 60);

});

const imagenes = [
    STATIC_URL + 'img/laura.jpg',
    STATIC_URL + 'img/Lolo.jpg',
    STATIC_URL + 'img/soso.jpg',
    STATIC_URL + 'img/Henry.png'
]

const heroSection = document.querySelector('.hero');
const intervalo = 5000; 
let indiceImagen = 0;

function cambiarImagen() {
    if (!heroSection) return;
    heroSection.style.backgroundImage = `linear-gradient(to left,
    rgba(137, 0, 0, 0.6),
     rgba(67, 106, 172, 0.6),
     rgba(67, 183, 184, 0.6)), url(${imagenes[indiceImagen]})`;
    indiceImagen = (indiceImagen + 1) % imagenes.length;
}
    setInterval(cambiarImagen, intervalo);

    // muestra el menu en pantallas pequeñas
    let menu = document.querySelector('#menu-icon');
    let navbar = document.querySelector('.menu');
    let enlaces = document.querySelectorAll('.menu a');

    menu.onclick = () => {
        navbar.classList.toggle('open');
        menu.classList.toggle('bx-x');
        menu.setAttribute('aria-expanded', navbar.classList.contains('open'));
    };
    
    enlaces.forEach(link => {
        link.onclick = () => {
            navbar.classList.remove('open');
            menu.classList.remove('bx-x');
            menu.setAttribute('aria-expanded', 'false');
        }
    });

// ----- Texto animado del hero (Typed.js) -----
if (typeof Typed !== 'undefined') {
    new Typed('#typed', {
        strings: ['Encuentra', 'Descubre', 'Conoce'],
        typeSpeed: 70,
        backSpeed: 40,
        backDelay: 1500,
        loop: true
    });
}

// ----- Carrusel (Swiper) -----
if (typeof Swiper !== 'undefined') {
    const swiper = new Swiper('.swiper', {
        direction: 'horizontal',
        loop: true,
        pagination: {
            el: '.swiper-pagination',
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        scrollbar: {
            el: '.swiper-scrollbar',
        },
    });
}

// ----- SweetAlert: cuadro de mensaje -----
function mostrarAlerta(opciones) {
    if (typeof Swal !== 'undefined') {
        Swal.fire({ confirmButtonColor: '#d2691e', ...opciones });
    } else {
        alert(opciones.text || opciones.title); // respaldo si la librería no carga
    }
}

// ----- Validación del formulario de contacto -----
const formulario = document.querySelector('#form-contacto');
const estado = document.querySelector('#estado-form');

function correoValido(correo) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
}

formulario.addEventListener('submit', function (e) {
    e.preventDefault(); // evita que la página se recargue

    const nombre = document.querySelector('#nombre').value.trim();
    const correo = document.querySelector('#correo').value.trim();
    const mensaje = document.querySelector('#mensaje').value.trim();

    estado.style.color = 'red';

    if (nombre === '') {
        estado.textContent = 'Por favor escribe tu nombre.';
        mostrarAlerta({ icon: 'warning', title: 'Falta tu nombre', text: 'Por favor escribe tu nombre.' });
        return;
    }
    if (!correoValido(correo)) {
        estado.textContent = 'Ingresa un correo electrónico válido.';
        mostrarAlerta({ icon: 'error', title: 'Correo no válido', text: 'Ingresa un correo electrónico válido.' });
        return;
    }
    if (mensaje === '') {
        estado.textContent = 'Por favor escribe un mensaje.';
        mostrarAlerta({ icon: 'warning', title: 'Falta tu mensaje', text: 'Por favor escribe un mensaje.' });
        return;
    }

    estado.style.color = 'limegreen';
    estado.textContent = '¡Mensaje enviado correctamente!';
    mostrarAlerta({ icon: 'success', title: '¡Mensaje enviado!', text: 'Gracias por contactarnos, ' + nombre + '.' });
    formulario.reset();
});

// ----- Tarea adicional: botones y desplazamiento suave -----

// Desplaza la página suavemente hasta una sección (descuenta la altura del header fijo)
function irASeccion(id) {
    const destino = document.querySelector(id);
    if (!destino) return;
    window.scrollTo({
        top: destino.offsetTop - header.offsetHeight,
        behavior: 'smooth'
    });
}

// Cambia el estilo de desplazamiento de los enlaces de la barra de navegación
function activarDesplazamientoSuave() {
    document.documentElement.style.scrollBehavior = 'smooth';
    enlaces.forEach(link => {
        link.addEventListener('click', function (e) {
            const id = link.getAttribute('href');
            if (id && id.length > 1 && id.startsWith('#')) {
                e.preventDefault();
                irASeccion(id);
            }
        });
    });
}
activarDesplazamientoSuave();

// Botón "Explorar": muestra un mensaje y lleva a la galería del plantel
function clickExplorar(e) {
    e.preventDefault();
    mostrarAlerta({
        icon: 'info',
        title: '¡Bienvenido a Gunners!',
        text: 'Te llevamos al plantel del club.',
        confirmButtonText: 'Vamos'
    });
    irASeccion('#gallery');
}

// Botón "Torneos Menores": muestra un mensaje
function clickTorneos(e) {
    e.preventDefault();
    mostrarAlerta({
        icon: 'info',
        title: 'Torneos menores',
        text: 'Próximamente: información de los torneos de fuerzas básicas.',
        confirmButtonText: 'Entendido'
    });
}

document.querySelector('#btn-explorar').addEventListener('click', clickExplorar);
document.querySelector('#btn-torneos').addEventListener('click', clickTorneos);