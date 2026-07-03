// Fade in page

window.addEventListener("load", () => {
    document.body.style.opacity = "1";
});

document.body.style.opacity = "0";
document.body.style.transition = "1s";

// ================= Search Animation =================

const search = document.getElementById("search");

search.addEventListener("focus", () => {
    search.placeholder = "🍕 Search restaurants, cuisines or dishes...";
});

search.addEventListener("blur", () => {
    search.placeholder = "Search for restaurant, cuisine or a dish";
});

// ================= Navbar Hover =================

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

    link.addEventListener("mouseenter", () => {
        link.style.transform = "translateY(-3px)";
    });

    link.addEventListener("mouseleave", () => {
        link.style.transform = "translateY(0)";
    });

});

// ================= Typing Placeholder =================

const words = [
    "Search for Biryani...",
    "Search for Pizza...",
    "Search for Burger...",
    "Search for Chinese...",
    "Search for Momos...",
    "Search for Paneer Tikka..."
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect(){

    const current = words[wordIndex];

    if(!deleting){

        search.setAttribute(
            "placeholder",
            current.substring(0,charIndex++)
        );

        if(charIndex > current.length){

            deleting = true;

            setTimeout(typeEffect,1500);

            return;
        }

    }

    else{

        search.setAttribute(
            "placeholder",
            current.substring(0,charIndex--)
        );

        if(charIndex < 0){

            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }

    }

    setTimeout(typeEffect, deleting ? 40 : 80);
}

typeEffect();

// ================= Scroll Effect =================

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if(window.scrollY > 20){

        header.style.background = "rgba(212,24,43,0.95)";
        header.style.backdropFilter = "blur(10px)";
        header.style.position = "fixed";
        header.style.transition = ".4s";

    }

    else{

        header.style.background = "transparent";
    }

});

// ================= Logo Hover Animation =================

const logo = document.querySelector(".logo img");

logo.addEventListener("mouseenter", () => {

    logo.style.transform = "rotate(-8deg) scale(1.08)";
    logo.style.transition = ".4s";

});

logo.addEventListener("mouseleave", () => {

    logo.style.transform = "rotate(0deg) scale(1)";

});

// ================= Search Box Glow =================

setInterval(() => {

    search.animate([
        {
            boxShadow:"0 0 15px rgba(255,255,255,.2)"
        },
        {
            boxShadow:"0 0 30px rgba(255,0,0,.45)"
        },
        {
            boxShadow:"0 0 15px rgba(255,255,255,.2)"
        }

    ],{
        duration:2500
    });

},2600);