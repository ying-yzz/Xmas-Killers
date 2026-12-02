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