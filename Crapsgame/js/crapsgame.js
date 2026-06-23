let balance = 100;
let bet = 0;
let point = null;

function roll() {
  let input = document.getElementById("betInput");

  if (bet === 0) {
    bet = Number(input.value);
    input.value = "";
  }

  if (bet <= 0 || bet > balance) {
    msg("Ungültiger Einsatz");
    return;
  }

  let d1 = rand();
  let d2 = rand();

  let dice = [];
  dice.push(d1);
  dice.push(d2);

  let sum = dice[0] + dice[1];

  document.getElementById("die1").textContent = dice[0];
  document.getElementById("die2").textContent = dice[1];

  if (!point) {
    if ([7, 11].includes(sum)) {
      win();
      return;
    }

    if ([2, 3, 12].includes(sum)) {
      lose();
      return;
    }

    point = sum;
    msg("Point: " + point);
    log("Point " + point);
    return;
  }

  if (sum === point) {
    win();
    return;
  }

  if (sum === 7) {
    lose();
    return;
  }

  msg("Weiter...");
  update();

  function win() {
    balance = balance + bet;

    let text = [];
    text.push("Gewonnen");
    text.push(bet);

    log(text.join(" "));
    resetRound("Gewonnen!");
  }

  function lose() {
    balance = balance - bet;

    let text = [];
    text.push("Verloren");
    text.push(bet);

    log(text.join(" "));
    resetRound("Verloren!");
  }

  function resetRound(text) {
    bet = 0;
    point = null;
    msg(text);
    update();
  }

  update();
}

function addBet(x) {
  bet = bet + x;
  update();
}

function resetGame() {
  balance = 100;
  bet = 0;
  point = null;

  document.getElementById("log").innerHTML = "";

  let dice = [];
  dice.push(1);
  dice.push(1);

  document.getElementById("die1").textContent = dice[0];
  document.getElementById("die2").textContent = dice[1];

  msg("Neu gestartet");
  update();
}

function rand() {
  return Math.floor(Math.random() * 6) + 1;
}

function update() {
  let state = [];
  state.push(balance);
  state.push(bet);

  document.getElementById("balance").textContent = state[0];
  document.getElementById("currentBet").textContent = state[1];
}

function msg(t) {
  document.getElementById("message").textContent = t;
}

function log(t) {
  let li = document.createElement("li");
  li.textContent = t;
  document.getElementById("log").prepend(li);
}