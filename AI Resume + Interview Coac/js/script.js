/**
 * CareerAI - Main JavaScript Application
 * Accessible AI-Powered Career Development Platform
 */

// Application State
const CareerAI = {
    state: {
        theme: 'light',
        font: 'normal',
        motion: 'normal',
        focus: 'disabled'
    },
    
    // Initialize the application
    init() {
        this.loadUserPreferences();
        this.initializeAccessibilityToolbar();
        this.initializeNavigation();
        this.initializeHeroAnimations();
        this.initializeDemoTabs();
        this.initializeResumeDemo();
        this.initializeInterviewDemo();
        this.initializeGamification();
        this.initializeContactForm();
        this.initializeKeyboardNavigation();
        this.announcePageLoad();
        
        console.log('🚀 CareerAI initialized successfully');
    },
    
    // Load saved user preferences from localStorage
    loadUserPreferences() {
        const savedTheme = localStorage.getItem('careerai-theme');
        const savedFont = localStorage.getItem('careerai-font');
        const savedMotion = localStorage.getItem('careerai-motion');
        
        if (savedTheme) {
            this.state.theme = savedTheme;
            document.body.setAttribute('data-theme', savedTheme);
            const darkModeBtn = document.getElementById('darkModeBtn');
            if (darkModeBtn && savedTheme === 'dark') {
                darkModeBtn.classList.add('active');
            }
        }
        
        if (savedFont === 'dyslexic') {
            this.state.font = 'dyslexic';
            document.body.setAttribute('data-font', 'dyslexic');
            const dyslexiaBtn = document.getElementById('dyslexiaFontBtn');
            if (dyslexiaBtn) {
                dyslexiaBtn.classList.add('active');
            }
        }
        
        if (savedMotion === 'reduced') {
            this.state.motion = 'reduced';
            document.body.setAttribute('data-motion', 'reduced');
            const motionBtn = document.getElementById('reduceMotionBtn');
            if (motionBtn) {
                motionBtn.classList.add('active');
            }
        }
    },
    
    // Initialize accessibility toolbar functionality
    initializeAccessibilityToolbar() {
        const toolbarToggle = document.getElementById('toolbarToggle');
        const toolbarContent = document.getElementById('toolbarContent');
        
        if (!toolbarToggle || !toolbarContent) return;
        
        // Toggle toolbar visibility
        toolbarToggle.addEventListener('click', () => {
            const isActive = toolbarContent.classList.contains('active');
            toolbarContent.classList.toggle('active');
            toolbarToggle.setAttribute('aria-expanded', !isActive);
        });
        
        // Close toolbar when clicking outside
        document.addEventListener('click', (e) => {
            if (!toolbarToggle.contains(e.target) && !toolbarContent.contains(e.target)) {
                toolbarContent.classList.remove('active');
                toolbarToggle.setAttribute('aria-expanded', 'false');
            }
        });
        
        // Initialize individual accessibility features
        this.initializeDarkMode();
        this.initializeDyslexiaFont();
        this.initializeMotionReduction();
        this.initializeFocusMode();
    },
    
    // Dark mode functionality
    initializeDarkMode() {
        const darkModeBtn = document.getElementById('darkModeBtn');
        if (!darkModeBtn) return;
        
        darkModeBtn.addEventListener('click', () => {
            const newTheme = this.state.theme === 'dark' ? 'light' : 'dark';
            this.state.theme = newTheme;
            
            document.body.setAttribute('data-theme', newTheme);
            darkModeBtn.classList.toggle('active', newTheme === 'dark');
            
            localStorage.setItem('careerai-theme', newTheme);
            this.announceToScreenReader(`${newTheme === 'dark' ? 'Dark' : 'Light'} mode activated`);
        });
    },
    
    // Dyslexia-friendly font functionality
    initializeDyslexiaFont() {
        const dyslexiaBtn = document.getElementById('dyslexiaFontBtn');
        if (!dyslexiaBtn) return;
        
        dyslexiaBtn.addEventListener('click', () => {
            const newFont = this.state.font === 'dyslexic' ? 'normal' : 'dyslexic';
            this.state.font = newFont;
            
            if (newFont === 'dyslexic') {
                document.body.setAttribute('data-font', 'dyslexic');
            } else {
                document.body.removeAttribute('data-font');
            }
            
            dyslexiaBtn.classList.toggle('active', newFont === 'dyslexic');
            
            localStorage.setItem('careerai-font', newFont);
            this.announceToScreenReader(`${newFont === 'dyslexic' ? 'Dyslexia-friendly' : 'Standard'} font activated`);
        });
    },
    
    // Motion reduction functionality
    initializeMotionReduction() {
        const motionBtn = document.getElementById('reduceMotionBtn');
        if (!motionBtn) return;
        
        motionBtn.addEventListener('click', () => {
            const newMotion = this.state.motion === 'reduced' ? 'normal' : 'reduced';
            this.state.motion = newMotion;
            
            if (newMotion === 'reduced') {
                document.body.setAttribute('data-motion', 'reduced');
            } else {
                document.body.removeAttribute('data-motion');
            }
            
            motionBtn.classList.toggle('active', newMotion === 'reduced');
            
            localStorage.setItem('careerai-motion', newMotion);
            this.announceToScreenReader(`Animations ${newMotion === 'reduced' ? 'reduced' : 'enabled'}`);
        });
    },
    
    // Focus mode functionality
    initializeFocusMode() {
        const focusBtn = document.getElementById('focusModeBtn');
        if (!focusBtn) return;
        
        focusBtn.addEventListener('click', () => {
            const newFocus = this.state.focus === 'enabled' ? 'disabled' : 'enabled';
            this.state.focus = newFocus;
            
            if (newFocus === 'enabled') {
                document.body.setAttribute('data-focus', 'enabled');
            } else {
                document.body.removeAttribute('data-focus');
            }
            
            focusBtn.classList.toggle('active', newFocus === 'enabled');
            this.announceToScreenReader(`Focus mode ${newFocus}`);
        });
    },
    
    // Initialize navigation functionality
    initializeNavigation() {
        const navToggle = document.getElementById('navToggle');
        const navMenu = document.getElementById('navMenu');
        
        if (!navToggle || !navMenu) return;
        
        navToggle.addEventListener('click', () => {
            const isActive = navMenu.classList.contains('active');
            navMenu.classList.toggle('active');
            navToggle.setAttribute('aria-expanded', !isActive);
            
            // Update hamburger icon
            const lines = navToggle.querySelectorAll('.hamburger-line');
            lines.forEach((line, index) => {
                if (!isActive) {
                    if (index === 0) line.style.transform = 'rotate(45deg) translate(5px, 5px)';
                    if (index === 1) line.style.opacity = '0';
                    if (index === 2) line.style.transform = 'rotate(-45deg) translate(7px, -6px)';
                } else {
                    line.style.transform = '';
                    line.style.opacity = '';
                }
            });
        });
        
        // Close menu when clicking on nav links
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
                
                // Reset hamburger icon
                const lines = navToggle.querySelectorAll('.hamburger-line');
                lines.forEach(line => {
                    line.style.transform = '';
                    line.style.opacity = '';
                });
            });
        });
        
        // Add smooth scrolling to navigation links
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                this.scrollToSection(targetId.substring(1));
            });
        });
    },
    
    // Initialize hero section animations
    initializeHeroAnimations() {
        const statNumbers = document.querySelectorAll('.stat-number');
        
        const animateCounter = (element) => {
            const target = parseInt(element.getAttribute('data-target'));
            const duration = 2000;
            const increment = target / (duration / 16);
            let current = 0;
            
            const updateCounter = () => {
                current += increment;
                if (current < target) {
                    element.textContent = Math.floor(current).toLocaleString();
                    requestAnimationFrame(updateCounter);
                } else {
                    element.textContent = target.toLocaleString();
                }
            };
            
            updateCounter();
        };
        
        // Use Intersection Observer to trigger animations
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statNumbers.forEach(stat => observer.observe(stat));
    },
    
    // Initialize demo tabs functionality
    initializeDemoTabs() {
        const demoTabs = document.querySelectorAll('.demo-tab');
        const demoPanels = document.querySelectorAll('.demo-panel');
        
        demoTabs.forEach(tab => {
            tab.addEventListener('click', () => {
                // Remove active class from all tabs and panels
                demoTabs.forEach(t => {
                    t.classList.remove('active');
                    t.setAttribute('aria-selected', 'false');
                });
                demoPanels.forEach(panel => panel.classList.remove('active'));
                
                // Add active class to clicked tab
                tab.classList.add('active');
                tab.setAttribute('aria-selected', 'true');
                
                // Show corresponding panel
                const targetPanel = document.getElementById(tab.getAttribute('data-tab'));
                if (targetPanel) {
                    targetPanel.classList.add('active');
                }
                
                this.announceToScreenReader(`${tab.textContent.trim()} demo selected`);
            });
            
            // Keyboard support for tabs
            tab.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    tab.click();
                }
                
                // Arrow key navigation
                if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                    e.preventDefault();
                    const tabs = Array.from(demoTabs);
                    const currentIndex = tabs.indexOf(tab);
                    let nextIndex;
                    
                    if (e.key === 'ArrowLeft') {
                        nextIndex = currentIndex > 0 ? currentIndex - 1 : tabs.length - 1;
                    } else {
                        nextIndex = currentIndex < tabs.length - 1 ? currentIndex + 1 : 0;
                    }
                    
                    tabs[nextIndex].focus();
                    tabs[nextIndex].click();
                }
            });
        });
    },
    
    // Initialize resume scoring demo
    initializeResumeDemo() {
        const analyzeBtn = document.getElementById('analyzeBtn');
        const demoScore = document.getElementById('demoScore');
        const scoreBreakdown = document.getElementById('scoreBreakdown');
        
        if (!analyzeBtn || !demoScore) return;
        
        analyzeBtn.addEventListener('click', () => {
            // Disable button and show loading state
            analyzeBtn.disabled = true;
            analyzeBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing Resume...';
            
            // Animate score counting
            let currentScore = 0;
            const targetScore = 92;
            const increment = 2;
            const interval = setInterval(() => {
                currentScore += increment;
                demoScore.textContent = currentScore;
                
                if (currentScore >= targetScore) {
                    clearInterval(interval);
                    demoScore.textContent = targetScore;
                    
                    // Show breakdown after score animation
                    setTimeout(() => {
                        if (scoreBreakdown) {
                            scoreBreakdown.style.display = 'grid';
                            
                            // Animate breakdown items
                            const items = scoreBreakdown.querySelectorAll('.breakdown-item');
                            items.forEach((item, index) => {
                                setTimeout(() => {
                                    item.style.opacity = '0';
                                    item.style.transform = 'translateY(20px)';
                                    item.style.transition = 'all 0.3s ease';
                                    
                                    setTimeout(() => {
                                        item.style.opacity = '1';
                                        item.style.transform = 'translateY(0)';
                                    }, 50);
                                }, index * 100);
                            });
                        }
                        
                        // Reset button
                        analyzeBtn.disabled = false;
                        analyzeBtn.innerHTML = '<i class="fas fa-robot"></i> Analyze Again';
                        
                        this.announceToScreenReader(`Resume analysis complete. Overall score: ${targetScore} out of 100.`);
                    }, 500);
                }
            }, 40);
        });
    },
    
    // Initialize interview demo functionality
    initializeInterviewDemo() {
        const interviewOptions = document.querySelectorAll('.interview-option');
        const mockQuestion = document.querySelector('.mock-question');
        
        const questions = {
            video: {
                text: "Tell me about a challenging project you worked on and how you overcame obstacles.",
                tip: "<strong>AI Tip:</strong> Maintain eye contact with the camera and use the STAR method for maximum impact."
            },
            audio: {
                text: "Describe your communication skills and how you've used them in a team setting.",
                tip: "<strong>AI Tip:</strong> Speak clearly and at a comfortable pace. You can pause to gather your thoughts."
            },
            text: {
                text: "Explain your problem-solving approach with a specific example from your experience.",
                tip: "<strong>AI Tip:</strong> Take your time to structure your written response with clear examples."
            }
        };
        
        interviewOptions.forEach(option => {
            option.addEventListener('click', () => {
                // Remove active class from all options
                interviewOptions.forEach(opt => opt.classList.remove('active'));
                
                // Add active class to clicked option
                option.classList.add('active');
                
                // Update question based on selected format
                const format = option.getAttribute('data-format');
                if (mockQuestion && questions[format]) {
                    const questionData = questions[format];
                    mockQuestion.innerHTML = `
                        <div class="question-text">"${questionData.text}"</div>
                        <div class="question-tips">${questionData.tip}</div>
                    `;
                }
                
                this.announceToScreenReader(`${format} interview format selected`);
            });
        });
    },
    
    // Initialize gamification elements
    initializeGamification() {
        const progressBars = document.querySelectorAll('.progress-fill');
        
        // Animate progress bars when they come into view
        const animateProgressBar = (bar) => {
            const targetWidth = bar.getAttribute('data-width');
            if (targetWidth) {
                setTimeout(() => {
                    bar.style.width = targetWidth + '%';
                }, 300);
            }
        };
        
        // Use Intersection Observer for progress bars
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bars = entry.target.querySelectorAll('.progress-fill');
                    bars.forEach((bar, index) => {
                        setTimeout(() => animateProgressBar(bar), index * 200);
                    });
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        const progressDashboard = document.querySelector('.progress-dashboard');
        if (progressDashboard) {
            observer.observe(progressDashboard);
        }
    },
    
    // Initialize contact form functionality
    initializeContactForm() {
        const contactForm = document.getElementById('contactForm');
        if (!contactForm) return;
        
        // Form validation
        const validateField = (field) => {
            const value = field.value.trim();
            const errorElement = document.getElementById(field.name + '-error');
            let isValid = true;
            let errorMessage = '';
            
            // Required field validation
            if (field.hasAttribute('required') && !value) {
                isValid = false;
                errorMessage = 'This field is required.';
            }
            
            // Email validation
            if (field.type === 'email' && value) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(value)) {
                    isValid = false;
                    errorMessage = 'Please enter a valid email address.';
                }
            }
            
            // Update field styling and error message
            if (errorElement) {
                errorElement.textContent = errorMessage;
                errorElement.style.display = isValid ? 'none' : 'block';
            }
            
            field.classList.toggle('error', !isValid);
            field.setAttribute('aria-invalid', !isValid);
            
            return isValid;
        };
        
        // Real-time validation
        const formFields = contactForm.querySelectorAll('input, select, textarea');
        formFields.forEach(field => {
            field.addEventListener('blur', () => validateField(field));
            field.addEventListener('input', () => {
                if (field.classList.contains('error')) {
                    validateField(field);
                }
            });
        });
        
        // Form submission
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Validate all fields
            let isFormValid = true;
            formFields.forEach(field => {
                if (!validateField(field)) {
                    isFormValid = false;
                }
            });
            
            if (!isFormValid) {
                this.announceToScreenReader('Please correct the errors in the form before submitting.');
                const firstError = contactForm.querySelector('.error');
                if (firstError) firstError.focus();
                return;
            }
            
            // Get form data
            const formData = new FormData(contactForm);
            const data = Object.fromEntries(formData);
            
            // Show loading state
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Joining CareerAI...';
            
            // Simulate form submission
            setTimeout(() => {
                alert(`Welcome to CareerAI, ${data.name}! 🚀\n\nWe've received your information and will send early access details to ${data.email} soon.`);
                
                // Reset form
                contactForm.reset();
                
                // Reset button
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalText;
                
                // Clear error states
                formFields.forEach(field => {
                    field.classList.remove('error');
                    field.removeAttribute('aria-invalid');
                    const errorElement = document.getElementById(field.name + '-error');
                    if (errorElement) {
                        errorElement.style.display = 'none';
                    }
                });
                
                this.announceToScreenReader(`Thank you ${data.name}. Your registration was successful.`);
            }, 2000);
        });
    },
    
    // Initialize keyboard navigation
    initializeKeyboardNavigation() {
        // ESC key handling
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                // Close accessibility toolbar
                const toolbarContent = document.getElementById('toolbarContent');
                const toolbarToggle = document.getElementById('toolbarToggle');
                if (toolbarContent && toolbarContent.classList.contains('active')) {
                    toolbarContent.classList.remove('active');
                    toolbarToggle.setAttribute('aria-expanded', 'false');
                    toolbarToggle.focus();
                }
                
                // Close mobile navigation
                const navMenu = document.getElementById('navMenu');
                const navToggle = document.getElementById('navToggle');
                if (navMenu && navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    navToggle.setAttribute('aria-expanded', 'false');
                    
                    // Reset hamburger icon
                    const lines = navToggle.querySelectorAll('.hamburger-line');
                    lines.forEach(line => {
                        line.style.transform = '';
                        line.style.opacity = '';
                    });
                    
                    navToggle.focus();
                }
            }
        });
        
        // Track keyboard usage for focus styling
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                document.body.classList.add('using-keyboard');
            }
        });
        
        document.addEventListener('mousedown', () => {
            document.body.classList.remove('using-keyboard');
        });
    },
    
    // Utility function to scroll to a section
    scrollToSection(sectionId) {
        const element = document.getElementById(sectionId);
        if (element) {
            const navHeight = document.querySelector('.navbar').offsetHeight;
            const targetPosition = element.offsetTop - navHeight - 20;
            
            window.scrollTo({
                top: targetPosition,
                behavior: this.state.motion === 'reduced' ? 'auto' : 'smooth'
            });
            
            // Set focus for accessibility
            setTimeout(() => {
                element.setAttribute('tabindex', '-1');
                element.focus();
                element.addEventListener('blur', () => {
                    element.removeAttribute('tabindex');
                }, { once: true });
            }, this.state.motion === 'reduced' ? 0 : 500);
        }
    },
    
    // Announce messages to screen readers
    announceToScreenReader(message) {
        const announcement = document.createElement('div');
        announcement.setAttribute('aria-live', 'polite');
        announcement.setAttribute('aria-atomic', 'true');
        announcement.className = 'sr-only';
        announcement.textContent = message;
        
        document.body.appendChild(announcement);
        
        // Remove announcement after it's been read
        setTimeout(() => {
            if (document.body.contains(announcement)) {
                document.body.removeChild(announcement);
            }
        }, 1000);
    },
    
    // Announce page load
    announcePageLoad() {
        setTimeout(() => {
            this.announceToScreenReader('CareerAI platform loaded. Use the accessibility toolbar to customize your experience.');
        }, 1000);
    }
};

// Global utility functions
window.scrollToSection = (sectionId) => {
    CareerAI.scrollToSection(sectionId);
};

// Initialize the application when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => CareerAI.init());
} else {
    CareerAI.init();
}

// Error handling
window.addEventListener('error', (e) => {
    console.error('CareerAI Error:', e.error);
    CareerAI.announceToScreenReader('An error occurred. Please refresh if needed.');
});

// Console branding
console.log('%c🚀 CareerAI - Accessible Career Platform', 'color: #667eea; font-size: 18px; font-weight: bold;');
console.log('%cBuilt for accessibility and inclusion', 'color: #764ba2; font-size: 14px;');
