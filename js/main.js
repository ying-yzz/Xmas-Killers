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
var recetas;
var espacio = document.createElement("br");
var respuestas = document.getElementsByClassName("pregunta");
var carbon = document.createElement("img");
carbon.src="assets/carbon.png";
var r = document.createElement("img");
r.src="assets/regalos.png";


var submit = document.getElementsByClassName("comprobar")[0];
document.addEventListener("click", function(e) {
    if(e.target.classList.contains("comprobar")) {
    var premio = 0;
    var respuestas = document.querySelectorAll(".pregunta");
    for (var i = 0; i < respuestas.length; i++) {
        if(respuestas[i].value === "correct")
            premio++;
        }
        premio += document.getElementsByClassName("regalo")[0].value.length / 2;
        if(premio >= 6) {
            dialogo.innerHTML = "<h1>¡Felicidades! Tienes un regalo</h1>";
            dialogo.appendChild(r);
        }
        else {
            dialogo.innerHTML = "<h1> Que pena, parece que solo tienes carbón </h1>";
            dialogo.appendChild(carbon);
        }
        dialogo.showModal();
        dialogo.appendChild(espacio);
        dialogo.appendChild(cerrar);
    }
});

var cerrar = document.createElement("button");
cerrar.textContent = "Cerrar";
cerrar.id = "cerrar";
cerrar.addEventListener("click", function() {
                dialogo.close();
            });
            
for (var i = 0; i < algo.length; i++) {
    algo[i].addEventListener("click", function() {
        switch(this.getAttribute("data-dia")) {
            case "1":
                dialogo.innerHTML = cuestionario.innerHTML;
                dialogo.hidden = false;
                dialogo.showModal();
                break;
            case "9":
                var c = document.getElementById("c1");
                dialogo.innerHTML = c.innerHTML;
                dialogo.hidden = false;
                dialogo.showModal();
                break;
            case "14":
                var patata = document.createElement("img");
                patata.src = "assets/Meme1.jpeg";
                dialogo.innerHTML = patata.outerHTML;
                dialogo.showModal();
                break;
            case "12":
                recetas = document.getElementById("receta1");
                dialogo.innerHTML = recetas.innerHTML;
                dialogo.hidden = false;
                dialogo.showModal();
                break;
            case "13":
                recetas = document.getElementById("receta2");
                dialogo.innerHTML = recetas.innerHTML;
                dialogo.hidden = false;
                dialogo.showModal();
                break;
            }
            if(this.getAttribute("data-dia") !== "1")
                dialogo.appendChild(espacio);
            dialogo.appendChild(cerrar);
        } );
}
