/* 🎬 intro */
setTimeout(() => {
    const intro = document.getElementById("intro");
    if (intro) intro.remove();
}, 3000);

/* ⏳ countdown */
const target = new Date("2026-11-27 12:00:00").getTime();

function update(){
    const now = new Date().getTime();
    const diff = target - now;

    document.getElementById("days").innerText =
        Math.floor(diff/(1000*60*60*24));

    document.getElementById("hours").innerText =
        Math.floor(diff/(1000*60*60)%24);

    document.getElementById("minutes").innerText =
        Math.floor(diff/(1000*60)%60);

    document.getElementById("seconds").innerText =
        Math.floor(diff/1000%60);
}

setInterval(update,1000);
update();

/* 📍 scroll */
function scrollToSection(id){
    document.getElementById(id).scrollIntoView({
        behavior:"smooth"
    });
}
/* 🎬 PARALLAX خفيف جداً (موبايل آمن) */
window.addEventListener("scroll", () => {

const hero = document.querySelector(".hero");

if(!hero) return;

let offset = window.scrollY * 0.2;

hero.style.backgroundPosition = `center calc(50% + ${offset}px)`;

});

function startExperience(){

    /* 🔊 تشغيل الصوت */
    const audio = document.getElementById("bgMusic");

    if(audio){
        audio.volume = 0;

        audio.play().then(() => {

            let v = 0;

            let fade = setInterval(() => {
                if(v < 0.5){
                    v += 0.02;
                    audio.volume = v;
                } else {
                    clearInterval(fade);
                }
            }, 80);

        });
    }

    /* 📍 انتقال ناعم للعد التنازلي */
    document.getElementById("countdown")
    .scrollIntoView({behavior:"smooth"});
}
function startExperience(){

    const target = document.getElementById("countdown");

    if(target){
        target.scrollIntoView({
            behavior:"smooth",
            block:"start"
        });
    }

}