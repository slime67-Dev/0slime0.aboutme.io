
// 1. Animated typing effect

const words = ["games", "websites", "tools", "experiences"];

const typedText = document.querySelector("#typedText");

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const word = words[wordIndex];

    typedText.textContent = word.slice(0, charIndex);

    if (!deleting && charIndex < word.length) {
        charIndex++;
        setTimeout(typeEffect, 115);
    } 
    
    else if (deleting && charIndex > 0) {
        charIndex--;
        setTimeout(typeEffect, 55);
    } 
    
    else {
        deleting = !deleting;

        if (!deleting) {
            wordIndex = (wordIndex + 1) % words.length;
        }

        setTimeout(typeEffect, deleting ? 1000 : 250);
    }
}

typeEffect();


// 2. Mobile navigation menu

const menuToggle = document.querySelector("#menuToggle");
const navMenu = document.querySelector("#navMenu");

menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
    );

});


// Close menu after clicking a navigation link

navMenu.querySelectorAll("a").forEach((link) => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// 3. Scroll reveal animations

const revealObserver = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);


// Observe every element with the reveal class

document.querySelectorAll(".reveal").forEach((element) => {

    revealObserver.observe(element);

});


// 4. Automatic copyright year

document.querySelector("#year").textContent =
    new Date().getFullYear();
