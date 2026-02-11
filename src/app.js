const suits = ['♠', '♣', '♥', '♦'];
const values = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
let interval = null;

function getRandom(max) {
    return Math.floor(Math.random() * max);
}
function newCard() {
    const suit = suits[getRandom(4)];
    const value = values[getRandom(13)];
    const card = document.getElementById('card');

    card.querySelector('.top-suit').textContent = suit;
    card.querySelector('.number').textContent = value;
    card.querySelector('.bottom-suit').textContent = suit;

    card.className = 'card ' + (suit === '♥' || suit === '♦' ? 'red' : 'black');
}
function autoCard() {
    if (interval) return;
    interval = setInterval(newCard, 2000);
}
function stopAuto() {
    clearInterval(interval);
    interval = null;
}
function changeSize() {
    const card = document.getElementById('card');
    const w = document.getElementById('w').value;
    const h = document.getElementById('h').value;

    card.style.width = w + 'px';
    card.style.height = h + 'px';

    alert('¡TAMAÑO CAMBIADO! ' + w + 'x' + h + 'px 🎉');
}
window.onload = function() {
    const btnNewCard = document.querySelector(".btn-new-card");
    const btnAutoCard = document.querySelector(".btn-auto-card");
    const btnStopAuto = document.querySelector(".btn-stop-auto");
    const btnChangeSize = document.querySelector(".btn-change-size");

    btnNewCard.addEventListener("click", newCard);
    btnAutoCard.addEventListener("click", autoCard);
    btnStopAuto.addEventListener("click", stopAuto);
    btnChangeSize.addEventListener("click", changeSize);
};

