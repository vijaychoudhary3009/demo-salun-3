const menuToggle = document.querySelector("[data-menu-toggle]");
const siteNav = document.querySelector("[data-site-nav]");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const heroSlides = [...document.querySelectorAll("[data-slide]")];
const heroDotsContainer = document.querySelector("[data-hero-dots]");
const heroPrev = document.querySelector("[data-hero-prev]");
const heroNext = document.querySelector("[data-hero-next]");
let heroIndex = 0;
let heroIntervalId;

function renderHeroDots() {
  if (!heroDotsContainer) {
    return;
  }

  heroDotsContainer.innerHTML = "";
  heroSlides.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = index === heroIndex ? "is-active" : "";
    dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
    dot.addEventListener("click", () => showHeroSlide(index));
    heroDotsContainer.append(dot);
  });
}

function showHeroSlide(index) {
  heroIndex = (index + heroSlides.length) % heroSlides.length;
  heroSlides.forEach((slide, currentIndex) => {
    slide.classList.toggle("is-active", currentIndex === heroIndex);
  });
  renderHeroDots();
}

function startHeroAutoplay() {
  clearInterval(heroIntervalId);
  heroIntervalId = window.setInterval(() => {
    showHeroSlide(heroIndex + 1);
  }, 5000);
}

if (heroSlides.length) {
  renderHeroDots();
  showHeroSlide(0);
  startHeroAutoplay();
  heroPrev?.addEventListener("click", () => {
    showHeroSlide(heroIndex - 1);
    startHeroAutoplay();
  });
  heroNext?.addEventListener("click", () => {
    showHeroSlide(heroIndex + 1);
    startHeroAutoplay();
  });
}

const filterButtons = [...document.querySelectorAll("[data-filter]")];
const galleryCards = [...document.querySelectorAll(".gallery-card")];

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");

    galleryCards.forEach((card) => {
      const categories = card.dataset.category?.split(" ") ?? [];
      const shouldShow = filter === "all" || categories.includes(filter);
      card.hidden = !shouldShow;
    });
  });
});

const counters = [...document.querySelectorAll("[data-counter]")];

if (counters.length) {
  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      const target = Number(entry.target.getAttribute("data-counter"));
      const duration = 1800;
      const startTime = performance.now();

      function updateCounter(now) {
        const progress = Math.min((now - startTime) / duration, 1);
        entry.target.textContent = Math.floor(progress * target).toLocaleString();

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        }
      }

      requestAnimationFrame(updateCounter);
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.35 });

  counters.forEach((counter) => counterObserver.observe(counter));
}

const testimonialCards = [...document.querySelectorAll("[data-testimonial]")];
const testimonialDotsContainer = document.querySelector("[data-testimonial-dots]");
let testimonialIndex = 0;

function renderTestimonialDots() {
  if (!testimonialDotsContainer) {
    return;
  }

  testimonialDotsContainer.innerHTML = "";
  testimonialCards.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = index === testimonialIndex ? "is-active" : "";
    dot.setAttribute("aria-label", `Go to testimonial ${index + 1}`);
    dot.addEventListener("click", () => showTestimonial(index));
    testimonialDotsContainer.append(dot);
  });
}

function showTestimonial(index) {
  testimonialIndex = (index + testimonialCards.length) % testimonialCards.length;
  testimonialCards.forEach((card, currentIndex) => {
    card.classList.toggle("is-active", currentIndex === testimonialIndex);
  });
  renderTestimonialDots();
}

if (testimonialCards.length) {
  showTestimonial(0);
  window.setInterval(() => {
    showTestimonial(testimonialIndex + 1);
  }, 4500);
}

const yearTarget = document.querySelector("[data-year]");
if (yearTarget) {
  yearTarget.textContent = String(new Date().getFullYear());
}

const whatsappForm = document.querySelector("[data-whatsapp-form]");
const formNote = document.querySelector("[data-form-note]");

if (whatsappForm) {
  const numberInput = whatsappForm.querySelector('input[name="number"]');

  numberInput?.addEventListener("input", () => {
    numberInput.value = numberInput.value.replace(/\D/g, "").slice(0, 10);
  });

  whatsappForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(whatsappForm);
    const name = String(formData.get("name") || "").trim();
    const number = String(formData.get("number") || "").replace(/\D/g, "");
    const style = String(formData.get("style") || "").trim();

    if (!name || !style || number.length !== 10) {
      if (formNote) {
        formNote.textContent = "Please enter name, 10 digit number, and style.";
      }
      return;
    }

    if (formNote) {
      formNote.textContent = "Opening WhatsApp app...";
    }

    const targetPhone = "918421796482";
    const message = encodeURIComponent(
      `Hello, I want to book a style.\nName: ${name}\nNumber: ${number}\nStyle: ${style}`
    );
    const appUrl = `whatsapp://send?phone=${targetPhone}&text=${message}`;
    window.location.href = appUrl;

    window.setTimeout(() => {
      if (!document.hidden && formNote) {
        formNote.textContent = "If the app did not open, install or enable the WhatsApp desktop app on this laptop.";
      }
    }, 1200);
  });
}
