/* ==========================================================================
   SCRIPT.JS - Interactive Core Logic (Fathima Nisa .M.T.)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    /* --------------------------------------------------------------------------
       1. PRELOADER
       -------------------------------------------------------------------------- */
    const preloader = document.getElementById('preloader');
    if (preloader) {
        window.addEventListener('load', () => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 400); // Match transition duration in CSS
        });
    }

    /* --------------------------------------------------------------------------
       2. LIGHT/DARK THEME TOGGLE
       -------------------------------------------------------------------------- */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Check local storage or set default dark
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const currentTheme = htmlElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            htmlElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('portfolio-theme', newTheme);
        });
    }

    /* --------------------------------------------------------------------------
       3. STICKY HEADER & SCROLL PROGRESS
       -------------------------------------------------------------------------- */
    const header = document.getElementById('header');
    const scrollProgressBar = document.getElementById('scroll-progress-bar');
    const backToTopBtn = document.getElementById('back-to-top');

    const handleScrollEffects = () => {
        const scrollY = window.scrollY;
        const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
        
        // Sticky Header class toggle
        if (header) {
            if (scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        }

        // Scroll Progress Bar update
        if (scrollProgressBar && pageHeight > 0) {
            const scrollPercentage = (scrollY / pageHeight) * 100;
            scrollProgressBar.style.width = `${scrollPercentage}%`;
        }

        // Back to top button visibility toggle
        if (backToTopBtn) {
            if (scrollY > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }
    };

    window.addEventListener('scroll', handleScrollEffects, { passive: true });
    // Run once at start to handle page refreshes in scrolled position
    handleScrollEffects();

    // Scroll to Top action
    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* --------------------------------------------------------------------------
       4. MOBILE HAMBURGER MENU
       -------------------------------------------------------------------------- */
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        // Open/Close menu
        menuToggle.addEventListener('click', () => {
            const isOpen = navMenu.classList.contains('active');
            menuToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', !isOpen);
        });

        // Close menu when clicking navigation link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', false);
            });
        });

        // Close menu when clicking outside of it
        document.addEventListener('click', (e) => {
            if (!navMenu.contains(e.target) && !menuToggle.contains(e.target) && navMenu.classList.contains('active')) {
                menuToggle.classList.remove('active');
                navMenu.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', false);
            }
        });
    }

    /* --------------------------------------------------------------------------
       5. TYPING ANIMATION
       -------------------------------------------------------------------------- */
    const typingTextEl = document.getElementById('typing-text');
    const words = ['Software Developer', 'AI Enthusiast', 'Web Developer', 'Future DevOps Engineer'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    const typeAnimation = () => {
        if (!typingTextEl) return;

        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingTextEl.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50; // Deleting faster
        } else {
            typingTextEl.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100; // Normal typing speed
        }

        // Word completed typing
        if (!isDeleting && charIndex === currentWord.length) {
            typingSpeed = 2000; // Pause at end of word
            isDeleting = true;
        } 
        // Word fully erased
        else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length; // Loop around array
            typingSpeed = 500; // Delay before typing next word
        }

        setTimeout(typeAnimation, typingSpeed);
    };

    // Initiate typing animation
    typeAnimation();

    /* --------------------------------------------------------------------------
       6. ACTIVE NAVIGATION LINK HIGH-LIGHT ON SCROLL
       -------------------------------------------------------------------------- */
    const sections = document.querySelectorAll('section');
    
    const highlightNav = () => {
        let currentSectionId = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120; // Offset for header height
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', highlightNav, { passive: true });

    /* --------------------------------------------------------------------------
       7. SCROLL ENTRANCE REVEAL ANIMATIONS
       -------------------------------------------------------------------------- */
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Unobserve after showing to prevent continuous toggling
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15, // Trigger when 15% of element is in view
        rootMargin: '0px 0px -50px 0px' // Offset triggers slightly
    });

    reveals.forEach(reveal => {
        revealOnScrollObserver.observe(reveal);
    });

    /* --------------------------------------------------------------------------
       8. STATS COUNTER ANIMATION
       -------------------------------------------------------------------------- */
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const animateCounter = (element) => {
        const targetValue = parseInt(element.getAttribute('data-target'), 10);
        let currentValue = 0;
        const duration = 1500; // ms
        const increment = targetValue / (duration / 16); // ~60fps
        
        const updateCount = () => {
            currentValue += increment;
            if (currentValue < targetValue) {
                element.textContent = Math.ceil(currentValue) + '+';
                requestAnimationFrame(updateCount);
            } else {
                element.textContent = targetValue + '+';
            }
        };
        
        updateCount();
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => {
        counterObserver.observe(stat);
    });

    /* --------------------------------------------------------------------------
       9. CONTACT FORM VALIDATION & SIMULATION
       -------------------------------------------------------------------------- */
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');

    if (contactForm && formStatus) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Clean state
            formStatus.style.display = 'none';
            formStatus.className = 'form-status-alert';
            let isFormValid = true;

            const nameInput = document.getElementById('form-name');
            const emailInput = document.getElementById('form-email');
            const subjectInput = document.getElementById('form-subject');
            const messageInput = document.getElementById('form-message');

            const validateField = (inputElement) => {
                const formGroup = inputElement.closest('.form-group');
                if (!inputElement.value.trim()) {
                    formGroup.classList.add('invalid');
                    return false;
                }
                
                // Email specific validation
                if (inputElement.type === 'email') {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(inputElement.value.trim())) {
                        formGroup.classList.add('invalid');
                        return false;
                    }
                }

                formGroup.classList.remove('invalid');
                return true;
            };

            // Run validations
            isFormValid &= validateField(nameInput);
            isFormValid &= validateField(emailInput);
            isFormValid &= validateField(subjectInput);
            isFormValid &= validateField(messageInput);

            // Add real-time event listeners to clean up error classes on input
            [nameInput, emailInput, subjectInput, messageInput].forEach(input => {
                input.addEventListener('input', () => {
                    if (input.value.trim()) {
                        input.closest('.form-group').classList.remove('invalid');
                    }
                });
            });

            if (isFormValid) {
                // Get submit button
                const submitBtn = contactForm.querySelector('.btn-submit');
                const originalBtnText = submitBtn.innerHTML;
                
                // Disable & show loading animation/text
                submitBtn.disabled = true;
                submitBtn.innerHTML = `<span>Sending Message...</span> <i class="fa-solid fa-spinner fa-spin"></i>`;
                
                // Simulate AJAX Network Request
                setTimeout(() => {
                    // Success response simulation
                    formStatus.textContent = "Thank you! Your message has been sent successfully. Fathima Nisa will reach back to you soon.";
                    formStatus.classList.add('success');
                    
                    // Reset form fields
                    contactForm.reset();
                    
                    // Enable button
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                }, 1500);
            } else {
                // Form validation failure banner
                formStatus.textContent = "Please correct the highlighted errors before submitting.";
                formStatus.classList.add('error');
            }
        });
    }
});
