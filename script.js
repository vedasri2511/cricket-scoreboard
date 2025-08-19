// Two teams
let teams = [
  { name: "Team A", players: [], runs: 0, wickets: 0, overs: 0, balls: 0 },
  { name: "Team B", players: [], runs: 0, wickets: 0, overs: 0, balls: 0 }
];

// Batting orders
let teamAPlayers = ["Rahul", "Rohit", "Virat", "Surya", "Hardik", "Jadeja", "Dhoni", "Bhuvi", "Shami", "Bumrah", "Siraj"];
let teamBPlayers = ["Warner", "Finch", "Smith", "Maxwell", "Stoinis", "Carey", "Cummins", "Starc", "Hazlewood", "Zampa", "Lyon"];

// Match state
let battingTeam = 0; // 0 = Team A, 1 = Team B
let strikerIndex = 0, nonStrikerIndex = 1, nextBatsmanIndex = 2;
let freeHitNext = false;
let gameOver = false;

// Initialize team
function initTeam(team, playerNames) {
  team.players = playerNames.map(name => ({ name, runs: 0, out: false }));
  team.runs = 0;
  team.wickets = 0;
  team.overs = 0;
  team.balls = 0;
}

// Reset
function resetGame() {
  initTeam(teams[0], teamAPlayers);
  initTeam(teams[1], teamBPlayers);
  battingTeam = 0;
  strikerIndex = 0;
  nonStrikerIndex = 1;
  nextBatsmanIndex = 2;
  freeHitNext = false;
  gameOver = false;
  document.getElementById("result").textContent = "";
  document.getElementById("target").textContent = "";
  updateDisplay();
}

// Update scoreboard
function updateDisplay() {
  let team = teams[battingTeam];
  document.getElementById("teamName").textContent = `Batting: ${team.name}`;
  document.getElementById("teamScore").textContent = `${team.runs}/${team.wickets}`;
  document.getElementById("overs").textContent = `${team.overs}.${team.balls} Overs`;

  if (battingTeam === 1) {
    document.getElementById("target").textContent = 
      `Target: ${teams[0].runs + 1}`;
  }

  let playersDiv = document.querySelector(".players");
  playersDiv.innerHTML = "";

  team.players.forEach((p, idx) => {
    if (!p.out && (idx === strikerIndex || idx === nonStrikerIndex)) {
      let text = `${p.name}: ${p.runs}${idx === strikerIndex ? "*" : ""}`;
      let para = document.createElement("p");
      para.textContent = text;
      para.className = idx === strikerIndex ? "striker" : "";
      playersDiv.appendChild(para);
    }
  });
}

// Handle overs/balls
function addBall() {
  let team = teams[battingTeam];
  team.balls++;
  if (team.balls === 6) {
    team.overs++;
    team.balls = 0;
    switchStriker();
  }
}

// Check if Team B won
function checkWinCondition() {
  if (battingTeam === 1 && teams[1].runs > teams[0].runs) {
    gameOver = true;
    document.getElementById("result").textContent = 
      `🏆 ${teams[1].name} Wins by ${10 - teams[1].wickets} wickets!`;
  }
}

// Scoring
function addRun(runs) {
  if (gameOver) return;
  let team = teams[battingTeam];
  team.runs += runs;
  team.players[strikerIndex].runs += runs;

  if (runs % 2 !== 0) switchStriker();

  addBall();
  updateDisplay();
  checkWinCondition();
}

// Wicket
function wicket() {
  if (gameOver) return;
  let team = teams[battingTeam];

  if (freeHitNext) {
    freeHitNext = false;
    addBall();
    updateDisplay();
    return;
  }

  if (team.wickets < 10) {
    team.players[strikerIndex].out = true;
    team.wickets++;

    if (nextBatsmanIndex < team.players.length) {
      strikerIndex = nextBatsmanIndex;
      nextBatsmanIndex++;
    } else {
      endInnings();
    }

    addBall();
    updateDisplay();
    checkWinCondition();
  }
}

// Extras
function wide() {
  if (gameOver) return;
  teams[battingTeam].runs++;
  updateDisplay();
  checkWinCondition();
}

function noBall() {
  if (gameOver) return;
  let team = teams[battingTeam];
  team.runs++;
  team.players[strikerIndex].runs++;
  updateDisplay();
  checkWinCondition();
}

function freeHit() {
  if (gameOver) return;
  teams[battingTeam].runs++;
  freeHitNext = true;
  updateDisplay();
  checkWinCondition();
}

function bye() {
  if (gameOver) return;
  teams[battingTeam].runs++;
  addBall();
  updateDisplay();
  checkWinCondition();
}

function legBye() {
  if (gameOver) return;
  teams[battingTeam].runs++;
  addBall();
  updateDisplay();
  checkWinCondition();
}

// Switch striker
function switchStriker() {
  [strikerIndex, nonStrikerIndex] = [nonStrikerIndex, strikerIndex];
  updateDisplay();
}

// End innings
function endInnings() {
  if (battingTeam === 0) {
    // Switch to Team B
    battingTeam = 1;
    strikerIndex = 0;
    nonStrikerIndex = 1;
    nextBatsmanIndex = 2;
    freeHitNext = false;
    updateDisplay();
    alert("Team A innings over. Now Team B bats!");
  } else {
    // Match over
    gameOver = true;
    let result = "";
    if (teams[0].runs > teams[1].runs) {
      result = `🏆 ${teams[0].name} Wins by ${teams[0].runs - teams[1].runs} runs!`;
    } else if (teams[1].runs === teams[0].runs) {
      result = "Match Drawn!";
    } else {
      result = `🏆 ${teams[1].name} Wins by ${10 - teams[1].wickets} wickets!`;
    }
    document.getElementById("result").textContent = result;
  }
}

resetGame();
