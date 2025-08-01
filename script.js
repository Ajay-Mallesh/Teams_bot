// Teams Status Bot Preview JavaScript

// Show/hide different cards
function showCard(cardId) {
    // Hide all cards
    const cards = ['welcomeCard', 'statusCard', 'customCard', 'confirmationCard'];
    cards.forEach(id => {
        document.getElementById(id).classList.add('hidden');
    });
    
    // Show the requested card
    document.getElementById(cardId).classList.remove('hidden');
    
    // Smooth scroll to the card
    document.getElementById(cardId).scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
    });
}

function showWelcomeCard() {
    showCard('welcomeCard');
}

function showStatusCard() {
    showCard('statusCard');
}

function showCustomCard() {
    showCard('customCard');
}

function showConfirmation(status, message) {
    document.getElementById('confirmedStatus').textContent = status;
    showCard('confirmationCard');
}

// Handle status update from the status form
function updateStatus() {
    const statusSelect = document.getElementById('statusSelect');
    
    const selectedStatus = statusSelect.options[statusSelect.selectedIndex].text;
    
    // Simulate API call delay
    const updateBtn = event.target;
    updateBtn.textContent = 'Updating...';
    updateBtn.disabled = true;
    
    setTimeout(() => {
        showConfirmation(selectedStatus, '');
        updateBtn.textContent = 'Update Status';
        updateBtn.disabled = false;
    }, 1000);
}

// Handle custom status selection
function setCustomStatus(displayName, status) {
    // Add click animation
    event.target.style.transform = 'scale(0.95)';
    setTimeout(() => {
        event.target.style.transform = '';
    }, 150);
    
    // Simulate API call delay
    setTimeout(() => {
        showConfirmation(status, '');
    }, 500);
}

// Add some interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to cards
    const cards = document.querySelectorAll('.adaptive-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Add typing simulation for text inputs
    const textInputs = document.querySelectorAll('.text-input');
    textInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.placeholder = 'Type your message...';
        });
        
        input.addEventListener('blur', function() {
            this.placeholder = 'Add a custom message...';
        });
    });
    
    // Add dropdown interaction
    const statusSelect = document.getElementById('statusSelect');
    statusSelect.addEventListener('change', function() {
        // Visual feedback on selection
        this.style.borderColor = '#13aa52';
        setTimeout(() => {
            this.style.borderColor = '#e1e5e9';
        }, 1000);
    });
    
    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Press 'H' for help/welcome
        if (e.key.toLowerCase() === 'h' && !e.target.matches('input, select')) {
            showWelcomeCard();
        }
        // Press 'S' for status
        if (e.key.toLowerCase() === 's' && !e.target.matches('input, select')) {
            showStatusCard();
        }
        // Press 'C' for custom
        if (e.key.toLowerCase() === 'c' && !e.target.matches('input, select')) {
            showCustomCard();
        }
        // Press 'Enter' to submit forms
        if (e.key === 'Enter' && e.target.matches('.text-input')) {
            updateStatus();
        }
    });
    
    // Show welcome card by default
    showWelcomeCard();
    
    // Add some demo data animation
    setTimeout(() => {
        addWelcomeAnimation();
    }, 500);
});

function addWelcomeAnimation() {
    const welcomeCard = document.getElementById('welcomeCard');
    welcomeCard.style.animation = 'slideIn 0.6s ease-out';
}

// Simulate real-time status updates
function simulateStatusUpdate() {
    const statuses = [
        { status: 'Available', message: 'Ready to help!' },
        { status: 'Busy', message: 'In a meeting' },
        { status: 'Away', message: 'Step away from desk' }
    ];
    
    const randomStatus = statuses[Math.floor(Math.random() * statuses.length)];
    showConfirmation(randomStatus.status, randomStatus.message);
}

// Add tooltip functionality
function addTooltips() {
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function(e) {
            // Create tooltip based on button text
            let tooltipText = '';
            switch(this.textContent.trim()) {
                case 'Set Status':
                    tooltipText = 'Choose from standard Teams status options';
                    break;
                case 'Custom Status':
                    tooltipText = 'Quick access to preset custom status options';
                    break;
                case 'Update Status':
                    tooltipText = 'Apply the selected status to your Teams profile';
                    break;
                default:
                    return;
            }
            
            // Show tooltip (simplified version)
            this.title = tooltipText;
        });
    });
}

// Initialize tooltips
document.addEventListener('DOMContentLoaded', addTooltips);

// Export functions for testing
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        showWelcomeCard,
        showStatusCard,
        showCustomCard,
        updateStatus,
        setCustomStatus
    };
}
