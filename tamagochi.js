// =========================
// ESTADÍSTICAS DE LA MASCOTA
// =========================

let hambre = Math.floor(Math.random() * 51) + 50; // 50-100
let sueno = Math.floor(Math.random() * 51) + 50;
let salud = Math.floor(Math.random() * 51) + 50;

// =========================
// AL CARGAR LA PÁGINA
// =========================

window.addEventListener("load", () => {
    actualizarLabels();
    actualizarImg();
});

// =========================
// DRAG & DROP
// =========================

// Inicia el arrastre
function dragstartHandler(ev) {
    ev.dataTransfer.setData("text", ev.target.id);
}

// Permite soltar
function dragoverHandler(ev) {
    ev.preventDefault();
}

// Cuando sale de la zona
function dragleaveHandler(ev) {
}

// Cuando se suelta el objeto
function dropHandler(ev) {

    ev.preventDefault();

    const data = ev.dataTransfer.getData("text");
    const mascota = document.getElementById("zonaMascota");

    // -------------------------
    // COMIDA
    // -------------------------

    if (data === "comida") {

        hambre += 20;
        salud += 5;

        controlarLimites();
        actualizarLabels();

        mascota.style.backgroundImage =
            "url('img/COMIENDO.gif')";

        setTimeout(() => {
            actualizarImg();
        }, 3000);
    }

    // -------------------------
    // CAMA
    // -------------------------

    else if (data === "cama") {

        sueno += 25;

        controlarLimites();
        actualizarLabels();

        mascota.style.backgroundImage =
            "url('img/DURMIENDO.gif')";

        setTimeout(() => {
            actualizarImg();
        }, 3000);
    }

    // -------------------------
    // MEDICINA
    // -------------------------

    else if (data === "juego") {

        salud += 40;

        controlarLimites();
        actualizarLabels();

        mascota.style.backgroundImage =
            "url('img/CANSADA.gif')";

        setTimeout(() => {
            actualizarImg();
        }, 3000);
    }

else if (data === "bola") {

    mascota.style.backgroundImage =
        "url('img/Djugfar.gif')";

    setTimeout(() => {
        actualizarImg();
    }, 3000);
}
}

// =========================
// CONTROLAR LÍMITES
// =========================

function controlarLimites() {

    hambre = Math.max(0, Math.min(100, hambre));
    sueno = Math.max(0, Math.min(100, sueno));
    salud = Math.max(0, Math.min(100, salud));
}

// =========================
// ACTUALIZAR LABELS
// =========================

function actualizarLabels() {

    document.getElementById("lblPorcentajeHambre").innerHTML =
        hambre + "%";

    document.getElementById("lblPorcentajeSueno").innerHTML =
        sueno + "%";

    document.getElementById("lblPorcentajeSalud").innerHTML =
        salud + "%";
}

// =========================
// CAMBIAR IMAGEN DE LA MASCOTA
// =========================

function actualizarImg() {

    const mascota = document.getElementById("zonaMascota");

    if (salud <= 30) {

        mascota.style.backgroundImage =
            "url('img/ENFERMA.gif')";
    }

    else if (sueno <= 30) {

        mascota.style.backgroundImage =
            "url('img/CANSADA.gif')";
    }

    else if (hambre <= 30) {

        mascota.style.backgroundImage =
            "url('img/ENOJADA.gif')";
    }

    else {

        mascota.style.backgroundImage =
            "url('img/FELIZ.gif')";
    }

    mascota.style.backgroundSize = "contain";
    mascota.style.backgroundRepeat = "no-repeat";
    mascota.style.backgroundPosition = "center";
}

// =========================
// PASO DEL TIEMPO
// =========================

setInterval(() => {

    hambre -= 2;
    sueno -= 2;

    // Si tiene mucha hambre o sueño,
    // comienza a enfermarse

    if (hambre <= 30 || sueno <= 30) {
        salud -= 3;
    }

    controlarLimites();

    actualizarLabels();
    actualizarImg();

}, 5000);