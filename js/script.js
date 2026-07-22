/*=========================================
    MOBILE MENU
=========================================*/

const menu = document.querySelector(".menu");
const navbar = document.querySelector(".navbar");

menu.addEventListener("click", () => {

    navbar.classList.toggle("active");

    menu.innerHTML = navbar.classList.contains("active")
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';

});

/*=========================================
    CLOSE MENU WHEN CLICKING A LINK
=========================================*/

document.querySelectorAll(".navbar a").forEach(link => {

    link.addEventListener("click", () => {

        navbar.classList.remove("active");

        menu.innerHTML =
            '<i class="fa-solid fa-bars"></i>';

    });

});

/*=========================================
    STICKY HEADER
=========================================*/

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if(window.scrollY > 80){

        header.style.background =
            "rgba(8,10,15,.98)";

        header.style.boxShadow =
            "0 10px 30px rgba(0,0,0,.35)";

    }
    else{

        header.style.background =
            "rgba(10,12,18,.92)";

        header.style.boxShadow = "none";

    }

});

/*=========================================
    SCROLL REVEAL
=========================================*/

const reveals = document.querySelectorAll(
    ".card, .project-card, .skill-card, .timeline-item, .section-title"
);

function revealOnScroll(){

    const windowHeight = window.innerHeight;

    reveals.forEach(item => {

        const top = item.getBoundingClientRect().top;

        if(top < windowHeight - 120){

            item.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

/*=========================================
    ACTIVE NAVIGATION
=========================================*/

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const top = section.offsetTop - 150;

        if(window.scrollY >= top){

            current = section.id;

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});

/*=========================================
    SMOOTH BUTTON EFFECT
=========================================*/

document.querySelectorAll(".btn").forEach(button=>{

    button.addEventListener("mouseenter",()=>{

        button.style.transform="translateY(-4px)";

    });

    button.addEventListener("mouseleave",()=>{

        button.style.transform="translateY(0)";

    });

});

/*=========================================
    COUNTER ANIMATION
=========================================*/

const counters =
document.querySelectorAll(".card h2");

let started = false;

function startCounter(){

    if(started) return;

    const trigger =
        document.querySelector(".stats");

    if(!trigger) return;

    const triggerTop =
        trigger.getBoundingClientRect().top;

    if(triggerTop < window.innerHeight){

        started = true;

        counters.forEach(counter=>{

            const target =
            parseInt(counter.innerText);

            let count = 0;

            const speed = target / 60;

            const update = ()=>{

                count += speed;

                if(count < target){

                    counter.innerText =
                    Math.floor(count);

                    requestAnimationFrame(update);

                }else{

                    counter.innerText =
                    target + "+";

                }

            }

            update();

        });

    }

}

window.addEventListener("scroll",startCounter);

/*=========================================
    PARALLAX HERO
=========================================*/

window.addEventListener("scroll",()=>{

    const hero =
        document.querySelector(".hero");

    hero.style.backgroundPositionY =
        window.scrollY * 0.4 + "px";

});

/*=========================================
    SCROLL TO TOP BUTTON
=========================================*/

const topButton =
document.createElement("button");

topButton.innerHTML =
'<i class="fa-solid fa-arrow-up"></i>';

topButton.className =
"scroll-top";

document.body.appendChild(topButton);

window.addEventListener("scroll",()=>{

    if(window.scrollY>500){

        topButton.classList.add("show");

    }
    else{

        topButton.classList.remove("show");

    }

});

topButton.onclick=()=>{

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

/*=========================================
    LOADING ANIMATION
=========================================*/

window.addEventListener("load",()=>{

    document.body.classList.add("loaded");

});

/*=========================================
    PROJECT CARD EFFECT
=========================================*/

document.querySelectorAll(".project-card")
.forEach(card=>{

    card.addEventListener("mousemove",(e)=>{

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;

        const y = e.clientY - rect.top;

        card.style.setProperty("--x",x+"px");

        card.style.setProperty("--y",y+"px");

    });

});

/*=========================================
    END
=========================================*/