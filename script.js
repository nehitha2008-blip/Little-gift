window.onload = function() {

    const loading = document.getElementById("loading");
    const main = document.getElementById("mainContent");

    console.log(loading);
    console.log(main);

    setTimeout(function() {
        loading.style.display = "none";
        main.style.display = "block";
    }, 2000);

};
const button = document.getElementById("openGift");
const gift = document.getElementById("giftBox");

button.addEventListener("click", () => {

const password = prompt("🔒 Enter the secret password");

if(password !== "mandhi"){
    alert("❌ Wrong password 😌🥱");
    return;
}

    button.innerHTML = "Waittt... 😌🥱";

    setTimeout(() => {

        button.innerHTML = "Checking if you're really fantastic fayis... 👀";

        setTimeout(() => {

            gift.style.transform = "scale(0)";
            const music=document.getElementById("music");
if(music){
music.play().catch(()=>{});
}
            gift.style.transition = "0.8s";

            setTimeout(() => {
                showLetter();
            },800);

        },1800);

    },1500);

});

function showLetter(){

const music = document.getElementById("music");
document.getElementById("app").innerHTML = `

<div class="page">

<div class="envelope" id="env">

<div class="flap"></div>

<div class="paper">

<h2>💌 To My Fav Vedakk, Pachumwon 🌷</h2>

<div class="letter">
    <p id="typing"></p>
</div>

<button onclick="showMemory()">📸 Continue</button>

</div>

</div>

</div>

`;
document.body.appendChild(music);
music.play().catch(()=>{});
setTimeout(()=>{
document.getElementById("env").classList.add("open");
},500);
const text = `To My Favourite dhejjal chekkan, Pachumwon 🌷

You are such a good guy that I see in my entire life.

Daa sherikum iyyoru nalla chekkan aahnda anne sughipikan parayalla sathyam paranjathan...

Pinne sughaleee ushaar allee... Nthelum prshnm varumbo innod prnja mathi njn paatt paadi thera 😆🌷

Pinne ank nthelum prshnm indenki ath innod parayan patanenki paranjooo. Ik samadhanipikan ariyullenkilum njn athoke irinn kelkum okkyyhh.

Pinne njn sherikum annet ithrem company aavumnn theere vicharichit thanne illa.

Ipo sherikum nte life il iyy ik oru fav person aahn.. Nte life il ink aghne korach aalkar ollo athil iyy ind. 💌

Pinneii njmk oreesam mandhi kayikan poyalooh😌🥱

Ith nthina ank ayakan polum ik areela pakshe ntho oru manasil sughan ighane oke ayakumbo.

pinne oru karyam ik ipo nthum thorann parayan patana aal iyyaan nthavo njn sadharana ighane oralk continuos aayi msg ayake ellathum paraye cheyyar illa pakshe annod ntho njn oke parayinind😭

Assalamu Alaikum🧕🏾🫶🏾

Epalum happy aayit irik. ❤️

Iyy ullil full edengher aayi nadakem...

Porth happy aayi nadakanille ipo...

Athe pole thanne epalum nadak...

Pakshe full ullil kond nadanna iyy vadi aavumta chekkaah. 🫂

Allah always protect you.

College life super aavatte.

Hostel life adipoli aavatte.

Njn ennum dua cheyum. 🤲
`;

let i = 0;

const typing = document.getElementById("typing");

const timer = setInterval(() => {

    if(i >= text.length){
        clearInterval(timer);
        return;
    }

    typing.textContent += text[i];
    i++;

},25);

}

function showMemory(){

document.getElementById("app").innerHTML = `

<div class="page">

<h2>📸 Memory</h2>

<img src="photo1.jpg" class="photo">

<p style="margin-top:20px;">
One photo... but a lot of memories. 🌷
</p>

<button onclick="showAI()">

😂 Next

</button>

</div>

`;

}

function showAI(){

document.getElementById("app").innerHTML = `

<div class="page">

<h2>😂 ChatGPT Magic</h2>

<img src="photo2.jpg" class="photo">

<p style="margin-top:20px;">

Njmle kore photo illond ink confusion aayi ivade eth photo kodkumnn... 🤦😂

Athond njn ChatGPT ne kond onn indakipichatha. 😌🥱😂

Nokki pedikkalle... ith original alla! 🤣💖

</p>

<button onclick="showFinal()">

🌙 Final Surprise

</button>

</div>

`;

}

function showFinal(){

confetti();

document.getElementById("app").innerHTML = `

<div class="page">

<h2>🌙 One Last Thing...</h2>

<p>

Epalum happy aayit irik... ❤️

Njn ennum dua cheyum.

Allah always protect you.

</p>

<h1>💖</h1>

<h3>💌 Gift Successfully Delivered To Pachumwon 💌</h3>
<p style="font-size:18px;">
✨ Thanks for opening this little gift. It is my first coding,i made my first website for yoouhh 😁😌🌷
</p>

<p>

🌙 The End.... 😌🥱💌

</p>

<p style="margin-top:25px;font-size:15px;">

<br><br>

<hr style="margin-top:30px; width:70%;">

<p style="font-size:18px;">
ith verthe indakiyath aahnta 😂
</p>

<p style="font-size:16px; color:#ff5c93;">
By Granddaughter of Bombay Kader 🌷<br>
& Daughter of Navas 😌🥱
</p>

</div>

`;

}setInterval(() => {

const heart = document.createElement("div");

heart.className = "heart";

const emojis = ["💖","🌸","🌷","✨","🩷"];

heart.innerHTML =
emojis[Math.floor(Math.random()*emojis.length)];

heart.style.left = Math.random()*100 + "vw";

heart.style.animationDuration = (Math.random()*3+4)+"s";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},7000);

},600);
function confetti(){

for(let i=0;i<80;i++){

const c=document.createElement("div");

c.className="confetti";

c.style.left=Math.random()*100+"vw";

c.style.animationDelay=Math.random()*2+"s";

document.body.appendChild(c);

setTimeout(()=>{
c.remove();
},5000);

}

}