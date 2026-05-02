document.addEventListener("DOMContentLoaded", () => {

  particlesJS('particles-js', {
    particles: {
      number: { value: 80 },
      color: { value: "#FFD700" },
      size: { value: 3 },
      move: { speed: 1 }
    }
  });

  const sections = document.querySelectorAll('section');
  window.addEventListener('scroll', () => {
    sections.forEach(sec => {
      if (window.scrollY + window.innerHeight > sec.offsetTop + 100) {
        sec.classList.add('visible');
      }
    });
  });

});