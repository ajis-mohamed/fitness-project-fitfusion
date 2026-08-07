

document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    initializeAnimations();
    updateProgressRings();
});


function initializeEventListeners() {
    // Today Button
    const todayBtn = document.querySelector('.btn-today');
    if (todayBtn) {
        todayBtn.addEventListener('click', handleTodayClick);
    }

    // Add Meal Button
    const addMealBtn = document.querySelector('.btn-add-meal');
    if (addMealBtn) {
        addMealBtn.addEventListener('click', handleAddMealClick);
    }

    // Log Water Button
    const logWaterBtn = document.querySelector('.btn-hydration');
    if (logWaterBtn) {
        logWaterBtn.addEventListener('click', handleLogWaterClick);
    }

    // Recipe Favorite Buttons
    const favoriteButtons = document.querySelectorAll('.recipe-favorite');
    favoriteButtons.forEach(btn => {
        btn.addEventListener('click', handleFavoriteClick);
    });

    // View Full Recipe Buttons
    const recipeButtons = document.querySelectorAll('.btn-recipe');
    recipeButtons.forEach(btn => {
        btn.addEventListener('click', handleViewRecipeClick);
    });

    // Navigation Links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', handleNavigation);
    });

    // Premium Button
    const premiumBtn = document.querySelector('.btn-premium');
    if (premiumBtn) {
        premiumBtn.addEventListener('click', handlePremiumClick);
    }

    // Add touch feedback for mobile
    addTouchFeedback();
}


function handleTodayClick(e) {
    e.preventDefault();
    
    // Add visual feedback
    const btn = e.currentTarget;
    btn.style.transform = 'scale(0.95)';
    setTimeout(() => {
        btn.style.transform = 'scale(1)';
    }, 100);

    // Show toast notification
    showToast('Viewing today\'s meals');
    
    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
}


function handleAddMealClick(e) {
    e.preventDefault();
    showToast('Opening meal selection...');
    
}


function handleLogWaterClick(e) {
    e.preventDefault();
    
    const btn = e.currentTarget;
    const hydrationValue = document.querySelector('.hydration-value .current');
    const progressFill = document.querySelector('.progress-fill');
    
    if (hydrationValue && progressFill) {
        // Get current value
        let current = parseFloat(hydrationValue.textContent);
        
        // Add 0.25L
        current += 0.25;
        
        // Cap at 3.0L
        if (current > 3.0) current = 3.0;
        
        // Update display
        hydrationValue.textContent = current.toFixed(2);
        
        // Update progress bar
        const percentage = (current / 3.0) * 100;
        progressFill.style.width = percentage + '%';
        
        // Show feedback
        showToast(`Water logged! ${current.toFixed(2)}L / 3.0L`);
        
        // Add pulse animation
        btn.style.transform = 'scale(0.95)';
        setTimeout(() => {
            btn.style.transform = 'scale(1)';
        }, 100);
    }
}


function handleFavoriteClick(e) {
    e.preventDefault();
    e.stopPropagation();
    
    const btn = e.currentTarget;
    btn.classList.toggle('liked');
    
    // Add animation
    btn.style.transform = 'scale(1.2)';
    setTimeout(() => {
        btn.style.transform = 'scale(1)';
    }, 200);
    
    const isLiked = btn.classList.contains('liked');
    showToast(isLiked ? 'Added to favorites' : 'Removed from favorites');
}

function handleViewRecipeClick(e) {
    e.preventDefault();
    
    const card = e.currentTarget.closest('.recipe-card');
    const recipeName = card.querySelector('.recipe-title').textContent;
    
    showToast(`Opening recipe: ${recipeName}`);
    // In a real app, navigate to recipe detail page
}


function handleNavigation(e) {
    const link = e.currentTarget;
    
    // Don't navigate (for demo)
    if (!link.href.includes('http')) {
        e.preventDefault();
    }
    
    // Update active state
    document.querySelectorAll('.nav-link').forEach(l => {
        l.classList.remove('active');
    });
    link.classList.add('active');
}


function handlePremiumClick(e) {
    e.preventDefault();
    showToast('Upgrading to Premium...');
    // In a real app, navigate to premium subscription page
}


function initializeAnimations() {
    // Create Intersection Observer for fade-in animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards
    document.querySelectorAll('.card, .meal-card, .recipe-card').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.3s ease-out, transform 0.3s ease-out';
        observer.observe(el);
    });
}


function updateProgressRings() {
    const rings = document.querySelectorAll('.ring-fill');
    
    rings.forEach((ring, index) => {
        // Add staggered animation
        setTimeout(() => {
            ring.style.opacity = '1';
        }, index * 100);
    });
}


function showToast(message) {
    // Create toast element
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    
    // Add styles
    Object.assign(toast.style, {
        position: 'fixed',
        bottom: '24px',
        left: '50%',
        transform: 'translateX(-50%)',
        backgroundColor: '#2563eb',
        color: 'white',
        padding: '12px 24px',
        borderRadius: '9999px',
        fontSize: '14px',
        fontWeight: '500',
        boxShadow: '0px 10px 40px -10px rgba(37, 99, 235, 0.3)',
        zIndex: '1000',
        animation: 'slideUp 0.3s ease-out',
        opacity: '1'
    });
    
    // Add to page
    document.body.appendChild(toast);
    
    // Remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'slideDown 0.3s ease-out forwards';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

function addTouchFeedback() {
    const touchElements = document.querySelectorAll('button, a');
    
    touchElements.forEach(el => {
        el.addEventListener('touchstart', function() {
            this.style.transform = 'scale(0.95)';
        });
        
        el.addEventListener('touchend', function() {
            this.style.transform = 'scale(1)';
        });
    });
}


function formatTime(date) {
    return date.toLocaleTimeString('en-US', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });
}


function formatCalories(calories) {
    return Math.round(calories).toLocaleString();
}


function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}


const handleResize = debounce(() => {
    const isMobile = window.innerWidth < 768;
    const sideNav = document.querySelector('.side-nav');
    
    if (isMobile && sideNav) {
        // Adjust layout for mobile
        sideNav.style.position = 'fixed';
    }
}, 250);

window.addEventListener('resize', handleResize);


const UserData = {
    
    saveMeal: function(mealData) {
        const meals = this.getMeals();
        meals.push({
            ...mealData,
            timestamp: new Date().toISOString()
        });
        localStorage.setItem('fitfusion_meals', JSON.stringify(meals));
    },

    
    getMeals: function() {
        const meals = localStorage.getItem('fitfusion_meals');
        return meals ? JSON.parse(meals) : [];
    },

   
    saveHydration: function(amount) {
        const today = new Date().toDateString();
        const hydrationData = JSON.parse(localStorage.getItem('fitfusion_hydration') || '{}');
        hydrationData[today] = (hydrationData[today] || 0) + amount;
        localStorage.setItem('fitfusion_hydration', JSON.stringify(hydrationData));
    },

    /**
     * Get today's hydration
     */
    getTodayHydration: function() {
        const today = new Date().toDateString();
        const hydrationData = JSON.parse(localStorage.getItem('fitfusion_hydration') || '{}');
        return hydrationData[today] || 0;
    },

    /**
     * Save favorite recipes
     */
    saveFavorite: function(recipeId) {
        const favorites = JSON.parse(localStorage.getItem('fitfusion_favorites') || '[]');
        if (!favorites.includes(recipeId)) {
            favorites.push(recipeId);
            localStorage.setItem('fitfusion_favorites', JSON.stringify(favorites));
        }
    },

    /**
     * Remove from favorites
     */
    removeFavorite: function(recipeId) {
        const favorites = JSON.parse(localStorage.getItem('fitfusion_favorites') || '[]');
        const index = favorites.indexOf(recipeId);
        if (index > -1) {
            favorites.splice(index, 1);
            localStorage.setItem('fitfusion_favorites', JSON.stringify(favorites));
        }
    },

    /**
     * Get all favorites
     */
    getFavorites: function() {
        return JSON.parse(localStorage.getItem('fitfusion_favorites') || '[]');
    }
};


function trackEvent(eventName, eventData) {
    // In a real app, this would send data to analytics service
    console.log(`[Analytics] ${eventName}:`, eventData);
}

// Log page view
trackEvent('page_view', {
    page: 'meal_planner',
    timestamp: new Date().toISOString()
});

document.addEventListener('keydown', (e) => {
    // Ctrl/Cmd + N: New meal
    if ((e.ctrlKey || e.metaKey) && e.key === 'n') {
        e.preventDefault();
        document.querySelector('.btn-add-meal')?.click();
    }

    // Ctrl/Cmd + T: Today
    if ((e.ctrlKey || e.metaKey) && e.key === 't') {
        e.preventDefault();
        document.querySelector('.btn-today')?.click();
    }

    // Ctrl/Cmd + W: Log water
    if ((e.ctrlKey || e.metaKey) && e.key === 'w') {
        e.preventDefault();
        document.querySelector('.btn-hydration')?.click();
    }
});



window.FitFusionMealPlanner = {
    UserData,
    trackEvent,
    showToast
};

console.log('✨ FitFusion Meal Planner initialized');