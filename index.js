// ------------------------------
// Loading Screen
// ------------------------------
window.addEventListener("load", () => {
    setTimeout(() => {
        document.getElementById("loading").style.display = "none";
    }, 3000);
});

// ------------------------------
// Password
// ------------------------------
function checkPassword() {
     let pass = document.getElementById("password").value;

    if (pass === "14072006") {
      document.getElementById("login").style.display = "none";
      document.getElementById("main").style.display = "block";
      document.getElementById("music").play();

        confetti({
            particleCount:250,
            spread:180,
            origin:{y:0.6}
        });

    } else {
         document.getElementById("error").innerHTML =
         "❌ Wrong Password ❤️";

    }

}

// ------------------------------
// Music Button
// ------------------------------
const music = document.getElementById("music");
const playBtn = document.getElementById("play");
playBtn.onclick = () => {
if(music.paused){
music.play();
playBtn.innerHTML="⏸ Pause Music";
}else{
music.pause();
playBtn.innerHTML="🎵 Play Music";
}
};

// ------------------------------
// Floating Hearts
// ------------------------------

function createHeart(){
const heart=document.createElement("div");
heart.innerHTML="❤️";
heart.style.position="fixed";
heart.style.left=Math.random()*100+"vw";
heart.style.top="-50px";
heart.style.fontSize=(20+Math.random()*30)+"px";
heart.style.animation="fall 6s linear";
heart.style.zIndex="9999";
document.body.appendChild(heart);
setTimeout(()=>{
heart.remove();
},6000);
}
setInterval(createHeart,350);

// ------------------------------
// Falling Animation
// ------------------------------
const style=document.createElement("style");
style.innerHTML=`
@keyframes fall{
0%{
transform:translateY(-50px) rotate(0deg);
opacity:1;
}
100%{
transform:translateY(110vh) rotate(360deg);
opacity:0;
}
}
`;
document.head.appendChild(style);

// ------------------------------
// Welcome Message
// ------------------------------

setTimeout(()=>{
console.log("❤️ Happy Birthday My Guriya ❤️");
},5000);

// ------------------------------
// Fireworks Every 8 Seconds
// ------------------------------
setInterval(()=>{
confetti({
particleCount:120,
spread:120,
origin:{
x:Math.random(),
y:Math.random()-0.2
}
});
},8000);

// Blow Candle
document.getElementById("blowBtn").onclick=function(){
let flame=document.getElementById("flame");
flame.style.display="none";
confetti({
particleCount:350,
spread:180,
origin:{y:0.6}
});

setTimeout(()=>{
alert("🎉 Happy Birthday My Guriya ❤️\n\nMay Allah Bless You Always 🤲❤️");
},500);
}

// ❤️ Love Letter
const message=`
Meri Pyari Guriya ❤️
Aaj tumhara janam din hai...
Aur meri dua hai ke Allah tumhari zindagi hamesha khushiyon se bhar de.
Tum meri muskurahat ho...
Meri dua ho...
Meri duniya ho...
Main har roz Allah ka shukar ada karta hoon ke tum meri zindagi mein ho.
In Sha Allah...
Ek din hum dono saath Baitullah ke saamne kharay honge aur Allah ka shukar ada karenge.
Happy Birthday Meri Guriya ❤️
Forever Yours,
❤️ Afnan ❤️
`;
let i=0;
function typeLetter(){
if(i<message.length){
document.getElementById("typing").innerHTML+=message.charAt(i);
i++;
setTimeout(typeLetter,45);
}
}
setTimeout(typeLetter,2500);

// ❤️ Auto Slideshow
const images=[
"WhatsApp Image 2026-07-04 at 10.16.50 AM (1).jpeg",
"WhatsApp Image 2026-07-04 at 10.16.50 AM.jpeg",
"WhatsApp Image 2026-07-04 at 10.16.51 AM (1).jpeg",
"WhatsApp Image 2026-07-04 at 10.16.51 AM.jpeg",
"WhatsApp Image 2026-07-04 at 10.16.52 AM (1).jpeg",
"WhatsApp Image 2026-07-04 at 10.16.52 AM.jpeg",
"WhatsApp Image 2026-07-04 at 10.16.53 AM (1).jpeg",
"WhatsApp Image 2026-07-04 at 10.16.53 AM.jpeg"
];
let index=0;
setInterval(()=>{
index++;
if(index>=images.length){
index=0;
}
document.getElementById("slideImage").src=images[index];
},3000);

// Gift Box
document.getElementById("giftBox").onclick=function(){
document.getElementById("giftMessage").innerHTML=
"❤️ My Biggest Gift Is You, Guriya ❤️";
confetti({
particleCount:500,
spread:200,
origin:{y:0.6}
});
}

// Balloons
function balloon(){
let b=document.createElement("div");
b.innerHTML="🎈";
b.style.position="fixed";
b.style.left=Math.random()*100+"vw";
b.style.bottom="-80px";
b.style.fontSize=(30+Math.random()*40)+"px";
b.style.animation="fly 10s linear";
document.body.appendChild(b);
setTimeout(()=>{
b.remove();
},10000);
}
setInterval(balloon,1200);
const style2=document.createElement("style");
style2.innerHTML=`
@keyframes fly{
0%{
transform:translateY(0);
opacity:1;
}
100%{
transform:translateY(-120vh);
opacity:0;
}
}
`;document.head.appendChild(style2);

// Final Fireworks
setTimeout(()=>{

confetti({

particleCount:800,

spread:360,

origin:{y:0.5}

});

},5000);

// ❤️ Final Surprise

document.getElementById("finalBtn").onclick = function(){

confetti({

particleCount:1000,

spread:360,

origin:{y:0.5}

});

setTimeout(()=>{

alert(`🎉 Happy Birthday My Guriya ❤️

May Allah bless you with happiness,
good health,
success,
and endless love.

Ameen 🤲❤️

Forever Yours,
Afnan ❤️`);

},1000);

}

// 🌹 Rose Petals
function rose(){
let r=document.createElement("div");
r.innerHTML="🌹";
r.style.position="fixed";
r.style.left=Math.random()*100+"vw";
r.style.top="-50px";
r.style.fontSize=(20+Math.random()*20)+"px";
r.style.animation="roseFall 8s linear";
r.style.zIndex="999";
document.body.appendChild(r);
setTimeout(()=>{
r.remove();
},8000);
}
setInterval(rose,700);
const roseStyle=document.createElement("style");
roseStyle.innerHTML=`
@keyframes roseFall{
0%{
transform:translateY(-50px) rotate(0deg);
opacity:1;
}
100%{
transform:translateY(110vh) rotate(360deg);
opacity:0;
}
}
`;

document.head.appendChild(roseStyle);