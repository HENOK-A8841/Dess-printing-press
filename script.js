function showGallery() {
  document.getElementById("gallery").style.display = "block";
}

// Modal logic
const modal = document.getElementById("imageModal");
const modalImg = document.getElementById("modalImage");

document.querySelectorAll(".gallery-grid img").forEach(img => {
  img.addEventListener("click", () => {
    modal.style.display = "block";
    modalImg.src = img.src;
    modalImg.alt = img.alt;
  });
});

function closeModal() {
  modal.style.display = "none";
}
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault(); // Prevent actual form submission

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name && email && message) {
    document.getElementById("formResponse").textContent = `Thank you, ${name}! We'll get back to you soon.`;
    this.reset();
  } else {
    document.getElementById("formResponse").textContent = "Please fill out all fields.";
  }
});
window.addEventListener("scroll", () => {
  const banner = document.getElementById("stickyBanner");
  if (window.scrollY > 100) {
    banner.classList.add("shrink");
  } else {
    banner.classList.remove("shrink");
  }
});
function revealOnScroll() {
  const elements = document.querySelectorAll('.scroll-fade');
  const windowHeight = window.innerHeight;

  elements.forEach(el => {
    const position = el.getBoundingClientRect().top;
    if (position < windowHeight - 100) {
      el.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);