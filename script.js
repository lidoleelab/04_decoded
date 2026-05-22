const voidLayer = document.getElementById("void-layer");
const qrs = document.querySelectorAll(".qr");

const voices = [
  "assets/voice/01_무슨_일이_있었니.mp3",
  "assets/voice/02_아무_일도_아니다.mp3",
  "assets/voice/03_난_가겠다.mp3",
  "assets/voice/04_나도_가야지.mp3"
];

const sounds = voices.map(src => {
  const audio = new Audio(src);
  audio.preload = "auto";
  audio.load();
  return audio;
});

let hoverStates = [false, false, false, false];

function playVoice(index) {
  const audio = sounds[index];
  if (!audio) return;

  audio.currentTime = 0;
  audio.play().catch(() => {});
}

function createVoidWindow() {
  const winW = 150;
  const winH = 58;

  const minY = 140;
  const margin = 20;

  const maxX = window.innerWidth - winW - margin;
  const maxY = window.innerHeight - winH - margin;

  const x = Math.floor(Math.random() * (maxX - margin)) + margin;
  const y = Math.floor(Math.random() * (maxY - minY)) + minY;

  const win = document.createElement("div");
  win.className = "void-window";
  win.style.left = `${x}px`;
  win.style.top = `${y}px`;

  win.innerHTML = `
    <div class="void-titlebar">
      <span class="dot"></span>
      <span class="dot"></span>
      <span class="dot"></span>
    </div>
    <div class="void-content">decoded:</div>
  `;

  voidLayer.appendChild(win);
}

qrs.forEach(qr => {
  const index = Number(qr.dataset.index);

  qr.addEventListener("mouseenter", () => {
    if (hoverStates[index]) return;

    hoverStates[index] = true;

    playVoice(index);
    createVoidWindow();
  });

  qr.addEventListener("mouseleave", () => {
    hoverStates[index] = false;
  });
});