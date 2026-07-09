const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");
const revealEls = document.querySelectorAll(".reveal");
const counters = document.querySelectorAll("[data-count]");
const faqItems = document.querySelectorAll(".faq-item");
const form = document.querySelector("[data-contact-form]");
const statusText = document.querySelector("[data-form-status]");
const newsletter = document.querySelector("[data-newsletter-form]");

const setHeaderState = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 12);
};

setHeaderState();
window.addEventListener("scroll", setHeaderState, { passive: true });

navToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

nav.addEventListener("click", (event) => {
  if (!event.target.matches("a")) return;
  nav.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
});

const animateCounter = (el) => {
  if (el.dataset.done) return;

  el.dataset.done = "true";
  const target = Number(el.dataset.count);
  const start = performance.now();
  const duration = 1400;

  const tick = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = Math.round(target * eased).toLocaleString();

    if (progress < 1) requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
};

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");

      if (entry.target.hasAttribute("data-count")) {
        animateCounter(entry.target);
      }
    });
  },
  { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
);

revealEls.forEach((el) => observer.observe(el));
counters.forEach((el) => observer.observe(el));

faqItems.forEach((item) => {
  const button = item.querySelector("button");

  button.addEventListener("click", () => {
    const isOpen = item.classList.toggle("is-open");
    button.setAttribute("aria-expanded", String(isOpen));
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  statusText.textContent = "Application received. A coach will follow up with available assessment times.";
  form.reset();
});

newsletter.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = newsletter.querySelector("input");
  input.value = "";
  input.placeholder = "Subscribed";
});
