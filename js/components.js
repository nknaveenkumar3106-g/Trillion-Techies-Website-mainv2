function loadComponents() {
  const headerHTML = `
    <header class="header">
      <div class="header-content">
        <a href="index.html" class="logo">
          <div class="logo-icon">
            <img
              src="assets/logos/Main_logo-removebg-preview.png"
              alt="Trillion Techies"
              class="logo-img"
              width="40"
              height="40"
              loading="lazy"
            />
          </div>
          <div class="logo-text">
            Trillion Techies
            <span>Create / Innovate / Elevate</span>
          </div>
        </a>

        <nav class="nav" aria-label="Main navigation">
          <a href="index.html" class="nav-link">Home</a>
          <a href="services.html" class="nav-link">Services</a>
          <a href="about.html" class="nav-link">About Team</a>
          <a href="process.html" class="nav-link">Process</a>
          <a href="works.html" class="nav-link">Works</a>
          <a href="contact.html" class="nav-link">Contact</a>
        </nav>

        <!--
        <button class="theme-toggle" aria-label="Toggle dark/light mode">
          <span class="icon-sun">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0-5a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V3a1 1 0 0 1 1-1zm0 17a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1zM5.64 4.23a1 1 0 0 1 1.41.09l1.41 1.41a1 1 0 0 1-1.42 1.42L5.64 5.65a1 1 0 0 1 0-1.42zm9.91 9.9a1 1 0 0 1 1.41 0l1.41 1.42a1 1 0 1 1-1.41 1.41l-1.42-1.41a1 1 0 0 1 0-1.42zM3 12a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2H4a1 1 0 0 1-1-1zm15 0a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2h-2a1 1 0 0 1-1-1zM5.64 19.78a1 1 0 0 1 0-1.42l1.41-1.41a1 1 0 0 1 1.42 1.41l-1.41 1.41a1 1 0 0 1-1.42 0zm9.91-9.9a1 1 0 0 1 1.42 0l1.41 1.42a1 1 0 1 1-1.41 1.41l-1.41-1.41a1 1 0 0 1 0-1.42z"/></svg>
          </span>
          <span class="icon-moon">
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          </span>
        </button>
        -->

        <button class="nav-toggle" aria-label="Toggle navigation">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  `;

  const footerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-brand">
            <a href="index.html" class="logo">
              <div class="logo-icon">
                <img
                  src="assets/logos/Main_logo-removebg-preview.png"
                  alt="Trillion Techies"
                  class="logo-img"
                  width="40"
                  height="40"
                  loading="lazy"
                />
              </div>
              <div class="logo-text">
                Trillion Techies
                <span>Create / Innovate / Elevate</span>
              </div>
            </a>
            <p>
              Turning ideas into impact through technology, media, and branding.
            </p>
          </div>
          <nav class="footer-column" aria-label="Services navigation">
            <h4>Services</h4>
            <ul class="footer-links">
              <li><a href="services.html?category=web">Web & Tech</a></li>
              <li><a href="services.html?category=media">Digital Media</a></li>
              <li><a href="services.html?category=social">Social Media</a></li>
              <li>
                <a href="services.html?category=design">Graphic Design</a>
              </li>
            </ul>
          </nav>
          <nav class="footer-column" aria-label="Company navigation">
            <h4>Company</h4>
            <ul class="footer-links">
              <li><a href="about.html">About Us</a></li>
              <li><a href="process.html">Our Process</a></li>
              <li><a href="contact.html">Contact</a></li>
              <li><a href="index.html#clients">Clients</a></li>
            </ul>
          </nav>
          <nav class="footer-column" aria-label="Contact navigation">
            <h4>Contact</h4>
            <ul class="footer-links">
              <li><a href="https://wa.me/919790077978">+91 97900 77978</a></li>
              <li>
                <a href="mailto:trilliontechiesofficial@gmail.com"
                  >trilliontechiesofficial@gmail.com</a
                >
              </li>
            </ul>
          </nav>
        </div>
        <div class="footer-bottom">
          <p>
            &copy; 2026 Trillion Techies. All rights reserved. | Creative Media
            Meets Technology
          </p>
        </div>
      </div>
    </footer>
  `;

  const headerPlaceholder = document.getElementById('header-placeholder');
  if (headerPlaceholder) {
    headerPlaceholder.outerHTML = headerHTML;
  } else {
    const existingHeader = document.querySelector('header.header');
    if (existingHeader) {
      existingHeader.outerHTML = headerHTML;
    } else {
      const preloader = document.getElementById('preloader');
      if (preloader) {
        preloader.insertAdjacentHTML('afterend', headerHTML);
      } else {
        document.body.insertAdjacentHTML('afterbegin', headerHTML);
      }
    }
  }

  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (footerPlaceholder) {
    footerPlaceholder.outerHTML = footerHTML;
  } else {
    const existingFooter = document.querySelector('footer.footer');
    if (existingFooter) {
      existingFooter.outerHTML = footerHTML;
    } else {
      document.body.insertAdjacentHTML('beforeend', footerHTML);
    }
  }

  // Inject comprehensive JSON-LD Schema
  if (!document.getElementById('trillion-schema')) {
    const schemas = [
      {
        "@context": "https://schema.org",
        "@type": "Organization",
        "@id": "https://www.trilliontechies.com/#organization",
        "name": "Trillion Techies",
        "alternateName": "Trillion Techies Official",
        "url": "https://www.trilliontechies.com/",
        "logo": "https://www.trilliontechies.com/assets/logos/Main_logo-removebg-preview.png",
        "image": "https://www.trilliontechies.com/assets/logos/main%20light.png",
        "description": "Trillion Techies is a next-generation IT services, digital marketing, branding, and business automation company founded by Naveen Kumar G, Yuvanesh G, and Theshana P. We help startups, educational institutions, and businesses grow through technology, creativity, and digital transformation.",
        "foundingDate": "2024",
        "founder": [
          {"@type": "Person", "name": "Naveen Kumar G", "jobTitle": "Founder & CEO"},
          {"@type": "Person", "name": "Yuvanesh G", "jobTitle": "Founder & CTO"},
          {"@type": "Person", "name": "Theshana P", "jobTitle": "Co-Founder & COO"}
        ],
        "telephone": "+91-97900-77978",
        "email": "trilliontechiesofficial@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Vellore",
          "addressRegion": "Tamil Nadu",
          "addressCountry": "IN"
        },
        "areaServed": [
          {"@type": "City", "name": "Vellore"},
          {"@type": "City", "name": "Kancheepuram"},
          {"@type": "City", "name": "Ranipet"},
          {"@type": "City", "name": "Dharmapuri"},
          {"@type": "State", "name": "Tamil Nadu"},
          {"@type": "Country", "name": "India"}
        ],
        "sameAs": [
          "https://www.instagram.com/trilliontechiesofficial",
          "https://www.linkedin.com/company/trillion-techies",
          "https://www.youtube.com/@trilliontechies",
          "https://www.facebook.com/trilliontechiesofficial"
        ],
        "knowsAbout": [
          "Website Development", "Digital Marketing", "SEO Services",
          "Social Media Marketing", "Graphic Design", "Video Production",
          "App Development", "AI Solutions", "Business Automation",
          "Branding", "Technical Consulting"
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        "name": "Trillion Techies",
        "url": "https://www.trilliontechies.com/",
        "telephone": "+91-97900-77978",
        "email": "trilliontechiesofficial@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Vellore",
          "addressRegion": "Tamil Nadu",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": "12.9165",
          "longitude": "79.1325"
        },
        "priceRange": "₹₹",
        "openingHoursSpecification": {
          "@type": "OpeningHoursSpecification",
          "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"],
          "opens": "09:00",
          "closes": "18:00"
        },
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Digital Services",
          "itemListElement": [
            {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Website Development", "description": "Portfolio websites, business websites, landing pages, SEO-optimized responsive design"}},
            {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Digital Marketing & SEO", "description": "Website SEO, YouTube SEO, Instagram SEO, Google Business Profile optimization, keyword research"}},
            {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Social Media Marketing", "description": "Instagram, Facebook, LinkedIn, YouTube management with content calendars, analytics & growth strategy"}},
            {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Graphic Design & Branding", "description": "Logo design, brand identity, social media creatives, brochures, event branding & packaging design"}},
            {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "Video Production", "description": "Professional video editing, reels, motion graphics, corporate videos, event highlights & promotional videos"}},
            {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "App Development", "description": "Android apps, Flutter apps, business apps, automation apps & internal management systems"}},
            {"@type": "Offer", "itemOffered": {"@type": "Service", "name": "AI Solutions & Business Automation", "description": "AI chatbots, workflow automation, CRM systems, document automation & AI integrations"}}
          ]
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        "name": "Trillion Techies",
        "url": "https://www.trilliontechies.com/"
      }
    ];

    // Page specific schema
    const currentPath = window.location.pathname;
    const pageName = currentPath.split('/').pop().replace('.html', '') || 'index';
    
    // Breadcrumbs
    const breadcrumbSchema = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.trilliontechies.com/"}
      ]
    };

    if (pageName !== 'index' && pageName !== '') {
      breadcrumbSchema.itemListElement.push({
        "@type": "ListItem",
        "position": 2,
        "name": pageName.charAt(0).toUpperCase() + pageName.slice(1),
        "item": "https://www.trilliontechies.com/" + pageName + ".html"
      });
    }
    schemas.push(breadcrumbSchema);

    // FAQ for Contact Page
    if (pageName === 'contact') {
      schemas.push({
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {"@type": "Question", "name": "How quickly can Trillion Techies start my project?", "acceptedAnswer": {"@type": "Answer", "text": "We typically provide a proposal within 48 hours and can start most projects within 1-2 weeks of approval."}},
          {"@type": "Question", "name": "What is Trillion Techies' pricing structure?", "acceptedAnswer": {"@type": "Answer", "text": "We offer flexible pricing based on project scope. Contact us for a custom quote tailored to your needs."}},
          {"@type": "Question", "name": "Does Trillion Techies work with clients outside India?", "acceptedAnswer": {"@type": "Answer", "text": "Yes! We work with clients globally. Our remote-first approach allows us to serve clients anywhere."}},
          {"@type": "Question", "name": "What support does Trillion Techies offer after project launch?", "acceptedAnswer": {"@type": "Answer", "text": "We provide ongoing support and maintenance packages to ensure your project continues to succeed."}}
        ]
      });
    }

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'trillion-schema';
    script.text = JSON.stringify(schemas, null, 2);
    document.head.appendChild(script);
  }
}

// Need to run before script.js binds elements
loadComponents();
