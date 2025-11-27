const dogMessages = [
  "🎆 WOOF! Ini kembang api buat kamu!!",
  "🎄 Hari ini harus bahagia ya!",
  "🐶 Klik hidungku lagi kalau mau hoki!",
  "💸 Semoga saldo kamu ikut meledak rezekinya!",
  "✨ Makasih udah buka surat spesial ini ❤️"
];

let currentIndex = 0;

const popup = document.getElementById("popup-dog");
const btnSurat = document.getElementById("btn-surat");
const noseBtn = document.getElementById("nose-btn");
const textBox = document.getElementById("dog-text");
const closeBtn = document.getElementById("close-popup");
const bgMusic = document.getElementById("bg-music");

const teaserCard = document.getElementById("teaser-card");
const teaserClick = document.getElementById("teaser-click");
const dogCard = document.getElementById("dog-card");
const fireworksLayer = document.getElementById("fireworks-layer");

// buka popup → tahap teaser dulu
btnSurat.addEventListener("click", () => {
  popup.classList.remove("hidden");
  teaserCard.classList.remove("hidden");
  dogCard.classList.add("hidden");
  fireworksLayer.classList.add("hidden");

  if (bgMusic) {
    bgMusic.currentTime = 0;
    bgMusic.play().catch(() => {});
  }
});

// klik teaser → munculkan anjing + kembang api
teaserClick.addEventListener("click", () => {
  teaserCard.classList.add("hidden");
  dogCard.classList.remove("hidden");
  fireworksLayer.classList.remove("hidden");

  currentIndex = 0;
  textBox.innerHTML = dogMessages[currentIndex];
});

// klik hidung → teks berikutnya
noseBtn.addEventListener("click", () => {
  currentIndex++;
  if (currentIndex >= dogMessages.length) currentIndex = 0;
  textBox.innerHTML = dogMessages[currentIndex];
});

// tutup popup
closeBtn.addEventListener("click", () => {
  popup.classList.add("hidden");
  if (bgMusic) bgMusic.pause();
});

// klik area gelap luar kartu → tutup
popup.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.classList.add("hidden");
    if (bgMusic) bgMusic.pause();
  }
});
