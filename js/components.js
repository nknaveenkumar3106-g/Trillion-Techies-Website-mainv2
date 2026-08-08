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

        <nav class="nav">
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
          <div class="footer-column">
            <h4>Services</h4>
            <ul class="footer-links">
              <li><a href="services.html?category=web">Web & Tech</a></li>
              <li><a href="services.html?category=media">Digital Media</a></li>
              <li><a href="services.html?category=social">Social Media</a></li>
              <li>
                <a href="services.html?category=design">Graphic Design</a>
              </li>
            </ul>
          </div>
          <div class="footer-column">
            <h4>Company</h4>
            <ul class="footer-links">
              <li><a href="about.html">About Us</a></li>
              <li><a href="process.html">Our Process</a></li>
              <li><a href="contact.html">Contact</a></li>
              <li><a href="index.html#clients">Clients</a></li>
            </ul>
          </div>
          <div class="footer-column">
            <h4>Contact</h4>
            <ul class="footer-links">
              <li><a href="https://wa.me/919790077978">+91 97900 77978</a></li>
              <li>
                <a href="mailto:trilliontechiesofficial@gmail.com"
                  >trilliontechiesofficial@gmail.com</a
                >
              </li>
            </ul>
          </div>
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

  // Inject ProfessionalService JSON-LD Schema
  if (!document.getElementById('trillion-schema')) {
    const schemaJSON = {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      "@id": "https://www.trilliontechies.com/#organization",
      "name": "Trillion Techies",
      "url": "https://www.trilliontechies.com/",
      "logo": "https://www.trilliontechies.com/assets/logos/Main_logo-removebg-preview.png",
      "image": "https://www.trilliontechies.com/assets/logos/main%20light.png",
      "description": "Creative Media Meets Technology. Trillion Techies builds websites, business software, brand systems, social media content, and digital growth campaigns.",
      "telephone": "+91-97900-77978",
      "email": "trilliontechiesofficial@gmail.com",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "IN"
      },
      "priceRange": "$$",
      "sameAs": [
        "https://www.instagram.com/trilliontechies",
        "https://www.linkedin.com/company/trilliontechies"
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "Digital Services",
        "itemListElement": [
          { "@type": "Service", "name": "Web & Tech Development" },
          { "@type": "Service", "name": "Digital Media & Video Editing" },
          { "@type": "Service", "name": "Graphic Design & Branding" },
          { "@type": "Service", "name": "Social Media Management" }
        ]
      }
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'trillion-schema';
    script.text = JSON.stringify(schemaJSON, null, 2);
    document.head.appendChild(script);
  }
}

// Need to run before script.js binds elements
loadComponents();
