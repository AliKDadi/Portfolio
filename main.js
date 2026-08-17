// ---------- Typed.js role text ----------
var typed = new Typed(".text", {
    strings: ["an IT Support Technician", "a Machine Learning Enthusiast", "a Front-end Web Developer", "an Aspiring Cybersecurity Analyst"],
    typeSpeed: 80,
    backSpeed: 50,
    backDelay: 1200,
    loop: true
});

// ---------- Mobile menu toggle ----------
const menuIcon = document.getElementById('menu-icon');
const navbar = document.getElementById('navbar');

menuIcon.addEventListener('click', () => {
    navbar.classList.toggle('active');
    menuIcon.classList.toggle('bx-x');
});

navbar.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
        menuIcon.classList.remove('bx-x');
    });
});

// ---------- Scroll-spy for nav active state ----------
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.navbar a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ---------- Reveal on scroll ----------
document.querySelectorAll('.stat, .attr-card, .portfolio-card, .about-content, .skill-col').forEach(el => {
    el.classList.add('reveal');
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ---------- Contact form -> FormSubmit.co (real email delivery) ----------
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', async function (e) {
    e.preventDefault();

    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';
    status.style.color = '';
    status.textContent = '';

    try {
        const response = await fetch(form.action, {
            method: 'POST',
            headers: { 'Accept': 'application/json' },
            body: new FormData(form)
        });

        if (response.ok) {
            status.textContent = "Message sent — thanks! I'll get back to you soon.";
            status.style.color = 'var(--accent)';
            form.reset();
        } else {
            throw new Error('Request failed');
        }
    } catch (err) {
        status.textContent = "Something went wrong. Please email alikdadi03@gmail.com directly.";
        status.style.color = '#ff6b6b';
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Send Message';
    }
});
