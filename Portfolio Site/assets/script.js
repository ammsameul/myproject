document.addEventListener('DOMContentLoaded', function() {
    initializeEventListeners();
    smoothScroll();
    formValidation();
    updateLiveDateTime();
    setInterval(updateLiveDateTime, 1000);
});


function initializeEventListeners() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
}


function smoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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
}


function handleFormSubmit(e) {
    e.preventDefault();

    const fullName = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const subject = document.getElementById('subject').value.trim();
    const message = document.getElementById('message').value.trim();
    const terms = document.getElementById('terms').checked;

    if (!fullName || !email || !subject || !message) {
        showMessage('Please fill in all required fields.', 'error');
        return;
    }

    if (!isValidEmail(email)) {
        showMessage('Please enter a valid email address.', 'error');
        return;
    }

    if (!terms) {
        showMessage('Please agree to the terms and conditions.', 'error');
        return;
    }

    submitForm(fullName, email, subject, message);
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function submitForm(fullName, email, subject, message) {
    // Disable submit button
    const submitBtn = document.querySelector('#contactForm button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Sending...';

    // Simulate API call with setTimeout
    setTimeout(() => {
        // In a real application, you would send the data to a backend server
        console.log('Form Data:', {
            fullName,
            email,
            subject,
            message,
            timestamp: new Date().toISOString()
        });

        // Success message
        showMessage('Thank you! Your message has been sent successfully. We will get back to you soon.', 'success');

        // Reset form
        document.getElementById('contactForm').reset();

        // Re-enable button
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Send Message';

        // Clear message after 5 seconds
        setTimeout(() => {
            clearMessage();
        }, 5000);
    }, 1500);
}

// Show Message
function showMessage(message, type) {
    const messageDiv = document.getElementById('formMessage');
    const alertClass = type === 'success' ? 'alert-success' : 'alert-danger';
    messageDiv.innerHTML = `<div class="alert ${alertClass} alert-dismissible fade show" role="alert">
        <strong>${type === 'success' ? 'Success!' : 'Error!'}</strong> ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    </div>`;
}

// Clear Message
function clearMessage() {
    const messageDiv = document.getElementById('formMessage');
    messageDiv.innerHTML = '';
}

// Active Navigation Link
function setActiveNavLink() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');

    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
}

// Call active nav link on page load
window.addEventListener('load', setActiveNavLink);

// Animation Observer for Scroll Effects
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.card, .service-card, .skill-badge');
    animatedElements.forEach(el => observer.observe(el));
}

// Initialize scroll animations on load
window.addEventListener('load', initScrollAnimations);

// Navbar Background on Scroll
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 4px rgba(0, 0, 0, 0.1)';
    }
});

// Counter Animation for Statistics
function animateCounter(element, target, duration = 1000) {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
}

// Utility function to format phone numbers
function formatPhoneNumber(input) {
    const value = input.value.replace(/\D/g, '');
    const formattedValue = value.replace(/(\d{3})(\d{3})(\d{4})/, '($1) $2-$3');
    input.value = formattedValue;
}

// Utility function to clear all form inputs
function clearForm(formId) {
    document.getElementById(formId).reset();
}

// Prevent form submission on Enter in certain fields (optional)
document.addEventListener('keypress', function(event) {
    if (event.key === 'Enter' && event.target.tagName !== 'TEXTAREA') {
        const form = event.target.closest('form');
        if (form) {
            event.preventDefault();
        }
    }
});

// Add active state to mobile menu items
document.addEventListener('click', function(event) {
    if (event.target.closest('.navbar-nav .nav-link')) {
        const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
        navLinks.forEach(link => link.classList.remove('active'));
        event.target.closest('.nav-link').classList.add('active');

        // Close mobile menu if open
        const navbarToggler = document.querySelector('.navbar-toggler');
        if (navbarToggler.offsetParent !== null) { // Check if visible (mobile view)
            const navbarCollapse = document.querySelector('.navbar-collapse');
            const bsCollapse = new bootstrap.Collapse(navbarCollapse, {
                toggle: false
            });
            bsCollapse.hide();
        }
    }
});

// Tooltip initialization (Bootstrap)
document.addEventListener('DOMContentLoaded', function() {
    const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});

// Popovers initialization (Bootstrap)
document.addEventListener('DOMContentLoaded', function() {
    const popoverTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="popover"]'));
    popoverTriggerList.map(function (popoverTriggerEl) {
        return new bootstrap.Popover(popoverTriggerEl);
    });
});

// Service selection change handler
const serviceTypeSelect = document.getElementById('serviceType');
if (serviceTypeSelect) {
    serviceTypeSelect.addEventListener('change', function() {
        console.log('Selected service:', this.value);
    });
}

// Budget selection change handler
const budgetSelect = document.getElementById('budget');
if (budgetSelect) {
    budgetSelect.addEventListener('change', function() {
        console.log('Selected budget:', this.value);
    });
}

// Add loader animation
function showLoader() {
    const loader = document.createElement('div');
    loader.className = 'loader';
    loader.innerHTML = '<div class="spinner-border text-primary" role="status"><span class="visually-hidden">Loading...</span></div>';
    document.body.appendChild(loader);
}

function hideLoader() {
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.remove();
    }
}

// Prevent form submission with enter key (optional)
const phoneInput = document.getElementById('phone');
if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        formatPhoneNumber(e.target);
    });
}

// Update Live Date and Time in Footer
function updateLiveDateTime() {
    const now = new Date();
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    
    const dayName = days[now.getDay()];
    const monthName = months[now.getMonth()];
    const date = now.getDate();
    const year = now.getFullYear();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    
    const formattedDateTime = `${dayName}, ${monthName} ${date}, ${year} ${hours}:${minutes}:${seconds}`;
    
    document.querySelectorAll('#liveDateTime').forEach(element => {
        element.textContent = formattedDateTime;
    });
}

// Initialize date/time immediately and every second
updateLiveDateTime();
setInterval(updateLiveDateTime, 1000);

// Log page load
console.log('Portfolio website loaded successfully!');
console.log('Current page:', window.location.pathname);
