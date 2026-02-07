let messageIndex = 0;

const messages = [
  "Are you sure?",
  "This isn't an option.",
];

function handleNoClick() {
  const noButton = document.querySelector(".no-button");
  const yesButton = document.querySelector(".yes-button");
  const hint = document.getElementById("hint");

  // Change the "No" text
  noButton.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;

  // Make YES bigger each time (but cap it so it stays usable on phones)
  const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
const nextSize = currentSize * 1.6;
yesButton.style.fontSize = `${nextSize}px`;

// When it gets big enough, fill the whole screen
if (nextSize >= 60) {
  makeYesFullScreen(yesButton);
}


  // Tiny bounce for cuteness
  yesButton.style.transform = "scale(1.04)";
  setTimeout(() => (yesButton.style.transform = ""), 120);

  hint.textContent = "Say yes, I know you wanna";
}

function handleYesClick() {
  // Swap screens
  document.querySelector(".card").classList.add("hidden");
  document.getElementById("yesScreen").classList.remove("hidden");
}

function restart() {
  // Reload to reset everything
  window.location.reload();
}

function makeYesFullScreen(yesButton) {
  yesButton.style.position = "fixed";
  yesButton.style.top = "0";
  yesButton.style.left = "0";
  yesButton.style.width = "100vw";
  yesButton.style.height = "100vh";
  yesButton.style.borderRadius = "0";
  yesButton.style.zIndex = "99999";
  yesButton.style.fontSize = "48px";
  yesButton.style.padding = "0";
  yesButton.style.margin = "0";
  yesButton.style.display = "flex";
  yesButton.style.alignItems = "center";
  yesButton.style.justifyContent = "center";
}

