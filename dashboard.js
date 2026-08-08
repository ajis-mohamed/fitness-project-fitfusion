// ==========================================================================
// FitFusion Dashboard - Main Interactive Script
// ==========================================================================

document.addEventListener('DOMContentLoaded', function () {
    initializeSidebar();
    initializeProgressRing();
    initializeWaterTracker();
    initializeButtons();
    initializeNotifications();
    initializeBMICalculator();
    initializeDailyBurn();
    initializeDarkMode();
});

// ==========================================================================
// 1. Sidebar Menu Navigation
// ==========================================================================
function initializeSidebar() {
    const menuItems = document.querySelectorAll('.sidebar .menu li');
    menuItems.forEach(item => {
        item.addEventListener('click', function () {
            menuItems.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            showFeedback(`Navigated to ${this.textContent.trim()}`, 'info');
        });
    });

    const premiumBtn = document.querySelector('.premium-btn');
    if (premiumBtn) {
        premiumBtn.addEventListener('click', () => {
            showFeedback('⭐ Premium Subscription unlocked!', 'success');
        });
    }
}

// ==========================================================================
// 2. Progress Ring Animation
// ==========================================================================
function initializeProgressRing() {
    const progressRing = document.querySelector('.progress-ring-circle');
    if (progressRing) {
        setTimeout(() => {
            progressRing.classList.add('animated');
        }, 300);
    }
}

// ==========================================================================
// 3. Water Tracker (Hydration Card)
// ==========================================================================
function initializeWaterTracker() {
    const glassAdd = document.querySelector('.glass-add');
    if (!glassAdd) return;

    let glassCount = 6; // Initial glasses count (1.5L)

    glassAdd.addEventListener('click', function () {
        if (glassCount < 8) {
            glassCount++;
            updateWaterGlasses(glassCount);
            showFeedback('Glass added! Great hydration progress!', 'info');
        } else {
            showFeedback('Daily hydration goal reached! 🎉', 'success');
        }
    });

    updateWaterGlasses(glassCount);
}

function updateWaterGlasses(count) {
    const glasses = document.querySelectorAll('.glass:not(.glass-add)');
    const hydrationValue = document.querySelector('.hydration-value');
    const hydrationGoal = document.querySelector('.hydration-goal');

    glasses.forEach((glass, index) => {
        glass.classList.remove('glass-full', 'glass-half');
        if (index < count) {
            glass.classList.add('glass-full');
        }
    });

    if (hydrationValue) {
        hydrationValue.innerHTML = `${(count * 0.25).toFixed(1)} <span class="unit">Liters</span>`;
    }
    if (hydrationGoal) {
        hydrationGoal.textContent = `${count} of 8 glasses daily goal`;
    }
}

// ==========================================================================
// 4. Daily Calories Burn Tracker
// ==========================================================================
function initializeDailyBurn() {
    const burnCard = document.querySelector('.card-burn');
    const burnValue = document.querySelector('.card-burn .progress-value');
    const burnGoal = document.querySelector('.card-burn .progress-goal');

    if (!burnCard || !burnValue || !burnGoal) return;

    let currentBurn = 1840;
    let goal = parseInt(localStorage.getItem('burnGoal')) || 2400;

    burnGoal.textContent = `/ ${goal.toLocaleString()} kcal`;
    updateBurnRing(currentBurn, goal);

    burnCard.addEventListener('click', () => {
        const input = prompt("Enter additional calories burned:");
        if (input === null) return;

        const calories = parseInt(input);

        if (!isNaN(calories) && calories > 0) {
            currentBurn += calories;

            burnValue.textContent = currentBurn.toLocaleString();
            burnGoal.textContent = `/ ${goal.toLocaleString()} kcal`;

            updateBurnRing(currentBurn, goal);

            if (currentBurn >= goal) {
                showFeedback("🔥 Daily Burn Goal Achieved!", "success");
            } else {
                showFeedback(`+${calories} kcal added`, "info");
            }
        } else {
            showFeedback("Please enter a valid positive number.", "error");
        }
    });
}

function updateBurnRing(current, goal) {
    const ring = document.querySelector('.card-burn .progress-ring-circle');
    if (!ring) return;

    const radius = 56;
    const circumference = 2 * Math.PI * radius;
    const progress = Math.min(current / goal, 1);

    ring.style.strokeDasharray = circumference;
    ring.style.strokeDashoffset = circumference - (progress * circumference);

    if (progress >= 1) {
        ring.style.stroke = "#00687a";
    } else {
        ring.style.stroke = "#0049c6";
    }
}

// ==========================================================================
// 5. BMI Calculator Widget
// ==========================================================================
function initializeBMICalculator() {
    const bmiIcon = document.querySelector('.info-icon');
    if (!bmiIcon) return;

    bmiIcon.addEventListener('click', function () {
        const weightInput = prompt("Enter your weight in kg (e.g. 70):");
        if (!weightInput) return;

        const heightInput = prompt("Enter your height in cm (e.g. 175):");
        if (!heightInput) return;

        const weight = parseFloat(weightInput);
        const height = parseFloat(heightInput);

        if (isNaN(weight) || isNaN(height) || weight <= 0 || height <= 0) {
            showFeedback("Please enter valid positive numbers.", "error");
            return;
        }

        const heightM = height / 100;
        const bmi = (weight / (heightM * heightM)).toFixed(1);

        let status = "";
        if (bmi < 18.5) {
            status = "Underweight";
        } else if (bmi < 25) {
            status = "Healthy";
        } else if (bmi < 30) {
            status = "Overweight";
        } else {
            status = "Obese";
        }

        showFeedback(`BMI Calculated: ${bmi} (${status})`, "success");

        const bmiValueElem = document.querySelector('.bmi-value');
        const bmiStatusElem = document.querySelector('.bmi-status');

        if (bmiValueElem) bmiValueElem.textContent = bmi;
        if (bmiStatusElem) bmiStatusElem.textContent = status;
    });
}

// ==========================================================================
// 6. Buttons & Settings Modal Controls
// ==========================================================================
function initializeButtons() {
    const startWorkoutBtn = document.querySelector('.btn-primary');
    if (startWorkoutBtn) {
        startWorkoutBtn.addEventListener('click', function () {
            showFeedback('🏋️ Workout started! Let\'s crush it!', 'success');
        });
    }

    const viewAllBtn = document.querySelector('.btn-view-all');
    if (viewAllBtn) {
        viewAllBtn.addEventListener('click', function () {
            showFeedback('Loading all notifications...', 'info');
        });
    }

    const notificationBtn = document.querySelector('.notification-btn');
    const settingsBtn = document.querySelector('.settings-btn');

    if (notificationBtn) {
        notificationBtn.addEventListener('click', function () {
            showFeedback('You have 2 unread notifications', 'info');
        });
    }

    const settingsPanel = document.getElementById('settingsPanel');
    const closeBtn = document.getElementById('closeSettings');
    const saveBtn = document.getElementById('saveSettings');

    if (settingsBtn && settingsPanel) {
        settingsBtn.addEventListener('click', function () {
            settingsPanel.style.display = 'flex';
        });
    }

    if (closeBtn && settingsPanel) {
        closeBtn.addEventListener('click', () => {
            settingsPanel.style.display = 'none';
        });
    }

    if (saveBtn && settingsPanel) {
        saveBtn.addEventListener('click', () => {
            const darkModeToggle = document.getElementById('darkModeToggle');
            const stepGoalInput = document.getElementById('stepGoal');
            const burnGoalInput = document.getElementById('burnGoalInput');

            const isDarkMode = darkModeToggle ? darkModeToggle.checked : false;
            const stepGoal = stepGoalInput ? stepGoalInput.value : '';
            const burnGoalValue = burnGoalInput ? burnGoalInput.value : '';

            document.body.classList.toggle('dark-mode', isDarkMode);

            localStorage.setItem('darkMode', isDarkMode);
            if (stepGoal) localStorage.setItem('stepGoal', stepGoal);
            if (burnGoalValue) localStorage.setItem('burnGoal', burnGoalValue);

            showFeedback('⚙️ Settings Saved Successfully!', 'success');
            settingsPanel.style.display = 'none';
        });
    }

    document.querySelectorAll('.icon-button').forEach(button => {
        button.addEventListener('click', function () {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
}

// ==========================================================================
// 7. Notifications Interaction
// ==========================================================================
function initializeNotifications() {
    const notificationItems = document.querySelectorAll('.notification-item');

    notificationItems.forEach(item => {
        item.addEventListener('click', function () {
            showFeedback('Notification opened', 'info');
        });

        item.addEventListener('mouseenter', function () {
            this.style.backgroundColor = 'rgba(37, 99, 235, 0.05)';
        });

        item.addEventListener('mouseleave', function () {
            this.style.backgroundColor = '';
        });
    });
}

// ==========================================================================
// 8. Toast Feedback Message Handler
// ==========================================================================
function showFeedback(message, type = 'info') {
    const toast = document.createElement('div');
    toast.textContent = message;

    let bgColor = '#0049c6';
    if (type === 'success') bgColor = '#00687a';
    if (type === 'error') bgColor = '#d32f2f';

    toast.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        background: ${bgColor};
        color: white;
        padding: 14px 20px;
        border-radius: 10px;
        font-size: 14px;
        font-family: sans-serif;
        box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.15);
        animation: slideInUp 0.3s ease-out;
        z-index: 3000;
        max-width: 320px;
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOutDown 0.3s ease-out';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

const animationStyle = document.createElement('style');
animationStyle.textContent = `
    @keyframes slideInUp {
        from { transform: translateY(100%); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
    }
    @keyframes slideOutDown {
        from { transform: translateY(0); opacity: 1; }
        to { transform: translateY(100%); opacity: 0; }
    }
`;
document.head.appendChild(animationStyle);

// ==========================================================================
// 9. Dark Mode Initializer
// ==========================================================================
function initializeDarkMode() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    document.body.classList.toggle('dark-mode', isDarkMode);

    const darkModeToggle = document.getElementById('darkModeToggle');
    if (darkModeToggle) {
        darkModeToggle.checked = isDarkMode;
    }
}

// ==========================================================================
// 10. Real-time Live Step Simulation
// ==========================================================================
function updateDashboardData() {
    const stepsValue = document.querySelector('.steps-value');
    if (!stepsValue) return;

    const currentSteps = parseInt(stepsValue.textContent.replace(/,/g, '')) || 0;
    const newSteps = currentSteps + Math.floor(Math.random() * 25);
    stepsValue.textContent = newSteps.toLocaleString();

    const progressFill = document.querySelector('.progress-fill');
    const stepsGoalLabel = document.querySelector('.steps-goal');
    const targetGoal = parseInt(localStorage.getItem('stepGoal')) || 10000;

    if (progressFill) {
        const newProgress = (newSteps / targetGoal) * 100;
        progressFill.style.width = Math.min(newProgress, 100) + '%';
        if (stepsGoalLabel) {
            stepsGoalLabel.textContent = `${Math.round(Math.min(newProgress, 100))}% of ${targetGoal / 1000}k goal`;
        }
    }
}

setInterval(updateDashboardData, 15000);

// ==========================================================================
// 11. Keyboard Shortcuts
// ==========================================================================
document.addEventListener('keydown', function (event) {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

    if (event.key === 'w' || event.key === 'W') {
        const btn = document.querySelector('.btn-primary');
        if (btn) btn.click();
    }
    if (event.key === 'h' || event.key === 'H') {
        showFeedback('💧 Don\'t forget to stay hydrated!', 'info');
    }
});

// ==========================================================================
// 12. Chart Animations & Active Day Highlighter
// ==========================================================================
function animateChartBars() {
    const bars = document.querySelectorAll('.chart-bar .bar');
    bars.forEach((bar, index) => {
        const targetHeight = bar.style.height || '50%';
        bar.style.height = '0';
        setTimeout(() => {
            bar.style.transition = 'height 0.5s ease-out';
            bar.style.height = targetHeight;
        }, index * 60);
    });
}

function updateActiveChartDay() {
    const today = new Date().getDay(); // 0 = Sun, 1 = Mon, ...
    const chartBars = document.querySelectorAll('.chart-bar');

    chartBars.forEach((bar, index) => {
        bar.classList.remove('active');
        if (index === today) {
            bar.classList.add('active');
        }
    });
}

window.addEventListener('load', () => {
    animateChartBars();
    updateActiveChartDay();
});