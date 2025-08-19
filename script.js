let teamRuns = 0, wickets = 0, balls = 0, overs = 0;
let freeHitNext = false;

// Batting order
let players = [
  { name: "Rahul", runs: 0, out: false },
  { name: "Rohit", runs: 0, out: false },
  { name: "Virat", runs: 0, out: false },
  { name: "Surya", runs: 0, out: false },
  { name: "Hardik", runs: 0, out: false },
  { name: "Jadeja", runs: 0, out: false },
  { name: "Dhoni", runs: 0, out: false },
  { name: "Bhuvi", runs: 0, out: false },
  { name: "Shami", runs: 0, out: false },
  { name: "Bumrah", runs: 0, out: false },
  { name: "Siraj", runs: 0, out: false }
];

let strikerIndex = 0;   // Rahul
let nonStrikerIndex = 1; // Rohit
let nextBatsmanIndex = 2;

function updateDisplay() {
  document.getElementById("teamScore").textContent = `${teamRuns}/${wickets}`;
  document.getElementById("overs").textContent = `${overs}.${balls} Overs`;

  let playersDiv = document.querySelector(".players");
  playersDiv.innerHTML = "";

  players.forEach((p, idx) => {
    if (!p.out && (idx === strikerIndex || idx === nonStrikerIndex)) {
      let text = `${p.name}: ${p.runs}${idx === strikerIndex ? "*" : ""}`;
      let para = document.createElement("p");
      para.textContent = text;
      para.className = idx === strikerIndex ? "striker" : "";
      playersDiv.appendChild(para);
    }
  });
}

function addBall() {
  balls++;
  if (balls === 6) {
    overs++;
    balls = 0;
    switchStriker();
  }
}

function addRun(runs) {
  teamRuns += runs;
  players[strikerIndex].runs += runs;

  if (runs % 2 !== 0) switchStriker();

  addBall();
  updateDisplay();
}

function wicket() {
  if (freeHitNext) {
    freeHitNext = false;
    addBall();
    updateDisplay();
    return;
  }
  if (wickets < 10) {
    players[strikerIndex].out = true;
    wickets++;
    if (nextBatsmanIndex < players.length) {
      strikerIndex = nextBatsmanIndex;
      nextBatsmanIndex++;
    } else {
      alert("All players are out! Innings over.");
    }
    addBall();
    updateDisplay();
  }
}

function wide() {
  teamRuns++;
  updateDisplay();
}

function noBall() {
  teamRuns++;
  players[strikerIndex].runs++;
  updateDisplay();
}

function freeHit() {
  teamRuns++;
  freeHitNext = true;
  updateDisplay();
}

function bye() {
  teamRuns++;
  addBall();
  updateDisplay();
}

function legBye() {
  teamRuns++;
  addBall();
  updateDisplay();
}

function switchStriker() {
  [strikerIndex, nonStrikerIndex] = [nonStrikerIndex, strikerIndex];
  updateDisplay();
}

function resetGame() {
  teamRuns = wickets = balls = overs = 0;
  freeHitNext = false;
  players.forEach(p => { p.runs = 0; p.out = false; });
  strikerIndex = 0;
  nonStrikerIndex = 1;
  nextBatsmanIndex = 2;
  updateDisplay();
}

resetGame();
