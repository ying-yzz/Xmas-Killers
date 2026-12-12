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
    }, 8000);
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
    if (e.target.closest(".lienzo-tarjeta") || e.target.closest(".sticker-colocado")) return;
    e.preventDefault();
    iniciarDeslizamiento(e.clientX);
});

window.addEventListener("mousemove", (e) => moverDeslizamiento(e.clientX));
window.addEventListener("mouseup", terminarDeslizamiento);

dialogo.addEventListener("touchstart", (e) => {
    if (["INPUT", "SELECT", "TEXTAREA", "BUTTON"].includes(e.target.tagName)) return;
    if (e.target.closest(".lienzo-tarjeta") || e.target.closest(".sticker-colocado")) return;
    iniciarDeslizamiento(e.touches[0].clientX);
}, { passive: true });
window.addEventListener("touchmove", (e) => {
    if (estaArrastrando) moverDeslizamiento(e.touches[0].clientX);
}, { passive: true });
window.addEventListener("touchend", terminarDeslizamiento);

// --- BANCO DE PREGUNTAS NAVIDEÑAS ---
const preguntasNavidad = [
    { q: "¿Cómo se llama el reno de nariz roja de Papá Noel?", opciones: ["Rodolfo", "Cometa", "Trueno", "Bambi"], correcta: 0 },
    { q: "Como se llama el protagonista de 'Por fin solo en casa'?", opciones: ["Kevin", "Finn", "Max", "Alex" ], correcta: 2 },
    { q: "¿En qué país nació la tradición del árbol de Navidad?", opciones: ["Alemania", "Estados Unidos", "Finlandia"], correcta: 0 },
    { q: "Cual de estas peliculas NO sale Papá Noel?", opciones: ["Cronicas de Navidad", "Klaus", "Noche de paz", "Bronca de Navidad"], correcta: 3 },
    { q: "¿Cuántos renos tiran del trineo de Papá Noel?", opciones: ["7", "9", "12"], correcta: 1 },
    { q: "¿Qué dulce español se elabora con almendra y miel en Navidad?", opciones: ["Turrón", "Roscón", "Polvorón"], correcta: 0 },
    { q: "¿Qué regalo llevaron los Reyes Magos junto al oro e incienso?", opciones: ["Mirra", "Plata", "Seda"], correcta: 0 },
    { q: "¿En qué ciudad de Laponia vive oficialmente Papá Noel?", opciones: ["Helsinki", "Rovaniemi", "Oslo"], correcta: 1 },
    { q: "¿Qué personaje verde intenta robar la Navidad?", opciones: ["El Grinch", "Scrooge", "Jack Skellington"], correcta: 0 },
    { q: "¿Qué día se celebra la Nochebuena?", opciones: ["24 de diciembre", "25 de diciembre", "31 de diciembre"], correcta: 0 },
    { q: "¿Qué día se celebra Nochevieja?", opciones: ["24 de diciembre", "30 de diciembre", "31 de diciembre"], correcta: 2 },
    { q: "¿Qué ballet navideño compuso Chaikovski?", opciones: ["El Cascanueces", "El Lago de los Cisnes", "Giselle"], correcta: 0 },
    { q: "¿Qué se come en España en cada campanada de Fin de Año?", opciones: ["12 uvas", "12 pasas", "12 almendras"], correcta: 0 },
    { q: "¿Cómo se llama el muñeco de nieve de la película Frozen?", opciones: ["Olaf", "Sven", "Kristoff"], correcta: 0 },
    { q: "¿Qué bebida y comida se suele dejar a Papá Noel en Nochebuena?", opciones: ["Leche y galletas", "Zumo y fruta", "Café y tostadas"], correcta: 0 }
];

let preguntasActivasCarta = [];
let datosUltimoPdf = null;

dialogo.addEventListener("change", function(e) {
    if (e.target.name === "portado-carta") {
        const zona = dialogo.querySelector(".zona-preguntas-navidad");
        const lista = dialogo.querySelector(".lista-preguntas-dinamica");
        if (!zona || !lista) return;

        preguntasActivasCarta = [...preguntasNavidad]
            .sort(() => Math.random() - 0.5)
            .slice(0, 10);

        lista.innerHTML = preguntasActivasCarta.map((item, idx) => `
            <div class="bloque-pregunta-item">
                <p>${idx + 1}. ${item.q}</p>
                ${item.opciones.map((op, opIdx) => `
                    <label>
                        <input type="radio" name="resp_nav_${idx}" value="${opIdx}">
                        ${op}
                    </label>
                `).join("")}
            </div>
        `).join("");

        zona.classList.remove("oculto");
    }
});

document.addEventListener("click", function(e) {
    if (e.target.classList.contains("btn-comprobar-carta")) {
        const nombre = dialogo.querySelector(".carta-nombre")?.value.trim() || "Anónimo";
        const edad = dialogo.querySelector(".carta-edad")?.value || "?";
        const ciudad = dialogo.querySelector(".carta-ciudad")?.value.trim() || "Desconocida";
        const deseos = dialogo.querySelector(".carta-deseos")?.value.trim() || "Sorpresa";
        const radioPortado = dialogo.querySelector('input[name="portado-carta"]:checked');

        if (!radioPortado) {
            alert("¡Marca primero cómo te has portado este año para responder las 10 preguntas!");
            return;
        }

        let aciertos = 0;
        const historial = [];

        for (let i = 0; i < preguntasActivasCarta.length; i++) {
            const marcada = dialogo.querySelector(`input[name="resp_nav_${i}"]:checked`);
            if (!marcada) {
                alert(`Te falta por responder la pregunta ${i + 1}.`);
                return;
            }
            const elegida = parseInt(marcada.value, 10);
            const esCorrecta = elegida === preguntasActivasCarta[i].correcta;
            if (esCorrecta) aciertos++;

            historial.push({
                pregunta: preguntasActivasCarta[i].q,
                elegidaTexto: preguntasActivasCarta[i].opciones[elegida],
                correctaTexto: preguntasActivasCarta[i].opciones[preguntasActivasCarta[i].correcta],
                esCorrecta
            });
        }

        const esBueno = aciertos >= 6;
        const resultadoTexto = esBueno
            ? "¡Has sido BUENO! Te ha tocado un REGALO"
            : "¡Has sido MALO! Este año te ha tocado CARBÓN";

        datosUltimoPdf = {
            nombre,
            edad,
            ciudad,
            deseos,
            comportamiento: radioPortado.value,
            aciertos,
            esBueno,
            resultadoTexto,
            historial
        };

        dialogo.innerHTML = `
            <h1>${esBueno ? "¡Felicidades, " + nombre + "!" : "¡Vaya, " + nombre + "!"}</h1>
            <p>Has acertado <strong>${aciertos} de 10</strong> preguntas.</p>
            <p><strong>${resultadoTexto}</strong></p>
            <img src="${esBueno ? 'assets/regalos.png' : 'assets/carbon.png'}" alt="Resultado" style="max-width: 180px; margin: 10px auto; display: block;">
            <button type="button" class="btn-descargar-pdf"> Descargar PDF con Puntuación y Preguntas</button>
        `;
        dialogo.classList.remove("modo-carta");
        abrirDialogoLimpio();
    }

    if (e.target.classList.contains("btn-descargar-pdf") && datosUltimoPdf) {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF();

        doc.setFont("Times New Roman", "bold");
        doc.setFontSize(17);
        doc.setTextColor(217, 78, 52);
        doc.text("CARTA A PAPÁ NOEL - INFORME OFICIAL", 14, 20);

        doc.setFontSize(11);
        doc.setTextColor(30, 30, 30);
        doc.text(`Nombre: ${datosUltimoPdf.nombre} (${datosUltimoPdf.edad} años) - Ciudad: ${datosUltimoPdf.ciudad}`, 14, 30);
        doc.text(`Declaró haberse portado: ${datosUltimoPdf.comportamiento}`, 14, 37);
        doc.text(`Puntuación final: ${datosUltimoPdf.aciertos} / 10`, 14, 44);

        doc.setFontSize(13);
        doc.setTextColor(datosUltimoPdf.esBueno ? 21 : 185, datosUltimoPdf.esBueno ? 128 : 28, datosUltimoPdf.esBueno ? 61 : 28);
        doc.text(`VEREDICTO: ${datosUltimoPdf.resultadoTexto}`, 14, 53);

        doc.setFontSize(10);
        doc.setTextColor(60, 60, 60);
        const deseosLineas = doc.splitTextToSize(`Deseos pedidos: ${datosUltimoPdf.deseos}`, 180);
        doc.text(deseosLineas, 14, 61);

        let y = 65 + (deseosLineas.length * 5);
        doc.setFont("Times New Roman", "bold");
        doc.setFontSize(12);
        doc.setTextColor(0, 0, 0);
        doc.text("Desglose de las 10 preguntas navideñas:", 14, y);
        y += 8;

        doc.setFontSize(9.5);
        datosUltimoPdf.historial.forEach((item, index) => {
            if (y > 272) {
                doc.addPage();
                y = 20;
            }
            doc.setFont("Times New Roman", "bold");
            doc.setTextColor(30, 30, 30);
            const pLineas = doc.splitTextToSize(`${index + 1}. ${item.pregunta}`, 180);
            doc.text(pLineas, 14, y);
            y += pLineas.length * 4.5;

            doc.setFont("Times New Roman", "normal");
            doc.setTextColor(item.esCorrecta ? 21 : 185, item.esCorrecta ? 128 : 28, item.esCorrecta ? 61 : 28);
            const lineaResp = item.esCorrecta
                ? `Tu respuesta: ${item.elegidaTexto} (Correcta)`
                : `Tu respuesta: ${item.elegidaTexto} (Incorrecta - Correcta: ${item.correctaTexto})`;
            doc.text(lineaResp, 18, y);
            y += 6.5;
        });

        doc.save(`Carta-Papa-Noel-${datosUltimoPdf.nombre}.pdf`);
    }
});

dialogo.addEventListener("touchstart", (e) => {
    if (["INPUT", "SELECT", "TEXTAREA", "BUTTON"].includes(e.target.tagName)) return;
    if (e.target.closest(".lienzo-tarjeta")) return;
    iniciarDeslizamiento(e.touches[0].clientX);
}, { passive: true });

// === LÓGICA DEL CREADOR DE TARJETAS (DÍA 24) ===
    let stickerArrastrado = null;
    let offsetStickerX = 0;
    let offsetStickerY = 0;

    // Cambiar título y fondo en tiempo real
    dialogo.addEventListener("input", function(e) {
        if (e.target.classList.contains("input-titulo-tarjeta")) {
            const titulo = dialogo.querySelector(".texto-superior-tarjeta");
            if (titulo) titulo.textContent = e.target.value;
        }
    });

    dialogo.addEventListener("change", function(e) {
        if (e.target.classList.contains("select-fondo-tarjeta")) {
            const lienzo = dialogo.querySelector(".lienzo-tarjeta");
            if (lienzo) {
                lienzo.className = "lienzo-tarjeta " + e.target.value;
            }
        }
    });

    // Añadir sticker al hacer clic en su botón, limpiar o descargar PNG
    dialogo.addEventListener("click", function(e) {
        const btnSticker = e.target.closest(".btn-sticker");
        if (btnSticker) {
            const lienzo = dialogo.querySelector(".lienzo-tarjeta");
            if (!lienzo) return;

            const sticker = document.createElement("div");
            sticker.className = "sticker-colocado";

            // Posición inicial ligeramente aleatoria en el centro de la tarjeta
            const posX = 70 + Math.floor(Math.random() * 140);
            const posY = 65 + Math.floor(Math.random() * 90);
            sticker.style.left = posX + "px";
            sticker.style.top = posY + "px";

            if (btnSticker.dataset.tipo === "img") {
                const img = document.createElement("img");
                img.src = btnSticker.dataset.src;
                sticker.appendChild(img);
            } else {
                sticker.textContent = btnSticker.textContent.trim();
            }

            lienzo.appendChild(sticker);
        }

        // Limpiar todos los stickers
        if (e.target.classList.contains("btn-limpiar-stickers")) {
            dialogo.querySelectorAll(".sticker-colocado").forEach(el => el.remove());
        }

        // Descargar la tarjeta terminada como imagen PNG
        if (e.target.classList.contains("btn-descargar-tarjeta")) {
            const lienzo = dialogo.querySelector(".lienzo-tarjeta");
            if (!lienzo || typeof html2canvas === "undefined") return;

            html2canvas(lienzo, { backgroundColor: null, scale: 2 }).then(canvas => {
                const enlace = document.createElement("a");
                enlace.download = "Mi-Tarjeta-Navidad.png";
                enlace.href = canvas.toDataURL("image/png");
                enlace.click();
            });
        }
    });

    // Doble clic en un sticker para eliminarlo
    dialogo.addEventListener("dblclick", function(e) {
        const sticker = e.target.closest(".sticker-colocado");
        if (sticker) sticker.remove();
    });

    // Arrastrar stickers con ratón o dedo dentro del lienzo
    function iniciarMoverSticker(clientX, clientY, target) {
        const sticker = target.closest(".sticker-colocado");
        if (!sticker) return;
        stickerArrastrado = sticker;
        const rect = sticker.getBoundingClientRect();
        offsetStickerX = clientX - rect.left;
        offsetStickerY = clientY - rect.top;
    }

    function moverSticker(clientX, clientY) {
        if (!stickerArrastrado) return;
        const lienzo = stickerArrastrado.parentElement;
        const rectLienzo = lienzo.getBoundingClientRect();

        let nuevaX = clientX - rectLienzo.left - offsetStickerX;
        let nuevaY = clientY - rectLienzo.top - offsetStickerY;

        // Limita el movimiento para que no se salga de los bordes de la tarjeta
        nuevaX = Math.max(-10, Math.min(nuevaX, rectLienzo.width - 40));
        nuevaY = Math.max(-10, Math.min(nuevaY, rectLienzo.height - 40));

        stickerArrastrado.style.left = nuevaX + "px";
        stickerArrastrado.style.top = nuevaY + "px";
    }

    dialogo.addEventListener("mousedown", (e) => iniciarMoverSticker(e.clientX, e.clientY, e.target));
    window.addEventListener("mousemove", (e) => moverSticker(e.clientX, e.clientY));
    window.addEventListener("mouseup", () => { stickerArrastrado = null; });

    dialogo.addEventListener("touchstart", (e) => {
        iniciarMoverSticker(e.touches[0].clientX, e.touches[0].clientY, e.target);
    }, { passive: true });
    window.addEventListener("touchmove", (e) => {
        if (stickerArrastrado) moverSticker(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    window.addEventListener("touchend", () => { stickerArrastrado = null; });

for (var i = 0; i < algo.length; i++) {
    algo[i].addEventListener("click", function() {
       
        if (!this.dataset.abierta) {
            this.dataset.abierta = "true";
            this.classList.add("abierta");
            this.textContent = "⭐ " + this.textContent.trim();
        }
       
        dialogo.classList.remove("modo-carta");
        
        switch (this.getAttribute("data-dia")) {
            case "1":
                dialogo.classList.add("modo-carta");
                dialogo.innerHTML = cuestionario.innerHTML;
                abrirDialogoLimpio();
                break;
            case "2":
                dialogo.innerHTML = 
                '<video src = "assets/FurinaMeryChristmas.mp4" autoplay loop controls></video>';
                abrirDialogoLimpio();
                break;
            case "3":
                patata.src = "assets/GatoNoTarea.jpg"
                dialogo.innerHTML = patata.outerHTML;
                abrirDialogoLimpio();
                break;
            case "4":
                chistes = document.getElementById("chiste1");
                dialogo.innerHTML = chistes.innerHTML;
                abrirDialogoLimpio();
                break;
            case "5":
                patata.src = "assets/NoHoHoDan.png"
                dialogo.innerHTML = patata.outerHTML;
                abrirDialogoLimpio();
                break;
            case "6":
                dialogo.innerHTML = 
                '<video src = "assets/MiniYodaLuces.mp4" autoplay loop controls></video>';
                abrirDialogoLimpio();
                break;
            case "7":
                c = document.getElementById("c6");
                dialogo.innerHTML = c.innerHTML;
                abrirDialogoLimpio();
                break;
            case "8":
                patata.src = "assets/EmpleadosEnTiendas.jpg";
                dialogo.innerHTML = patata.outerHTML;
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
            case "15":
                chistes = document.getElementById("chiste4");
                dialogo.innerHTML = chistes.innerHTML;
                abrirDialogoLimpio();
                break;
            case "16":
                dialogo.innerHTML = 
                '<video src = "assets/NoLavamos.mp4" autoplay loop controls></video>';
                abrirDialogoLimpio();
                break;
            case "17":
                patata.src = "assets/Luz.png"
                dialogo.innerHTML = patata.outerHTML;
                abrirDialogoLimpio();
                break;
            case "18":
                c = document.getElementById("c3");
                dialogo.innerHTML = c.innerHTML;
                abrirDialogoLimpio();
                break;
            case "19":
                dialogo.innerHTML = 
                '<video src = "assets/JesusProtegido.mp4" autoplay loop controls></video>';
                abrirDialogoLimpio();
                break;
            case "20":
                c = document.getElementById("c5");
                dialogo.innerHTML = c.innerHTML;
                abrirDialogoLimpio();
                break;
            case "21":
                patata.src = "assets/SiempreNavidad.jpg";
                dialogo.innerHTML = patata.outerHTML;
                abrirDialogoLimpio();
                break;
            case "22":
                chistes = document.getElementById("chiste3");
                dialogo.innerHTML = chistes.innerHTML;
                abrirDialogoLimpio();
                break;
            case "23":
                c = document.getElementById("c4");
                dialogo.innerHTML = c.innerHTML;
                abrirDialogoLimpio();
                break;
            case "24":
                dialogo.classList.add("modo-carta"); // Usa todo el ancho limpio sin fondo de regalo detrás
                var taller = document.getElementById("creador-tarjeta");
                dialogo.innerHTML = taller.innerHTML;
                abrirDialogoLimpio();
                break;
        }
    });
}