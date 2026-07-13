// --- DOM NODES SELECTION (const for immutable references) ---
const bodyElement = document.body;
const themeToggleBtn = document.getElementById('themeToggleBtn');
const countValueDisplay = document.getElementById('countValue');
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');
const resetBtn = document.getElementById('resetBtn');
const statusMessage = document.getElementById('statusMessage');

// --- STATE MANAGEMENT (let for mutable state) ---
let count = 0;

// --- FEATURE 1: Theme Switcher (Dark / Light Toggle) ---
themeToggleBtn.addEventListener('click', () => {
    bodyElement.classList.toggle('dark-theme');
    
    const isDarkMode = bodyElement.classList.contains('dark-theme');
    themeToggleBtn.textContent = isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode';
    statusMessage.textContent = `Theme switched to ${isDarkMode ? 'Dark' : 'Light'} Mode.`;
});

// --- FEATURE 2: Dynamic Counter & Content Mutator ---
function updateDisplay(actionText) {
    countValueDisplay.textContent = count;
    statusMessage.textContent = `DOM Updated: Value ${actionText} to ${count}.`;
    
    // Dynamic styling update based on state
    if (count > 0) {
        countValueDisplay.style.color = '#10b981'; // Green for positive
    } else if (count < 0) {
        countValueDisplay.style.color = '#ef4444'; // Red for negative
    } else {
        countValueDisplay.style.color = 'var(--accent-blue)'; // Default blue
    }
}

// Event Listeners for Counter Controls
incrementBtn.addEventListener('click', () => {
    count++;
    updateDisplay('increased');
});

decrementBtn.addEventListener('click', () => {
    count--;
    updateDisplay('decreased');
});

resetBtn.addEventListener('click', () => {
    count = 0;
    updateDisplay('reset');
});