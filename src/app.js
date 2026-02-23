import "./style.css";
import "./assets/img/4geeks.ico";

const SUITS = ["♠", "♣", "♥", "♦"];
const VALUES = ["A", "2", "3", "4", "5", "6", "7", "8", "9", "10", "J", "Q", "K"];
const AUTO_INTERVAL_MS = 2000;

let autoIntervalId = null;

function getRandomIndex(maxExclusive) {
  return Math.floor(Math.random() * maxExclusive);
}

function getRandomCard() {
  return {
    suit: SUITS[getRandomIndex(SUITS.length)],
    value: VALUES[getRandomIndex(VALUES.length)]
  };
}

function renderCard(cardData) {
  const card = document.getElementById("card");
  if (!card) return;

  card.querySelector(".top-suit").textContent = cardData.suit;
  card.querySelector(".number").textContent = cardData.value;
  card.querySelector(".bottom-suit").textContent = cardData.suit;

  card.classList.remove("red", "black");
  card.classList.add(cardData.suit === "♥" || cardData.suit === "♦" ? "red" : "black");
}

function newCard() {
  renderCard(getRandomCard());
}

function autoCard() {
  if (autoIntervalId !== null) return;
  autoIntervalId = setInterval(newCard, AUTO_INTERVAL_MS);
}

function stopAuto() {
  if (autoIntervalId === null) return;
  clearInterval(autoIntervalId);
  autoIntervalId = null;
}

function changeSize() {
  const card = document.getElementById("card");
  const width = Number(document.getElementById("w").value);
  const height = Number(document.getElementById("h").value);

  if (!card) return;
  if (!Number.isFinite(width) || !Number.isFinite(height) || width < 120 || height < 180) {
    alert("Usa medidas validas: ancho >= 120px y alto >= 180px.");
    return;
  }

  card.style.width = `${width}px`;
  card.style.height = `${height}px`;
}

window.onload = function () {
  const btnNewCard = document.querySelector(".btn-new-card");
  const btnAutoCard = document.querySelector(".btn-auto-card");
  const btnStopAuto = document.querySelector(".btn-stop-auto");
  const btnChangeSize = document.querySelector(".btn-change-size");

  btnNewCard?.addEventListener("click", newCard);
  btnAutoCard?.addEventListener("click", autoCard);
  btnStopAuto?.addEventListener("click", stopAuto);
  btnChangeSize?.addEventListener("click", changeSize);

  newCard();
};
