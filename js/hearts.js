const heartsContainer = document.querySelector(".hearts");

function crearCorazones() {
    for (let i = 0; i < 25; i++) {
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML = "💖";

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (4 + Math.random() * 4) + "s";
        heart.style.animationDelay = Math.random() * 5 + "s";
        heart.style.fontSize = (15 + Math.random() * 25) + "px";

        heartsContainer.appendChild(heart);
    }
}

window.onload = crearCorazones;

