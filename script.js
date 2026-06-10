const revealItems = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

revealItems.forEach((item) => observer.observe(item));

const parallaxLayers = document.querySelectorAll('.parallax-layer');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  parallaxLayers.forEach((layer, index) => {
    const speed = 0.08 + index * 0.04;
    layer.style.transform = `translate3d(0, ${y * speed}px, 0)`;
  });
});
