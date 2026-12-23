const helloBtn = document.getElementById("helloBtn");
const helloMessage = document.getElementById("helloMessage");

helloBtn.addEventListener("click", () => {
    helloMessage.textContent = "Thanks for visiting Sujal's portfolio! Let's build something cool.";
});