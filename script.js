// ===============================
// NAVBAR SCROLL
// ===============================

const navbar = document.querySelector("nav");

window.addEventListener("scroll", () => {

    if(window.scrollY > 50){

        navbar.style.background = "rgba(20,20,40,.85)";
        navbar.style.boxShadow = "0 10px 30px rgba(0,255,255,.3)";
        navbar.style.backdropFilter = "blur(20px)";

    }else{

        navbar.style.background = "rgba(255,255,255,.08)";
        navbar.style.boxShadow = "none";

    }

});

// ===============================
// SCROLL ANIMATION
// ===============================

const reveal = document.querySelectorAll(".container,.hero");

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0)";

        }

    });

},{threshold:0.2});

reveal.forEach(item=>{

    item.style.opacity="0";
    item.style.transform="translateY(60px)";
    item.style.transition="1s";

    observer.observe(item);

});

// ===============================
// TYPING EFFECT
// ===============================

const span = document.querySelector(".hero-left h1 span");

const text = span.innerText;

span.innerHTML="";

let i=0;

function typing(){

    if(i < text.length){

        span.innerHTML += text.charAt(i);

        i++;

        setTimeout(typing,120);

    }

}

typing();

// ===============================
// PROFILE 3D EFFECT
// ===============================

const card = document.querySelector(".profile-card");

card.addEventListener("mousemove",(e)=>{

    const rect = card.getBoundingClientRect();

    const x = e.clientX - rect.left;

    const y = e.clientY - rect.top;

    const rotateY = (x-rect.width/2)/18;

    const rotateX = -(y-rect.height/2)/18;

    card.style.transform=
    `perspective(1000px)
    rotateX(${rotateX}deg)
    rotateY(${rotateY}deg)
    scale(1.05)`;

});

card.addEventListener("mouseleave",()=>{

    card.style.transform=
    "perspective(1000px) rotateX(0) rotateY(0) scale(1)";

});

// ===============================
// FLOATING PARTICLES
// ===============================

for(let i=0;i<30;i++){

    const particle=document.createElement("div");

    particle.className="particle";

    particle.style.left=Math.random()*100+"vw";

    particle.style.top=Math.random()*100+"vh";

    particle.style.animationDuration=
    (6+Math.random()*8)+"s";

    particle.style.animationDelay=
    Math.random()*5+"s";

    document.body.appendChild(particle);

}

// ===============================
// PARALLAX BACKGROUND
// ===============================

window.addEventListener("mousemove",(e)=>{

    const x=e.clientX/window.innerWidth;

    const y=e.clientY/window.innerHeight;

    document.querySelector(".background").style.transform=
    `translate(${x*20}px,${y*20}px)`;

});

// ===============================
// SMOOTH BUTTON EFFECT
// ===============================

document.querySelectorAll("a").forEach(link=>{

    link.addEventListener("mouseenter",()=>{

        link.style.transform="scale(1.05)";

    });

    link.addEventListener("mouseleave",()=>{

        link.style.transform="scale(1)";

    });

});

// ===============================
// DIGITAL CLOCK
// ===============================

const clock=document.createElement("div");

clock.id="clock";

clock.style.position="fixed";
clock.style.right="20px";
clock.style.bottom="20px";
clock.style.padding="12px 20px";
clock.style.background="rgba(255,255,255,.15)";
clock.style.backdropFilter="blur(20px)";
clock.style.borderRadius="15px";
clock.style.color="white";
clock.style.fontWeight="bold";
clock.style.boxShadow="0 0 20px cyan";

document.body.appendChild(clock);

setInterval(()=>{

    const now=new Date();

    clock.innerHTML=now.toLocaleTimeString("id-ID");

},1000);