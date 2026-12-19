const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector("#main-nav");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const lightbox = document.querySelector("#lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const closeLightbox = () => {
  lightbox.hidden = true;
  document.body.style.overflow = "";
};

document.querySelectorAll(".gallery-card").forEach((card) => {
  card.addEventListener("click", () => {
    lightboxImage.src = card.dataset.image;
    lightboxImage.alt = card.dataset.alt;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  });
});

document.querySelector(".lightbox-close").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !lightbox.hidden) closeLightbox();
});

document.querySelector("#estimate-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get("name") || "").trim();
  const phone = String(form.get("phone") || "").trim();
  const project = String(form.get("project") || "").trim();
  const details = String(form.get("details") || "").trim();

  if (!name || !phone || !project) return;

  const subject = encodeURIComponent(`Project inquiry: ${project}`);
  const body = encodeURIComponent(
    `Hello Sky Glass and Aluminum Service,\n\n` +
    `I'd like to ask for a free ocular visit and estimate.\n\n` +
    `Name: ${name}\nContact number: ${phone}\nService: ${project}\n` +
    `Project details: ${details || "Not provided"}\n\nThank you.`
  );
  document.querySelector("#form-hint").textContent = "Opening your email app. Please review and send the prepared inquiry.";
  window.location.href = `mailto:skyglassandaluminum@gmail.com?subject=${subject}&body=${body}`;
});


// Reveal content as it enters the viewport, with a gentle stagger for repeated items.
const revealTargets = document.querySelectorAll(
  ".reveal-section, .reveal-item"
);

revealTargets.forEach((element, index) => {
  if (element.classList.contains("reveal-item")) {
    element.style.setProperty("--reveal-delay", `${(index % 6) * 75}ms`);
  }
});

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}
