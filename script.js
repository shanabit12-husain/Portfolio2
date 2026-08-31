const data = {
  name: "YOUR NAME",
  title: "Developer | Programmer | Problem Solver",
  email: "your@email.com",
  location: "Your Location",
  github: "https://github.com/",
  linkedin: "https://linkedin.com/",
  instagram: "https://instagram.com/"
};

const loader = document.getElementById("loader");
window.addEventListener("load", () => setTimeout(() => loader.style.opacity = "0", 250));
window.addEventListener("load", () => setTimeout(() => loader.remove(), 900));

const navbar = document.getElementById("navbar");
const progress = document.querySelector(".scroll-progress");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 30);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${(window.scrollY / max) * 100}%`;
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

const themeToggle = document.querySelector(".theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);
themeToggle.textContent = savedTheme === "light" ? "☾" : "☼";
themeToggle.addEventListener("click", () => {
  const light = document.documentElement.getAttribute("data-theme") === "light";
  document.documentElement.setAttribute("data-theme", light ? "dark" : "light");
  localStorage.setItem("portfolio-theme", light ? "dark" : "light");
  themeToggle.textContent = light ? "☼" : "☾";
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: .12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const sections = document.querySelectorAll("main section[id]");
const navItems = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
  let current = "home";
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 180) current = section.id;
  });
  navItems.forEach(a => a.classList.toggle("active", a.getAttribute("href") === `#${current}`));
});

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active").classList.remove("active");
    button.classList.add("active");
    const filter = button.dataset.filter;
    document.querySelectorAll(".project-card").forEach(card => {
      const show = filter === "all" || card.dataset.category.split(" ").includes(filter);
      card.classList.toggle("hidden", !show);
    });
  });
});

document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const status = document.getElementById("formStatus");
  if (!form.checkValidity()) {
    status.textContent = "Please fill in all fields correctly.";
    status.style.color = "#fca5a5";
    form.reportValidity();
    return;
  }
  status.textContent = "Thanks! This demo form is ready to be connected to your backend/email service.";
  status.style.color = "#6ee7b7";
  form.reset();
});

document.getElementById("backTop").addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));
document.getElementById("year").textContent = new Date().getFullYear();

const dot = document.querySelector(".cursor-dot");
const ring = document.querySelector(".cursor-ring");
let mx=0,my=0,rx=0,ry=0;
window.addEventListener("mousemove", e => { mx=e.clientX; my=e.clientY; dot.style.left=mx+"px"; dot.style.top=my+"px"; });
function cursorLoop(){
  rx += (mx-rx)*.15; ry += (my-ry)*.15;
  ring.style.left=rx+"px"; ring.style.top=ry+"px";
  requestAnimationFrame(cursorLoop);
}
cursorLoop();
document.querySelectorAll("a,button,input,textarea").forEach(el => {
  el.addEventListener("mouseenter",()=>{ring.style.width="42px";ring.style.height="42px"});
  el.addEventListener("mouseleave",()=>{ring.style.width="28px";ring.style.height="28px"});
});
