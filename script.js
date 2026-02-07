const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const loveMessage = document.getElementById("loveMessage");

function moveNo() {
  const x = Math.random() * 250 - 125;
  const y = Math.random() * 80 - 40;
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}

// Laptop
noBtn.addEventListener("mouseover", moveNo);

// HP
noBtn.addEventListener("touchstart", moveNo);

// YES
yesBtn.addEventListener("click", () => {
  loveMessage.classList.remove("hidden");
});
