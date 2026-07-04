// elementi
const startBtn = document.getElementById("startBtn");
const nextBtn = document.getElementById("nextBtn");

const intro = document.getElementById("intro");
const message = document.getElementById("message");
const question = document.getElementById("question");
const final = document.getElementById("final");

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

// 👉 Step 1 → Intro -> Messaggio
startBtn.addEventListener("click", () => {
  intro.classList.add("hidden");
  message.classList.remove("hidden");
});

// 👉 Step 2 → Messaggio -> Domanda
nextBtn.addEventListener("click", () => {
  message.classList.add("hidden");
  question.classList.remove("hidden");
});

// 👉 SÌ → finale
yesBtn.addEventListener("click", () => {
  question.classList.add("hidden");
  final.classList.remove("hidden");

  // piccolo effetto cuori
  createHearts();
});

// 👉 NO che scappa 😂
function moveNoButton() {
  const x = Math.random() * (window.innerWidth - 100);
  const y = Math.random() * (window.innerHeight - 100);

  noBtn.style.position = "absolute";
  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
}

// mouse (PC)
noBtn.addEventListener("mouseenter", moveNoButton);
noBtn.addEventListener("mouseover", moveNoButton);

// touch (telefono / tablet)
noBtn.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moveNoButton();
});

// extra sicurezza: anche click
noBtn.addEventListener("click", moveNoButton);
// 💖 effetto cuori
function createHearts() {
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement("div");
    heart.innerHTML = "❤️";
    heart.style.position = "absolute";
    heart.style.left = Math.random() * window.innerWidth + "px";
    heart.style.top = window.innerHeight + "px";
    heart.style.fontSize = Math.random() * 20 + 10 + "px";
    heart.style.animation = "floatUp 3s linear forwards";

    document.body.appendChild(heart);

    setTimeout(() => {
      heart.remove();
    }, 3000);
  }
}