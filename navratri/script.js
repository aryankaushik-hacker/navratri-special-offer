// Navratri Offer Website - Ad Watching System
class NavratriOffer {
    constructor() {
        this.totalAds = 10;
        this.currentAd = 0;
        this.completedAds = 0;
        this.adDuration = 20; // seconds
        this.activeTimers = new Map();
        this.completedAdsSet = new Set();

        this.initializeElements();
        this.bindEvents();
        this.updateProgress();
    }

    initializeElements() {
        // Progress elements
        this.progressBar = document.getElementById('progressBar');
        this.currentAdSpan = document.getElementById('currentAd');

        // Ad elements
        this.adButtons = {
            header: document.querySelector('#headerTimer + .ad-button'),
            inline: document.querySelector('#inlineTimer + .ad-button'),
            sidebar: document.querySelector('#sidebarTimer + .ad-button'),
            footer: document.querySelector('#footerTimer + .ad-button')
        };

        this.adTimers = {
            header: document.getElementById('headerTimer'),
            inline: document.getElementById('inlineTimer'),
            sidebar: document.getElementById('sidebarTimer'),
            footer: document.getElementById('footerTimer')
        };

        this.adStatuses = {
            header: document.getElementById('headerStatus'),
            inline: document.getElementById('inlineStatus'),
            sidebar: document.getElementById('sidebarStatus'),
            footer: document.getElementById('footerStatus')
        };

        // Modal
        this.successModal = document.getElementById('successModal');
    }

    bindEvents() {
        // Add click handlers to all ad buttons
        Object.keys(this.adButtons).forEach(location => {
            this.adButtons[location].addEventListener('click', () => {
                this.startAd(location);
            });
        });
    }

    startAd(location) {
        // Check if ad is already completed
        if (this.completedAdsSet.has(location)) {
            this.showStatus(location, 'Already completed! ✅', 'completed');
            return;
        }

        // Check if another ad is currently running
        if (this.activeTimers.size > 0) {
            this.showNotification('Please wait for the current ad to finish!');
            return;
        }

        // Start the ad
        this.showStatus(location, 'Ad started... ⏳', 'active');
        this.startTimer(location);
    }

    startTimer(location) {
        let timeLeft = this.adDuration;
        const timerElement = this.adTimers[location];
        const buttonElement = this.adButtons[location];

        // Disable button and update timer display
        buttonElement.disabled = true;
        timerElement.textContent = timeLeft;

        const timer = setInterval(() => {
            timeLeft--;
            timerElement.textContent = timeLeft;

            if (timeLeft <= 0) {
                this.completeAd(location, timer);
            }
        }, 1000);

        // Store timer reference
        this.activeTimers.set(location, timer);

        // Add visual feedback
        timerElement.style.animation = 'timerPulse 0.5s ease-in-out infinite';
    }

    completeAd(location, timer) {
        // Clear timer
        clearInterval(timer);
        this.activeTimers.delete(location);

        // Mark ad as completed
        this.completedAdsSet.add(location);
        this.completedAds++;

        // Update UI
        this.showStatus(location, 'Ad Completed ✅ + Progress Updated', 'completed');
        this.updateProgress();

        // Re-enable button for potential restart
        this.adButtons[location].disabled = false;
        this.adTimers[location].style.animation = '';

        // Check if all ads are completed
        if (this.completedAds >= this.totalAds) {
            this.showSuccess();
        }
    }

    updateProgress() {
        const progressPercentage = (this.completedAds / this.totalAds) * 100;
        const progressBarFill = this.progressBar.querySelector('::after') || this.progressBar;

        // Update progress bar width
        this.progressBar.style.setProperty('--progress-width', `${progressPercentage}%`);

        // Update current ad count
        this.currentAdSpan.textContent = this.completedAds;

        // Update progress bar animation
        if (progressPercentage > 0) {
            this.progressBar.classList.add('active');
        }
    }

    showStatus(location, message, type) {
        const statusElement = this.adStatuses[location];
        statusElement.textContent = message;
        statusElement.className = `ad-status ${type}`;

        // Add animation
        statusElement.style.animation = 'statusFadeIn 0.5s ease';

        // Clear animation after it completes
        setTimeout(() => {
            statusElement.style.animation = '';
        }, 500);

        // Auto-clear status after 3 seconds
        setTimeout(() => {
            if (statusElement.textContent === message) {
                statusElement.textContent = '';
            }
        }, 3000);
    }

    showNotification(message) {
        // Create temporary notification
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(45deg, #ff6b6b, #4ecdc4);
            color: white;
            padding: 15px 20px;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.2);
            z-index: 1001;
            animation: slideInRight 0.5s ease;
        `;

        document.body.appendChild(notification);

        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutRight 0.5s ease';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 500);
        }, 3000);
    }

    showSuccess() {
        // Show success modal
        this.successModal.style.display = 'block';

        // Add celebration effect
        this.celebrate();
    }

    celebrate() {
        // Create floating celebration elements
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                this.createFloatingElement();
            }, i * 100);
        }
    }

    createFloatingElement() {
        const symbols = ['🎉', '🪔', '✨', '🎊', '💫', '🌟'];
        const symbol = symbols[Math.floor(Math.random() * symbols.length)];

        const element = document.createElement('div');
        element.textContent = symbol;
        element.style.cssText = `
            position: fixed;
            left: ${Math.random() * 100}%;
            top: 100%;
            font-size: ${20 + Math.random() * 30}px;
            pointer-events: none;
            z-index: 1002;
            animation: floatUp ${2 + Math.random() * 3}s ease-out forwards;
        `;

        document.body.appendChild(element);

        // Remove element after animation
        setTimeout(() => {
            if (document.body.contains(element)) {
                document.body.removeChild(element);
            }
        }, 5000);
    }

    closeModal() {
        this.successModal.style.display = 'none';
    }
}

// Add CSS animations for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes statusFadeIn {
        from { opacity: 0; transform: translateY(-10px); }
        to { opacity: 1; transform: translateY(0); }
    }

    @keyframes slideInRight {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }

    @keyframes slideOutRight {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }

    @keyframes floatUp {
        0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) rotate(360deg);
            opacity: 0;
        }
    }

    .progress-bar.active::after {
        width: var(--progress-width, 0%);
    }

    .ad-status.completed {
        color: #4caf50;
        font-weight: 600;
    }

    .ad-status.active {
        color: #ff9800;
        font-weight: 600;
    }
`;
document.head.appendChild(style);

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const navratriOffer = new NavratriOffer();

    // Add some festive touches
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('ad-button') && !e.target.disabled) {
            // Add click effect
            const ripple = document.createElement('div');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255,255,255,0.6);
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;

            const rect = e.target.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = (e.clientX - rect.left - size / 2) + 'px';
            ripple.style.top = (e.clientY - rect.top - size / 2) + 'px';

            e.target.style.position = 'relative';
            e.target.appendChild(ripple);

            setTimeout(() => {
                if (ripple.parentNode) {
                    ripple.parentNode.removeChild(ripple);
                }
            }, 600);
        }
    });

    // Add ripple animation
    const rippleStyle = document.createElement('style');
    rippleStyle.textContent = `
        @keyframes ripple {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(rippleStyle);
});
