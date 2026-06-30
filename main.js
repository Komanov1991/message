const img = document.querySelector(".window");

let currentX = 0;
let currentY = 0;
let targetX = 0;
let targetY = 0;

addEventListener("pointermove", (e) => {
  targetX = (e.clientX / innerWidth - 0.5) * 30;
  targetY = (e.clientY / innerHeight - 0.5) * 30;
});

function animate() {
  currentX += (targetX - currentX) * 0.08;
  currentY += (targetY - currentY) * 0.08;

  img.style.transform = `
    perspective(800px)
    rotateY(${currentX}deg)
    rotateX(${-currentY}deg)
  `;

  requestAnimationFrame(animate);
}

animate();

document.addEventListener("click", (e) => {
  let ripple = document.createElement("div");
  ripple.classList.add("ripple");

  ripple.style.left = e.clientX + "px";
  ripple.style.top = e.clientY + "px";

  document.body.appendChild(ripple);

  ripple.addEventListener("animationend", () => {
    ripple.remove();
  });
});

// Canvas
const canvas = document.getElementById("water");
const ctx = canvas.getContext("2d");

const page = document.querySelector("#wraper");

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
}
resize();

addEventListener("resize", resize);

let dragging = false;
let progress = 0;

const touch = {
  startY: 0,
  y: 0,
};

addEventListener("pointerdown", (e) => {
  // chỉ bắt đầu ở 80px cuối màn hình
  if (e.clientY < innerHeight - 80) return;

  dragging = true;

  touch.startY = e.clientY;
});

addEventListener("pointermove", (e) => {
  if (!dragging) return;

  let d = touch.startY - e.clientY;

  progress = Math.max(0, Math.min(1, d / innerHeight));
});

addEventListener("pointerup", () => {
  dragging = false;
});

function draw() {
  requestAnimationFrame(draw);

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (progress <= 0.001) return;

  // blur nội dung
  page.style.filter = `blur(${progress * 14}px)`;

  const waveY = innerHeight - progress * innerHeight;

  ctx.beginPath();

  ctx.moveTo(0, innerHeight);

  for (let x = 0; x <= innerWidth; x += 8) {
    const noise =
      Math.sin(x * 0.02 + performance.now() * 0.003) * 18 +
      Math.sin(x * 0.01 + performance.now() * 0.001) * 12;

    ctx.lineTo(x, waveY + noise);
  }

  ctx.lineTo(innerWidth, innerHeight);

  ctx.closePath();

  const g = ctx.createLinearGradient(0, waveY, 0, innerHeight);

  g.addColorStop(0, "rgba(255,182,193,0.75)");
  g.addColorStop(0.5, "rgba(255,105,180,0.45)");
  g.addColorStop(1, "rgba(255,20,147,0.20)");

  ctx.fillStyle = g;

  ctx.shadowBlur = 35;
  ctx.shadowColor = "#ff9dff";

  ctx.fill();

  if (!dragging) {
    progress *= 0.9;

    if (progress < 0.001) {
      progress = 0;
      page.style.filter = "none";
    }
  }

  if (progress > 0.8) {
    location.href = "index2.html";
  }
}

draw();
