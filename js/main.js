const canvas = document.getElementById('nieve');
const ctx = canvas.getContext('2d');

canvas .width = window.innerWidth;
canvas.height = window.innerHeight;

const copos=[];
const cantidad = 150;

for(let i = 0; i < cantidad; i++){
    copos.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        speed: Math.random() * 2 + 0.5
    });
}

function dibujarCopos(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = 'white';
    for(let i = 0; i < copos.length; i++){
        ctx.beginPath();
        const copo = copos[i];
        ctx.arc(copo.x, copo.y, copo.size, 0, Math.PI * 2);

        copo.y += copo.speed;
        if(copo.y > canvas.height){
            copo.y = 0;
            copo.x = Math.random() * canvas.width;
        }

        ctx.fill();
    }

    requestAnimationFrame(dibujarCopos);
}

dibujarCopos(); 

var algo = document.getElementsByClassName("dia");
var dialogo = document.getElementById("hola");
var cuestionario = document.getElementById("carta");
var burbuja = document.getElementById("burbuja-deslizar");
var chistes;
var patata = document.createElement("img");
var c;


var carbon = document.createElement("img");
carbon.src = "assets/carbon.png";
var r = document.createElement("img");
r.src = "assets/regalos.png";

let burbujaMostrada = false;

function mostrarBurbujaUnaVez() {
    if (burbujaMostrada) return;
    burbujaMostrada = true;
    burbuja.classList.remove("oculto");

    setTimeout(() => {
        burbuja.classList.add("oculto");
    }, 4500);
}

function abrirDialogoLimpio() {
    dialogo.classList.remove("destruyendo", "arrastrando");
    dialogo.style.transform = "translate(-50%, -50%)";
    dialogo.style.opacity = "1";
    dialogo.hidden = false;
    if (!dialogo.open) {
        dialogo.showModal();
    }
    mostrarBurbujaUnaVez();
}

let inicioX = 0;
let desplazamientoX = 0;
let estaArrastrando = false;

function iniciarDeslizamiento(clientX) {
    if (!dialogo.open) return;
    estaArrastrando = true;
    inicioX = clientX;
    desplazamientoX = 0;
    dialogo.classList.add("arrastrando");
    document.body.classList.add("bloqueo-seleccion");
    window.getSelection()?.removeAllRanges();
}

function moverDeslizamiento(clientX) {
    if (!estaArrastrando) return;
    desplazamientoX = clientX - inicioX;

    const inclinacion = desplazamientoX * 0.04;
    const opacidad = Math.max(0.2, 1 - Math.abs(desplazamientoX) / 350);

    dialogo.style.transform = `translate(calc(-50% + ${desplazamientoX}px), -50%) rotate(${inclinacion}deg)`;
    dialogo.style.opacity = opacidad;
}

function detonarRupturaCentral() {
    const mitadIzq = document.createElement("div");
    const mitadDer = document.createElement("div");

    mitadIzq.className = "mitad-rota mitad-izquierda";
    mitadDer.className = "mitad-rota mitad-derecha";

    mitadIzq.innerHTML = dialogo.innerHTML;
    mitadDer.innerHTML = dialogo.innerHTML;

    dialogo.close();
    dialogo.hidden = true;
    dialogo.style.transform = "translate(-50%, -50%)";
    dialogo.style.opacity = "1";
    burbuja.classList.add("oculto");

    document.body.appendChild(mitadIzq);
    document.body.appendChild(mitadDer);

    void mitadIzq.offsetWidth;

    mitadIzq.classList.add("romper");
    mitadDer.classList.add("romper");

    setTimeout(() => {
        mitadIzq.remove();
        mitadDer.remove();
    }, 600);
}

function terminarDeslizamiento() {
    if (!estaArrastrando) return;
    estaArrastrando = false;
    dialogo.classList.remove("arrastrando");
    document.body.classList.remove("bloqueo-seleccion");

    if (Math.abs(desplazamientoX) > 110) {
        detonarRupturaCentral();
    } else {
        dialogo.style.transform = "translate(-50%, -50%)";
        dialogo.style.opacity = "1";
    }
}


dialogo.addEventListener("mousedown", (e) => {
    if (["INPUT", "SELECT", "TEXTAREA", "BUTTON", "OPTION"].includes(e.target.tagName)) return;
    e.preventDefault();
    iniciarDeslizamiento(e.clientX);
});

window.addEventListener("mousemove", (e) => moverDeslizamiento(e.clientX));
window.addEventListener("mouseup", terminarDeslizamiento);

dialogo.addEventListener("touchstart", (e) => {
    if (["INPUT", "SELECT", "TEXTAREA", "BUTTON"].includes(e.target.tagName)) return;
    iniciarDeslizamiento(e.touches[0].clientX);
}, { passive: true });
window.addEventListener("touchmove", (e) => {
    if (estaArrastrando) moverDeslizamiento(e.touches[0].clientX);
}, { passive: true });
window.addEventListener("touchend", terminarDeslizamiento);

document.addEventListener("click", function(e) {
    if (e.target.classList.contains("comprobar")) {
        var premio = 0;
        var respuestas = dialogo.querySelectorAll(".pregunta");
        for (var i = 0; i < respuestas.length; i++) {
            if (respuestas[i].value === "correct") premio++;
        }
        const inputRegalo = dialogo.querySelector(".regalo");
        premio += (inputRegalo ? inputRegalo.value.length : 0) / 2;

        if (premio >= 6) {
            dialogo.innerHTML = "<h1>¡Felicidades! Tienes un regalo</h1>";
            dialogo.appendChild(r);
        } else {
            dialogo.innerHTML = "<h1>Qué pena, parece que solo tienes carbón</h1>";
            dialogo.appendChild(carbon);
        }
        abrirDialogoLimpio();
    }
});

for (var i = 0; i < algo.length; i++) {
    algo[i].addEventListener("click", function() {
        switch (this.getAttribute("data-dia")) {
            case "1":
                dialogo.innerHTML = cuestionario.innerHTML;
                abrirDialogoLimpio();
                break;
            case "4":
                chistes = document.getElementById("chiste1");
                dialogo.innerHTML = chistes.innerHTML;
                abrirDialogoLimpio();
                break;
            case "9":
                c = document.getElementById("c1");
                dialogo.innerHTML = c.innerHTML;
                abrirDialogoLimpio();
                break;
            case "10":
                c = document.getElementById("c2");
                dialogo.innerHTML = c.innerHTML;
                abrirDialogoLimpio();
                break;
            case "11":
                patata.src = "https://media.tenor.com/vXPK8YT9PLQAAAAM/jiggy-jolly.gif"
                dialogo.innerHTML = patata.outerHTML;
                abrirDialogoLimpio();
                break;
            case "12":
                chistes = document.getElementById("chiste2");
                dialogo.innerHTML = chistes.innerHTML;
                abrirDialogoLimpio();
                break;
            case "13":
                chistes = document.getElementById("trece");
                dialogo.innerHTML = chistes.innerHTML;
                abrirDialogoLimpio();
                break;
            case "14":
                patata.src = "assets/Meme1.jpeg";
                dialogo.innerHTML = patata.outerHTML;
                abrirDialogoLimpio();
                break;
            case "18":
                var c = document.getElementById("c3");
                dialogo.innerHTML = c.innerHTML;
                abrirDialogoLimpio();
                break;
            case "22":
                chistes = document.getElementById("chiste3");
                dialogo.innerHTML = chistes.innerHTML;
                abrirDialogoLimpio();
                break;
        }
    });
}