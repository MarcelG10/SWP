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

function readBetInput() {
  const input = document.getElementById("betInput");
  const value = parseInt(input.value, 10);
  if (value > 0 && value <= balance) {
    bet = value;
    input.value = "";
  }
}

function roll() {
  if (balance <= 0) {
    showMessage("Spiel ist vorbei.", "lose");
    return;
  }

  if (bet === 0) {
    readBetInput();
  }

  if (bet === 0) {
    showMessage("Bitte Einsatz setzen.", "info");
    return;
  }

  const d1 = randomDie();
  const d2 = randomDie();
  const sum = d1 + d2;

  die1.textContent = d1;
  die2.textContent = d2;

  let text = "";
  let type = "info";

  if (point === null) {
    if (sum === 7 || sum === 11) {
      balance += bet;
      text = `Gewonnen! ${sum} = +${bet} €`;
      type = "win";
      addLog(`Gewinn ${bet} € | Wurf ${sum}`);
      bet = 0;
    } else if (sum === 2 || sum === 3 || sum === 12) {
      balance -= bet;
      text = `Verloren! ${sum} = -${bet} €`;
      type = "lose";
      addLog(`Verlust ${bet} € | Wurf ${sum}`);
      bet = 0;
    } else {
      point = sum;
      text = `Point gesetzt: ${point}. Noch einmal würfeln.`;
      addLog(`Point ${point} gesetzt`);
    }
  } else {
    if (sum === point) {
      balance += bet;
      text = `Point getroffen! +${bet} €`;
      type = "win";
      addLog(`Gewinn ${bet} € | Point ${point}`);
      bet = 0;
      point = null;
    } else if (sum === 7) {
      balance -= bet;
      text = `Seven-Out! -${bet} €`;
      type = "lose";
      addLog(`Verlust ${bet} € | Seven-Out`);
      bet = 0;
      point = null;
    } else {
      text = `${sum} gewürfelt. Weiter.`;
      addLog(`Wurf ${sum} | weiter`);
    }
  }

  if (balance <= 0) {
    balance = 0;
    text = "Kein Guthaben mehr. Spiel beendet.";
    type = "lose";
  }

  updateUI();
  showMessage(text, type);
}

function addLog(text) {
  const li = document.createElement("li");
  li.textContent = text;
  logList.insertBefore(li, logList.firstChild);
  if (logList.childElementCount > 20) {
    logList.removeChild(logList.lastChild);
  }
}

function resetGame() {
  balance = 100;
  bet = 0;
  point = null;
  die1.textContent = "1";
  die2.textContent = "1";
  document.getElementById("betInput").value = "";
  logList.innerHTML = "";
  showMessage("Setze Einsatz und würfle.", "info");
  updateUI();
}

updateUI();