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

document.getElementById("intro").addEventListener("animationend", () => {
  document.getElementById("intro").remove();
});

const cards = [...document.querySelectorAll(".card")];

let current = 2;

function update() {
  cards.forEach((card, index) => {
    let offset = index - current;

    card.style.pointerEvents = "none";

    if (offset === 0) {
      card.style.transform = `
            translate(-50%,-50%)
            translateX(0px)
            scale(1)
            rotateY(0deg)
            `;

      card.style.zIndex = 100;
      card.style.opacity = 1;
    } else if (offset === -1) {
      card.style.transform = `
            translate(-50%,-50%)
            translateX(-150px)
            scale(.88)
            rotateY(18deg)
            `;

      card.style.zIndex = 90;
      card.style.opacity = 0.85;
      card.style.pointerEvents = "auto";
    } else if (offset === 1) {
      card.style.transform = `
            translate(-50%,-50%)
            translateX(150px)
            scale(.88)
            rotateY(-18deg)
            `;

      card.style.zIndex = 90;
      card.style.opacity = 0.85;
      card.style.pointerEvents = "auto";
    } else if (offset === -2) {
      card.style.transform = `
            translate(-50%,-50%)
            translateX(-260px)
            scale(.74)
            `;

      card.style.opacity = 0.45;
      card.style.zIndex = 80;
    } else if (offset === 2) {
      card.style.transform = `
            translate(-50%,-50%)
            translateX(260px)
            scale(.74)
            `;

      card.style.opacity = 0.45;
      card.style.zIndex = 80;
    } else {
      card.style.transform = `
            translate(-50%,-50%)
            scale(.5)
            `;

      card.style.opacity = 0;
      card.style.zIndex = 1;
    }
  });
}

update();

cards.forEach((card, index) => {
  card.onclick = () => {
    if (index === current - 1) {
      current--;
      update();
    }

    if (index === current + 1) {
      current++;
      update();
    }
  };
});

const carousel = document.getElementById("carousel");

let startX = 0;

carousel.addEventListener("touchstart", (e) => {
  startX = e.touches[0].clientX;
});

carousel.addEventListener("touchend", (e) => {
  let endX = e.changedTouches[0].clientX;
  let diff = endX - startX;

  if (Math.abs(diff) < 40) return;

  if (diff < 0 && current < cards.length - 1) {
    current++;
  }

  if (diff > 0 && current > 0) {
    current--;
  }

  update();
});
