/* Trillion Techies - Professional Website JavaScript */
/* Animations, Interactions, and Form Handling */

// ==================== CONFIGURATION ====================
const CONFIG = {
  whatsappNumber: '919790077978',
  emailjsPublicKey: '',
  emailjsServiceId: '',
  emailjsTemplateId: ''
};

// ==================== DOM ELEMENTS ====================
const header = document.querySelector('.header');
const navToggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.querySelector('#contactForm');
const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
const themeToggle = document.querySelector('.theme-toggle');

// ==================== THEME TOGGLE ====================
function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute('content', theme === 'light' ? '#FAFAF8' : '#0D0D0D');
  }
}

function initTheme() {
  const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
  applyTheme(prefersLight ? 'light' : 'dark');
}

// Listen for OS theme changes
if (window.matchMedia) {
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', event => {
    applyTheme(event.matches ? 'dark' : 'light');
  });
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });
}

initTheme();

// ==================== HEADER SCROLL EFFECT ====================
function handleScroll() {
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', handleScroll, { passive: true });
handleScroll();

// ==================== MOBILE NAVIGATION ====================
function toggleNav() {
  navToggle.classList.toggle('active');
  nav.classList.toggle('active');
}

navToggle.addEventListener('click', toggleNav);

function closeNav() {
  nav.classList.remove('active');
  navToggle.classList.remove('active');
}

// Close nav when clicking a link
navLinks.forEach(link => {
  link.addEventListener('click', closeNav);
});

// Close nav on outside click, Escape, or viewport resize
document.addEventListener('click', (e) => {
  if (nav.classList.contains('active') && !e.target.closest('.header')) {
    closeNav();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('active')) {
    closeNav();
  }
});

window.addEventListener('resize', () => {
  if (window.innerWidth > 768 && nav.classList.contains('active')) {
    closeNav();
  }
});

// ==================== ACTIVE NAVIGATION LINK ====================
function updateActiveNav() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';
  
  // If not on index page, set active state based on URL
  if (currentPath !== 'index.html' && currentPath !== '') {
    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === currentPath || (currentPath === '' && href === 'index.html')) {
        link.classList.add('active');
      }
    });
    return;
  }
  
  // For index page, use scroll position
  const sections = document.querySelectorAll('section[id]');
  const scrollPos = window.scrollY + 100;
  
  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');
    
    if (scrollPos >= top && scrollPos < top + height) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}` || 
            (link.getAttribute('href').includes('#') && link.getAttribute('href').includes(id))) {
          link.classList.add('active');
        }
      });
    }
  });
}

// Update nav active on load for sub-pages
window.addEventListener('DOMContentLoaded', updateActiveNav);

// ==================== SCROLL REVEAL ANIMATIONS ====================
function revealOnScroll() {
  const windowHeight = window.innerHeight;
  const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');
  
  elements.forEach(element => {
    const elementTop = element.getBoundingClientRect().top;
    const elementVisible = 150;
    
    if (elementTop < windowHeight - elementVisible) {
      element.classList.add('active');
    }
  });
}

window.addEventListener('load', revealOnScroll);

// ==================== THROTTLED SCROLL HANDLER ====================
let scrollTimeout;
window.addEventListener('scroll', () => {
  if (!scrollTimeout) {
    scrollTimeout = requestAnimationFrame(() => {
      handleScroll();
      if (window.location.pathname.split('/').pop() === 'index.html' || window.location.pathname.split('/').pop() === '') {
        updateActiveNav();
      }
      revealOnScroll();
      scrollTimeout = null;
    });
  }
}, { passive: true });

// ==================== SMOOTH SCROLL FOR ANCHOR LINKS ====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const headerHeight = header.offsetHeight;
      const targetPosition = target.offsetTop - headerHeight;
      
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
  });
});

// ==================== SERVICE CARDS DATA ====================
const serviceCategories = [
  {
    id: 'web',
    label: 'Web & Tech',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 17.93c-3.95-.49-7-3.85-7-7.93 0-.62.08-1.21.21-1.79L9 15v1c0 1.1.9 2 2 2v1.93zm6.9-2.54c-.26-.81-1-1.39-1.9-1.39h-1v-3c0-.55-.45-1-1-1H8v-2h2c.55 0 1-.45 1-1V7h2c1.1 0 2-.9 2-2v-.41c2.93 1.19 5 4.06 5 7.41 0 2.08-.8 3.97-2.1 5.39z"/></svg>',
    summary: 'Websites, UI, hosting guidance, maintenance, ERP, automation, and custom software planning.',
    services: [
      'Website Development', 'Portfolio Websites', 'Startup Landing Pages',
      'College Project Websites', 'UI/UX Design', 'App UI Mockups',
      'Domain & Hosting Guidance', 'Basic Web Maintenance', 'ERP Softwares',
      'Business Automation Softwares', 'Customized Requirement-Based Softwares'
    ]
  },
  {
    id: 'media',
    label: 'Digital Media',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28"><path d="M18 4l2 4h-3l-2-4h-2l2 4h-3l-2-4H8l2 4H7L5 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4h-4z"/></svg>',
    summary: 'Professional editing and production assets for reels, YouTube, events, podcasts, and brands.',
    services: [
      'Professional Video Editing', 'Cinematic Reels & Shorts', 'YouTube Content Editing',
      'Instagram Reel Production', 'Motion Graphics', 'Intro & Outro Design',
      'Podcast Editing', 'Event Highlight Videos', 'Corporate Videos',
      'Documentary Style Editing'
    ]
  },
  {
    id: 'social',
    label: 'Social Media',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28"><path d="M17 1.01L7 1c-1.1 0-2 .9-2 2v18c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V3c0-1.1-.9-1.99-2-1.99zM17 19H7V5h10v14z"/></svg>',
    summary: 'Channel management, scheduling, captions, hashtags, engagement, community, and growth tracking.',
    services: [
      'Instagram Management', 'YouTube Channel Management', 'Facebook Page Handling',
      'LinkedIn Branding', 'Content Scheduling', 'Caption Writing',
      'Hashtag Research', 'Engagement Management', 'Community Handling',
      'Analytics & Growth Tracking'
    ]
  },
  {
    id: 'design',
    label: 'Graphic Design',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28"><path d="M12 22C6.49 22 2 17.51 2 12S6.49 2 12 2s10 4.04 10 9c0 3.31-2.69 6-6 6h-1.77c-.28 0-.5.22-.5.5 0 .12.05.23.13.33.41.47.64 1.06.64 1.67A2.5 2.5 0 0 1 12 22zm0-18c-4.41 0-8 3.59-8 8s3.59 8 8 8c.28 0 .5-.22.5-.5a.54.54 0 0 0-.14-.35c-.41-.46-.63-1.05-.63-1.65a2.5 2.5 0 0 1 2.5-2.5H16c2.21 0 4-1.79 4-4 0-3.86-3.59-7-8-7z"/><circle cx="6.5" cy="11.5" r="1.5"/><circle cx="9.5" cy="7.5" r="1.5"/><circle cx="14.5" cy="7.5" r="1.5"/><circle cx="17.5" cy="11.5" r="1.5"/></svg>',
    summary: 'Brand and campaign visuals for digital, events, presentations, thumbnails, and print identity.',
    services: [
      'Poster Design', 'Social Media Creatives', 'Logo Design',
      'Brand Identity Design', 'Visiting Card Design', 'Brochure Design',
      'Banner Design', 'Event Branding', 'Thumbnail Design', 'Presentation Design'
    ]
  },
  {
    id: 'marketing',
    label: 'Branding & Marketing',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28"><path d="M3.5 18.49l6-6.01 4 4L22 6.92l-1.41-1.41-7.09 7.97-4-4L2 16.99z"/></svg>',
    summary: 'Strategy, campaigns, SEO, paid creative, personal branding, and platform growth systems.',
    services: [
      'Brand Strategy', 'Startup Branding', 'Personal Branding',
      'Campaign Planning', 'Digital Marketing', 'Performance Marketing',
      'SEO Optimization', 'YouTube SEO', 'Instagram Growth Strategy',
      'Ad Creative Design'
    ]
  },
  {
    id: 'production',
    label: 'Photo & Video',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28"><circle cx="12" cy="12" r="3.2"/><path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5z"/></svg>',
    summary: 'Field production, drone coverage, product shoots, interviews, campus, startup, and corporate coverage.',
    services: [
      'Drone Videography', 'Event Coverage', 'Promotional Shoots',
      'Product Photography', 'Cinematic Shoots', 'Interview Shoots',
      'Campus Branding Shoots', 'Corporate Event Coverage'
    ]
  },
  {
    id: 'startup',
    label: 'Startup & Innovation',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28"><path d="M12 2.5c-1 0-1.8.6-2.1 1.4L7.4 8H4c-.6 0-1 .4-1 1v2c0 .6.4 1 1 1h3.4l2.5 4.1c.3.8 1.1 1.4 2.1 1.4s1.8-.6 2.1-1.4L16.6 12H20c.6 0 1-.4 1-1V9c0-.6-.4-1-1-1h-3.4l-2.5-4.1c-.3-.8-1.1-1.4-2.1-1.4z"/></svg>',
    summary: 'Pitch decks, innovation documents, showcase videos, technical documentation, and event promotion.',
    services: [
      'Startup Pitch Deck Design', 'Innovation Presentation Design', 'IVP Documentation',
      'Product Showcase Videos', 'Technical Documentation', 'Research Presentation Support',
      'College Hackathon Branding', 'Event Promotion'
    ]
  },
  {
    id: 'education',
    label: 'Education',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28"><path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82zM12 3L1 9l11 6 9-4.91V17h2V9L12 3z"/></svg>',
    summary: 'School, college, department, admission, campus, and student-led promotion systems.',
    services: [
      'School/College Promotions', 'Admission Campaigns', 'Educational Reels',
      'Department Branding', 'Event Media Coverage', 'Student Ambassador Campaigns',
      'Campus Social Media Handling'
    ]
  },
  {
    id: 'business',
    label: 'Business Support',
    icon: '<svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28"><path d="M20 6h-4V4c0-1.11-.89-2-2-2h-4c-1.11 0-2 .89-2 2v2H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-6 0h-4V4h4v2z"/></svg>',
    summary: 'Foundational digital setup for businesses that need credibility and quick enquiry channels.',
    services: [
      'Google Business Profile Setup', 'WhatsApp Business Setup', 'Digital Portfolio Creation',
      'QR Integration', 'Business Profile Optimization', 'Online Presence Building'
    ]
  }
];

// ==================== 3D CARD TILT ====================
function init3DCards() {
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -12;
      const rotateY = ((x - centerX) / centerX) * 12;
      const glareX = (x / rect.width) * 100;
      const glareY = (y / rect.height) * 100;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
      card.style.setProperty('--glare-x', glareX + '%');
      card.style.setProperty('--glare-y', glareY + '%');
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      card.style.transition = 'transform 0.6s cubic-bezier(0.23, 1, 0.32, 1)';
      setTimeout(() => { card.style.transition = ''; }, 600);
    });

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.15s ease-out, box-shadow 0.4s ease, border-color 0.4s ease';
    });
  });
}

// ==================== RENDER SERVICES ====================
function renderServices() {
  const servicesGrid = document.querySelector('#servicesGrid');
  if (!servicesGrid) return;
  
  servicesGrid.innerHTML = serviceCategories.map(category => `
    <a href="services.html?category=${category.id}" class="service-card reveal" data-category="${category.id}">
      <div class="service-card-glare"></div>
      <div class="service-card-inner">
        <div class="service-icon">${category.icon}</div>
        <div class="service-card-content">
          <h3>${category.label}</h3>
          <p>${category.summary}</p>
        </div>
        <div class="service-card-footer">
          <span class="service-count">${category.services.length} services</span>
        </div>
      </div>
    </a>
  `).join('');

  init3DCards();
}

// ==================== RENDER TEAM ====================
function renderTeam() {
  const teamGrid = document.querySelector('#teamGrid');
  if (!teamGrid) return;
  
  const teamMembers = [
    {
      name: 'Naveen Kumar G',
      role: 'Founder / CEO',
      initials: 'NK',
      description: 'Leads company vision, client strategy, partnerships, cross-team execution, automation workflows, and the overall direction of Trillion Techies.'
    },
    {
      name: 'Yuvanesh G',
      role: 'Founder / CTO',
      initials: 'YG',
      description: 'Guides technology planning, editing direction, technical delivery quality, and the overall workflow of Trillion Techies.'
    },
    {
      name: 'Theshana P',
      role: 'Co-Founder / COO',
      initials: 'TP',
      description: 'Manages operations, delivery coordination, timelines, client project execution, and the overall workflow of Trillion Techies.'
    },
    {
      name: 'Naveen D',
      role: 'Head Manager / Project Lead',
      initials: 'ND',
      description: 'Coordinates project planning, client communication, task tracking, delivery checkpoints, and the overall project flow of Trillion Techies.'
    }
  ];
  
  teamGrid.innerHTML = teamMembers.map((member, index) => `
    <div class="team-card reveal stagger-${index + 1}">
      <div class="team-avatar">${member.initials}</div>
      <span class="team-role">${member.role}</span>
      <h3>${member.name}</h3>
      <p>${member.description}</p>
    </div>
  `).join('');
}

// ==================== RENDER SERVICES PAGE ====================
function renderServicesPage() {
  const categoriesContainer = document.querySelector('#categoriesContainer');
  const servicesList = document.querySelector('#servicesList');
  if (!categoriesContainer || !servicesList) return;
  
  // Get category from URL
  const urlParams = new URLSearchParams(window.location.search);
  const selectedCategory = urlParams.get('category') || 'all';
  
  // Render category buttons
  categoriesContainer.innerHTML = `
    <button class="category-btn ${selectedCategory === 'all' ? 'active' : ''}" data-category="all">
      All Services
    </button>
    ${serviceCategories.map(cat => `
      <button class="category-btn ${selectedCategory === cat.id ? 'active' : ''}" data-category="${cat.id}">
        ${cat.icon} ${cat.label}
      </button>
    `).join('')}
  `;
  
  // Render services
  filterServices(selectedCategory);
  
  // Add click handlers
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      filterServices(btn.dataset.category);
    });
  });
}

function filterServices(category) {
  const servicesList = document.querySelector('#servicesList');
  if (!servicesList) return;
  
  let filteredCategories = category === 'all' 
    ? serviceCategories 
    : serviceCategories.filter(cat => cat.id === category);
  
  servicesList.innerHTML = filteredCategories.map(cat => `
    <div class="service-category-group reveal">
      <div class="category-header">
        <span class="category-icon">${cat.icon}</span>
        <h3>${cat.label}</h3>
        <span class="service-count">${cat.services.length} services</span>
      </div>
      <div class="services-list">
        ${cat.services.map(service => `
          <div class="service-item">
            <span class="service-bullet">✓</span>
            <span>${service}</span>
          </div>
        `).join('')}
      </div>
    </div>
  `).join('');
  
  // Trigger reveal animation
  setTimeout(revealOnScroll, 100);
}

// ==================== CONTACT FORM HANDLING ====================
function initContactForm() {
  if (!contactForm) return;
  
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData);
    
    // Validate form
    if (!validateForm(data)) return;
    
    // Get submit button
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;
    
    // Show loading state
    submitBtn.innerHTML = '<span class="loading-spinner"></span> Sending...';
    submitBtn.disabled = true;
    
    try {
      // Try EmailJS first
      if (CONFIG.emailjsPublicKey) {
        await sendEmailJS(data);
        showSuccess('Message sent successfully! We\'ll get back to you soon.');
      } else {
        // Fallback to WhatsApp
        sendWhatsApp(data);
        showSuccess('Opening WhatsApp with your message...');
      }
      
      contactForm.reset();
    } catch (error) {
      console.error('Form submission error:', error);
      showError('Failed to send message. Please try again or contact us directly.');
    } finally {
      submitBtn.innerHTML = originalText;
      submitBtn.disabled = false;
    }
  });
}

function validateForm(data) {
  const { name, email, phone, service, message } = data;
  
  if (!name || name.trim().length < 2) {
    showError('Please enter a valid name');
    return false;
  }
  
  if (!email || !isValidEmail(email)) {
    showError('Please enter a valid email address');
    return false;
  }
  
  if (!phone || phone.trim().length < 10) {
    showError('Please enter a valid phone number');
    return false;
  }
  
  if (!service) {
    showError('Please select a service');
    return false;
  }
  
  if (!message || message.trim().length < 10) {
    showError('Please enter a detailed message (at least 10 characters)');
    return false;
  }
  
  return true;
}

function isValidEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

async function sendEmailJS(data) {
  // EmailJS integration
  if (typeof emailjs === 'undefined') {
    throw new Error('EmailJS not loaded');
  }
  
  await emailjs.send(CONFIG.emailjsServiceId, CONFIG.emailjsTemplateId, {
    from_name: data.name,
    from_email: data.email,
    phone: data.phone,
    role: data.role,
    service: data.service,
    message: data.message
  }, CONFIG.emailjsPublicKey);
}

function sendWhatsApp(data) {
  const message = `Hello Trillion Techies! 👋

I'm interested in your services.

*Name:* ${data.name}
*Email:* ${data.email}
*Phone:* ${data.phone}
*Service:* ${data.service}
*Timeline:* ${data.timeline || 'Not specified'}
*Budget:* ${data.budget || 'Not specified'}

*Project Details:*
${data.message}

Looking forward to hearing from you!`;

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}`;
  
  window.open(whatsappUrl, '_blank');
}

function sendWhatsAppDirect() {
  const message = `Hello Trillion Techies! 👋

I'd like to discuss a project with you.

*Service Interest:* General Inquiry

Please get back to me at your earliest convenience.`;

  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}`;
  
  window.open(whatsappUrl, '_blank');
}

function showSuccess(message) {
  showNotification(message, 'success');
}

function showError(message) {
  showNotification(message, 'error');
}

function showNotification(message, type) {
  // Remove existing notification
  const existing = document.querySelector('.notification');
  if (existing) existing.remove();
  
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
    <span class="notification-icon">${type === 'success' ? '✓' : '✕'}</span>
    <span class="notification-message">${message}</span>
  `;
  
  document.body.appendChild(notification);
  
  // Animate in
  setTimeout(() => notification.classList.add('show'), 100);
  
  // Remove after 5 seconds
  setTimeout(() => {
    notification.classList.remove('show');
    setTimeout(() => notification.remove(), 300);
  }, 5000);
}

// ==================== PARTICLE BACKGROUND ====================
function initParticles() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  
  const canvas = document.createElement('canvas');
  canvas.className = 'particle-canvas';
  hero.appendChild(canvas);
  
  const ctx = canvas.getContext('2d');
  let particles = [];
  let animationId;
  let isVisible = true;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      isVisible = entry.isIntersecting;
      if (isVisible && particles.length > 0) {
        animate();
      } else if (!isVisible) {
        cancelAnimationFrame(animationId);
      }
    });
  });
  observer.observe(hero);
  
  function resizeCanvas() {
    canvas.width = hero.offsetWidth;
    canvas.height = hero.offsetHeight;
  }
  
  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5,
      opacity: Math.random() * 0.5 + 0.1
    };
  }
  
  function init() {
    resizeCanvas();
    particles = [];
    for (let i = 0; i < 50; i++) {
      particles.push(createParticle());
    }
  }
  
  function animate() {
    if (!isVisible) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particles.forEach(particle => {
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(253, 198, 52, ${particle.opacity})`;
      ctx.fill();
      
      particle.x += particle.speedX;
      particle.y += particle.speedY;
      
      if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
      if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;
    });
    
    // Draw connections
    particles.forEach((p1, i) => {
      particles.slice(i + 1).forEach(p2 => {
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 100) {
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(253, 198, 52, ${0.1 * (1 - distance / 100)})`;
          ctx.stroke();
        }
      });
    });
    
    animationId = requestAnimationFrame(animate);
  }
  
  init();
  animate();
  
  window.addEventListener('resize', () => {
    resizeCanvas();
    particles = [];
    for (let i = 0; i < 50; i++) {
      particles.push(createParticle());
    }
  });
}

// ==================== TYPING EFFECT ====================
function initTypingEffect() {
  const typingElement = document.querySelector('.typing-text');
  if (!typingElement) return;
  
  const texts = ['Websites', 'Media', 'Branding', 'Automation', 'Growth'];
  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  
  function type() {
    const currentText = texts[textIndex];
    
    if (isDeleting) {
      typingElement.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
    } else {
      typingElement.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
    }
    
    if (!isDeleting && charIndex === currentText.length) {
      isDeleting = true;
      setTimeout(type, 2000);
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      setTimeout(type, 500);
    } else {
      setTimeout(type, isDeleting ? 50 : 100);
    }
  }
  
  type();
}

// ==================== COUNTER ANIMATION ====================
function animateCounters() {
  const counters = document.querySelectorAll('.stat-value[data-count]');
  
  counters.forEach(counter => {
    const target = parseInt(counter.dataset.count);
    const suffix = counter.dataset.suffix || '';
    const duration = 2000;
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        counter.textContent = target + suffix;
        clearInterval(timer);
      } else {
        counter.textContent = Math.floor(current) + suffix;
      }
    }, 16);
  });
}

// ==================== INTERSECTION OBSERVER FOR COUNTERS ====================
function initCounterObserver() {
  // Animate hero stats immediately on page load
  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) {
    setTimeout(animateCounters, 500);
  }
  
  // Also observe stats-bar for scroll-triggered animation
  const statsSection = document.querySelector('.stats-bar');
  if (!statsSection) return;
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  
  observer.observe(statsSection);
}

// ==================== MAGNETIC BUTTONS ====================
function initMagneticButtons() {
  const buttons = document.querySelectorAll('.btn');
  
  buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      btn.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
    });
    
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0, 0)';
    });
  });
}

// ==================== PAGE TRANSITION ====================
function initPageTransition() {
  const links = document.querySelectorAll('a[href$=".html"]');
  
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      if (e.ctrlKey || e.shiftKey || e.metaKey || e.button === 1) return;
      
      e.preventDefault();
      const href = link.getAttribute('href');
      
      document.body.classList.add('page-exit');
      
      setTimeout(() => {
        window.location.href = href;
      }, 300);
    });
  });
}

// ==================== PRELOADER ====================
function initPreloader() {
  const preloader = document.getElementById('preloader');
  if (!preloader) return;
  
  window.addEventListener('load', () => {
    setTimeout(() => {
      preloader.classList.add('hide');
      setTimeout(() => preloader.remove(), 500);
    }, 1500);
  });
}

// ==================== CUSTOM SELECT DROPDOWN ====================
function initCustomSelects() {
  const selects = document.querySelectorAll('.form-group select');
  
  selects.forEach((select) => {
    if (select.dataset.customSelectBuilt) return;
    select.dataset.customSelectBuilt = 'true';
    
    const wrapper = document.createElement('div');
    wrapper.className = 'custom-select';
    
    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'custom-select-trigger';
    
    const valueSpan = document.createElement('span');
    valueSpan.className = 'cs-value';
    const selectedIndex = select.selectedIndex > -1 ? select.selectedIndex : 0;
    const selectedText = select.options[selectedIndex] ? select.options[selectedIndex].text : select.options[0].text;
    valueSpan.textContent = selectedText;
    if (select.selectedIndex <= 0) trigger.classList.add('cs-placeholder');
    
    const chevron = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    chevron.setAttribute('class', 'cs-chevron');
    chevron.setAttribute('viewBox', '0 0 24 24');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', 'M6 9l6 6 6-6');
    chevron.appendChild(path);
    
    trigger.appendChild(valueSpan);
    trigger.appendChild(chevron);
    
    const menu = document.createElement('div');
    menu.className = 'custom-select-menu';
    
    Array.from(select.options).forEach((option, index) => {
      const item = document.createElement('div');
      item.className = 'custom-select-option';
      item.style.setProperty('--cs-delay', `${index * 0.04}s`);
      if (index === select.selectedIndex) item.classList.add('selected');
      item.textContent = option.text;
      
      item.addEventListener('click', () => {
        select.value = option.value;
        select.selectedIndex = index;
        valueSpan.textContent = option.text;
        trigger.classList.toggle('cs-placeholder', index === 0 && select.dataset.placeholderFirst === 'true' || (index === 0 && !option.value));
        
        menu.querySelectorAll('.custom-select-option').forEach(o => o.classList.remove('selected'));
        item.classList.add('selected');
        
        wrapper.classList.remove('open');
        select.dispatchEvent(new Event('change', { bubbles: true }));
      });
      
      menu.appendChild(item);
    });
    
    wrapper.appendChild(trigger);
    wrapper.appendChild(menu);
    
    select.parentNode.insertBefore(wrapper, select);
    select.style.display = 'none';
    
    trigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const wasOpen = wrapper.classList.contains('open');
      document.querySelectorAll('.custom-select.open').forEach(cs => cs.classList.remove('open'));
      if (!wasOpen) wrapper.classList.add('open');
    });
  });
  
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.custom-select')) {
      document.querySelectorAll('.custom-select.open').forEach(cs => cs.classList.remove('open'));
    }
  });
  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.custom-select.open').forEach(cs => cs.classList.remove('open'));
    }
  });
}

// ==================== INITIALIZE ====================
document.addEventListener('DOMContentLoaded', () => {
  // Initialize components
  initContactForm();
  renderServices();
  renderTeam();
  renderServicesPage();
  initParticles();
  initTypingEffect();
  initCounterObserver();
  initMagneticButtons();
  initCustomSelects();
  initPreloader();
  
  // Initial reveal check
  revealOnScroll();
  
  // Add page transition class
  document.body.classList.add('page-loaded');
});

// ==================== EXPORT FOR GLOBAL USE ====================
window.TT = {
  sendWhatsAppDirect,
  serviceCategories,
  filterServices
};
