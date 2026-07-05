// ========== WEBSITE CONTEXT FOR AI ==========
const websiteContext = {
    name: "Muhammad Krisna",
    education: {
        university: "Institut Teknologi Sepuluh Nopember (ITS)",
        major: "Informatics Engineering",
        period: "2024-2028",
        highSchool: "MAN 2 Kota Probolinggo",
        highSchoolPeriod: "2021-2024"
    },
    skills: [
        "Photography - Capturing moments with professional photography techniques and creative composition",
        "Videography - Creating engaging video content with editing and storytelling skills",
        "Camera Operations - Expert in camera operations, settings, and various shooting techniques",
        "C Programming Language - Programming in C for algorithms, data structures, and system-level applications",
        "SQL & Databases - Database design, queries, and management using PostgreSQL and MySQL"
    ],
    hobbies: "I enjoy coding, going to the gym to stay healthy and build muscle, and riding motorcycles or driving to clear my mind.",
    favoriteFood: "I like simple, high-protein food such as eggs and chicken, plus spicy Indonesian dishes and bread with cheese.",
    dream: "My biggest dream is to graduate from Informatics Engineering ITS with deep understanding and work in a field that matches my passion.",
    games: [
        {name: "Mobile Legend", genre: "MOBA", rank: 1},
        {name: "eFootball", genre: "Sports", rank: 2},
        {name: "Ready or Not", genre: "Tactical FPS", rank: 3}
    ],
    contact: {
        email: "krisnaareki@gmail.com",
        phone: "+62 878 1158 1630",
        location: "Lumajang, Jawa Timur"
    },
    interests: "algorithms and data structures, software development"
};

// ========== DYNAMIC FOOTER YEAR ==========
document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('currentYear');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }
});

// ========== SPLASH SCREEN LOGIC ==========
window.addEventListener('load', function() {
    const splashScreen = document.getElementById('splashScreen');
    const mainContent = document.getElementById('mainContent');
    const progressFill = document.getElementById('progressFill');
    const loadingPercent = document.getElementById('loadingPercent');
    const progressBar = progressFill.parentElement;
    let progress = 0;
    const loadingDuration = 1500;
    const interval = 50;
    const increment = (100 / (loadingDuration / interval));

    const loadingInterval = setInterval(() => {
        progress += increment;
        if (progress >= 100) {
            progress = 100;
            clearInterval(loadingInterval);
            setTimeout(() => {
                splashScreen.classList.add('hidden');
                mainContent.classList.add('visible');
            }, 500);
        }
        progressFill.style.width = progress + '%';
        loadingPercent.textContent = Math.floor(progress);
        // Update ARIA progressbar value
        progressBar.setAttribute('aria-valuenow', Math.floor(progress));
    }, interval);
});

// ========== SCROLL PROGRESS BAR ==========
window.addEventListener('scroll', () => {
    const scrollProgress = document.getElementById('scrollProgress');
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.pageYOffset / windowHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
});

// ========== BACK TO TOP BUTTON ==========
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
});

backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ========== AI CHATBOT LOGIC ==========
const aiChatButton = document.getElementById('aiChatButton');
const aiChatContainer = document.getElementById('aiChatContainer');
const aiChatClose = document.getElementById('aiChatClose');
const aiChatInput = document.getElementById('aiChatInput');
const aiChatSend = document.getElementById('aiChatSend');
const aiChatMessages = document.getElementById('aiChatMessages');
const aiTypingIndicator = document.getElementById('aiTypingIndicator');

// API key disimpan di backend server untuk keamanan
const API_PROXY_URL = 'https://portofolioku-production.up.railway.app/api/chat';

// ========== AI CHAT TOGGLE (button stays fixed, chat pops center) ==========
const aiChatOverlay = document.getElementById('aiChatOverlay');

function openChat() {
    aiChatContainer.classList.add('active');
    aiChatOverlay.classList.add('active');
    aiChatButton.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    aiChatInput.focus();
}

function closeChat() {
    aiChatContainer.classList.remove('active');
    aiChatOverlay.classList.remove('active');
    aiChatButton.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = 'auto';
    aiChatButton.focus();
}

aiChatButton.addEventListener('click', () => {
    if (aiChatContainer.classList.contains('active')) {
        closeChat();
    } else {
        openChat();
    }
});

aiChatClose.addEventListener('click', closeChat);
aiChatOverlay.addEventListener('click', closeChat);

// Close chat with Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && aiChatContainer.classList.contains('active')) {
        closeChat();
    }
});

// ========== AI CHATBOT - WITH BACKEND PROXY ==========
async function sendMessage() {
    const userMessage = aiChatInput.value.trim();
    if (!userMessage) return;

    addMessage(userMessage, 'user');
    aiChatInput.value = '';
    aiTypingIndicator.classList.add('active');
    aiTypingIndicator.setAttribute('aria-hidden', 'false');
    scrollToBottom();

    try {
        const systemPrompt = `You are an AI assistant for Muhammad Krisna's website. Here is information about Krisna:

Name: ${websiteContext.name}
Education: ${websiteContext.education.major} at ${websiteContext.education.university} (${websiteContext.education.period})
High School: ${websiteContext.education.highSchool} (${websiteContext.education.highSchoolPeriod})

Skills:
${websiteContext.skills.join('\n')}

Hobbies: ${websiteContext.hobbies}
Favorite Food: ${websiteContext.favoriteFood}
Biggest Dream: ${websiteContext.dream}

Favorite Games:
${websiteContext.games.map(g => `${g.rank}. ${g.name} (${g.genre})`).join('\n')}

Contact:
Email: ${websiteContext.contact.email}
Phone: ${websiteContext.contact.phone}
Location: ${websiteContext.contact.location}

Interests: ${websiteContext.interests}

Answer questions about Krisna based on this information. You can also answer general questions about anything (technology, science, life advice, etc.) — you're a smart, friendly AI. But when relevant, try to relate back to Krisna's background. Be friendly, helpful, and answer in the same language as the user's question (Indonesian or English)!`;

        const response = await fetch(API_PROXY_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: userMessage,
                systemPrompt: systemPrompt
            })
        });

        const data = await response.json();
        
        aiTypingIndicator.classList.remove('active');
        aiTypingIndicator.setAttribute('aria-hidden', 'true');

        if (!response.ok) {
            throw new Error(data.error || 'API request failed');
        }

        addMessage(data.reply, 'bot');
    } catch (error) {
        console.error('Error:', error);
        aiTypingIndicator.classList.remove('active');
        aiTypingIndicator.setAttribute('aria-hidden', 'true');
        
        // Fallback to keyword-based response
        const fallbackResponse = generateFallbackResponse(userMessage);
        addMessage(fallbackResponse, 'bot');
    }
}

// Fallback function for when API fails
function generateFallbackResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('skill') || lowerMessage.includes('kemampuan')) {
        return `Krisna memiliki skills di: ${websiteContext.skills.map(s => s.split('-')[0].trim()).join(', ')}. Dia terutama fokus di ${websiteContext.interests}.`;
    } else if (lowerMessage.includes('education') || lowerMessage.includes('pendidikan') || lowerMessage.includes('kuliah')) {
        return `Krisna sedang kuliah ${websiteContext.education.major} di ${websiteContext.education.university} (${websiteContext.education.period}).`;
    } else if (lowerMessage.includes('hobby') || lowerMessage.includes('hobi')) {
        return websiteContext.hobbies;
    } else if (lowerMessage.includes('game')) {
        return `Krisna suka main: ${websiteContext.games.map(g => `${g.name} (${g.genre})`).join(', ')}.`;
    } else if (lowerMessage.includes('contact') || lowerMessage.includes('email') || lowerMessage.includes('kontak')) {
        return `Kamu bisa hubungi Krisna di:\nEmail: ${websiteContext.contact.email}\nPhone: ${websiteContext.contact.phone}\nLokasi: ${websiteContext.contact.location}`;
    } else if (lowerMessage.includes('food') || lowerMessage.includes('makan')) {
        return websiteContext.favoriteFood;
    } else if (lowerMessage.includes('dream') || lowerMessage.includes('cita')) {
        return websiteContext.dream;
    } else if (lowerMessage.includes('siapa') || lowerMessage.includes('who') || lowerMessage.includes('about')) {
        return `${websiteContext.name} adalah mahasiswa ${websiteContext.education.major} di ${websiteContext.education.university} dengan minat di ${websiteContext.interests}.`;
    } else {
        return `Hai! Tanya aku tentang Krisna seperti:\n- Skills & kemampuan\n- Pendidikan\n- Hobi & game favorit\n- Makanan favorit\n- Cita-cita\n- Cara kontak\n\nApa yang ingin kamu tahu?`;
    }
}

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `ai-message ${sender}`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'ai-message-content';
    contentDiv.textContent = text;
    
    messageDiv.appendChild(contentDiv);
    aiChatMessages.appendChild(messageDiv);
    
    scrollToBottom();
}

function scrollToBottom() {
    aiChatMessages.scrollTop = aiChatMessages.scrollHeight;
}

aiChatSend.addEventListener('click', sendMessage);
aiChatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

// ========== REDUCED MOTION SUPPORT ==========
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ========== ENHANCED SCROLL REVEAL ANIMATIONS (REPEATABLE) ==========
function revealOnScroll() {
    if (prefersReducedMotion) {
        // If user prefers reduced motion, show all elements immediately
        document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-fade-in, .scroll-zoom-in, .scroll-rotate-in').forEach(el => {
            el.classList.add('active');
        });
        return;
    }

    const reveals = document.querySelectorAll('.scroll-reveal, .scroll-reveal-left, .scroll-reveal-right, .scroll-fade-in, .scroll-zoom-in, .scroll-rotate-in');

    reveals.forEach(element => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        const elementVisible = 100;

        if (elementTop < windowHeight - elementVisible && elementBottom > elementVisible) {
            element.classList.add('active');
        } else {
            element.classList.remove('active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('section > .container > *').forEach(el => {
        if (!el.classList.contains('section-title')) {
            el.classList.add('scroll-fade-in');
        }
    });

    // Skill cards with subtle fade-in animation
    document.querySelectorAll('.skill-card').forEach((card, index) => {
        card.classList.add('scroll-fade-in');
        card.style.transitionDelay = `${index * 0.05}s`;
    });

    // FAQ cards with subtle fade-in animation
    document.querySelectorAll('.faq-card').forEach((card, index) => {
        card.classList.add('scroll-fade-in');
        card.style.transitionDelay = `${index * 0.1}s`;
    });

    // Game cards with subtle fade-in animation
    document.querySelectorAll('.game-card').forEach((card, index) => {
        card.classList.add('scroll-fade-in');
        card.style.transitionDelay = `${index * 0.1}s`;
    });

    // Contact info items
    document.querySelectorAll('.info-item').forEach((item, index) => {
        item.classList.add('scroll-fade-in');
        item.style.transitionDelay = `${index * 0.05}s`;
    });

    // Timeline items
    document.querySelectorAll('.timeline-item').forEach((item, index) => {
        item.classList.add('scroll-fade-in');
        item.style.transitionDelay = `${index * 0.1}s`;
    });

    revealOnScroll();
});

// ========== FAQ MODAL (GET TO KNOW ME) WITH FOCUS TRAP ==========
const faqCards = document.querySelectorAll('.faq-card');
const faqModal = document.getElementById('faqModal');
const faqClose = document.getElementById('faqClose');
const modalIcon = document.getElementById('modalIcon');
const modalQuestion = document.getElementById('modalQuestion');
const modalAnswer = document.getElementById('modalAnswer');
let lastFocusedElement = null;

const faqData = {
    hobby: {
        icon: '💪',
        question: 'What are your hobbies?',
        answer: 'I enjoy coding, going to the gym to stay healthy and build muscle, and riding motorcycles or driving to clear my mind.'
    },
    food: {
        icon: '🍳',
        question: 'Favorite food?',
        answer: 'I like simple, high-protein food such as eggs and chicken, plus spicy Indonesian dishes and bread with cheese.'
    },
    dream: {
        icon: '🎓',
        question: 'What\'s your biggest dream?',
        answer: 'My biggest dream is to graduate from Informatics Engineering ITS with deep understanding and work in a field that matches my passion.'
    }
};

function openFaqModal(answerType) {
    const currentFaqData = faqData[answerType];
    modalIcon.textContent = currentFaqData.icon;
    modalQuestion.textContent = currentFaqData.question;
    modalAnswer.innerHTML = `<p>${currentFaqData.answer}</p>`;

    faqModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Focus management for accessibility
    lastFocusedElement = document.activeElement;
    faqClose.focus();
}

function closeFaqModal() {
    faqModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    
    // Return focus to the element that opened the modal
    if (lastFocusedElement) {
        lastFocusedElement.focus();
    }
}

faqCards.forEach(card => {
    card.addEventListener('click', () => {
        const answerType = card.getAttribute('data-answer');
        openFaqModal(answerType);
    });

    // Keyboard support
    card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            const answerType = card.getAttribute('data-answer');
            openFaqModal(answerType);
        }
    });
});

faqClose.addEventListener('click', closeFaqModal);

faqModal.addEventListener('click', (e) => {
    if (e.target === faqModal) {
        closeFaqModal();
    }
});

// Focus trap inside modal
faqModal.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeFaqModal();
        return;
    }

    if (e.key === 'Tab') {
        // Only the close button is focusable in the modal
        e.preventDefault();
        faqClose.focus();
    }
});

// ========== NAVBAR SCROLL EFFECT ==========
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(0, 0, 0, 0.98)';
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = 'rgba(0, 0, 0, 0.95)';
        navbar.style.boxShadow = 'none';
    }
});

// ========== MOBILE MENU TOGGLE ==========
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    const isOpen = navMenu.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', isOpen);

    const spans = hamburger.querySelectorAll('span');
    if (isOpen) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
    } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    }
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.setAttribute('aria-expanded', 'false');
        const spans = hamburger.querySelectorAll('span');
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
    });
});

// ========== SMOOTH SCROLL ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ========== SCHOOL IMAGE TOOLTIP ==========
document.querySelectorAll('.school-name').forEach(schoolName => {
    const tooltip = schoolName.querySelector('.school-image-tooltip');

    schoolName.addEventListener('mouseenter', function() {
        tooltip.style.animation = 'tooltipSlideRotate 0.6s ease';
    });

    schoolName.addEventListener('mouseleave', function() {
        tooltip.style.animation = 'none';
    });

    if (window.innerWidth <= 768) {
        schoolName.addEventListener('click', function(e) {
            e.stopPropagation();
            document.querySelectorAll('.school-name').forEach(el => {
                if (el !== this) {
                    el.classList.remove('active');
                }
            });
            this.classList.toggle('active');
        });
    }
});

document.addEventListener('click', function(e) {
    if (window.innerWidth <= 768) {
        if (!e.target.closest('.school-name')) {
            document.querySelectorAll('.school-name').forEach(el => {
                el.classList.remove('active');
            });
        }
    }
});

// ========== SKILL TOOLTIP MOBILE SUPPORT ==========
if (window.innerWidth <= 768) {
    document.querySelectorAll('.skill-card').forEach(skillCard => {
        skillCard.addEventListener('click', function(e) {
            e.stopPropagation();
            
            document.querySelectorAll('.skill-card').forEach(card => {
                if (card !== this) {
                    card.classList.remove('active');
                }
            });
            
            this.classList.toggle('active');
        });
    });
    
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.skill-card')) {
            document.querySelectorAll('.skill-card').forEach(card => {
                card.classList.remove('active');
            });
        }
    });
}

// ========== TOOLTIP ANIMATION KEYFRAME ==========
const style = document.createElement('style');
style.textContent = `
    @keyframes tooltipSlideRotate {
        0% {
            opacity: 0;
            transform: translateY(-50%) scale(0.95);
        }
        100% {
            opacity: 1;
            transform: translateY(-50%) scale(1);
        }
    }
`;
document.head.appendChild(style);

// Preload tooltip images
['its-campus.jpg', 'man2-campus.jpg'].forEach(src => {
    const img = new Image();
    img.src = src;
});

// ========== CONTACT FORM ==========
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    // Basic validation
    if (!name || !email || !message) {
        alert('Please fill in all fields.');
        return;
    }

    const subject = encodeURIComponent(`Message from ${name}`);
    const body = encodeURIComponent(
        `Name: ${name}\n` +
        `Email: ${email}\n\n` +
        `Message:\n${message}`
    );

    const mailtoLink = `mailto:krisnaareki@gmail.com?subject=${subject}&body=${body}`;
    window.location.href = mailtoLink;

    alert('Your email client will open. Please send the email from your email application.');
    contactForm.reset();
});

// ========== BUTTON RIPPLE EFFECT ==========
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;

        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

// ========== PARALLAX EFFECT (respects reduced motion) ==========
if (!prefersReducedMotion) {
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const heroText = document.querySelector('.hero-text');
        const heroImage = document.querySelector('.hero-image');

        if (heroText && heroImage) {
            heroText.style.transform = `translateY(${scrolled * 0.3}px)`;
            heroImage.style.transform = `translateY(${scrolled * 0.2}px)`;
        }
    });
}

// ========== TYPING EFFECT FOR HERO TITLE ==========
window.addEventListener('load', () => {
    setTimeout(() => {
        const heroTitle = document.querySelector('.hero-text h1');
        if (heroTitle) {
            if (prefersReducedMotion) {
                heroTitle.style.opacity = '1';
                return;
            }

            const text = heroTitle.textContent;
            heroTitle.textContent = '';
            heroTitle.style.opacity = '1';
            let i = 0;

            const typeWriter = () => {
                if (i < text.length) {
                    heroTitle.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 80);
                } else {
                    heroTitle.style.borderRight = 'none';
                }
            };

            heroTitle.style.borderRight = '3px solid #fff';
            heroTitle.style.paddingRight = '5px';
            heroTitle.style.animation = 'blink 0.7s step-end infinite';
            typeWriter();
        }
    }, 1700);
});
