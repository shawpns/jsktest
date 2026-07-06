document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('a[href^="#"], a[href*="index.html#"]');
  navLinks.forEach((link) => {
    link.addEventListener('click', (event) => {
      const targetId = link.getAttribute('href').split('#')[1];
      if (targetId) {
        const target = document.getElementById(targetId);
        if (target) {
          event.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          updateActiveLink(targetId);
        }
      }
    });
  });

  const revealItems = document.querySelectorAll('.reveal');
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach((item) => revealObserver.observe(item));

  const counters = document.querySelectorAll('.counter');
  const statsSection = document.querySelector('.stats-section');

  const animateCounter = (counter) => {
    const targetValue = Number(counter.getAttribute('data-target'));
    const duration = 1200;
    const startTime = performance.now();

    const updateValue = (currentTime) => {
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const currentValue = Math.floor(progress * targetValue);
      counter.textContent = `${currentValue}${targetValue === 24 ? '/7' : targetValue === 95 ? '%' : targetValue === 1000 ? '+' : ''}`;

      if (progress < 1) {
        requestAnimationFrame(updateValue);
      } else {
        if (targetValue === 24) {
          counter.textContent = '24/7';
        } else if (targetValue === 95) {
          counter.textContent = '95%';
        } else if (targetValue === 1000) {
          counter.textContent = '1000+';
        } else {
          counter.textContent = targetValue.toString();
        }
      }
    };

    requestAnimationFrame(updateValue);
  };

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          counters.forEach((counter) => animateCounter(counter));
          counterObserver.disconnect();
        }
      });
    },
    { threshold: 0.4 }
  );

  if (statsSection) {
    counterObserver.observe(statsSection);
  }

  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const button = item.querySelector('.faq-question');
    button.addEventListener('click', () => {
      faqItems.forEach((faq) => {
        if (faq !== item) {
          faq.classList.remove('active');
        }
      });
      item.classList.toggle('active');
    });
  });

  const testimonials = document.querySelectorAll('.testimonial-card');
  const sliderButtons = document.querySelectorAll('.slider-btn');
  let currentIndex = 0;
  let testimonialTimer;

  const showTestimonial = (index) => {
    testimonials.forEach((card, cardIndex) => {
      card.classList.toggle('active', cardIndex === index);
    });
  };

  const rotateTestimonials = () => {
    if (testimonials.length === 0) return;
    currentIndex = (currentIndex + 1) % testimonials.length;
    showTestimonial(currentIndex);
  };

  const restartTestimonialRotation = () => {
    clearInterval(testimonialTimer);
    testimonialTimer = setInterval(rotateTestimonials, 6000);
  };

  if (sliderButtons.length > 0) {
    sliderButtons.forEach((button) => {
      button.addEventListener('click', () => {
        const direction = button.getAttribute('data-direction');
        currentIndex = direction === 'next'
          ? (currentIndex + 1) % testimonials.length
          : (currentIndex - 1 + testimonials.length) % testimonials.length;
        showTestimonial(currentIndex);
        restartTestimonialRotation();
      });
    });

    const testimonialSlider = document.querySelector('.testimonial-slider');
    if (testimonialSlider) {
      testimonialSlider.addEventListener('mouseenter', () => clearInterval(testimonialTimer));
      testimonialSlider.addEventListener('mouseleave', restartTestimonialRotation);
    }

    restartTestimonialRotation();
  }

  const updateActiveLink = (sectionId) => {
    navLinks.forEach((link) => {
      const href = link.getAttribute('href');
      if (href.includes(`#${sectionId}`)) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });
  };

  const sections = document.querySelectorAll('main section[id]');
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          updateActiveLink(entry.target.id);
        }
      });
    },
    { threshold: 0.5 }
  );

  sections.forEach((section) => sectionObserver.observe(section));

  const timelineItems = document.querySelectorAll('.timeline-item');
  timelineItems.forEach((item) => {
    item.addEventListener('click', () => {
      timelineItems.forEach((tile) => tile.classList.remove('selected'));
      item.classList.add('selected');
    });
  });

  const interactiveCards = document.querySelectorAll('.service-card, .treatment-card, .use-case-card');
  interactiveCards.forEach((card) => {
    card.addEventListener('click', () => {
      card.classList.toggle('selected');
    });
  });

  const contactForm = document.querySelector('#contact form');
  if (contactForm) {
    const messageContainer = document.createElement('div');
    messageContainer.className = 'form-message';
    messageContainer.style.display = 'none';
    contactForm.appendChild(messageContainer);

    contactForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const formData = new FormData(contactForm);
      const fields = [
        ['Name', formData.get('name')?.toString().trim()],
        ['Country', formData.get('country')?.toString().trim()],
        ['Phone', formData.get('phone')?.toString().trim()],
        ['Email', formData.get('email')?.toString().trim()],
        ['Treatment Needed', formData.get('treatment')?.toString().trim()],
        ['Message', formData.get('message')?.toString().trim()],
      ];

      const filledFields = fields.filter(([, value]) => value);
      if (filledFields.length === 0) {
        messageContainer.textContent = 'Please enter at least one detail before sending your message.';
        messageContainer.style.display = 'block';
        return;
      }

      const whatsappMessage = filledFields
        .map(([label, value]) => `${label}: ${value}`)
        .join('\n');

      const phoneNumber = '916364605217';
      const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;
      window.location.href = whatsappUrl;
    });
  }

  const backToTopButton = document.getElementById('backToTop');
  const toggleBackToTop = () => {
    if (!backToTopButton) return;
    if (window.scrollY > 400) {
      backToTopButton.classList.add('show');
    } else {
      backToTopButton.classList.remove('show');
    }
  };

  window.addEventListener('scroll', toggleBackToTop);
  if (backToTopButton) {
    backToTopButton.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
});
