// STARFIELD generator
const starfield = document.getElementById("starfield");
for (let i = 0; i < 80; i++) {
  const star = document.createElement("div");
  star.classList.add("star");
  star.style.width = star.style.height = Math.random() * 2 + "px";
  star.style.top = Math.random() * 100 + "%";
  star.style.left = Math.random() * 100 + "%";
  star.style.animationDuration = (20 + Math.random() * 30) + "s";
  starfield.appendChild(star);
}

// FADE-IN on scroll
const sections = document.querySelectorAll(".fade-section");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.15 });
sections.forEach(section => observer.observe(section));

// SPACESHIP movement
const links = document.querySelectorAll(".navbar a");
const ship = document.getElementById("spaceship");
const positions = {
  home: 5,
  about: 20,
  education: 30,
  skills: 45,
  Labs: 55,
  projects: 65,
  research: 75,
  contact: 85
};

links.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const id = link.getAttribute("data-target");
    const target = document.querySelector(`#${id}`);
    ship.style.left = positions[id] + "%";
    window.scrollTo({ top: target.offsetTop - 60, behavior: "smooth" });
  });
});

// PROJECT INFO toggle
document.querySelectorAll('.info-btn').forEach(button => {
  button.addEventListener('click', () => {
    const info = button.parentElement.querySelector('.hidden-info');
    info.style.display = info.style.display === 'block' ? 'none' : 'block';
  });
});

// Animate skill bars when section comes into view
const skillsSection = document.getElementById("skills");
const skillSpans = skillsSection.querySelectorAll(".bar span");

const skillsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      skillSpans.forEach(span => {
        const targetWidth = span.style.getPropertyValue('--target-width');
        span.style.width = targetWidth;
      });
      skillsObserver.unobserve(skillsSection); // run only once
    }
  });
}, { threshold: 0.3 });

skillsObserver.observe(skillsSection);
