// =========================
// 1. Click & Double Click
// =========================
const clickBtn = document.getElementById("clickBtn");
const dblClickBtn = document.getElementById("dblClickBtn");
const clickOutput = document.getElementById("clickOutput");

clickBtn.addEventListener("click", () => {
  clickOutput.textContent = "Button la gujiyey!";
});

dblClickBtn.addEventListener("dblclick", () => {
  clickOutput.textContent = "Button laba jeer la gujiyey!";
});

// =========================
// 2. Hover Events
// =========================
const hoverBox = document.getElementById("hoverBox");
const hoverOutput = document.getElementById("hoverOutput");

hoverBox.addEventListener("mouseover", () => {
  hoverOutput.textContent = "Mouse-ka waa kor!";
});
hoverBox.addEventListener("mouseout", () => {
  hoverOutput.textContent = "Mouse-ka waa baxay!";
});

// =========================
// 3. Focus & Blur
// =========================
const focusInput = document.getElementById("focusInput");
const focusOutput = document.getElementById("focusOutput");

focusInput.addEventListener("focus", () => {
  focusOutput.textContent = "Input-ka waa la xushay!";
});
focusInput.addEventListener("blur", () => {
  focusOutput.textContent = "Input-ka waa laga baxay!";
});

// =========================
// 4. Input & Change
// =========================
const liveInput = document.getElementById("liveInput");
const selectInput = document.getElementById("selectInput");
const inputOutput = document.getElementById("inputOutput");

liveInput.addEventListener("input", () => {
  inputOutput.textContent = "Waxaad ku qortay: " + liveInput.value;
});

selectInput.addEventListener("change", () => {
  inputOutput.textContent = "Waxaad dooratay: " + selectInput.value;
});

// =========================
// 5. Keyboard Event
// =========================
const keyInput = document.getElementById("keyInput");
const keyOutput = document.getElementById("keyOutput");

keyInput.addEventListener("keydown", (event) => {
  keyOutput.textContent = `Fure la riixay: ${event.key}`;
});

// =========================
// 6. Scroll Event
// =========================
const scrollContent = document.getElementById("scrollContent");
const scrollOutput = document.getElementById("scrollOutput");

scrollContent.parentElement.addEventListener("scroll", (event) => {
  const scrollTop = event.target.scrollTop;
  scrollOutput.textContent = `Scroll position: ${scrollTop}px`;
});

// =========================
// 7. Right Click (Context Menu)
// =========================
const contextBox = document.getElementById("contextBox");
const contextOutput = document.getElementById("contextOutput");

contextBox.addEventListener("contextmenu", (event) => {
  event.preventDefault(); // Si menu default uusan u muuqan
  contextOutput.textContent = "Right-click la sameeyey!";
});

// =========================
// 8. Event Delegation
// =========================
const delegationList = document.getElementById("delegationList");
const delegationOutput = document.getElementById("delegationOutput");

delegationList.addEventListener("click", (event) => {
  if (event.target.tagName === "LI") {
    delegationOutput.textContent = `Waxaad gujisay: ${event.target.textContent}`;
  }
});
