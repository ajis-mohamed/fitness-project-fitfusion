// 1. STATE VARIABLES
const targetWaterMl = 3000;
const targetTime = 45;

// Read existing values from localStorage, defaulting to 0
let currentWaterMl = JSON.parse(localStorage.getItem("cwl")) || 0;
let currentTime = JSON.parse(localStorage.getItem("cwt")) || 0;


// 2. GET DOM ELEMENTS
// Water Tracker
const dialAmount = document.getElementById('dialAmount');
const remainingText = document.getElementById('remainingText');
const lastSipText = document.getElementById('lastSipText');
const waterGoalText = document.getElementById('waterGoalText');
const waterProgressBar = document.getElementById('waterProgressBar');
const waterBadge = document.getElementById('waterBadge');

// Circle & Overall Status
const circleProgress = document.getElementById('circleProgress');
const overallPercent = document.getElementById('overallPercent');
const overallStatusText = document.getElementById('overallStatusText');

// Workout Tracker Progress Bar
const goalSubtext = document.querySelector(".goal-subtext-workout");
const progressBar = document.querySelector(".progress-bar-fill-workout");
const workoutBadge = document.getElementById("workoutBadge");

// Workout Tracker Box
const target = document.getElementById("target");
const resetWorkout = document.querySelector(".btn-reset-workout");
const lastSessionWorkout = document.querySelector(".last-session");
const showingTime = document.querySelector(".dial-amount-workout");


// 3. WATER FUNCTIONS
// Function called when user clicks +250ml, +500ml, +750ml
function addWater(amount) {
    currentWaterMl += amount;

    // Prevent going over max
    if (currentWaterMl > targetWaterMl) {
        currentWaterMl = targetWaterMl;
    }

    // Save updated value to LocalStorage
    localStorage.setItem("cwl", JSON.stringify(currentWaterMl));

    updateUI(currentWaterMl);
    updateLastSipTime();
}

// Function to reset water tracker back to zero
function resetWater() {
    currentWaterMl = 0;
    
    // Save reset state to LocalStorage
    localStorage.setItem("cwl", JSON.stringify(currentWaterMl));

    if (lastSipText) {
        lastSipText.textContent = "Last sip: No sips yet";
    }
    updateUI(currentWaterMl);
}

// Timestamp for last sip
function updateLastSipTime() {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    if (lastSipText) {
        lastSipText.textContent = `Last sip: ${timeString}`;
    }
}

// Update all water text, progress bars, and colors on page
function updateUI(a) {
    // Standardize 'a' in case it's passed or fallback to global state
    a = (typeof a === 'number') ? a : currentWaterMl;

    // 1. Convert ML to Liters
    const liters = (a / 1000).toFixed(1);
    if (dialAmount) dialAmount.textContent = liters;
    if (waterGoalText) waterGoalText.textContent = `${liters} / 3.0 L`;

    // 2. Calculate Water Percentage
    const waterPercent = Math.round((a / targetWaterMl) * 100);

    // Update Progress Bar
    if (waterProgressBar) waterProgressBar.style.width = `${waterPercent}%`;

    // 3. Update Water Badge Status
    if (waterBadge) {
        if (waterPercent === 0) {
            waterBadge.textContent = "NOT STARTED";
            waterBadge.className = "badge";
        } else if (waterPercent < 100) {
            waterBadge.textContent = "IN PROGRESS";
            waterBadge.className = "badge in-progress";
        } else {
            waterBadge.textContent = "COMPLETED";
            waterBadge.className = "badge completed";
        }
    }

    // 4. Update Remaining Text
    const remainingMl = targetWaterMl - a;
    if (remainingText) {
        if (remainingMl > 0) {
            remainingText.textContent = `You need ${remainingMl}ml more to reach today's target.`;
        } else {
            remainingText.textContent = "🎉 Target reached! Great job staying hydrated today.";
        }
    }

    // 5. Update Circular Overall Chart
    const workoutPercent = Math.round((currentTime / targetTime) * 100);
    const overallTotalPercent = Math.round((waterPercent + workoutPercent) / 2);

    if (overallPercent) overallPercent.textContent = `${overallTotalPercent}%`;
    
    if (circleProgress) {
        const degrees = (overallTotalPercent / 100) * 360;
        circleProgress.style.background = `conic-gradient(#2563EB ${degrees}deg, #E2E8F0 ${degrees}deg)`;
    }

    if (overallStatusText) {
        if (overallTotalPercent === 100) {
            overallStatusText.textContent = "Awesome! You completed all daily goals!";
        } else if (overallTotalPercent > 0) {
            overallStatusText.textContent = "Keep going! You are making steady progress.";
        } else {
            overallStatusText.textContent = "Start logging your water and workouts!";
        }
    }
}

// 4. WORKOUT FUNCTIONS
// Workout time calculation (+5 Min, +10 Min, etc.)
function addTime(time) {
    currentTime += time;

    // Prevent going over max cap
    if (currentTime > targetTime) {
        currentTime = targetTime;
    }

    // Save updated workout time to LocalStorage
    localStorage.setItem("cwt", JSON.stringify(currentTime));

    updateUIworkout();
    updateLastSessionTime();
    updateUI(currentWaterMl); // Updates top overall circle with water progress
}

function updateUIworkout() {
    // Calculate percentage
    const percentage = Math.round((currentTime / targetTime) * 100);

    if (showingTime) showingTime.textContent = targetTime - currentTime;
    if (goalSubtext) goalSubtext.textContent = `${currentTime} / ${targetTime} MIN`;
    if (progressBar) progressBar.style.width = `${percentage}%`;

    // Update workout badge status
    if (workoutBadge) {
        if (percentage === 0) {
            workoutBadge.textContent = "NOT STARTED";
            workoutBadge.className = "badge";
        } else if (percentage < 100) {
            workoutBadge.textContent = "IN PROGRESS";
            workoutBadge.className = "badge in-progress";
        } else {
            workoutBadge.textContent = "COMPLETED";
            workoutBadge.className = "badge completed";
        }
    }
}

function updateLastSessionTime() {
    if (target) target.textContent = `Target: ${targetTime - currentTime} Minutes`;
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    if (lastSessionWorkout) {
        lastSessionWorkout.textContent = `Last session: ${timeString}`;
    }
}

// Reset Workout Tracker
if (resetWorkout) {
    resetWorkout.addEventListener("click", function () {
        currentTime = 0; // Reset state variable!
        
        // Save reset state to LocalStorage
        localStorage.setItem("cwt", JSON.stringify(currentTime));

        if (lastSessionWorkout) {
            lastSessionWorkout.textContent = "Last session: No session yet";
        }
        updateUIworkout();
        updateLastSessionTime();
        updateUI(currentWaterMl);
    });
}

// 5. INITIAL STARTUP
updateUI(currentWaterMl);
updateUIworkout();