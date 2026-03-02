function scrollToSection() {
  document.getElementById("dialogues").scrollIntoView({
    behavior: "smooth"
  });
}

// Scroll animation
window.addEventListener("scroll", () => {
  document.querySelectorAll(".card, .gallery img").forEach(el => {
    const pos = el.getBoundingClientRect().top;
    if (pos < window.innerHeight - 100) {
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }
  });
});

// lightbox functions
function openLightbox(src, alt) {
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightbox-img');
  lbImg.src = src;
  lbImg.alt = alt;
  lb.style.display = 'flex';
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  lb.style.display = 'none';
}

// attach click listeners after DOM loads
window.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.gallery img').forEach(img => {
    img.style.cursor = 'pointer';
    img.addEventListener('click', () => openLightbox(img.src, img.alt));
  });
});