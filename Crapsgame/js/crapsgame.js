let balance = 100;
let bet = 0;
let point = null;

const balanceEl = document.getElementById("balance");
const betEl = document.getElementById("currentBet");
const messageEl = document.getElementById("message");
const die1 = document.getElementById("die1");
const die2 = document.getElementById("die2");
const logList = document.getElementById("logList");

function randomDie() {
  return Math.floor(Math.random() * 6) + 1;
}

function showMessage(text, type) {
  messageEl.textContent = text;
  messageEl.className = `message ${type}`;
}

function updateUI() {
  balanceEl.textContent = balance;
  betEl.textContent = bet;
}

function addBet(amount) {
  if (balance <= 0) return;
  if (bet + amount > balance) {
    showMessage("Zu wenig Guthaben.", "lose");
    return;
  }
  bet += amount;
  updateUI();
}
