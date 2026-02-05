// Team data
const teamData = [
    {
        name: "Yash Jadhav",
        role: "AI Engineer | Full Stack Developer",
        skills: ["Python", "Machine Learning", "FastAPI", "REST APIs", "NLP", "AI Automation", "SQL", "Git", "GitHub"],
        linkedin: "https://www.linkedin.com/in/yash-jadhav-6ba276367/",
        github: "",
        avatar: "images/yash-jadhav.jpg"
    },
    {
        name: "Siddhi Jadhav",
        role: "AI Intern | Machine Learning Engineer",
        skills: ["Python", "Scikit-learn", "Data Analysis", "Pandas", "NumPy", "Model Deployment", "APIs"],
        linkedin: "https://www.linkedin.com/in/siddhi-jadhav-26b0a5367/",
        github: "",
        avatar: "images/siddhi-jadhav.jpg"
    },
    {
        name: "Siddhesh Padwal",
        role: "Web Developer | AI Projects",
        skills: ["HTML", "CSS", "JavaScript", "Node.js", "Django", "OpenCV", "REST APIs", "Git"],
        linkedin: "https://www.linkedin.com/in/siddhesh-padwal-89933337b/",
        github: "",
        avatar: "images/siddhesh-padwal.jpg"
    },
    {
        name: "Jyotshana",
        role: "Forensic Science Analyst (Student)",
        skills: ["Crime Scene Documentation", "Evidence Collection", "Fingerprint Analysis", "Forensic Reporting", "Data Interpretation"],
        linkedin: "",
        github: "",
        avatar: "images/jyotshana.jpg"
    },
    {
        name: "Shrawani Sanjay Thakare",
        role: "Forensic Science Student",
        skills: ["Forensic Biology", "Blood & Hair Analysis", "Evidence Handling", "Case Analysis", "Scientific Reporting"],
        linkedin: "",
        github: "",
        avatar: "images/shrawani-thakare.jpg"
    }
];

// Skills categories with descriptions
const skillsCategories = {
    "AI & Machine Learning": {
        description: "Building intelligent systems with machine learning algorithms",
        skills: ["Python", "Machine Learning", "Scikit-learn", "Data Analysis", "Pandas", "NumPy", "Model Deployment", "NLP", "AI Automation"]
    },
    "Web Development": {
        description: "Creating responsive and scalable web applications",
        skills: ["HTML", "CSS", "JavaScript", "Node.js", "Django", "REST APIs", "FastAPI"]
    },
    "Data & Automation": {
        description: "Streamlining processes with data-driven solutions",
        skills: ["SQL", "Git", "GitHub", "APIs", "OpenCV"]
    },
    "Forensic Science": {
        description: "Digital evidence analysis and forensic technology",
        skills: ["Crime Scene Documentation", "Evidence Collection", "Fingerprint Analysis", "Forensic Reporting", "Data Interpretation", "Forensic Biology", "Blood & Hair Analysis", "Evidence Handling", "Case Analysis", "Scientific Reporting"]
    }
};

// Projects data
const projectsData = [
    {
        title: "AI-Powered Crime Scene Analyzer",
        description: "Developed an AI system that analyzes crime scene images to identify and classify evidence automatically, reducing forensic analysis time by 60%.",
        techStack: ["Python", "OpenCV", "TensorFlow", "FastAPI"],
        category: "Forensic Science",
        github: "#",
        demo: "#"
    },
    {
        title: "Smart Agriculture Predictor",
        description: "Machine learning model that predicts crop yields and optimizes irrigation based on weather data, soil conditions, and historical patterns.",
        techStack: ["Python", "Scikit-learn", "Pandas", "Flask"],
        category: "AI & Machine Learning",
        github: "#",
        demo: "#"
    },
    {
        title: "Real-time Chat Application",
        description: "Full-stack chat application with real-time messaging, user authentication, and file sharing capabilities built with modern web technologies.",
        techStack: ["React", "Node.js", "Socket.io", "MongoDB"],
        category: "Web Development",
        github: "#",
        demo: "#"
    },
    {
        title: "Automated Data Pipeline",
        description: "ETL pipeline that automates data collection, cleaning, and analysis from multiple sources with scheduled reporting and visualization.",
        techStack: ["Python", "Apache Airflow", "PostgreSQL", "Tableau"],
        category: "Data & Automation",
        github: "#",
        demo: "#"
    },
    {
        title: "NLP Document Classifier",
        description: "Natural language processing system that automatically categorizes and extracts key information from legal and forensic documents.",
        techStack: ["Python", "NLTK", "spaCy", "Django"],
        category: "AI & Machine Learning",
        github: "#",
        demo: "#"
    },
    {
        title: "Digital Evidence Tracker",
        description: "Web-based platform for tracking and managing digital evidence in forensic investigations with secure storage and audit trails.",
        techStack: ["React", "Node.js", "MySQL", "AWS S3"],
        category: "Web Development",
        github: "#",
        demo: "#"
    }
];

// Generate team cards
function generateTeamCards() {
    const teamGrid = document.querySelector('#team .grid');
    teamData.forEach((member, index) => {
        const card = document.createElement('div');
        card.className = 'glass-card p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 hover:border-blue-300 slide-up';
        card.style.animationDelay = `${index * 0.2}s`;

        const socialLinks = [];
        if (member.linkedin) {
            socialLinks.push(`<a href="${member.linkedin}" target="_blank" class="text-blue-600 hover:text-blue-800 transition-colors"><i class="fab fa-linkedin text-xl"></i></a>`);
        }
        if (member.github) {
            socialLinks.push(`<a href="${member.github}" target="_blank" class="text-gray-700 hover:text-gray-900 transition-colors"><i class="fab fa-github text-xl"></i></a>`);
        }

        const fallbackAvatar = `https://via.placeholder.com/150/60a5fa/ffffff?text=${encodeURIComponent(member.name.split(' ').map(n => n[0]).join('').toUpperCase())}`;

        card.innerHTML = `
            <div class="text-center mb-6 relative">
                <div class="absolute inset-0 bg-gradient-to-b from-blue-50/30 to-transparent rounded-full blur-xl scale-150"></div>
                <img src="${member.avatar}" alt="${member.name}" class="avatar-img mx-auto mb-6 relative z-10" onerror="this.src='${fallbackAvatar}'">
                <h3 class="text-xl font-semibold text-gray-800">${member.name}</h3>
                <p class="text-blue-600 font-medium">${member.role}</p>
            </div>
            <div class="mb-4">
                <h4 class="font-semibold text-gray-700 mb-2">Skills</h4>
                <div class="flex flex-wrap gap-2">
                    ${member.skills.map(skill => `<span class="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">${skill}</span>`).join('')}
                </div>
            </div>
            ${socialLinks.length > 0 ? `
            <div class="flex justify-center space-x-4">
                ${socialLinks.join('')}
            </div>
            ` : ''}
        `;

        teamGrid.appendChild(card);
    });
}

// Generate skills overview
function generateSkillsOverview() {
    const skillsGrid = document.querySelector('#skills .grid');
    const categoryIcons = {
        "AI & Machine Learning": "fas fa-brain",
        "Web Development": "fas fa-code",
        "Data & Automation": "fas fa-database",
        "Forensic Science": "fas fa-search"
    };

    Object.entries(skillsCategories).forEach(([category, data], index) => {
        const card = document.createElement('div');
        card.className = 'premium-card p-8 rounded-3xl card-lift slide-up relative overflow-hidden group';
        card.style.animationDelay = `${index * 0.2}s`;

        // Add subtle gradient background
        card.style.background = 'linear-gradient(135deg, rgba(255,255,255,0.95) 0%, rgba(248,250,252,0.95) 100%)';

        card.innerHTML = `
            <div class="relative z-10">
                <div class="text-center mb-6">
                    <div class="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                        <i class="${categoryIcons[category]} text-blue-600 text-3xl group-hover:text-blue-700 transition-colors duration-300"></i>
                    </div>
                    <h3 class="text-2xl font-bold text-gray-800 mb-2" style="font-family: 'Poppins', sans-serif;">${category}</h3>
                    <p class="text-gray-600 text-sm leading-relaxed max-w-xs mx-auto">${data.description}</p>
                </div>
                <div class="flex flex-wrap gap-3 justify-center">
                    ${data.skills.map(skill => `<span class="skill-tag bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm hover:from-blue-100 hover:to-blue-200 hover:text-blue-800 transition-all duration-300 cursor-pointer border border-blue-200 hover:border-blue-300 hover:scale-105 hover:shadow-md">${skill}</span>`).join('')}
                </div>
            </div>
            <!-- Subtle glow effect -->
            <div class="absolute inset-0 bg-gradient-to-br from-blue-50/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-3xl"></div>
        `;

        skillsGrid.appendChild(card);
    });
}

// Generate projects
function generateProjects() {
    const projectsGrid = document.querySelector('#projects .grid');
    projectsData.forEach((project, index) => {
        const card = document.createElement('div');
        card.className = 'premium-card p-6 rounded-3xl card-lift slide-up';
        card.style.animationDelay = `${index * 0.1}s`;

        const categoryColors = {
            "AI & Machine Learning": "bg-purple-100 text-purple-800",
            "Web Development": "bg-blue-100 text-blue-800",
            "Data & Automation": "bg-green-100 text-green-800",
            "Forensic Science": "bg-red-100 text-red-800"
        };

        card.innerHTML = `
            <div class="mb-4">
                <span class="inline-block px-3 py-1 rounded-full text-xs font-medium ${categoryColors[project.category]} mb-3">
                    ${project.category}
                </span>
                <h3 class="text-xl font-semibold text-gray-800 mb-3">${project.title}</h3>
                <p class="text-gray-600 text-sm leading-relaxed mb-4">${project.description}</p>
            </div>
            <div class="mb-6">
                <h4 class="text-sm font-medium text-gray-700 mb-2">Tech Stack</h4>
                <div class="flex flex-wrap gap-2">
                    ${project.techStack.map(tech => `<span class="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs">${tech}</span>`).join('')}
                </div>
            </div>
            <div class="flex gap-3">
                <a href="${project.demo}" class="flex-1 bg-blue-600 text-white text-center py-2 px-4 rounded-xl font-medium hover:bg-blue-700 transition-colors text-sm">
                    View Project
                </a>
                <a href="${project.github}" class="bg-gray-100 text-gray-700 p-2 rounded-xl hover:bg-gray-200 transition-colors">
                    <i class="fab fa-github"></i>
                </a>
            </div>
        `;

        projectsGrid.appendChild(card);
    });
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Typing animation
function typeWriter(element, text, speed = 50) {
    let i = 0;
    element.textContent = '';
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        } else {
            element.classList.remove('typing');
        }
    }
    type();
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
        }
    });
}, observerOptions);

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    generateTeamCards();
    generateSkillsOverview();
    generateProjects();

    // Observe elements for animations
    document.querySelectorAll('.slide-up').forEach(el => observer.observe(el));

    // Start typing animation after a delay
    setTimeout(() => {
        const tagline = document.querySelector('.typing');
        if (tagline) {
            typeWriter(tagline, "Building AI-powered solutions for real-world problems");
        }
    }, 1000);

    // Form submission handler
    const contactForm = document.querySelector('#contact form');
    const successMessage = document.getElementById('success-message');

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        // Simulate form submission
        successMessage.classList.remove('hidden');
        successMessage.classList.add('fade-in');

        // Reset form
        contactForm.reset();

        // Hide success message after 5 seconds
        setTimeout(() => {
            successMessage.classList.add('hidden');
            successMessage.classList.remove('fade-in');
        }, 5000);
    });

    // Navbar scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Active section highlighting
    const navLinks = document.querySelectorAll('.navbar-link');
    const sections = document.querySelectorAll('section[id]');

    function highlightNav() {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNav);
    highlightNav(); // Initial call

    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    let isMenuOpen = false;

    mobileMenuBtn.addEventListener('click', () => {
        isMenuOpen = !isMenuOpen;
        if (isMenuOpen) {
            mobileMenu.classList.add('open');
            mobileMenuBtn.innerHTML = '<i class="fas fa-times text-xl"></i>';
        } else {
            mobileMenu.classList.remove('open');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars text-xl"></i>';
        }
    });

    // Close mobile menu when clicking a link
    document.querySelectorAll('#mobile-menu .navbar-link').forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('open');
            mobileMenuBtn.innerHTML = '<i class="fas fa-bars text-xl"></i>';
            isMenuOpen = false;
        });
    });
});