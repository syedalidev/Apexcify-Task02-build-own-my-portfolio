// Initialize AOS (Animate On Scroll)
AOS.init({
    duration: 1000,
    easing: 'ease-in-out',
    once: true,
    offset: 100
});

// DOM Elements
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = document.querySelector('#theme-icon');
const scrollTopBtn = document.querySelector('#scroll-top');
const skillProgressBars = document.querySelectorAll('.skill-progress');
const loader = document.querySelector('#loader');

// Theme Toggle Function - Enhanced with better visual feedback
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    console.log('Toggling theme from', currentTheme, 'to', newTheme); // Debug log
    
    // Add smooth transition effect to body
    document.body.style.transition = 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)';
    
    // Update theme attribute
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    
    // Update icon with enhanced animation
    if (newTheme === 'dark') {
        themeIcon.className = 'fa-solid fa-sun';
        themeIcon.style.transform = 'rotate(180deg) scale(1.3)';
        themeIcon.style.color = '#fbbf24'; // Sun color
        
        // Add glow effect for sun
        themeIcon.style.textShadow = '0 0 20px #fbbf24';
        
        setTimeout(() => {
            themeIcon.style.transform = 'rotate(180deg) scale(1)';
            themeIcon.style.textShadow = '0 0 10px #fbbf24';
        }, 400);
    } else {
        themeIcon.className = 'fa-regular fa-moon';
        themeIcon.style.transform = 'rotate(-180deg) scale(1.3)';
        themeIcon.style.color = '#6366f1'; // Moon color
        
        // Add glow effect for moon
        themeIcon.style.textShadow = '0 0 20px #6366f1';
        
        setTimeout(() => {
            themeIcon.style.transform = 'rotate(0deg) scale(1)';
            themeIcon.style.textShadow = '0 0 10px #6366f24';
        }, 400);
    }
    
    // Add theme change indicator
    showThemeChangeIndicator(newTheme);
    
    // Remove transition after animation
    setTimeout(() => {
        document.body.style.transition = '';
    }, 500);
}

// Show theme change indicator
function showThemeChangeIndicator(theme) {
    // Create or update theme indicator
    let indicator = document.querySelector('.theme-indicator');
    if (!indicator) {
        indicator = document.createElement('div');
        indicator.className = 'theme-indicator';
        indicator.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 20px;
            border-radius: 25px;
            color: white;
            font-weight: 600;
            font-size: 14px;
            z-index: 10000;
            transform: translateX(100%);
            transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
        `;
        document.body.appendChild(indicator);
    }
    
    // Set indicator content and style
    if (theme === 'dark') {
        indicator.textContent = '🌙 Dark Mode';
        indicator.style.background = 'rgba(15, 23, 42, 0.9)';
        indicator.style.border = '1px solid rgba(255, 255, 255, 0.2)';
    } else {
        indicator.textContent = '☀️ Light Mode';
        indicator.style.background = 'rgba(255, 255, 255, 0.9)';
        indicator.style.border = '1px solid rgba(0, 0, 0, 0.1)';
        indicator.style.color = '#1f2937';
    }
    
    // Animate in
    setTimeout(() => {
        indicator.style.transform = 'translateX(0)';
    }, 100);
    
    // Animate out after 3 seconds
    setTimeout(() => {
        indicator.style.transform = 'translateX(100%)';
        setTimeout(() => {
            if (indicator.parentNode) {
                indicator.remove();
            }
        }, 500);
    }, 3000);
}

// Initialize theme from localStorage - Enhanced
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    // Use saved theme or system preference
    const theme = savedTheme || (prefersDark ? 'dark' : 'light');
    
    console.log('Initializing theme:', theme, 'Saved:', savedTheme, 'System prefers dark:', prefersDark);
    
    document.documentElement.setAttribute('data-theme', theme);
    
    // Update icon based on theme
    if (theme === 'dark') {
        themeIcon.className = 'fa-solid fa-sun';
        themeIcon.style.color = '#fbbf24';
        themeIcon.style.textShadow = '0 0 10px #fbbf24';
    } else {
        themeIcon.className = 'fa-regular fa-moon';
        themeIcon.style.color = '#6366f1';
        themeIcon.style.textShadow = '0 0 10px #6366f1';
    }
    
    // Add system theme change listener
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
        if (!localStorage.getItem('theme')) { // Only auto-change if user hasn't set a preference
            const newTheme = e.matches ? 'dark' : 'light';
            document.documentElement.setAttribute('data-theme', newTheme);
            updateThemeIcon(newTheme);
        }
    });
}

// Update theme icon helper function
function updateThemeIcon(theme) {
    if (theme === 'dark') {
        themeIcon.className = 'fa-solid fa-sun';
        themeIcon.style.color = '#fbbf24';
        themeIcon.style.textShadow = '0 0 10px #fbbf24';
    } else {
        themeIcon.className = 'fa-regular fa-moon';
        themeIcon.style.color = '#6366f1';
        themeIcon.style.textShadow = '0 0 10px #6366f1';
    }
}

// Mobile Navigation Toggle
function toggleMobileMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    
    // Animate hamburger lines
    const spans = hamburger.querySelectorAll('span');
    spans.forEach((span, index) => {
        span.style.transition = `all 0.3s ease ${index * 0.1}s`;
    });
}

// Smooth scrolling for navigation links
function smoothScroll(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    
    if (targetSection) {
        const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
        
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
        
        // Close mobile menu if open
        if (navMenu.classList.contains('active')) {
            toggleMobileMenu();
        }
    }
}

// Navbar scroll effect with enhanced animations
function handleNavbarScroll() {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.backdropFilter = 'blur(25px)';
        navbar.style.boxShadow = '0 4px 25px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.classList.remove('scrolled');
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
        navbar.style.backdropFilter = 'blur(20px)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
    
    // Dark theme navbar
    if (document.documentElement.getAttribute('data-theme') === 'dark') {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(15, 23, 42, 0.98)';
            navbar.style.boxShadow = '0 4px 25px rgba(0, 0, 0, 0.4)';
        } else {
            navbar.style.background = 'rgba(15, 23, 42, 0.95)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
        }
    }
    
    // Update active navigation link
    updateActiveNavLink();
}

// Update active navigation link based on scroll position
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
}

// Enhanced scroll to top button
function handleScrollToTop() {
    if (window.scrollY > 500) {
        scrollTopBtn.classList.add('show');
        scrollTopBtn.style.transform = 'scale(1)';
    } else {
        scrollTopBtn.classList.remove('show');
        scrollTopBtn.style.transform = 'scale(0)';
    }
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Animate skill progress bars with enhanced effects
function animateSkillBars() {
    skillProgressBars.forEach((bar, index) => {
        const progress = bar.getAttribute('data-progress');
        const delay = index * 200;
        
        setTimeout(() => {
            bar.style.width = progress + '%';
            bar.style.transform = 'scaleX(1)';
            bar.style.opacity = '1';
        }, delay);
    });
}

// Enhanced parallax effect for floating shapes
function handleParallax() {
    const shapes = document.querySelectorAll('.shape');
    const scrolled = window.pageYOffset;
    
    shapes.forEach((shape, index) => {
        const speed = 0.5 + (index * 0.1);
        const yPos = -(scrolled * speed);
        const xPos = Math.sin(scrolled * 0.001 + index) * 20;
        shape.style.transform = `translate(${xPos}px, ${yPos}px) rotate(${scrolled * 0.1}deg)`;
    });
}

// Enhanced 3D tilt effect for cards
function init3DTilt() {
    const cards = document.querySelectorAll('.skill-card, .service-card, .portfolio-item');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
            card.style.boxShadow = `0 20px 40px rgba(0, 0, 0, 0.2)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            card.style.boxShadow = '';
        });
    });
}

// Enhanced Tab Navigation with Ripple Effect
function initTabNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        // Add ripple effect on click
        link.addEventListener('click', function(e) {
            createRipple(e, this);
            
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
        });
        
        // Add hover effects
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.02)';
        });
        
        link.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
    });
}

// Create ripple effect for tabs
function createRipple(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        left: ${x}px;
        top: ${y}px;
        background: rgba(255, 255, 255, 0.3);
        border-radius: 50%;
        transform: scale(0);
        animation: ripple 0.6s linear;
        pointer-events: none;
        z-index: 1;
    `;
    
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Enhanced typing effect for hero section
function initTypingEffect() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;
    
    const text = heroTitle.textContent;
    heroTitle.textContent = '';
    heroTitle.style.borderRight = '2px solid var(--primary-color)';
    
    let i = 0;
    const typeWriter = () => {
        if (i < text.length) {
            heroTitle.textContent += text.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        } else {
            // Blinking cursor effect
            setInterval(() => {
                heroTitle.style.borderRightColor = heroTitle.style.borderRightColor === 'transparent' ? 'var(--primary-color)' : 'transparent';
            }, 500);
        }
    };
    
    // Start typing after a delay
    setTimeout(typeWriter, 1000);
}

// Enhanced particle system for hero background
function createParticles() {
    const heroBackground = document.querySelector('.hero-background');
    if (!heroBackground) return;
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.cssText = `
            position: absolute;
            width: ${Math.random() * 6 + 2}px;
            height: ${Math.random() * 6 + 2}px;
            background: var(--primary-color);
            border-radius: 50%;
            opacity: ${Math.random() * 0.6 + 0.1};
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100}%;
            animation: particleFloat ${Math.random() * 15 + 10}s ease-in-out infinite;
            animation-delay: ${Math.random() * 5}s;
            filter: blur(0.5px);
        `;
        heroBackground.appendChild(particle);
    }
}

// Enhanced Contact Form Handling
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    const formSuccess = document.getElementById('formSuccess');
    const formError = document.getElementById('formError');
    
    if (!contactForm) return;
    
    // Form validation
    const inputs = contactForm.querySelectorAll('input[required], textarea[required]');
    inputs.forEach(input => {
        const errorDiv = document.getElementById(input.name + 'Error');
        if (errorDiv) {
            input.addEventListener('blur', () => validateField(input, errorDiv));
            input.addEventListener('input', () => clearFieldError(errorDiv));
        }
    });
    
    // Form submission
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault();
        
        if (!validateForm()) {
            return;
        }
        
        // Check reCAPTCHA
        const recaptchaResponse = grecaptcha.getResponse();
        if (!recaptchaResponse) {
            showFormError('Please complete the reCAPTCHA verification.');
            return;
        }
        
        // Show loading state
        setLoadingState(true);
        
        try {
            const formData = new FormData(contactForm);
            formData.append('g-recaptcha-response', recaptchaResponse);
            
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                body: formData
            });
            
            if (response.ok) {
                const result = await response.json();
                if (result.success) {
                    showFormSuccess();
                    contactForm.reset();
                    grecaptcha.reset();
                } else {
                    throw new Error('Form submission failed');
                }
            } else {
                throw new Error('Network error');
            }
        } catch (error) {
            console.error('Contact form error:', error);
            showFormError('Failed to send message. Please try again or contact me directly at Syedalizxc123@gmail.com');
        } finally {
            setLoadingState(false);
        }
    });
}

// Form validation functions
function validateField(field, errorDiv) {
    const value = field.value.trim();
    let isValid = true;
    let errorMessage = '';
    
    switch (field.type) {
        case 'text':
            if (value.length < 2) {
                isValid = false;
                errorMessage = 'Name must be at least 2 characters long';
            }
            break;
        case 'email':
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
            break;
        case 'textarea':
            if (value.length < 10) {
                isValid = false;
                errorMessage = 'Message must be at least 10 characters long';
            }
            break;
    }
    
    if (!isValid) {
        showFieldError(errorDiv, errorMessage);
        field.classList.add('error');
    } else {
        clearFieldError(errorDiv);
        field.classList.remove('error');
    }
    
    return isValid;
}

function validateForm() {
    const inputs = document.querySelectorAll('#contactForm input[required], #contactForm textarea[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        const errorDiv = document.getElementById(input.name + 'Error');
        if (errorDiv && !validateField(input, errorDiv)) {
            isValid = false;
        }
    });
    
    return isValid;
}

function showFieldError(errorDiv, message) {
    if (errorDiv) {
        errorDiv.textContent = message;
        errorDiv.style.display = 'block';
    }
}

function clearFieldError(errorDiv) {
    if (errorDiv) {
        errorDiv.textContent = '';
        errorDiv.style.display = 'none';
    }
}

function setLoadingState(loading) {
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    
    if (loading) {
        btnText.style.display = 'none';
        btnLoading.style.display = 'inline-flex';
        submitBtn.disabled = true;
        submitBtn.classList.add('loading');
    } else {
        btnText.style.display = 'inline';
        btnLoading.style.display = 'none';
        submitBtn.disabled = false;
        submitBtn.classList.remove('loading');
    }
}

function showFormSuccess() {
    const formSuccess = document.getElementById('formSuccess');
    const formError = document.getElementById('formError');
    
    formError.style.display = 'none';
    formSuccess.style.display = 'block';
    
    // Auto-hide success message after 5 seconds
    setTimeout(() => {
        formSuccess.style.display = 'none';
    }, 5000);
}

function showFormError(message) {
    const formSuccess = document.getElementById('formSuccess');
    const formError = document.getElementById('formError');
    const errorText = formError.querySelector('p');
    
    formSuccess.style.display = 'none';
    errorText.textContent = message;
    formError.style.display = 'block';
    
    // Auto-hide error message after 8 seconds
    setTimeout(() => {
        formError.style.display = 'none';
    }, 8000);
}

// Enhanced contact form initialization
function initEnhancedContactForm() {
    // Add floating labels effect
    const formInputs = document.querySelectorAll('.contact-form input, .contact-form textarea');
    formInputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.parentElement.classList.add('focused');
        });
        
        input.addEventListener('blur', function() {
            if (!this.value) {
                this.parentElement.classList.remove('focused');
            }
        });
        
        // Check if input has value on page load
        if (input.value) {
            input.parentElement.classList.add('focused');
        }
    });
    
    // Character counter for message
    const messageTextarea = document.getElementById('contactMessage');
    if (messageTextarea) {
        const charCounter = document.createElement('div');
        charCounter.className = 'char-counter';
        charCounter.textContent = '0/500 characters';
        messageTextarea.parentElement.appendChild(charCounter);
        
        messageTextarea.addEventListener('input', function() {
            const currentLength = this.value.length;
            const maxLength = 500;
            charCounter.textContent = `${currentLength}/${maxLength} characters`;
            
            if (currentLength > maxLength * 0.8) {
                charCounter.style.color = '#f59e0b';
            } else {
                charCounter.style.color = '#6b7280';
            }
            
            if (currentLength > maxLength) {
                charCounter.style.color = '#ef4444';
            }
        });
    }
    
    // Phone number formatting
    const phoneInput = document.getElementById('contactPhone');
    if (phoneInput) {
        phoneInput.addEventListener('input', function(e) {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 0) {
                if (value.length <= 3) {
                    value = value;
                } else if (value.length <= 6) {
                    value = value.slice(0, 3) + '-' + value.slice(3);
                } else {
                    value = value.slice(0, 3) + '-' + value.slice(3, 6) + '-' + value.slice(6, 10);
                }
            }
            e.target.value = value;
        });
    }
}

// Enhanced intersection observer for animations
function initIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Add staggered animation for skill cards
                if (entry.target.classList.contains('skill-card')) {
                    const delay = Array.from(entry.target.parentElement.children).indexOf(entry.target) * 100;
                    entry.target.style.animationDelay = `${delay}ms`;
                }
            }
        });
    }, observerOptions);
    
    // Observe all animated elements
    const animatedElements = document.querySelectorAll('[data-aos]');
    animatedElements.forEach(el => observer.observe(el));
}

// Enhanced loading animation
function initLoader() {
    if (loader) {
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
                document.body.classList.add('loaded');
            }, 500);
        }, 1500);
    }
}

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Enhanced cursor trail effect
function createCursorTrail() {
    const trail = document.createElement('div');
    trail.className = 'cursor-trail';
    trail.style.cssText = `
        position: fixed;
        width: 8px;
        height: 8px;
        background: var(--primary-color);
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        opacity: 0.6;
        transition: all 0.1s ease;
        mix-blend-mode: difference;
    `;
    document.body.appendChild(trail);
    
    let mouseX = 0, mouseY = 0;
    let trailX = 0, trailY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    function animateTrail() {
        trailX += (mouseX - trailX) * 0.1;
        trailY += (mouseY - trailY) * 0.1;
        
        trail.style.left = trailX + 'px';
        trail.style.top = trailY + 'px';
        
        requestAnimationFrame(animateTrail);
    }
    
    animateTrail();
}

// Test dark mode functionality
function testDarkMode() {
    console.log('Testing dark mode functionality...');
    
    // Check current theme
    const currentTheme = document.documentElement.getAttribute('data-theme');
    console.log('Current theme:', currentTheme);
    
    // Check if theme toggle button exists
    if (themeToggle) {
        console.log('Theme toggle button found:', themeToggle);
        console.log('Theme toggle button classes:', themeToggle.className);
        console.log('Theme toggle button onclick:', themeToggle.onclick);
    } else {
        console.error('Theme toggle button not found!');
    }
    
    // Check if theme icon exists
    if (themeIcon) {
        console.log('Theme icon found:', themeIcon);
        console.log('Theme icon classes:', themeIcon.className);
        console.log('Theme icon text content:', themeIcon.textContent);
    } else {
        console.error('Theme icon not found!');
    }
    
    // Check localStorage
    const savedTheme = localStorage.getItem('theme');
    console.log('Saved theme in localStorage:', savedTheme);
    
    // Check CSS variables
    const computedStyle = getComputedStyle(document.documentElement);
    const bgColor = computedStyle.getPropertyValue('--bg-primary');
    console.log('Background color CSS variable:', bgColor);
}

// Add test function to window for debugging
window.testDarkMode = testDarkMode;

// Initialize all functions
function init() {
    console.log('Initializing...'); // Debug log
    
    // Check if required elements exist
    if (!themeToggle) {
        console.error('Theme toggle button not found!');
        return;
    }
    
    if (!themeIcon) {
        console.error('Theme icon not found!');
        return;
    }
    
    initTheme();
    initLoader();
    init3DTilt();
    initTabNavigation(); // Initialize tab navigation
    initTypingEffect();
    createParticles();
    initContactForm();
    initEnhancedContactForm(); // Initialize enhanced contact form
    initIntersectionObserver();
    
    // Event listeners with error handling
    try {
        themeToggle.addEventListener('click', toggleTheme);
        console.log('Theme toggle event listener added successfully');
    } catch (error) {
        console.error('Error adding theme toggle event listener:', error);
    }
    
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileMenu);
    }
    
    navLinks.forEach(link => link.addEventListener('click', smoothScroll));
    
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', scrollToTop);
    }
    
    // Throttled scroll events
    window.addEventListener('scroll', throttle(handleNavbarScroll, 16));
    window.addEventListener('scroll', throttle(handleScrollToTop, 16));
    window.addEventListener('scroll', throttle(handleParallax, 16));
    
    // Animate skill bars when they come into view
    const skillsSection = document.querySelector('.skills');
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateSkillBars();
                skillsObserver.unobserve(entry.target);
            }
        });
    });
    
    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }
    
    // Initialize cursor trail on desktop
    if (window.innerWidth > 768) {
        createCursorTrail();
    }
    
    console.log('Initialization complete'); // Debug log
}

// Wait for DOM to load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Add enhanced CSS for particles and animations
const enhancedStyles = `
    .particle {
        pointer-events: none;
        z-index: 1;
    }
    
    .focused {
        transform: scale(1.02);
    }
    
    .animate-in {
        animation: fadeInUp 0.8s ease-out forwards;
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(40px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .skill-progress {
        transform: scaleX(0);
        opacity: 0;
        transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
    }
    
    .cursor-trail {
        filter: blur(1px);
    }
    
    .theme-toggle {
        transition: all 0.3s ease;
    }
    
    .theme-toggle:hover {
        transform: scale(1.1) rotate(15deg);
    }
`;

// Inject enhanced styles
const styleSheet = document.createElement('style');
styleSheet.textContent = enhancedStyles;
document.head.appendChild(styleSheet);

// Add loading animation
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Remove loading screen if exists
    const loader = document.querySelector('.loader');
    if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => loader.remove(), 500);
    }
});

// Add some fun interactive effects
document.addEventListener('mousemove', (e) => {
    const cursor = document.querySelector('.cursor');
    if (cursor) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    }
});

// Enhanced scroll animations
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelector('.hero-background');
    
    if (parallax) {
        parallax.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

  