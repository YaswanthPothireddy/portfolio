document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // ==========================================================================
    // THEME TOGGLE
    // ==========================================================================
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = themeToggleBtn.querySelector('i');
    
    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'light' || (!savedTheme && !systemPrefersDark)) {
        document.documentElement.setAttribute('data-theme', 'light');
        updateThemeIcon('light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        updateThemeIcon('dark');
    }
    
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        let newTheme = 'dark';
        if (currentTheme === 'dark') {
            newTheme = 'light';
        }
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
    });
    
    function updateThemeIcon(theme) {
        if (theme === 'light') {
            themeToggleBtn.innerHTML = '<i data-lucide="sun"></i>';
        } else {
            themeToggleBtn.innerHTML = '<i data-lucide="moon"></i>';
        }
        lucide.createIcons();
    }

    // ==========================================================================
    // MOBILE NAVIGATION MENU
    // ==========================================================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('open');
    });
    
    // Close menu when links are clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('open');
        });
    });

    // ==========================================================================
    // SCROLL HEADER EFFECTS & NAVIGATION HIGHLIGHTS
    // ==========================================================================
    const header = document.querySelector('.site-header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Section entry fade-in effects & active nav link tracking
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-link');
    
    // Add scroll animation classes to sections
    sections.forEach(section => {
        if (section.id !== 'home') {
            section.classList.add('animate-fade-in');
        }
    });

    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: '0px'
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Trigger Fade In Scroll Animation
                entry.target.classList.add('animated');
                
                // Highlight corresponding Navbar Link
                const id = entry.target.getAttribute('id');
                navItems.forEach(item => {
                    item.classList.remove('active');
                    if (item.getAttribute('href') === `#${id}`) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // ==========================================================================
    // SKILLS PROGRESS BARS FILL ANIMATION
    // ==========================================================================
    const skillsSection = document.getElementById('skills');
    const skillBars = document.querySelectorAll('.skill-bar-fill');
    
    const skillsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                skillBars.forEach(bar => {
                    const targetWidth = bar.getAttribute('data-progress');
                    bar.style.width = targetWidth;
                });
                skillsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
    
    if (skillsSection) {
        skillsObserver.observe(skillsSection);
    }

    // ==========================================================================
    // PROJECTS MODAL & DETAILS SYSTEM
    // ==========================================================================
    const projectsData = {
        'price-calculator': {
            title: 'Web Price Calculator',
            tags: ['HTML5/CSS3', 'JavaScript ES6', 'Interactive Slider'],
            description: 'An elegant, responsive quotation helper application designed to provide instantaneous service pricing estimates. Businesses can configure user accounts, add-on options, storage capacities, and contract billing lengths. The calculator evaluates the parameters in real time and details the tier summaries with beautiful sliding animation gauges.',
            image: 'assets/images/price_calculator.jpg',
            features: [
                'Instant pricing calculations with custom sliders',
                'Visual indicators depicting tiers (Starter, Pro, Enterprise)',
                'Responsive design with grid-aligned pricing cards',
                'Pre-configured options for cloud storage tiers'
            ],
            demoUrl: 'https://yaswanthpothireddy.github.io/web-price-calculator'
        },
        'weather-app': {
            title: 'Weather Forecasting App',
            tags: ['React JS', 'APIs Integration', 'Dynamic Charting'],
            description: 'A sophisticated dashboard built to provide real-time weather summaries for international cities. Integrating with third-party weather reporting REST interfaces, this application renders daily temperature distributions, UV indices, precipitation ratios, and meteorological timelines using interactive graphing components.',
            image: 'assets/images/weather_app.jpg',
            features: [
                'Live weather parameters integrated from public APIs',
                'Dynamic forecast layout showing temperature fluctuations',
                'Interactive dashboard maps and air quality gauges',
                'Theme matching the current weather condition (rainy, storm, clear)'
            ],
            demoUrl: 'https://yaswanthpothireddy.github.io/weather-app'
        },
        'todo-app': {
            title: 'Productive To-Do App',
            tags: ['JavaScript', 'HTML5 LocalStorage', 'Bootstrap Framework'],
            description: 'A complete productivity workspace focusing on task organization. Users can structure their daily workflows using customizable boards, organize tasks across sorting columns (To Do, Active, Completed), assign calendar deadlines, and set priority badges. Data remains persistent across sessions using browser LocalStorage.',
            image: 'assets/images/todo_app.jpg',
            features: [
                'Drag-and-drop capability for moving tasks between states',
                'Persistent local memory storage for offline access',
                'Bootstrap-powered styling mapping to custom viewports',
                'Task reminders and priority categorization badges'
            ],
            demoUrl: 'https://yaswanthpothireddy.github.io/todo-app'
        },
        'chart-app': {
            title: 'Dashboard Chart App',
            tags: ['Node.js Backend', 'ChartJS API', 'MongoDB Integration'],
            description: 'A comprehensive analytical dashboard rendering real-time backend telemetry metrics. Built for system administrators, the application gathers incoming server analytics (CPU loading, response delays, active users) from a Node.js API, persists them in MongoDB, and presents the visual indicators using customized ChartJS radial rings.',
            image: 'assets/images/chart_app.jpg',
            features: [
                'Interactive multi-series dashboard charts rendering metric trends',
                'Node.js REST API feeding data to front-end layers',
                'MongoDB setup holding system status histories',
                'Data filters for day/week/month charting durations'
            ],
            demoUrl: 'https://yaswanthpothireddy.github.io/chart-app'
        }
    };

    const modal = document.getElementById('project-modal');
    const modalBackdrop = document.getElementById('modal-backdrop');
    const modalCloseBtn = document.getElementById('modal-close');
    const modalCloseBtnBottom = document.getElementById('modal-close-btn');
    const projectCards = document.querySelectorAll('.project-card');
    
    // Elements inside modal
    const modalImg = document.getElementById('modal-project-img');
    const modalTitle = document.getElementById('modal-project-title');
    const modalDesc = document.getElementById('modal-project-desc');
    const modalTagsContainer = document.getElementById('modal-project-tags');
    const modalFeaturesList = document.getElementById('modal-project-features');
    const modalDemoLink = document.getElementById('modal-demo-link');

    // Open Modal Functionality
    projectCards.forEach(card => {
        const learnMoreBtns = card.querySelectorAll('.open-modal-btn');
        const projectId = card.getAttribute('data-project');
        
        learnMoreBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                openProjectModal(projectId);
            });
        });
    });

    function openProjectModal(id) {
        const project = projectsData[id];
        if (!project) return;
        
        // Populate modal data
        modalImg.src = project.image;
        modalImg.alt = `${project.title} Preview`;
        modalTitle.textContent = project.title;
        modalDesc.textContent = project.description;
        modalDemoLink.href = project.demoUrl;
        
        // Populate tags
        modalTagsContainer.innerHTML = '';
        project.tags.forEach(tag => {
            const span = document.createElement('span');
            span.className = 'tag';
            span.textContent = tag;
            modalTagsContainer.appendChild(span);
        });
        
        // Populate features
        modalFeaturesList.innerHTML = '';
        project.features.forEach(feature => {
            const li = document.createElement('li');
            li.textContent = feature;
            modalFeaturesList.appendChild(li);
        });
        
        // Show Modal
        modal.classList.add('open');
        document.body.style.overflow = 'hidden'; // Lock background scrolling
        modal.setAttribute('aria-hidden', 'false');
    }

    // Close Modal Functionality
    function closeModal() {
        modal.classList.remove('open');
        document.body.style.overflow = ''; // Restore background scrolling
        modal.setAttribute('aria-hidden', 'true');
    }

    modalCloseBtn.addEventListener('click', closeModal);
    modalCloseBtnBottom.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', closeModal);
    
    // Close modal on Escape Key
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeModal();
        }
    });

    // ==========================================================================
    // CONTACT FORM VALIDATION & INTERACTIVE SUBMIT
    // ==========================================================================
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Get inputs
            const nameInput = document.getElementById('name');
            const emailInput = document.getElementById('email');
            const messageInput = document.getElementById('message');
            
            let isValid = true;
            
            // 1. Name validation
            if (nameInput.value.trim() === '') {
                nameInput.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                nameInput.parentElement.classList.remove('invalid');
            }
            
            // 2. Email validation
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailInput.value.trim())) {
                emailInput.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                emailInput.parentElement.classList.remove('invalid');
            }
            
            // 3. Message validation
            if (messageInput.value.trim() === '') {
                messageInput.parentElement.classList.add('invalid');
                isValid = false;
            } else {
                messageInput.parentElement.classList.remove('invalid');
            }
            
            if (isValid) {
                // Set loading state on button
                const submitBtn = contactForm.querySelector('.btn-submit');
                const originalBtnContent = submitBtn.innerHTML;
                
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span>Sending...</span><i data-lucide="loader"></i>';
                lucide.createIcons();
                
                // Simulate server response
                setTimeout(() => {
                    // Success state
                    formFeedback.className = 'form-feedback success';
                    formFeedback.textContent = `Thank you, ${nameInput.value.trim()}! Your message has been sent successfully.`;
                    
                    // Reset form fields
                    contactForm.reset();
                    
                    // Reset button states
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnContent;
                    lucide.createIcons();
                    
                    // Hide success message after 5 seconds
                    setTimeout(() => {
                        formFeedback.style.display = 'none';
                    }, 5000);
                    
                }, 1500);
            }
        });
        
        // Remove error states dynamically on input entry
        const inputs = contactForm.querySelectorAll('input, textarea');
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                if (input.value.trim() !== '') {
                    input.parentElement.classList.remove('invalid');
                }
            });
        });
    }
});
