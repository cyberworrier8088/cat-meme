const text = document.getElementById("text-random");
const sound = document.getElementById("clickSound");

text.addEventListener("click", () => {
    const maxX = window.innerWidth - text.offsetWidth;
    const maxY = window.innerHeight - text.offsetHeight;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    text.style.left = x + "px";
    text.style.top = y + "px";
});



document.addEventListener("click", () => {
    document.getElementById("bgmusic").play();

}, { once: true });