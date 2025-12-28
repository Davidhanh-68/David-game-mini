const wheel = document.getElementById("wheel");
const spinBtn = document.getElementById("spinBtn");
const result = document.getElementById("result");
const emoji = document.getElementById("emoji");
const counter = document.getElementById("counter");
const spinSound = document.getElementById("spinSound");
const winSound = document.getElementById("winSound");

let spinning = false;
let currentAngle = 0;
let total = 0;

const prizes = [
  { t: "UỐNG 1 CHÉN", d: 1, e: "🍶", c: "#e74c3c" },
  { t: "UỐNG 2 CHÉN", d: 2, e: "🥃", c: "#f1c40f" },
  { t: "UỐNG 3 CHÉN", d: 3, e: "🍺", c: "#2ecc71" },
  { t: "UỐNG GẤP ĐÔI", d: 4, e: "🍻🍻", c: "#3498db" },
  { t: "CẠN LY!", d: 5, e: "🔥🍺", c: "#9b59b6" },
  { t: "THOÁT 😎", d: 6, e: "😎", c: "#e67e22" },
];

const sliceAngle = 360 / prizes.length;

/* TẠO NÓN */
(function buildWheel() {
  prizes.forEach((p, i) => {
    const slice = document.createElement("div");
    slice.className = "slice";
    slice.style.background = p.c;
    slice.style.transform = `rotate(${i * sliceAngle}deg) skewY(${
      90 - sliceAngle
    }deg)`;

    const text = document.createElement("span");
    text.textContent = p.t;
    text.style.transform = `rotate(${sliceAngle / 2}deg) translateY(-50%)`;

    slice.appendChild(text);
    wheel.appendChild(slice);
  });
})();

/* QUAY */
spinBtn.onclick = () => {
  if (spinning) return;
  spinning = true;

  spinSound.currentTime = 0;
  spinSound.play().catch(() => {});

  result.textContent = "⏳ ĐANG QUAY...";
  emoji.textContent = "🎡";

  // Góc quay ngẫu nhiên
  const extraTurns = 5 + Math.random() * 3; // 5–8 vòng
  const randomAngle = Math.random() * 360;

  currentAngle += extraTurns * 360 + randomAngle;
  const offset = 90 + sliceAngle / 2 + 15; // 15 là skew fix
  wheel.style.transform = `rotate(${currentAngle - offset}deg)`;

  setTimeout(() => {
    spinSound.pause();
    winSound.currentTime = 0;
    winSound.play().catch(() => {});

    // 🔥 TÍNH KẾT QUẢ CHUẨN
    const normalized = (360 - (currentAngle % 360) + sliceAngle / 2) % 360;

    const index = Math.floor(normalized / sliceAngle);

    const prize = prizes[index];

    result.textContent = prize.t;
    emoji.textContent = prize.e;

    total += prize.d;
    counter.textContent = `🍺 Tổng chén: ${total}`;

    spinning = false;
  }, 5000);
};
