// Subscription JavaScript - TalantaScout

document.addEventListener('DOMContentLoaded', function() {
    initSubscriptionPage();
    initCurrencyToggle();
    initPlanSelection();
});

// Initialize subscription page
function initSubscriptionPage() {
    renderSubscriptionPlans('ksh');
    setupSkipTrial();
}

// Currency toggle functionality
function initCurrencyToggle() {
    const currencyBtns = document.querySelectorAll('.currency-btn');
    
    currencyBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const currency = this.dataset.currency;
            
            // Update active button
            currencyBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Re-render plans with new currency
            renderSubscriptionPlans(currency);
        });
    });
}

// Plan selection functionality
function initPlanSelection() {
    document.addEventListener('click', function(e) {
        if (e.target.closest('.btn-primary')) {
            const planCard = e.target.closest('.plan-card');
            const planName = planCard.dataset.plan;
            const currency = document.querySelector('.currency-btn.active').dataset.currency;
            
            handlePlanSelection(planName, currency);
        }
    });
}

// Render subscription plans
function renderSubscriptionPlans(currency) {
    const plansGrid = document.getElementById('plansGrid');
    const plans = getSubscriptionPlans();
    
    plansGrid.innerHTML = Object.keys(plans).map(planKey => {
        const plan = plans[planKey];
        const price = currency === 'ksh' ? plan.ksh : plan.usd;
        const currencySymbol = currency === 'ksh' ? 'KSh' : '$';
        
        return `
            <div class="plan-card ${planKey === 'silver' ? 'featured' : ''}" data-plan="${planKey}">
                ${planKey === 'silver' ? '<div class="plan-badge">Most Popular</div>' : ''}
                
                <div class="plan-header">
                    <h3 class="plan-name">${plan.name}</h3>
                    <p class="plan-description">Perfect for ${getPlanDescription(planKey)}</p>
                </div>
                
                <div class="plan-price">
                    <div class="price-amount">
                        ${currencySymbol} ${price}
                        <span class="price-currency">${currency === 'ksh' ? '' : 'USD'}</span>
                    </div>
                    <div class="price-period">per month</div>
                </div>
                
                <ul class="plan-features">
                    ${plan.features.map(feature => `
                        <li>
                            <i class="fas fa-check"></i>
                            ${feature}
                        </li>
                    `).join('')}
                </ul>
                
                <button class="btn btn-primary">
                    <i class="fas fa-rocket"></i>
                    Get Started
                </button>
            </div>
        `;
    }).join('');
}

// Get subscription plans data
function getSubscriptionPlans() {
    return {
        basic: {
            name: 'Basic',
            ksh: 100,
            usd: 20,
            features: [
                'Basic player profile',
                'Limited search access',
                'Community forum access',
                'Email support',
                'Basic analytics'
            ]
        },
        bronze: {
            name: 'Bronze',
            ksh: 500,
            usd: 50,
            features: [
                'Everything in Basic',
                'Enhanced profile visibility',
                '10 scout messages/month',
                'Performance tracking',
                'Priority email support',
                'Training video uploads'
            ]
        },
        silver: {
            name: 'Silver',
            ksh: 2000,
            usd: 100,
            features: [
                'Everything in Bronze',
                'Unlimited messaging',
                'Advanced search filters',
                'AI-powered matching',
                'Video analysis tools',
                'Phone & email support',
                'Recruitment alerts'
            ]
        },
        gold: {
            name: 'Gold',
            ksh: 5000,
            usd: 200,
            features: [
                'Everything in Silver',
                'Premium profile placement',
                'Personal talent agent',
                'Advanced analytics dashboard',
                'Custom training plans',
                '24/7 priority support',
                'International exposure'
            ]
        },
        platinum: {
            name: 'Platinum',
            ksh: 10000,
            usd: 350,
            features: [
                'Everything in Gold',
                'Dedicated account manager',
                'VIP academy access',
                'Professional video production',
                'Trial session arrangements',
                'Contract negotiation support',
                'Global scouting network'
            ]
        }
    };
}

// Get plan description
function getPlanDescription(planKey) {
    const descriptions = {
        basic: 'beginners starting their football journey',
        bronze: 'amateur players seeking more exposure',
        silver: 'serious players ready for professional opportunities',
        gold: 'advanced players targeting professional contracts',
        platinum: 'elite athletes seeking international opportunities'
    };
    
    return descriptions[planKey] || 'football enthusiasts';
}

// Handle plan selection
function handlePlanSelection(planName, currency) {
    const plans = getSubscriptionPlans();
    const selectedPlan = plans[planName];
    const price = currency === 'ksh' ? selectedPlan.ksh : selectedPlan.usd;
    const currencySymbol = currency === 'ksh' ? 'KSh' : '$';
    
    // Show loading state
    const button = event.target;
    const originalText = button.innerHTML;
    button.innerHTML = '<span class="loading"></span> Processing...';
    button.disabled = true;
    
    // Simulate payment processing
    setTimeout(() => {
        // In a real application, this would redirect to payment gateway
        const confirmMessage = `You selected ${selectedPlan.name} plan for ${currencySymbol} ${price} per month. In a real application, you would be redirected to payment processing.`;
        
        alert(confirmMessage);
        
        // Reset button
        button.innerHTML = originalText;
        button.disabled = false;
        
        // Redirect to dashboard (simulated)
        // window.location.href = 'dashboard.html';
    }, 2000);
}

// Setup skip trial functionality
function setupSkipTrial() {
    const skipBtn = document.getElementById('skipTrial');
    
    if (skipBtn) {
        skipBtn.addEventListener('click', function() {
            if (confirm('Are you sure you want to continue with the Basic plan? You can upgrade anytime.')) {
                // Show loading state
                const originalText = this.innerHTML;
                this.innerHTML = '<span class="loading"></span> Continuing...';
                this.disabled = true;
                
                // Simulate processing
                setTimeout(() => {
                    alert('Welcome to TalantaScout! You can upgrade your plan anytime from your dashboard.');
                    // Redirect to dashboard
                    // window.location.href = 'dashboard.html';
                }, 1500);
            }
        });
    }
}

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { getSubscriptionPlans };
}
// Update the handlePlanSelection function in subscription.js
function handlePlanSelection(planName, currency) {
    const plans = getSubscriptionPlans();
    const selectedPlan = plans[planName];
    const price = currency === 'ksh' ? selectedPlan.ksh : selectedPlan.usd;
    const currencySymbol = currency === 'ksh' ? 'KSh' : '$';
    
    // Show loading state
    const button = event.target;
    const originalText = button.innerHTML;
    button.innerHTML = '<span class="loading"></span> Processing...';
    button.disabled = true;
    
    // Simulate payment processing
    setTimeout(() => {
        // Store plan selection
        localStorage.setItem('selectedPlan', planName);
        localStorage.setItem('planCurrency', currency);
        
        // Show success message
        showMessage(`Success! ${selectedPlan.name} plan selected. Redirecting to profile setup...`, 'success');
        
        // Redirect to plan selection/profile setup
        setTimeout(() => {
            window.location.href = 'plan-selection.html';
        }, 2000);
        
        // Reset button (though we're redirecting)
        button.innerHTML = originalText;
        button.disabled = false;
        
    }, 2000);
}

// Add showMessage function to subscription.js if not present
function showMessage(text, type) {
    // Similar implementation to auth.js
    const message = document.createElement('div');
    message.className = `message ${type}`;
    message.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        ${text}
    `;
    
    const container = document.querySelector('.subscription-container');
    container.insertBefore(message, container.firstChild);
    
    setTimeout(() => message.remove(), 5000);
}
// Update the handlePlanSelection function in subscription.js
function handlePlanSelection(planName, currency) {
    const plans = getSubscriptionPlans();
    const selectedPlan = plans[planName];
    const price = currency === 'ksh' ? selectedPlan.ksh : selectedPlan.usd;
    const currencySymbol = currency === 'ksh' ? 'KSh' : '$';
    
    // Show loading state
    const button = event.target;
    const originalText = button.innerHTML;
    button.innerHTML = '<span class="loading"></span> Processing...';
    button.disabled = true;
    
    // Simulate payment processing
    setTimeout(() => {
        // Store plan selection
        localStorage.setItem('selectedPlan', planName);
        localStorage.setItem('planCurrency', currency);
        localStorage.setItem('subscriptionActive', 'true');
        
        // Show success message
        showMessage(`Success! ${selectedPlan.name} plan selected. Redirecting to profile setup...`, 'success');
        
        // Redirect to plan selection/profile setup
        setTimeout(() => {
            window.location.href = 'plan-selection.html';
        }, 2000);
        
        // Reset button (though we're redirecting)
        button.innerHTML = originalText;
        button.disabled = false;
        
    }, 2000);
}

// Add showMessage function to subscription.js
function showMessage(text, type) {
    const message = document.createElement('div');
    message.className = `message ${type}`;
    message.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        ${text}
    `;
    
    const container = document.querySelector('.subscription-container');
    container.insertBefore(message, container.firstChild);
    
    setTimeout(() => {
        if (message.parentNode) {
            message.remove();
        }
    }, 5000);
}