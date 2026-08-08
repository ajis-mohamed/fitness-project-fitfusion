// FitFusion Dashboard - JavaScript Functionality

document.addEventListener('DOMContentLoaded', function() {
    initializeProgressRing();
    initializeWaterTracker();
    initializeButtons();
    initializeNotifications();
    initializeBMICalculator(); 
     initializeDailyBurn();

     const darkMode =
    localStorage.getItem('darkMode') === 'true';

document.body.classList.toggle(
    'dark-mode',
    darkMode
);

document.getElementById('darkModeToggle').checked =
    darkMode;
});


// Progress Ring Animation
function initializeProgressRing() {
    const progressRing = document.querySelector('.progress-ring-circle');
    if (progressRing) {
        // Animate on page load
        setTimeout(() => {
            progressRing.classList.add('animated');
        }, 300);
    }
}

// Water Tracker Functionality
function initializeWaterTracker() {
    const glassAdd = document.querySelector('.glass-add');
    let glassCount = 6;

    glassAdd.addEventListener('click', function() {
        if (glassCount < 8) {
            glassCount++;
            updateWaterGlasses(glassCount);
            showFeedback('Glass added! Great hydration progress!');
        } else {
            showFeedback('Daily goal reached! 🎉', 'success');
        }
    });

    // Initialize glasses
    updateWaterGlasses(glassCount);
}

function updateWaterGlasses(count) {
    const glasses = document.querySelectorAll('.glass:not(.glass-add)');
    glasses.forEach((glass, index) => {
        glass.classList.remove('glass-full', 'glass-half');
        if (index < count) {
            if (index === count - 1 && count !== Math.floor(count)) {
                glass.classList.add('glass-half');
            } else if (index < count) {
                glass.classList.add('glass-full');
            }
        }
    });
}

// Button Interactions
function initializeButtons() {
    // Start Workout Button
    const startWorkoutBtn = document.querySelector('.btn-primary');
    startWorkoutBtn.addEventListener('click', function() {
        showFeedback('🏋️ Workout started! Let\'s crush it!', 'success');
    });

    // View All Notifications
    const viewAllBtn = document.querySelector('.btn-view-all');
    viewAllBtn.addEventListener('click', function() {
        showFeedback('Loading all notifications...', 'info');
    });

    // Icon buttons
    const notificationBtn = document.querySelector('.notification-btn');
    const settingsBtn = document.querySelector('.settings-btn');

    notificationBtn.addEventListener('click', function() {
        showFeedback('You have 2 new notifications', 'info');
    });

  settingsBtn.addEventListener('click', function() {
    document.getElementById('settingsPanel').style.display = 'flex';
});

const settingsPanel = document.getElementById('settingsPanel');
const closeBtn = document.getElementById('closeSettings');
const saveBtn = document.getElementById('saveSettings');

closeBtn.addEventListener('click', () => {
    settingsPanel.style.display = 'none';
});

saveBtn.addEventListener('click', () => {

    const darkMode =
        document.getElementById('darkModeToggle').checked;

    const stepGoal =
        document.getElementById('stepGoal').value;

    const burnGoalValue =
        document.getElementById('burnGoalInput').value;

    document.body.classList.toggle(
        'dark-mode',
        darkMode
    );

    localStorage.setItem('darkMode', darkMode);
    localStorage.setItem('stepGoal', stepGoal);
    localStorage.setItem('burnGoal', burnGoalValue);

    showFeedback('⚙️ Settings Saved!', 'success');

    settingsPanel.style.display = 'none';
});
}

// Notification Interactions
function initializeNotifications() {
    const notificationItems = document.querySelectorAll('.notification-item');
    
    notificationItems.forEach(item => {
        item.addEventListener('click', function() {
            showFeedback('Notification opened', 'info');
        });

        item.addEventListener('mouseenter', function() {
            this.style.backgroundColor = 'rgba(37, 99, 235, 0.05)';
        });

        item.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '';
        });
    });
}

// Feedback Toast Notification
function showFeedback(message, type = 'info') {
    const toast = document.createElement('div');
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        background: ${type === 'success' ? '#00687a' : type === 'info' ? '#0049c6' : '#d32f2f'};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        font-size: 14px;
        box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.15);
        animation: slideInUp 0.3s ease-out;
        z-index: 1000;
        max-width: 300px;
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOutDown 0.3s ease-out';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            transform: translateY(100%);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }

    @keyframes slideOutDown {
        from {
            transform: translateY(0);
            opacity: 1;
        }
        to {
            transform: translateY(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Data Update Simulation (Optional)
function updateDashboardData() {
    // Simulate real-time data updates
    const stepsValue = document.querySelector('.steps-value');
    const currentSteps = parseInt(stepsValue.textContent.replace(/,/g, ''));
    const newSteps = currentSteps + Math.floor(Math.random() * 50);
    stepsValue.textContent = newSteps.toLocaleString();

    // Update progress bar
    const progressFill = document.querySelector('.progress-fill');
    const newProgress = (newSteps / 10000) * 100;
    progressFill.style.width = Math.min(newProgress, 100) + '%';
}

// Update dashboard every 30 seconds (optional feature)
setInterval(updateDashboardData, 30000);

// Keyboard Shortcuts
document.addEventListener('keydown', function(event) {
    // Press 'W' to start workout
    if (event.key === 'w' || event.key === 'W') {
        document.querySelector('.btn-primary').click();
    }
    // Press 'H' for hydration reminder
    if (event.key === 'h' || event.key === 'H') {
        showFeedback('💧 Don\'t forget to stay hydrated!', 'info');
    }
});

// Chart Bar Animation
function animateChartBars() {
    const bars = document.querySelectorAll('.chart-bar .bar');
    bars.forEach((bar, index) => {
        const height = bar.style.height;
        bar.style.height = '0';
        setTimeout(() => {
            bar.style.transition = 'height 0.5s ease-out';
            bar.style.height = height;
        }, index * 50);
    });
}

// Run chart animation on page load
window.addEventListener('load', animateChartBars);

// Active Chart Day - Update based on current day
function updateActiveChartDay() {
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const today = new Date().getDay();
    const chartBars = document.querySelectorAll('.chart-bar');
    
    chartBars.forEach((bar, index) => {
        bar.classList.remove('active');
        if (index === today) {
            bar.classList.add('active');
        }
    });
}

// Initialize on page load
window.addEventListener('load', updateActiveChartDay);

// Local Storage for user preferences
const preferenceKeys = {
    waterIntake: 'fitfusion_water_intake',
    dailySteps: 'fitfusion_daily_steps',
    darkMode: 'fitfusion_dark_mode'
};

function savePreference(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
}

function getPreference(key) {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
}

// Optional: Dark Mode Toggle
function initializeDarkMode() {
    const preference = getPreference(preferenceKeys.darkMode);
    if (preference) {
        document.body.classList.toggle('dark-mode', preference);
    }
}

// Enhanced Button Feedback
document.querySelectorAll('.icon-button').forEach(button => {
    button.addEventListener('click', function() {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
    });
});

// Performance Optimization: Lazy load images
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    imageObserver.unobserve(img);
                }
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => imageObserver.observe(img));
}

function initializeDailyBurn() {
    const burnCard = document.querySelector('.card-burn');
    const burnValue = document.querySelector('.progress-value');
    const burnGoal = document.querySelector('.progress-goal');
    const ring = document.querySelector('.progress-ring-circle');

    let currentBurn = 1840;
    const goal = 2400;

    burnCard.addEventListener('click', () => {
        const calories = parseInt(
            prompt("Enter calories burned:")
        );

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
        }
    });
}

function updateBurnRing(current, goal) {
    const ring = document.querySelector('.progress-ring-circle');

    const radius = 56;
    const circumference = 2 * Math.PI * radius;

    const progress = Math.min(current / goal, 1);

    ring.style.strokeDasharray = circumference;
    ring.style.strokeDashoffset =
        circumference - (progress * circumference);

    if (progress >= 1) {
        ring.style.stroke = "#22c55e";
    } else {
        ring.style.stroke = "#0049c6";
    }
}

initializeBMICalculator();

function initializeBMICalculator() {
    const bmiIcon = document.querySelector('.info-icon');

    bmiIcon.addEventListener('click', function () {
        const weight = prompt("Enter your weight (kg):");
        const height = prompt("Enter your height (cm):");

        if (!weight || !height) return;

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

        showFeedback(`BMI: ${bmi} (${status})`, "success");

        document.querySelector('.bmi-value').textContent = bmi;
        document.querySelector('.bmi-status').textContent = status;
    });
}

// Console greeting
console.log('%c🏋️ Welcome to FitFusion Dashboard!', 'font-size: 24px; font-weight: bold; color: #0049c6;');
console.log('%cPress W to start a workout, H for hydration reminders!', 'font-size: 12px; color: #434655;');