// --- 1. State Variables ---
let roundCount = 0;
let plChoice = null;
let pcChoice = null;
let plScore = 0;
let pcScore = 0;
const choices = ["Rock", "Paper", "Scissors"];

// --- 2. Selectors ---
const container = document.querySelector(".gameinterface");
const startBtn = document.querySelector("#Start");
const tableBody = document.querySelector("#results-table tbody");
const plScoreDisplay = document.querySelector("#pl-score");
const pcScoreDisplay = document.querySelector("#pc-score");

// Create the "Shoot!" button (keep it in memory)
const playBtn = document.createElement("button");
playBtn.id = "play-btn";
playBtn.textContent = "SHOOT!";

// --- 3. Helper Functions ---
function getComputerChoice() {
    return choices[Math.floor(Math.random() * 3)];
}

function compare() {
    pcChoice = getComputerChoice(); // Get computer's move
    
    if (plChoice === pcChoice) return "Draw";

    // Win conditions for Player
    if (
        (plChoice === "Rock" && pcChoice === "Scissors") ||
        (plChoice === "Paper" && pcChoice === "Rock") ||
        (plChoice === "Scissors" && pcChoice === "Paper")
    ) {
        plScore++;
        plScoreDisplay.textContent = plScore; // Update UI
        return "Win!";
    } else {
        pcScore++;
        pcScoreDisplay.textContent = pcScore; // Update UI
        return "Loss!";
    }
}

// --- 4. Event Listeners ---

// Start the game UI
startBtn.addEventListener("click", () => {
    container.innerHTML = `
        <div id="choice-container">
            <button id="rock">Rock</button>
            <button id="paper">Paper</button>
            <button id="scissors">Scissors</button>
        </div>
    `;
    container.appendChild(playBtn);
});

// Capture Choice (Event Delegation)
container.addEventListener("click", (e) => {
    // Only act if a Choice button (Rock/Paper/Scissors) was clicked
    if (e.target.tagName === "BUTTON" && e.target.id !== "play-btn" && e.target.id !== "Start") {
        
        // Visual Feedback: Remove 'selected' from all, add to clicked one
        const buttons = container.querySelectorAll("#choice-container button");
        buttons.forEach(btn => btn.classList.remove("selected"));
        e.target.classList.add("selected");

        // Format choice (e.g., "rock" -> "Rock")
        plChoice = e.target.id.charAt(0).toUpperCase() + e.target.id.slice(1);
    }
});

// Play the Round
playBtn.addEventListener("click", () => {
    if (!plChoice) {
        alert("Please pick Rock, Paper, or Scissors first!");
        return;
    }

    roundCount++;
    const result = compare();

    // Update Table
    const newRow = tableBody.insertRow();
    newRow.innerHTML = `
        <td>${roundCount}</td>
        <td>${plChoice}</td>
        <td>${pcChoice}</td>
        <td>${result}</td>
    `;

    // --- RESET FOR NEXT ROUND ---
    plChoice = null; // Reset logic variable
    const buttons = container.querySelectorAll("#choice-container button");
    buttons.forEach(btn => btn.classList.remove("selected")); // Reset visual feedback
});