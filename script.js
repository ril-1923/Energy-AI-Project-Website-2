// Main JavaScript file for CleanPower Solutions Website

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initNavigation();
    initAnimations();
    initForms();
    initCounters();
    initRatingSystem();
    initPasswordToggle();
    initPasswordStrength();
    initEnergyCalculator();
    initServiceExpansion();
});

// Navigation functionality
function initNavigation() {
    const navbar = document.querySelector('.navbar');
    
    // Handle navbar transparency on scroll
    if (document.body.classList.contains('home-page')) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('solid-nav');
                navbar.classList.remove('bg-transparent');
            } else {
                navbar.classList.remove('solid-nav');
                navbar.classList.add('bg-transparent');
            }
        });
    }
    
    // Mobile menu close on link click
    const navLinks = document.querySelectorAll('.nav-link');
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbarCollapse.classList.contains('show')) {
                navbarToggler.click();
            }
        });
    });
}

// Scroll animations
function initAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Observe all fade-in elements
    const fadeElements = document.querySelectorAll('.fade-in, .fade-in-up, .fade-in-left, .fade-in-right');
    fadeElements.forEach(element => {
        observer.observe(element);
    });
}

// Counter animation for statistics
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const speed = 200;
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const counterObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                const increment = target / speed;
                let current = 0;
                
                const updateCounter = () => {
                    if (current < target) {
                        current += increment;
                        counter.textContent = Math.ceil(current);
                        setTimeout(updateCounter, 10);
                    } else {
                        counter.textContent = target;
                    }
                };
                
                updateCounter();
                counterObserver.unobserve(counter);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => {
        counterObserver.observe(counter);
    });
}

// Form handling
function initForms() {
    // Contact form
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Newsletter forms
    const newsletterForms = document.querySelectorAll('#newsletterForm, #contactNewsletterForm');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', handleNewsletterForm);
    });
    
    // Login form
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLoginForm);
    }
    
    // Register form
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegisterForm);
    }
    
    // Forgot password form
    const forgotPasswordForm = document.getElementById('forgotPasswordForm');
    if (forgotPasswordForm) {
        forgotPasswordForm.addEventListener('submit', handleForgotPasswordForm);
    }
    
    // Feedback form
    const feedbackForm = document.getElementById('feedbackForm');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', handleFeedbackForm);
    }
}

// Contact form handler
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        company: document.getElementById('company').value,
        serviceInterest: document.getElementById('serviceInterest').value,
        projectSize: document.getElementById('projectSize').value,
        message: document.getElementById('message').value,
        newsletter: document.getElementById('newsletter').checked
    };
    
    // Simulate form submission
    showNotification('Thank you for your message! We\'ll get back to you within 24 hours.', 'success');
    
    // Reset form
    e.target.reset();
}

// Newsletter form handler
function handleNewsletterForm(e) {
    e.preventDefault();
    
    const email = e.target.querySelector('input[type="email"]').value;
    
    // Simulate subscription
    showNotification('Successfully subscribed to our newsletter!', 'success');
    
    // Reset form
    e.target.reset();
}

// Login form handler
function handleLoginForm(e) {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Simulate login
    showNotification('Login successful! Welcome back.', 'success');
    
    // Redirect to dashboard (simulate)
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1500);
}

// Register form handler
function handleRegisterForm(e) {
    e.preventDefault();
    
    const formData = {
        firstName: document.getElementById('firstName').value,
        lastName: document.getElementById('lastName').value,
        email: document.getElementById('registerEmail').value,
        phone: document.getElementById('phone').value,
        company: document.getElementById('company').value,
        accountType: document.getElementById('accountType').value,
        password: document.getElementById('registerPassword').value,
        newsletter: document.getElementById('subscribeNewsletter').checked
    };
    
    // Validate passwords match
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match!', 'error');
        return;
    }
    
    // Simulate registration
    showNotification('Account created successfully! Please check your email for verification.', 'success');
    
    // Redirect to login
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 2000);
}

// Forgot password form handler
function handleForgotPasswordForm(e) {
    e.preventDefault();
    
    const email = document.getElementById('resetEmail').value;
    
    // Simulate password reset
    showNotification('Password reset link sent to your email!', 'success');
    
    // Close modal
    const modal = bootstrap.Modal.getInstance(document.getElementById('forgotPasswordModal'));
    modal.hide();
    
    // Reset form
    e.target.reset();
}

// Feedback form handler
function handleFeedbackForm(e) {
    e.preventDefault();
    
    const overallRating = document.getElementById('overallRatingValue').value;
    
    if (!overallRating) {
        showNotification('Please provide an overall satisfaction rating.', 'error');
        return;
    }
    
    const formData = {
        name: document.getElementById('customerName').value,
        email: document.getElementById('customerEmail').value,
        service: document.getElementById('serviceUsed').value,
        projectDate: document.getElementById('projectDate').value,
        overallRating: overallRating,
        qualityRating: document.getElementById('qualityRating').value,
        communicationRating: document.getElementById('communicationRating').value,
        timelinessRating: document.getElementById('timelinessRating').value,
        positiveAspects: document.getElementById('positiveAspects').value,
        improvements: document.getElementById('improvements').value,
        additionalComments: document.getElementById('additionalComments').value,
        recommend: document.getElementById('recommendUs').checked,
        allowTestimonial: document.getElementById('allowTestimonial').checked
    };
    
    // Simulate feedback submission
    showNotification('Thank you for your valuable feedback! Your input helps us improve our services.', 'success');
    
    // Reset form
    e.target.reset();
    resetRatings();
}

// Rating system for feedback
function initRatingSystem() {
    const ratingContainers = document.querySelectorAll('.rating-stars');
    
    ratingContainers.forEach(container => {
        const stars = container.querySelectorAll('i');
        const isOverallRating = container.id === 'overallRating';
        const category = container.getAttribute('data-category');
        
        stars.forEach((star, index) => {
            star.addEventListener('click', () => {
                const rating = index + 1;
                
                // Update star display
                stars.forEach((s, i) => {
                    if (i <= index) {
                        s.classList.add('active');
                    } else {
                        s.classList.remove('active');
                    }
                });
                
                // Update hidden input
                if (isOverallRating) {
                    document.getElementById('overallRatingValue').value = rating;
                } else if (category) {
                    document.getElementById(category + 'Rating').value = rating;
                }
            });
            
            star.addEventListener('mouseenter', () => {
                stars.forEach((s, i) => {
                    if (i <= index) {
                        s.style.color = '#F59E0B';
                    } else {
                        s.style.color = '#e5e7eb';
                    }
                });
            });
        });
        
        container.addEventListener('mouseleave', () => {
            stars.forEach(star => {
                if (!star.classList.contains('active')) {
                    star.style.color = '#e5e7eb';
                } else {
                    star.style.color = '#F59E0B';
                }
            });
        });
    });
}

// Reset all ratings
function resetRatings() {
    const allStars = document.querySelectorAll('.rating-stars i');
    allStars.forEach(star => {
        star.classList.remove('active');
        star.style.color = '#e5e7eb';
    });
    
    // Reset hidden inputs
    const ratingInputs = document.querySelectorAll('input[id$="Rating"]');
    ratingInputs.forEach(input => {
        input.value = '';
    });
}

// Password toggle functionality
function initPasswordToggle() {
    const toggleButtons = document.querySelectorAll('#togglePassword, #toggleRegisterPassword');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetId = this.id === 'togglePassword' ? 'loginPassword' : 'registerPassword';
            const passwordInput = document.getElementById(targetId);
            const icon = this.querySelector('i');
            
            if (passwordInput.type === 'password') {
                passwordInput.type = 'text';
                icon.classList.replace('fa-eye', 'fa-eye-slash');
            } else {
                passwordInput.type = 'password';
                icon.classList.replace('fa-eye-slash', 'fa-eye');
            }
        });
    });
}

// Password strength indicator
function initPasswordStrength() {
    const passwordInput = document.getElementById('registerPassword');
    const confirmPasswordInput = document.getElementById('confirmPassword');
    const strengthFill = document.getElementById('passwordStrengthFill');
    const strengthText = document.getElementById('passwordStrengthText');
    const matchError = document.getElementById('passwordMatchError');
    
    if (passwordInput && strengthFill) {
        passwordInput.addEventListener('input', function() {
            const password = this.value;
            const strength = calculatePasswordStrength(password);
            
            // Update strength bar
            strengthFill.className = 'password-strength-fill ' + strength.class;
            strengthText.textContent = strength.text;
            strengthText.style.color = strength.color;
        });
    }
    
    if (confirmPasswordInput && matchError) {
        confirmPasswordInput.addEventListener('input', function() {
            const password = passwordInput.value;
            const confirmPassword = this.value;
            
            if (confirmPassword && password !== confirmPassword) {
                matchError.style.display = 'block';
                this.classList.add('is-invalid');
            } else {
                matchError.style.display = 'none';
                this.classList.remove('is-invalid');
            }
        });
    }
}

// Calculate password strength
function calculatePasswordStrength(password) {
    let score = 0;
    
    if (password.length >= 8) score++;
    if (/[a-z]/.test(password)) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[0-9]/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;
    
    switch (score) {
        case 0:
        case 1:
            return { class: 'weak', text: 'Weak password', color: '#EF4444' };
        case 2:
            return { class: 'fair', text: 'Fair password', color: '#F59E0B' };
        case 3:
        case 4:
            return { class: 'good', text: 'Good password', color: '#3B82F6' };
        case 5:
            return { class: 'strong', text: 'Strong password', color: '#10B981' };
        default:
            return { class: 'weak', text: 'Weak password', color: '#EF4444' };
    }
}

// Energy savings calculator
function initEnergyCalculator() {
    const calculatorForm = document.getElementById('savingsCalculator');
    
    if (calculatorForm) {
        calculatorForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const monthlyBill = parseFloat(document.getElementById('monthlyBill').value);
            const systemSize = parseFloat(document.getElementById('systemSize').value);
            const energyType = document.getElementById('energyType').value;
            
            if (!monthlyBill || !systemSize || !energyType) {
                showNotification('Please fill in all fields to calculate savings.', 'error');
                return;
            }
            
            // Calculate savings based on energy type
            let efficiencyRate = 0.75; // Default 75% reduction
            
            switch (energyType) {
                case 'solar':
                    efficiencyRate = 0.80;
                    break;
                case 'wind':
                    efficiencyRate = 0.70;
                    break;
                case 'hybrid':
                    efficiencyRate = 0.85;
                    break;
            }
            
            const monthlySavings = Math.round(monthlyBill * efficiencyRate);
            const annualSavings = monthlySavings * 12;
            const lifetimeSavings = annualSavings * 25;
            
            // Display results
            document.getElementById('monthlySavings').textContent = monthlySavings.toLocaleString();
            document.getElementById('annualSavings').textContent = annualSavings.toLocaleString();
            document.getElementById('lifetimeSavings').textContent = lifetimeSavings.toLocaleString();
            
            // Show results
            document.getElementById('calculatorResults').style.display = 'block';
            
            // Scroll to results
            document.getElementById('calculatorResults').scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        });
    }
}

// Service expansion functionality
function initServiceExpansion() {
    const expandButtons = document.querySelectorAll('.btn-expand');
    
    expandButtons.forEach(button => {
        button.addEventListener('click', function() {
            const icon = this.querySelector('i');
            const isExpanded = icon.classList.contains('fa-chevron-up');
            
            if (isExpanded) {
                icon.classList.replace('fa-chevron-up', 'fa-chevron-down');
                this.textContent = 'Learn More ';
                this.appendChild(icon);
            } else {
                icon.classList.replace('fa-chevron-down', 'fa-chevron-up');
                this.textContent = 'Show Less ';
                this.appendChild(icon);
            }
        });
    });
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notification => notification.remove());
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification alert alert-${type === 'error' ? 'danger' : type} alert-dismissible fade show`;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 9999;
        min-width: 300px;
        max-width: 500px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
    `;
    
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    // Add to document
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.remove();
        }
    }, 5000);
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Service worker registration for offline functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        navigator.serviceWorker.register('/sw.js')
        .then(function(registration) {
            console.log('ServiceWorker registration successful');
        })
        .catch(function(err) {
            console.log('ServiceWorker registration failed');
        });
    });
}

// Loading state management
function showLoading(button) {
    button.disabled = true;
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Loading...';
    
    // Store original text for restoration
    button.dataset.originalText = originalText;
}

function hideLoading(button) {
    button.disabled = false;
    button.innerHTML = button.dataset.originalText;
}

// Form validation utilities
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const re = /^[\+]?[1-9][\d]{0,15}$/;
    return re.test(phone.replace(/[\s\-\(\)]/g, ''));
}

// Local storage utilities
function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
    } catch (error) {
        console.warn('Could not save to localStorage:', error);
    }
}

function getFromLocalStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.warn('Could not retrieve from localStorage:', error);
        return null;
    }
}

// Theme preference (for future dark mode implementation)
function initThemePreference() {
    const savedTheme = getFromLocalStorage('theme');
    if (savedTheme) {
        document.body.classList.add(savedTheme + '-theme');
    }
}

// Lazy loading for images
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Print functionality
function printPage() {
    window.print();
}

// Share functionality
function shareContent(title, text, url) {
    if (navigator.share) {
        navigator.share({
            title: title,
            text: text,
            url: url
        });
    } else {
        // Fallback to copying URL
        navigator.clipboard.writeText(url).then(() => {
            showNotification('Link copied to clipboard!', 'success');
        });
    }
}

// Error handling
window.addEventListener('error', function(event) {
    console.error('JavaScript error:', event.error);
    // You could send this to an error tracking service
});

// Performance monitoring
window.addEventListener('load', function() {
    const loadTime = performance.now();
    console.log('Page loaded in:', Math.round(loadTime), 'ms');
});