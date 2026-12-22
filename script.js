
// 💜 Forever With Bby

// 1. Background Music
const music = document.getElementById("loveMusic");
const musicBtn = document.getElementById("musicBtn");

musicBtn.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicBtn.innerHTML = "⏸ Pause Music";
    } catch (error) {
      alert("Please check your music file!");
    }
  } else {
    music.pause();
    musicBtn.innerHTML = "🎵 Play Music";
  }
});

// 2. Floating Hearts Animation
const heartsContainer = document.getElementById("hearts");

function createHeart() {
  const heart = document.createElement("div");

  heart.className = "heart";

  const heartSymbols = ["💜", "💗", "💕", "💖", "✨"];
  heart.innerHTML =
    heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (15 + Math.random() * 20) + "px";
  heart.style.animationDuration = (5 + Math.random() * 4) + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 9000);
}

setInterval(createHeart, 650);

// 3. Special Surprise Button
const surpriseBtn = document.getElementById("surpriseBtn");
const surpriseMessage = document.getElementById("surpriseMessage");

surpriseBtn.addEventListener("click", () => {
  surpriseMessage.style.display = "block";
  surpriseMessage.innerHTML = "I Love You Bby ❤️<br>Forever & Always 💜";

  surpriseBtn.innerHTML = "You Are My World 💗";

  // Heart celebration
  for (let i = 0; i < 40; i++) {
    setTimeout(createHeart, i * 80);
  }
});

// 4. Countdown Timer
// February 14, 2027 - local time
const targetDate = new Date(2027, 1, 14, 0, 0, 0).getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = targetDate - now;

  if (distance <= 0) {
    document.getElementById("timer").innerHTML =
      "<h2>Our Special Day Is Here! 💗</h2>";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor(
    (distance / (1000 * 60 * 60)) % 24
  );
  const minutes = Math.floor(
    (distance / (1000 * 60)) % 60
  );
  const seconds = Math.floor(
    (distance / 1000) % 60
  );

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = hours;
  document.getElementById("minutes").textContent = minutes;
  document.getElementById("seconds").textContent = seconds;
}

updateCountdown();
setInterval(updateCountdown, 1000);

const giftScreen = document.getElementById("giftScreen");
const giftBox = document.getElementById("giftBox");
const giftMessage = document.getElementById("giftMessage");

giftBox.addEventListener("click", () => {
  if (giftScreen.classList.contains("opened")) return;

  giftScreen.classList.add("opened");
  giftMessage.style.display = "block";

  for (let i = 0; i < 35; i++) {
    setTimeout(createHeart, i * 100);
  }

  setTimeout(() => {
    giftScreen.classList.add("hide");

    setTimeout(() => {
      giftScreen.style.display = "none";
    }, 1000);

  }, 2500);
});

const envelope = document.getElementById("envelope");
const fullLetter = document.getElementById("fullLetter");

envelope.addEventListener("click", () => {
  if (envelope.classList.contains("open")) return;

  envelope.classList.add("open");

  setTimeout(() => {
    fullLetter.style.display = "block";
    fullLetter.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

    for (let i = 0; i < 20; i++) {
      setTimeout(createHeart, i * 120);
    }
  }, 1000);
});

/* PHOTO GALLERY LIGHTBOX */

const galleryImages = document.querySelectorAll(".gallery-grid img");
const lightbox = document.getElementById("lightbox");
const lightboxImage = document.getElementById("lightboxImage");
const closeLightbox = document.getElementById("lightboxClose");
const prevPhoto = document.getElementById("lightboxPrev");
const nextPhoto = document.getElementById("lightboxNext");
const photoCounter = document.getElementById("photoCounter");

let currentPhoto = 0;

function showPhoto(index) {
  currentPhoto = (index + galleryImages.length) % galleryImages.length;

  lightboxImage.src = galleryImages[currentPhoto].src;
  photoCounter.textContent =
    `${currentPhoto + 1} / ${galleryImages.length}`;
}

galleryImages.forEach((photo, index) => {
  photo.style.cursor = "pointer";

  photo.addEventListener("click", () => {
    lightbox.classList.add("active");
    showPhoto(index);
  });
});

closeLightbox.addEventListener("click", () => {
  lightbox.classList.remove("active");
});

nextPhoto.addEventListener("click", () => {
  showPhoto(currentPhoto + 1);
});

prevPhoto.addEventListener("click", () => {
  showPhoto(currentPhoto - 1);
});

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.classList.remove("active");
  }
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("active")) return;

  if (event.key === "Escape") {
    lightbox.classList.remove("active");
  }

  if (event.key === "ArrowRight") {
    showPhoto(currentPhoto + 1);
  }

  if (event.key === "ArrowLeft") {
    showPhoto(currentPhoto - 1);
  }
});

// FIX LOADING SCREEN
window.addEventListener("load", function () {
  const screen = document.getElementById("loadingScreen");

  setTimeout(function () {
    if (screen) {
      screen.style.display = "none";
    }
  }, 2000);
});
// FLOATING GOLDEN HEARTS
setInterval(() => {
  const heart = document.createElement("div");

  heart.className = "floating-heart";
  heart.innerHTML = "♥";
  heart.style.left = Math.random() * 100 + "vw";

  document.body.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 5000);

}, 900);


// GOLDEN MOUSE SPARKLES
document.addEventListener("mousemove", function(e) {

  const sparkle = document.createElement("span");

  sparkle.innerHTML = "✦";
  sparkle.style.position = "fixed";
  sparkle.style.left = e.clientX + "px";
  sparkle.style.top = e.clientY + "px";
  sparkle.style.color = "#FFD700";
  sparkle.style.fontSize = "20px";
  sparkle.style.pointerEvents = "none";
  sparkle.style.zIndex = "999999";
  sparkle.style.textShadow = "0 0 10px gold";

  document.body.appendChild(sparkle);

  setTimeout(function() {
    sparkle.remove();
  }, 700);

});