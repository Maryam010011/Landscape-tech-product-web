(function () {
  const root = document.documentElement;
  const themeToggle = document.getElementById('theme-toggle');
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.getElementById('nav-menu');
  const yearEl = document.getElementById('year');

  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const saved = localStorage.getItem('theme');
  const prefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;
  if (saved === 'light' || (!saved && prefersLight)) {
    root.classList.add('theme-light');
    if (themeToggle) themeToggle.textContent = '🌙';
  } else {
    root.classList.remove('theme-light');
    if (themeToggle) themeToggle.textContent = '☀️';
  }

  themeToggle?.addEventListener('click', () => {
    const isLight = root.classList.toggle('theme-light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    themeToggle.textContent = isLight ? '🌙' : '☀️';
  });

  navToggle?.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navMenu?.classList.toggle('open');
  });
  navMenu?.querySelectorAll('a')?.forEach((a) => a.addEventListener('click', () => navMenu.classList.remove('open')));

  // Professional Button Functionality
  class ProfessionalButtons {
    constructor() {
      this.init();
    }

    init() {
      this.createModals();
      this.bindEvents();
    }

    createModals() {
      // Contact Sales Modal
      const contactSalesModal = document.createElement('div');
      contactSalesModal.id = 'contact-sales-modal';
      contactSalesModal.className = 'modal';
      contactSalesModal.innerHTML = `
        <div class="modal-content">
          <div class="modal-header">
            <h3>Contact Sales</h3>
            <button class="modal-close" data-modal="contact-sales-modal">&times;</button>
          </div>
          <div class="modal-body">
            <p>Get in touch with our sales team to discuss your business needs and find the perfect plan for you.</p>
            <form id="contact-sales-form" class="professional-form">
              <div class="form-group">
                <label for="sales-name">Full Name *</label>
                <input type="text" id="sales-name" name="name" required>
              </div>
              <div class="form-group">
                <label for="sales-email">Business Email *</label>
                <input type="email" id="sales-email" name="email" required>
              </div>
              <div class="form-group">
                <label for="sales-company">Company Name *</label>
                <input type="text" id="sales-company" name="company" required>
              </div>
              <div class="form-group">
                <label for="sales-phone">Phone Number</label>
                <input type="tel" id="sales-phone" name="phone">
              </div>
              <div class="form-group">
                <label for="sales-message">Tell us about your needs</label>
                <textarea id="sales-message" name="message" rows="4" placeholder="Describe your automation requirements, team size, and any specific features you're interested in..."></textarea>
              </div>
              <div class="form-actions">
                <button type="button" class="btn btn-ghost modal-close" data-modal="contact-sales-modal">Cancel</button>
                <button type="submit" class="btn btn-primary">Send Message</button>
              </div>
            </form>
          </div>
        </div>
      `;

      // Trial Signup Modal
      const trialModal = document.createElement('div');
      trialModal.id = 'trial-modal';
      trialModal.className = 'modal';
      trialModal.innerHTML = `
        <div class="modal-content">
          <div class="modal-header">
            <h3>Start Your Free Trial</h3>
            <button class="modal-close" data-modal="trial-modal">&times;</button>
          </div>
          <div class="modal-body">
            <p>Start your 14-day free trial today. No credit card required.</p>
            <form id="trial-form" class="professional-form">
              <div class="form-group">
                <label for="trial-name">Full Name *</label>
                <input type="text" id="trial-name" name="name" required>
              </div>
              <div class="form-group">
                <label for="trial-email">Email Address *</label>
                <input type="email" id="trial-email" name="email" required>
              </div>
              <div class="form-group">
                <label for="trial-company">Company Name</label>
                <input type="text" id="trial-company" name="company">
              </div>
              <div class="form-group">
                <label for="trial-password">Create Password *</label>
                <input type="password" id="trial-password" name="password" required minlength="8">
              </div>
              <div class="form-group checkbox-group">
                <label class="checkbox-label">
                  <input type="checkbox" id="trial-terms" name="terms" required>
                  <span class="checkmark"></span>
                  I agree to the <a href="#" target="_blank">Terms of Service</a> and <a href="#" target="_blank">Privacy Policy</a>
                </label>
              </div>
              <div class="form-actions">
                <button type="button" class="btn btn-ghost modal-close" data-modal="trial-modal">Cancel</button>
                <button type="submit" class="btn btn-primary">Start Free Trial</button>
              </div>
            </form>
          </div>
        </div>
      `;

      // Success Modal
      const successModal = document.createElement('div');
      successModal.id = 'success-modal';
      successModal.className = 'modal';
      successModal.innerHTML = `
        <div class="modal-content success-content">
          <div class="modal-header">
            <h3>Success!</h3>
            <button class="modal-close" data-modal="success-modal">&times;</button>
          </div>
          <div class="modal-body">
            <div class="success-icon">✓</div>
            <p id="success-message">Your request has been submitted successfully!</p>
            <div class="form-actions">
              <button type="button" class="btn btn-primary modal-close" data-modal="success-modal">Close</button>
            </div>
          </div>
        </div>
      `;

      document.body.appendChild(contactSalesModal);
      document.body.appendChild(trialModal);
      document.body.appendChild(successModal);
    }

    bindEvents() {
      // Contact Sales buttons
      document.querySelectorAll('a').forEach(btn => {
        if (btn.textContent.includes('Contact sales')) {
          btn.addEventListener('click', (e) => {
            e.preventDefault();
            this.openModal('contact-sales-modal');
          });
        }
      });

      // Trial buttons
      document.querySelectorAll('a').forEach(btn => {
        if (btn.textContent.includes('Start free trial') || btn.textContent.includes('Start 14‑day trial')) {
          btn.addEventListener('click', (e) => {
            e.preventDefault();
            this.openModal('trial-modal');
          });
        }
      });

      // Get Started buttons (except contact sales)
      document.querySelectorAll('a').forEach(btn => {
        if (btn.textContent.includes('Get Started') && !btn.textContent.includes('Contact sales')) {
          btn.addEventListener('click', (e) => {
            e.preventDefault();
            this.openModal('trial-modal');
          });
        }
      });

      // Modal close buttons
      document.querySelectorAll('.modal-close').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const modalId = e.target.getAttribute('data-modal');
          this.closeModal(modalId);
        });
      });

      // Close modal on backdrop click
      document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
          if (e.target === modal) {
            this.closeModal(modal.id);
          }
        });
      });

      // Form submissions
      document.getElementById('contact-sales-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleContactSales(e.target);
      });

      document.getElementById('trial-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleTrialSignup(e.target);
      });

      // CTA form
      document.querySelector('.cta-form')?.addEventListener('submit', (e) => {
        e.preventDefault();
        this.handleCTAForm(e.target);
      });
    }

    openModal(modalId) {
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
        // Focus first input
        const firstInput = modal.querySelector('input');
        if (firstInput) firstInput.focus();
      }
    }

    closeModal(modalId) {
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
      }
    }

    async handleContactSales(form) {
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      try {
        submitBtn.textContent = 'Sending...';
        submitBtn.disabled = true;

        // Simulate API call
        await this.simulateAPICall();
        
        this.closeModal('contact-sales-modal');
        this.showSuccess('Thank you! Our sales team will contact you within 24 hours.');
        form.reset();
      } catch (error) {
        this.showError('Something went wrong. Please try again.');
      } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }
    }

    async handleTrialSignup(form) {
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      try {
        submitBtn.textContent = 'Creating Account...';
        submitBtn.disabled = true;

        // Simulate API call
        await this.simulateAPICall();
        
        this.closeModal('trial-modal');
        this.showSuccess('Welcome! Your free trial has started. Check your email for login details.');
        form.reset();
      } catch (error) {
        this.showError('Something went wrong. Please try again.');
      } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }
    }

    async handleCTAForm(form) {
      const submitBtn = form.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      try {
        submitBtn.textContent = 'Getting Started...';
        submitBtn.disabled = true;

        // Simulate API call
        await this.simulateAPICall();
        
        this.showSuccess('Thanks for your interest! We\'ll send you more information shortly.');
        form.reset();
      } catch (error) {
        this.showError('Something went wrong. Please try again.');
      } finally {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }
    }

    async simulateAPICall() {
      return new Promise((resolve) => {
        setTimeout(resolve, 2000); // Simulate 2 second API call
      });
    }

    showSuccess(message) {
      document.getElementById('success-message').textContent = message;
      this.openModal('success-modal');
    }

    showError(message) {
      // You could create an error modal or use a toast notification
      alert(message); // Fallback for now
    }
  }

  // Initialize professional buttons
  new ProfessionalButtons();

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
})();




