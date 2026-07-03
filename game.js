//=========================================
// VARIABLES DEL JUEGO
//=========================================

let score = 0;
let lives = 3;
let running = false;
let spawnTimer = null;

//=========================================
// SONIDOS
//=========================================

const sounds = {

    start: new Audio("sonidos/inicio-juego.mp3"),

    menu: new Audio("sonidos/menu-click.wav"),

    question: new Audio("sonidos/nueva-pregunta.mp3"),

    vaccineAppear: new Audio("sonidos/vacuna-aparece.mp3"),

    vaccineCatch: new Audio("sonidos/vacuna-atrapada.mp3"),

    germAppear: new Audio("sonidos/microbio-aparece.mp3"),

    germTouch: new Audio("sonidos/microbio-tocado.mp3"),

    point: new Audio("sonidos/punto.wav"),

    loseLife: new Audio("sonidos/perder-vida.wav"),

    shield: new Audio("sonidos/escudo.wav"),

    applause: new Audio("sonidos/aplausos.wav"),

    stars: new Audio("sonidos/estrellas.wav"),

    win: new Audio("sonidos/victoria.wav"),

    lose: new Audio("sonidos/derrota.wav"),

    retry: new Audio("sonidos/reintentar.wav"),

    countdown: new Audio("sonidos/cuenta-regresiva.wav"),

    achievement: new Audio("sonidos/logro.wav"),

    happyCat: new Audio("sonidos/bigotes-feliz.wav"),

    sadCat: new Audio("sonidos/bigotes-triste.wav")

};

Object.values(sounds).forEach(audio => {

    audio.preload = "auto";

});

function playSound(name){

    if(!sounds[name]) return;

    sounds[name].pause();

    sounds[name].currentTime=0;

    sounds[name].play().catch(()=>{});

}

//=========================================

function goScene(n) {

    document.querySelectorAll('.scene').forEach(s => s.classList.remove('active'));

    document.getElementById('scene' + n).classList.add('active');

    playSound("menu");

    if (n === 2) startGame();

    if (n !== 2) stopGame();

}

//=========================================

function startGame() {

    score = 0;

    lives = 3;

    updateUI();

    running = true;

    playSound("start");

    spawnTimer = setInterval(spawn,900);

}

//=========================================

function stopGame() {

    running = false;

    clearInterval(spawnTimer);

    document.getElementById('playfield').innerHTML='';

}

//=========================================

function updateUI(){

    document.getElementById('score').textContent = score;

    document.getElementById('lives').textContent = '❤️'.repeat(lives) || '💔';

}

//=========================================

function spawn(){

    if(!running) return;

    const field=document.getElementById('playfield');

    const el=document.createElement('div');

    const isVaccine=Math.random()<0.65;

    el.className='drop';

    el.textContent=isVaccine?'💉':'🦠';

    el.dataset.type=isVaccine?'v':'m';

    el.style.left=(5+Math.random()*85)+'vw';

    el.style.animationDuration=(3+Math.random()*2)+'s';

    if(isVaccine){

        playSound("vaccineAppear");

    }else{

        playSound("germAppear");

    }

    el.addEventListener('click',()=>onTap(el));

    el.addEventListener('animationend',()=>{

        el.remove();

    });

    field.appendChild(el);

}

//=========================================

function onTap(el){

    if(el.classList.contains('done')) return;

    el.classList.add('done');

    if(el.dataset.type==='v'){

        score++;

        playSound("vaccineCatch");

        playSound("point");

        playSound("shield");

        const shield=document.getElementById('shield');

        shield.classList.add('show');

        setTimeout(()=>shield.classList.remove('show'),400);

    }else{

        lives--;

        playSound("germTouch");

        playSound("loseLife");

        const patient=document.getElementById('patient');

        patient.classList.add('flash-red');

        setTimeout(()=>patient.classList.remove('flash-red'),400);

    }

    el.classList.add('pop');

    updateUI();

    setTimeout(()=>el.remove(),400);

    if(score>=5){

        endGame(true);

    }else if(lives<=0){

        endGame(false);

    }

}

//=========================================

function endGame(win){

    stopGame();

    const title=document.getElementById('endTitle');

    const msg=document.getElementById('endMsg');

    if(win){

        playSound("win");

        playSound("applause");

        playSound("achievement");

        playSound("happyCat");

        title.textContent='¡Bigotes está protegido! 🎉';

        msg.innerHTML='¡Lo lograste! Gracias a las <b>vacunas 💉</b>, Bigotes crecerá <b>fuerte y sano</b>. Recuerda: cumplir tu <b>esquema de vacunación</b> te protege de las enfermedades. 💪✨';

    }else{

        playSound("lose");

        playSound("sadCat");

        title.textContent='¡Casi lo logras! 💪';

        msg.innerHTML='Los microbios son traviesos, pero las <b>vacunas 💉</b> siempre ganan. ¡Inténtalo otra vez y protege a Bigotes!';

    }

    setTimeout(()=>goScene(3),600);

}

//=========================================

function restart(){

    playSound("retry");

    goScene(1);

}

//=========================================

window.goScene=goScene;

window.restart=restart;