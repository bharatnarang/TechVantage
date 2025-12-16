// Dynamic website functionality
let currentPage = 'home';
let isDarkMode = false;
let projectCount = 0;

// Sample project data
const projects = [
    {
        title: "E-commerce Website",
        description: "A fully responsive e-commerce site built with modern web technologies.",
        tech: "HTML, CSS, JavaScript"
    },
    {
        title: "Task Management App",
        description: "A productivity app for managing daily tasks and projects.",
        tech: "React, Node.js, MongoDB"
    },
    {
        title: "Weather Dashboard",
        description: "Real-time weather information with interactive maps.",
        tech: "JavaScript, API Integration"
    },
    {
        title: "Portfolio Website",
        description: "A personal portfolio showcasing web development projects.",
        tech: "HTML5, CSS3, JavaScript"
    },
    {
        title: "Chat Application",
        description: "Real-time messaging app with user authentication.",
        tech: "Socket.io, Express, React"
    },
    {
        title: "Blog Platform",
        description: "A content management system for bloggers and writers.",
        tech: "PHP, MySQL, Bootstrap"
    }
];

// Initialize the website when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeWebsite();
    setInterval(updateTime, 1000); // Update time every second
});

// Initialize website functionality
function initializeWebsite() {
    updateTime();
    updateCurrentYear();
    loadInitialProjects();
    
    // Check if user has dark mode preference
    if (localStorage.getItem('darkMode') === 'true') {
        toggleDarkMode();
    }
    
    console.log('Website initialized successfully!');
}

// Update current time display
function updateTime() {
    const timeElement = document.getElementById('current-time');
    if (timeElement) {
        const now = new Date();
        const timeString = now.toLocaleString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
        timeElement.textContent = `Current time: ${timeString}`;
    }
}

// Update current year in footer
function updateCurrentYear() {
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// Show specific page
function showPage(pageId) {
    // Hide all pages
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageId;
        
        // Update URL without reloading page
        history.pushState({page: pageId}, '', `#${pageId}`);
        
        // Trigger any page-specific functionality
        handlePageChange(pageId);
    }
}

// Handle page-specific functionality
function handlePageChange(pageId) {
    switch(pageId) {
        case 'about':
            animateSkillBars();
            break;
        case 'projects':
            if (projectCount === 0) {
                loadInitialProjects();
            }
            break;
        case 'contact':
            // Focus on first form field
            const firstInput = document.querySelector('#contact-form input');
            if (firstInput) {
                firstInput.focus();
            }
            break;
    }
}

// Animate skill progress bars
function animateSkillBars() {
    const progressBars = document.querySelectorAll('.progress');
    progressBars.forEach((bar, index) => {
        setTimeout(() => {
            bar.style.width = bar.style.width; // Trigger animation
        }, index * 200);
    });
}

// Load initial projects
function loadInitialProjects() {
    const projectGrid = document.getElementById('project-grid');
    if (!projectGrid) return;
    
    projectGrid.innerHTML = '';
    projectCount = 0;
    
    const initialCount = Math.min(3, projects.length);
    for (let i = 0; i < initialCount; i++) {
        addProjectCard(projects[i]);
        projectCount++;
    }
}

// Add a project card to the grid
function addProjectCard(project) {
    const projectGrid = document.getElementById('project-grid');
    if (!projectGrid) return;
    
    const projectCard = document.createElement('div');
    projectCard.className = 'project-card';
    projectCard.innerHTML = `
        <h4>${project.title}</h4>
        <p>${project.description}</p>
        <div style="margin-top: 1rem;">
            <strong>Technologies:</strong> ${project.tech}
        </div>
    `;
    
    // Add fade-in animation
    projectCard.style.opacity = '0';
    projectCard.style.transform = 'translateY(20px)';
    projectGrid.appendChild(projectCard);
    
    // Trigger animation
    setTimeout(() => {
        projectCard.style.transition = 'all 0.5s ease';
        projectCard.style.opacity = '1';
        projectCard.style.transform = 'translateY(0)';
    }, 100);
}

// Load more projects
function loadMoreProjects() {
    if (projectCount >= projects.length) {
        alert('No more projects to load!');
        return;
    }
    
    const remainingProjects = projects.slice(projectCount, projectCount + 2);
    remainingProjects.forEach(project => {
        setTimeout(() => {
            addProjectCard(project);
            projectCount++;
        }, 200 * remainingProjects.indexOf(project));
    });
}

// Toggle theme between light and dark mode
function changeTheme() {
    toggleDarkMode();
}

function toggleDarkMode() {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode', isDarkMode);
    
    // Save preference to localStorage
    localStorage.setItem('darkMode', isDarkMode.toString());
    
    // Update button text
    const themeButton = document.querySelector('.hero button');
    if (themeButton) {
        themeButton.textContent = isDarkMode ? 'Light Mode' : 'Dark Mode';
    }
    
    console.log(`Switched to ${isDarkMode ? 'dark' : 'light'} mode`);
}

// Handle contact form submission
function handleFormSubmit(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');
    
    // Simulate form submission
    showFormMessage('Sending message...', 'loading');
    
    // Simulate API call delay
    setTimeout(() => {
        if (name && email && message) {
            showFormMessage(`Thank you, ${name}! Your message has been sent successfully.`, 'success');
            event.target.reset();
        } else {
            showFormMessage('Please fill in all fields correctly.', 'error');
        }
    }, 2000);
}

// Show form submission message
function showFormMessage(message, type) {
    const messageElement = document.getElementById('form-message');
    if (!messageElement) return;
    
    messageElement.textContent = message;
    messageElement.className = '';
    
    if (type === 'loading') {
        messageElement.innerHTML = `<span class="loading"></span> ${message}`;
        messageElement.style.display = 'block';
    } else {
        messageElement.classList.add(type);
    }
    
    // Hide success/error messages after 5 seconds
    if (type !== 'loading') {
        setTimeout(() => {
            messageElement.style.display = 'none';
        }, 5000);
    }
}

// Handle browser back/forward buttons
window.addEventListener('popstate', function(event) {
    if (event.state && event.state.page) {
        showPage(event.state.page);
    } else {
        // Default to home page
        showPage('home');
    }
});

// Handle initial page load based on URL hash
window.addEventListener('load', function() {
    const hash = window.location.hash.substring(1);
    if (hash && document.getElementById(hash)) {
        showPage(hash);
    }
});

// Add some interactive features
document.addEventListener('DOMContentLoaded', function() {
    // Add click animation to cards
    const cards = document.querySelectorAll('.feature-card, .project-card');
    cards.forEach(card => {
        card.addEventListener('click', function() {
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
        });
    });
    
    // Add keyboard navigation
    document.addEventListener('keydown', function(event) {
        if (event.ctrlKey || event.metaKey) {
            switch(event.key) {
                case '1':
                    event.preventDefault();
                    showPage('home');
                    break;
                case '2':
                    event.preventDefault();
                    showPage('about');
                    break;
                case '3':
                    event.preventDefault();
                    showPage('projects');
                    break;
                case '4':
                    event.preventDefault();
                    showPage('contact');
                    break;
            }
        }
    });
});

// Add some fun easter eggs
let clickCount = 0;
document.addEventListener('click', function() {
    clickCount++;
    if (clickCount === 50) {
        alert('🎉 Congratulations! You\'ve clicked 50 times. You\'re very thorough!');
        clickCount = 0;
    }
});

// Console welcome message
console.log(`
🌟 Welcome to My Dynamic Website! 🌟
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Features:
• Dynamic content updates
• Dark/Light mode toggle
• Responsive design
• Interactive animations
• Form handling
• Keyboard shortcuts (Ctrl+1-4)

Thanks for visiting! 🚀
`);