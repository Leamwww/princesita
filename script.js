// TYPEWRITER TEXT
const text = "Hola, mi princesa bella, Hice esto para tí 💖";
let i = 0;
function typeWriter() {
  if (i < text.length) {
    document.getElementById("typewriter").innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 80);
  }
}
typeWriter();


// Floating Hearts
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 10 + "px";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}
setInterval(createHeart, 400);


// NO BUTTON ESCAPE
const noBtn = document.getElementById("noBtn");
noBtn.addEventListener("mouseover", () => {
  noBtn.style.position = "absolute";
  noBtn.style.left = Math.random() * 80 + "%";
  noBtn.style.top = Math.random() * 80 + "%";
});


// YES BUTTON
const yesBtn = document.getElementById("yesBtn");
const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

yesBtn.addEventListener("click", () => {
  document.getElementById("yesMessage").style.display = "flex";

  canvas.style.display = "block";
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  sendWebhook("💘 SHE SAID YES 💘");

  fireworks();
});


// DISCORD WEBHOOK
function sendWebhook(message) {
  fetch("YOUR_DISCORD_WEBHOOK_URL", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content: message })
  });
}


// FIREWORKS
function fireworks() {
  let particles = [];

  function createFirework() {
    for (let i = 0; i < 200; i++) {
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        angle: Math.random() * Math.PI * 2,
        speed: Math.random() * 6 + 2,
        life: 100
      });
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p, index) => {
      p.x += Math.cos(p.angle) * p.speed;
      p.y += Math.sin(p.angle) * p.speed;
      p.life--;

      ctx.fillStyle = "white";
      ctx.fillRect(p.x, p.y, 2, 2);

      if (p.life <= 0) particles.splice(index, 1);
    });

    requestAnimationFrame(animate);
  }

  createFirework();
  animate();
}

function createHearts() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "floating-heart";
    heart.innerHTML = ["❤️","💖","💘","💕","💞"][Math.floor(Math.random()*5)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (16 + Math.random()*20) + "px";
    heart.style.animationDuration = (4 + Math.random()*3) + "s";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 7000);
  }, 300);
}

createHearts();

yesBtn.addEventListener("click", function() {
  const music = document.getElementById("bgMusic");
  music.play();
});

