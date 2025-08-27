// Toast Notifications
function showToast(message) {
  const toast = document.createElement("div");
  toast.className =
    "bg-gray-900/90 border border-cyan-400 text-white px-4 py-2 rounded-lg shadow-lg opacity-0 translate-x-10 transition-all duration-500 ease-out";
  toast.textContent = message;

  const container = document.getElementById("toastContainer");
  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.remove("opacity-0", "translate-x-10");
    toast.classList.add("opacity-100", "translate-x-0");
  }, 100);

  setTimeout(() => {
    toast.classList.remove("opacity-100", "translate-x-0");
    toast.classList.add("opacity-0", "translate-x-10");
    setTimeout(() => toast.remove(), 1000);
  }, 1000);
}

// Staggered animations
window.addEventListener("DOMContentLoaded", () => {
  const items = document.querySelectorAll("[data-animate]");
  items.forEach((el, i) => {
    setTimeout(() => {
      el.classList.remove("opacity-0", "translate-y-10");
      el.classList.add("opacity-100", "translate-y-0", "transition", "duration-700", "ease-out");
    }, i * 200);
  });
});

// Typewriter Effect
const roles = ["Frontend Developer | React | Tailwind"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const speed = 100;
const eraseSpeed = 60;
const delayBetween = 2000;
const typeTarget = document.getElementById("typewriter");

function typeEffect() {
  const current = roles[roleIndex];
  if (isDeleting) {
    typeTarget.textContent = current.substring(0, charIndex--);
    if (charIndex < 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeEffect, 500);
      return;
    }
  } else {
    typeTarget.textContent = current.substring(0, charIndex++);
    if (charIndex > current.length) {
      isDeleting = true;
      setTimeout(typeEffect, delayBetween);
      return;
    }
  }
  setTimeout(typeEffect, isDeleting ? eraseSpeed : speed);
}

typeEffect();

// Lightbox with Pinterest-style Cursor following mouse
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightboxImg");
const projectImg = document.getElementById("projectImage");

let zoomedIn = false;
let lastCursor = "+";

// Mirror cursor on original image hover
projectImg.addEventListener("mouseenter", () => {
  lastCursor = "+";
});
projectImg.addEventListener("mouseleave", () => {
  lastCursor = "+";
});

// Create custom cursor element
const customCursor = document.createElement("div");
customCursor.style.position = "fixed";
customCursor.style.width = "24px";
customCursor.style.height = "24px";
customCursor.style.pointerEvents = "none";
customCursor.style.zIndex = "9999";
customCursor.style.fontSize = "20px";
customCursor.style.color = "white";
customCursor.style.display = "none";
customCursor.textContent = lastCursor;
document.body.appendChild(customCursor);

// Open lightbox
function openLightbox(img) {
  lightboxImg.src = img.src;
  lightbox.classList.remove("hidden");
  document.body.style.overflow = "hidden"; // Disable scroll
  zoomedIn = false;
  customCursor.textContent = lastCursor;
  customCursor.style.display = "block";
}

// Update cursor symbol
function updateCursor() {
  customCursor.textContent = zoomedIn ? "−" : lastCursor;
}

// Move custom cursor with mouse inside lightbox
lightbox.addEventListener("mousemove", (e) => {
  customCursor.style.left = e.clientX + "px";
  customCursor.style.top = e.clientY + "px";
});

// Click inside lightbox image to zoom
lightboxImg.addEventListener("click", (e) => {
  e.stopPropagation();
  zoomedIn = !zoomedIn;
  lightboxImg.style.transform = zoomedIn ? "scale(1.5)" : "scale(1)";
  updateCursor();
});

// Click outside lightbox to close
lightbox.addEventListener("click", () => {
  lightbox.classList.add("hidden");
  document.body.style.overflow = "auto"; // Restore scroll
  customCursor.style.display = "none";
});
