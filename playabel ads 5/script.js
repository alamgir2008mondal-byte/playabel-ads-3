/* =========================
   JR ALAMGIR PLAYABLE AD
========================= */

const screen1 =
document.getElementById("screen1");

const screen2 =
document.getElementById("screen2");

const screen3 =
document.getElementById("screen3");

const screen4 =
document.getElementById("screen4");

const screen5 =
document.getElementById("screen5");

const countdown =
document.getElementById("countdown");

const particles =
document.getElementById("particles");

/* =========================
   START GAME
========================= */

function startGame(){

playClick();

screen1.classList.add("hidden");

screen2.classList.remove("hidden");

}

/* =========================
   TAP ROCK
========================= */

function playRock(){

playClick();

screen2.classList.add("hidden");

screen3.classList.remove("hidden");

startCountdown();

}

/* =========================
   COUNTDOWN
========================= */

function startCountdown(){

let count = 3;

countdown.innerHTML = count;

let timer =
setInterval(()=>{

count--;

if(count > 0){

countdown.innerHTML = count;

playBeep();

}
else if(count === 0){

countdown.innerHTML = "GO!";

playBeep();

}
else{

clearInterval(timer);

screenShake();

explosion();

playVictory();

setTimeout(()=>{

screen3.classList.add("hidden");

screen4.classList.remove("hidden");

launchConfetti();

launchFireworks();

},1200);

}

},1000);

}

/* =========================
   CTA
========================= */

function showCTA(){

playClick();

screen4.classList.add("hidden");

screen5.classList.remove("hidden");

launchConfetti();

launchFireworks();

}

/* =========================
   PARTICLES
========================= */

function createParticles(){

for(let i=0;i<60;i++){

const p =
document.createElement("div");

p.classList.add("particle");

p.style.left =
Math.random()*100+"vw";

p.style.animationDuration =
(4+Math.random()*6)+"s";

particles.appendChild(p);

}

}

createParticles();

/* =========================
   CONFETTI
========================= */

function launchConfetti(){

for(let i=0;i<120;i++){

let confetti =
document.createElement("div");

confetti.classList.add(
"confetti"
);

confetti.style.left =
Math.random()*100+"vw";

confetti.style.background =
`hsl(
${Math.random()*360},
100%,
50%
)`;

document.body.appendChild(
confetti
);

setTimeout(()=>{

confetti.remove();

},3000);

}

}

/* =========================
   FIREWORKS
========================= */

function launchFireworks(){

for(let i=0;i<40;i++){

let firework =
document.createElement("div");

firework.classList.add(
"firework"
);

firework.style.left =
Math.random()*100+"vw";

firework.style.top =
Math.random()*80+"vh";

firework.style.background =
`hsl(
${Math.random()*360},
100%,
50%
)`;

document.body.appendChild(
firework
);

setTimeout(()=>{

firework.remove();

},1000);

}

}

/* =========================
   SCREEN SHAKE
========================= */

function screenShake(){

document.body.style.animation =
"none";

let x = 0;

let shake =
setInterval(()=>{

x++;

document.body.style.transform =
`translate(
${Math.random()*12-6}px,
${Math.random()*12-6}px
)`;

if(x > 20){

clearInterval(shake);

document.body.style.transform =
"translate(0,0)";

}

},20);

}

/* =========================
   EXPLOSION
========================= */

function explosion(){

let boom =
document.createElement("div");

boom.style.position =
"fixed";

boom.style.left = "50%";

boom.style.top = "50%";

boom.style.width = "30px";

boom.style.height = "30px";

boom.style.borderRadius =
"50%";

boom.style.background =
"white";

boom.style.boxShadow =
"0 0 100px white";

boom.style.transform =
"translate(-50%,-50%)";

document.body.appendChild(
boom
);

let size = 30;

let grow =
setInterval(()=>{

size += 25;

boom.style.width =
size+"px";

boom.style.height =
size+"px";

boom.style.opacity =
1-size/700;

if(size > 700){

clearInterval(grow);

boom.remove();

}

},15);

}

/* =========================
   AUDIO
========================= */

const audioContext =
new (
window.AudioContext ||
window.webkitAudioContext
)();

/* CLICK */

function playClick(){

const osc =
audioContext.createOscillator();

const gain =
audioContext.createGain();

osc.type = "square";

osc.frequency.value = 450;

gain.gain.value = 0.03;

osc.connect(gain);

gain.connect(
audioContext.destination
);

osc.start();

osc.stop(
audioContext.currentTime + 0.08
);

}

/* BEEP */

function playBeep(){

const osc =
audioContext.createOscillator();

const gain =
audioContext.createGain();

osc.type = "triangle";

osc.frequency.value = 700;

gain.gain.value = 0.05;

osc.connect(gain);

gain.connect(
audioContext.destination
);

osc.start();

osc.stop(
audioContext.currentTime + 0.15
);

}

/* WIN SOUND */

function playVictory(){

const osc =
audioContext.createOscillator();

const gain =
audioContext.createGain();

osc.type = "sine";

osc.frequency.setValueAtTime(
500,
audioContext.currentTime
);

osc.frequency.linearRampToValueAtTime(
1200,
audioContext.currentTime + 0.5
);

gain.gain.value = 0.08;

osc.connect(gain);

gain.connect(
audioContext.destination
);

osc.start();

osc.stop(
audioContext.currentTime + 0.6
);

}

/* =========================
   COIN RAIN
========================= */

function coinRain(){

for(let i=0;i<50;i++){

let coin =
document.createElement("div");

coin.innerHTML = "🪙";

coin.style.position =
"fixed";

coin.style.left =
Math.random()*100+"vw";

coin.style.top =
"-50px";

coin.style.fontSize =
(20+Math.random()*30)+"px";

coin.style.transition =
"4s linear";

document.body.appendChild(
coin
);

setTimeout(()=>{

coin.style.top =
"110vh";

},50);

setTimeout(()=>{

coin.remove();

},4000);

}

}

/* =========================
   AUTO COINS ON WIN
========================= */

setInterval(()=>{

if(
!screen4.classList.contains(
"hidden"
)
){

coinRain();

}

},3000);
document.querySelector(".install-btn")
.addEventListener("click", () => {
    window.location.href =
    "https://play.google.com/store/apps/details?id=YOUR_APP_ID";
});