/* =========================================
   LOADER
========================================= */

/*
window.addEventListener("load", () => {

    setTimeout(() => {

        const loader =
            document.getElementById("loader");

        loader.style.opacity = "0";

        setTimeout(() => {

            loader.style.display = "none";

        }, 1000);

    }, 2500);

});
*/



/* =========================================
   DESBLOQUEO DE LA SORPRESA
========================================= */

const fechaDesbloqueo =
new Date("June 10, 2026 00:00:00");

function actualizarLoader(){

    const ahora = new Date();

    const diferencia =
    fechaDesbloqueo - ahora;

    if(diferencia <= 0){

        const loader =
        document.getElementById("loader");

        loader.style.opacity = "0";

        setTimeout(()=>{

            loader.style.display = "none";

        },1000);

        return;
    }

    const dias =
    Math.floor(
        diferencia /
        (1000*60*60*24)
    );

    const horas =
    Math.floor(
        (diferencia %
        (1000*60*60*24))
        /
        (1000*60*60)
    );

    const minutos =
    Math.floor(
        (diferencia %
        (1000*60*60))
        /
        (1000*60)
    );

    const segundos =
    Math.floor(
        (diferencia %
        (1000*60))
        /
        1000
    );

    document.getElementById("loaderDias")
    .textContent = dias;

    document.getElementById("loaderHoras")
    .textContent = horas;

    document.getElementById("loaderMinutos")
    .textContent = minutos;

    document.getElementById("loaderSegundos")
    .textContent = segundos;
}

setInterval(
    actualizarLoader,
    1000
);

actualizarLoader();

/* =========================================
   CORAZONES INFINITOS
========================================= */

function crearCorazon() {

    const heart =
        document.createElement("div");

    heart.className = "heart";

    const emojis = [
        "💖",
        "💕",
        "💘",
        "❤️",
        "💗",
        "💝"
    ];

    heart.innerHTML =
        emojis[Math.floor(
            Math.random() * emojis.length
        )];

    heart.style.left =
        Math.random() * 100 + "%";

    heart.style.fontSize =
        (20 + Math.random() * 30) + "px";

    document
        .getElementById("hearts-container")
        .appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 8000);
}

setInterval(crearCorazon, 400);

/* =========================================
   ESTRELLAS
========================================= */

function crearEstrellas() {

    for (let i = 0; i < 60; i++) {

        const star =
            document.createElement("div");

        star.className = "star";

        star.innerHTML = "✨";

        star.style.left =
            Math.random() * 100 + "%";

        star.style.top =
            Math.random() * 100 + "%";

        star.style.animationDelay =
            Math.random() * 2 + "s";

        document.body.appendChild(star);
    }
}

crearEstrellas();

/* =========================================
   CONFETI
========================================= */

function lanzarConfeti() {

    const duration = 5000;

    const animationEnd =
        Date.now() + duration;

    const defaults = {
        startVelocity: 30,
        spread: 360,
        ticks: 60,
        zIndex: 9999
    };

    function randomInRange(min, max) {

        return Math.random() *
            (max - min) + min;
    }

    const interval = setInterval(() => {

        const timeLeft =
            animationEnd - Date.now();

        if (timeLeft <= 0) {

            clearInterval(interval);

            return;
        }

        const particleCount =
            50 * (timeLeft / duration);

        confetti({

            ...defaults,

            particleCount,

            origin: {
                x: randomInRange(0.1, 0.3),
                y: Math.random() - 0.2
            }

        });

        confetti({

            ...defaults,

            particleCount,

            origin: {
                x: randomInRange(0.7, 0.9),
                y: Math.random() - 0.2
            }

        });

    }, 250);
}

/* =========================================
   ABRIR CARTA
========================================= */

const openLetter =
    document.getElementById("openLetter");

const carta =
    document.getElementById("carta");

openLetter.addEventListener("click", () => {

    openLetter.style.display = "none";

    carta.style.display = "block";

    escribirCarta();

    lanzarConfeti();

    const musica =
        document.getElementById(
            "musicaRomantica"
        );

    musica.volume = 0.7;

    musica.play()
    .catch(err => {

        console.log(
            "El navegador bloqueó autoplay"
        );

    });

    carta.scrollIntoView({
        behavior: "smooth"
    });

});

/* =========================================
   EFECTO MAQUINA DE ESCRIBIR
========================================= */

const textoOriginal = `
Hoy es tu día y quiero recordarte lo mucho que significas para mí.

Cada día a tu lado es un regalo que Dios me pudo dar.

Gracias por cada sonrisa,
por cada abrazo,
por cada momento que hemos compartido juntos.

Eres mi persona favorita.

La mujer que ilumina mis días.

La dueña de mis pensamientos.

La razón de muchas de mis sonrisas.

Te amo con todo mi corazón y con cada célula de mi ser.

Eres mi compañera de vida, mi mejor amiga y mi gran amor.

sabes amor eres una excelente mamá, una mujer increible  y una persona maravillosa, me siento tan afortudado de tenerte a mi lado,

te amo, 

Y deseo seguir construyendo
una vida hermosa junto a ti.


Te amo hoy.

Te amaré mañana.

Y te amaré por siempre.

Feliz cumpleaños mi amor, mi reina hermosa.



❤️❤️❤️
`;

function escribirCarta() {

    const contenedor =
        document.getElementById(
            "textoCarta"
        );

    contenedor.innerHTML = "";

    let i = 0;

    const velocidad = 35;

    const intervalo =
        setInterval(() => {

            contenedor.innerHTML +=
                textoOriginal.charAt(i);

            i++;

            if (
                i >= textoOriginal.length
            ) {

                clearInterval(intervalo);

            }

        }, velocidad);
}

/* =========================================
   CUENTA REGRESIVA
========================================= */

function actualizarContador(){

    const fechaObjetivo =
    new Date("June 10, 2026 00:00:00");

    const ahora = new Date();

    const diferencia =
    fechaObjetivo - ahora;

    if(diferencia <= 0){

        document.querySelector(".countdown")
        .innerHTML =
        "<h2>🎂 Feliz Cumpleaños Mi Amor 💖</h2>";

        return;
    }

    const dias =
    Math.floor(
        diferencia /
        (1000 * 60 * 60 * 24)
    );

    const horas =
    Math.floor(
        (diferencia %
        (1000 * 60 * 60 * 24))
        /
        (1000 * 60 * 60)
    );

    const minutos =
    Math.floor(
        (diferencia %
        (1000 * 60 * 60))
        /
        (1000 * 60)
    );

    const segundos =
    Math.floor(
        (diferencia %
        (1000 * 60))
        /
        1000
    );

    document.getElementById("dias")
    .textContent = dias;

    document.getElementById("horas")
    .textContent = horas;

    document.getElementById("minutos")
    .textContent = minutos;

    document.getElementById("segundos")
    .textContent = segundos;
}

setInterval(actualizarContador,1000);
actualizarContador();

setInterval(
    actualizarContador,
    1000
);

actualizarContador();

/* =========================================
   COMPARTIR
========================================= */

const pagina =
    window.location.href;

const whatsapp =
    document.getElementById(
        "shareWhatsapp"
    );

const facebook =
    document.getElementById(
        "shareFacebook"
    );

const telegram =
    document.getElementById(
        "shareTelegram"
    );

if (whatsapp) {

    whatsapp.href =
        `https://wa.me/?text=Mira esta sorpresa romántica 💖 ${pagina}`;
}

if (facebook) {

    facebook.href =
        `https://www.facebook.com/sharer/sharer.php?u=${pagina}`;
}

if (telegram) {

    telegram.href =
        `https://t.me/share/url?url=${pagina}`;
}

/* =========================================
   MENSAJES FLOTANTES
========================================= */

const mensajes = [

    "💖 Te Amo",
    "💕 Mi Reina",
    "❤️ Mi Vida",
    "🌹 Eres Mi Todo",
    "💘 Siempre Tú",
    "✨ Mi Persona Favorita",
    "💝 Feliz Cumpleaños Amor de mi vida"
];

function mostrarMensaje() {

    const msg =
        document.createElement("div");

    msg.innerHTML =
        mensajes[
            Math.floor(
                Math.random() *
                mensajes.length
            )
        ];

    msg.style.position =
        "fixed";

    msg.style.left =
        Math.random() * 80 + "%";

    msg.style.bottom = "20px";

    msg.style.fontSize = "24px";

    msg.style.color = "white";

    msg.style.fontWeight =
        "bold";

    msg.style.zIndex = "9999";

    document.body.appendChild(msg);

    msg.animate(

        [

            {
                opacity: 0,
                transform:
                "translateY(0)"
            },

            {
                opacity: 1
            },

            {
                opacity: 0,
                transform:
                "translateY(-250px)"
            }

        ],

        {
            duration: 5000
        }

    );

    setTimeout(() => {

        msg.remove();

    }, 5000);
}

setInterval(
    mostrarMensaje,
    6000
);

/* =========================================
   EFECTO EXTRA AL HACER SCROLL
========================================= */

window.addEventListener(
    "scroll",
    () => {

        const scroll =
            window.scrollY;

        document.body.style.backgroundPosition =
            `${scroll * 0.05}px`;

    }
);



/* =========================================
   LIGHTBOX GALERIA
========================================= */

const imagenes =
document.querySelectorAll(".galeria-img");

const lightbox =
document.getElementById("lightbox");

const lightboxImg =
document.getElementById("lightboxImg");

const cerrar =
document.getElementById("cerrarLightbox");

imagenes.forEach(img => {

    img.addEventListener("click", () => {

        lightbox.style.display = "flex";

        lightboxImg.src = img.src;

    });

});

cerrar.addEventListener("click", () => {

    lightbox.style.display = "none";

});

lightbox.addEventListener("click", e => {

    if(e.target === lightbox){

        lightbox.style.display = "none";

    }

});

/* =========================================
   FINAL
========================================= */

console.log(
    "💖 Página romántica cargada correctamente 💖"
);



