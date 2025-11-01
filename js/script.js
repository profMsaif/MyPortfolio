// ============================================
// Mobile Menu Toggle
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const navList = document.querySelector('.nav-list');
    
    if (mobileMenuToggle && navList) {
        mobileMenuToggle.addEventListener('click', function() {
            const isExpanded = mobileMenuToggle.getAttribute('aria-expanded') === 'true';
            
            // Toggle menu visibility
            navList.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');
            
            // Update aria-expanded attribute
            mobileMenuToggle.setAttribute('aria-expanded', !isExpanded);
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 767) {
                    navList.classList.remove('active');
                    mobileMenuToggle.classList.remove('active');
                    mobileMenuToggle.setAttribute('aria-expanded', 'false');
                }
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(event) {
            if (window.innerWidth <= 767) {
                const isClickInsideNav = navList.contains(event.target);
                const isClickOnToggle = mobileMenuToggle.contains(event.target);
                
                if (!isClickInsideNav && !isClickOnToggle && navList.classList.contains('active')) {
                    navList.classList.remove('active');
                    mobileMenuToggle.classList.remove('active');
                    mobileMenuToggle.setAttribute('aria-expanded', 'false');
                }
            }
        });
    }
});

// ============================================
// Smooth Scrolling
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Only handle anchor links, not empty hashes
        if (href !== '#' && href.length > 1) {
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

// ============================================
// Scroll Animations
// ============================================
function animateOnScroll() {
    const elements = document.querySelectorAll('.scroll-animate, .slide-up, .slide-in-left, .slide-in-right');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
                // Stop observing once animated
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    elements.forEach(element => {
        observer.observe(element);
    });
}

// Initialize scroll animations when DOM is ready
document.addEventListener('DOMContentLoaded', animateOnScroll);

// ============================================
// Form Validation and Submission
// ============================================
const feedbackForm = document.getElementById('feedback-form');

if (feedbackForm) {
    const formInputs = {
        name: {
            input: document.getElementById('name'),
            error: document.getElementById('name-error')
        },
        email: {
            input: document.getElementById('email'),
            error: document.getElementById('email-error')
        },
        subject: {
            input: document.getElementById('subject'),
            error: document.getElementById('subject-error')
        },
        message: {
            input: document.getElementById('message'),
            error: document.getElementById('message-error')
        }
    };

    const successMessage = document.getElementById('form-success');
    const errorMessage = document.getElementById('form-error');

    // Real-time validation
    Object.keys(formInputs).forEach(key => {
        const { input, error } = formInputs[key];
        
        if (input) {
            input.addEventListener('blur', function() {
                validateField(key, input, error);
            });

            input.addEventListener('input', function() {
                // Clear error on input
                if (error) {
                    error.textContent = '';
                }
                if (errorMessage) {
                    errorMessage.style.display = 'none';
                    errorMessage.textContent = '';
                }
            });
        }
    });

    // Validate individual field
    function validateField(fieldName, input, errorElement) {
        const value = input.value.trim();
        let isValid = true;
        let errorText = '';

        switch(fieldName) {
            case 'name':
                if (value === '') {
                    isValid = false;
                    errorText = 'Name is required';
                } else if (value.length < 2) {
                    isValid = false;
                    errorText = 'Name must be at least 2 characters';
                }
                break;
            
            case 'email':
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (value === '') {
                    isValid = false;
                    errorText = 'Email is required';
                } else if (!emailPattern.test(value)) {
                    isValid = false;
                    errorText = 'Please enter a valid email address';
                }
                break;
            
            case 'subject':
                if (value === '') {
                    isValid = false;
                    errorText = 'Subject is required';
                } else if (value.length < 3) {
                    isValid = false;
                    errorText = 'Subject must be at least 3 characters';
                }
                break;
            
            case 'message':
                if (value === '') {
                    isValid = false;
                    errorText = 'Message is required';
                } else if (value.length < 10) {
                    isValid = false;
                    errorText = 'Message must be at least 10 characters';
                }
                break;
        }

        if (errorElement) {
            errorElement.textContent = errorText;
        }

        return isValid;
    }

    // Form submission handler
    feedbackForm.addEventListener('submit', function(e) {
        e.preventDefault();

        // Hide previous messages
        if (successMessage) {
            successMessage.style.display = 'none';
            successMessage.textContent = '';
        }
        if (errorMessage) {
            errorMessage.style.display = 'none';
            errorMessage.textContent = '';
        }

        // Validate all fields
        let isFormValid = true;
        Object.keys(formInputs).forEach(key => {
            const { input, error } = formInputs[key];
            if (!validateField(key, input, error)) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            // Simulate form submission
            const submitButton = feedbackForm.querySelector('.btn-submit');
            const originalText = submitButton.textContent;
            
            // Show loading state
            submitButton.textContent = 'Sending...';
            submitButton.disabled = true;

            // Simulate API call (replace with actual form submission)
            setTimeout(() => {
                // Reset button
                submitButton.textContent = originalText;
                submitButton.disabled = false;

                // Show success message
                if (successMessage) {
                    successMessage.textContent = 'Thank you! Your message has been sent successfully. I will get back to you soon.';
                    successMessage.style.display = 'block';
                    successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }

                // Reset form
                feedbackForm.reset();

                // Clear any error messages
                Object.keys(formInputs).forEach(key => {
                    const { error } = formInputs[key];
                    if (error) {
                        error.textContent = '';
                    }
                });

                // Scroll to success message after a short delay
                setTimeout(() => {
                    if (successMessage) {
                        successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                    }
                }, 100);
            }, 1500);
        } else {
            // Show general error message
            if (errorMessage) {
                errorMessage.textContent = 'Please correct the errors in the form before submitting.';
                errorMessage.style.display = 'block';
                errorMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }

            // Focus on first invalid field
            const firstInvalidField = Object.keys(formInputs).find(key => {
                const { input, error } = formInputs[key];
                return error && error.textContent !== '';
            });
            
            if (firstInvalidField && formInputs[firstInvalidField].input) {
                formInputs[firstInvalidField].input.focus();
            }
        }
    });
}

// ============================================
// Sticky Header on Scroll (Optional Enhancement)
// ============================================
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (header) {
        if (window.scrollY > 100) {
            header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 1px 2px 0 rgba(0, 0, 0, 0.05)';
        }
    }
});

// ============================================
// Initialize animations on page load
// ============================================
window.addEventListener('load', function() {
    // Add page transition class
    document.body.classList.add('page-transition');
    
    // Trigger scroll animations
    animateOnScroll();
});

