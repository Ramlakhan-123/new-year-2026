// Countdown + reveal
let count = 3;
const countdown = document.getElementById("countdown");
const wish = document.getElementById("wish");
const wishText = document.getElementById("wish-text");
const shayariSpan = document.getElementById("shayari");

// Shayari array (English \n Hindi SAME as yours)
const shayaris = [
  "🎉 Wishing you a very Happy New Year 2026! ✨\n🎊 आपको नववर्ष 2026 की हार्दिक शुभकामनाएं! 🌟",
  "💖 May this year bring you endless joy and happiness! 🌸\n💖 यह साल आपके लिए असीम खुशियाँ और आनंद लेकर आए! 🌸",
  "🌈 May every day be filled with new opportunities and smiles! 🎊\n🌈 हर दिन नए अवसरों और मुस्कानों से भरा हो! 🎊",
  "😄 Wishing you good health and a life full of happiness! 🌟\n😄 आप हमेशा स्वस्थ और खुश रहें! 🌸",
  "🌟 May all your dreams come true and you stay positive! ✨\n🌟 आपके सभी सपने पूरे हों और आप सकारात्मक रहें! ✨",
  "🎇 Cheers to new beginnings and a hopeful year! 🌠\n🎇 नई शुरुआत और उम्मीदों से भरा साल आए! 🌠"
];

// Countdown timer
const timer = setInterval(() => {
  count--;
  if (count === 0) {
    clearInterval(timer);
    countdown.style.display = "none";
    wish.classList.remove("hidden");
    typeEffect("🎉 Happy New Year 2026 🎉");
    startConfetti();
    startShayari();
  } else {
    countdown.textContent = count;
  }
}, 1000);

// Auto typing effect
function typeEffect(text, i = 0) {
  if (i < text.length) {
    wishText.innerHTML += text.charAt(i);
    setTimeout(() => typeEffect(text, i + 1), 100);
  }
}

// ✨ Shayari renderer (ENGLISH on top, HINDI below)
let shayariIndex = 0;

function startShayari() {
  renderShayari(shayaris[shayariIndex]);

  setInterval(() => {
    shayariIndex = (shayariIndex + 1) % shayaris.length;
    renderShayari(shayaris[shayariIndex]);
  }, 6000);
}

function renderShayari(text) {
  const parts = text.split("\n");

  shayariSpan.innerHTML = `
    <div style="font-size:22px; font-weight:800; color:#ffffff; margin-bottom:6px; text-shadow:0 0 12px rgba(255,255,255,0.7);">
      ${parts[0]}
    </div>
    <div style="font-size:20px; font-weight:900; color:#ffd700; text-shadow:0 0 15px rgba(255,215,0,0.9);">
      ${parts[1]}
    </div>
  `;
}

// Confetti
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function startConfetti() {
  for (let i = 0; i < 200; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 6 + 2,
      d: Math.random() * 10,
      color: `hsl(${Math.random() * 360},100%,50%)`
    });
  }
  animate();
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    ctx.beginPath();
    ctx.fillStyle = p.color;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
    p.y += p.d / 2;
    if (p.y > canvas.height) p.y = 0;
  });
  requestAnimationFrame(animate);
}

// Click fireworks
canvas.addEventListener("click", () => {
  for (let i = 0; i < 100; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height / 2,
      r: Math.random() * 6 + 2,
      d: Math.random() * 10,
      color: `hsl(${Math.random() * 360},100%,50%)`
    });
  }
});

// Mouse Parallax for Floating Photos
document.addEventListener("mousemove", e => {
  const photos = document.querySelectorAll(".float-photo");
  photos.forEach((photo, i) => {
    const speed = (i + 1) * 0.01;
    const offsetX = (e.clientX - window.innerWidth / 2) * speed;
    const offsetY = (e.clientY - window.innerHeight / 2) * speed;
    photo.style.transform = `translate(${offsetX}px, ${offsetY}px) rotate(${offsetX + offsetY}deg)`;
  });
});
