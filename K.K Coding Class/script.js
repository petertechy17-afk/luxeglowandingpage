// GSAP Animations and Interactions for LuxeGlow Landing Page

document.addEventListener('DOMContentLoaded', () => {
    // Dark mode toggle logic
    const darkModeToggle = document.getElementById('dark-mode-toggle');
    const body = document.body;

    // Check for saved theme preference or default to light mode
    const currentTheme = localStorage.getItem('theme') || 'light';
    if (currentTheme === 'dark') {
        body.classList.add('dark-mode');
        darkModeToggle.textContent = '☀️';
    } else {
        darkModeToggle.textContent = '🌙';
    }

    darkModeToggle.addEventListener('click', () => {
        body.classList.toggle('dark-mode');
        const theme = body.classList.contains('dark-mode') ? 'dark' : 'light';
        localStorage.setItem('theme', theme);
        darkModeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
    });

    // Chatbot placeholder logic
    const chatbotToggle = document.getElementById('chatbot-toggle');
    chatbotToggle.addEventListener('click', () => {
        alert('Chatbot feature coming soon! For now, feel free to contact us through our support channels.');
    });

    // Hero section animation
    gsap.from("#hero h1", { duration: 1, y: 50, opacity: 0, ease: "power2.out" });
    gsap.from("#hero p", { duration: 1, y: 50, opacity: 0, delay: 0.3, ease: "power2.out" });
    gsap.from("#hero button", { duration: 1, y: 50, opacity: 0, delay: 0.6, ease: "power2.out" });

    // About section animation
    gsap.from("#about h2", { duration: 1, y: 50, opacity: 0, scrollTrigger: { trigger: "#about", start: "top 80%" } });
    gsap.from("#about p", { duration: 1, y: 50, opacity: 0, delay: 0.2, scrollTrigger: { trigger: "#about", start: "top 80%" } });
    gsap.from("#about .grid > div", { duration: 1, y: 50, opacity: 0, stagger: 0.2, scrollTrigger: { trigger: "#about", start: "top 80%" } });

    // Products section animation
    gsap.from("#products h2", { duration: 1, y: 50, opacity: 0, scrollTrigger: { trigger: "#products", start: "top 80%" } });
    gsap.from("#products .grid > div", { duration: 1, y: 50, opacity: 0, stagger: 0.2, scrollTrigger: { trigger: "#products", start: "top 80%" } });

    // Benefits section animation
    gsap.from("#benefits h2", { duration: 1, y: 50, opacity: 0, scrollTrigger: { trigger: "#benefits", start: "top 80%" } });
    gsap.from("#benefits .grid > div", { duration: 1, y: 50, opacity: 0, stagger: 0.2, scrollTrigger: { trigger: "#benefits", start: "top 80%" } });

    // Testimonials section animation
    gsap.from("#testimonials h2", { duration: 1, y: 50, opacity: 0, scrollTrigger: { trigger: "#testimonials", start: "top 80%" } });
    gsap.from("#testimonials .grid > div", { duration: 1, y: 50, opacity: 0, stagger: 0.2, scrollTrigger: { trigger: "#testimonials", start: "top 80%" } });

    // Before and After section animation
    gsap.from("section:nth-of-type(7) h2", { duration: 1, y: 50, opacity: 0, scrollTrigger: { trigger: "section:nth-of-type(7)", start: "top 80%" } });
    gsap.from("section:nth-of-type(7) .grid > div", { duration: 1, y: 50, opacity: 0, stagger: 0.2, scrollTrigger: { trigger: "section:nth-of-type(7)", start: "top 80%" } });

    // Newsletter section animation
    gsap.from("section.bg-gold h2", { duration: 1, y: 50, opacity: 0, scrollTrigger: { trigger: "section.bg-gold", start: "top 80%" } });
    gsap.from("section.bg-gold p", { duration: 1, y: 50, opacity: 0, delay: 0.2, scrollTrigger: { trigger: "section.bg-gold", start: "top 80%" } });
    gsap.from("section.bg-gold .flex", { duration: 1, y: 50, opacity: 0, delay: 0.4, scrollTrigger: { trigger: "section.bg-gold", start: "top 80%" } });

    // Footer animation
    gsap.from("footer .grid > div", { duration: 1, y: 50, opacity: 0, stagger: 0.1, scrollTrigger: { trigger: "footer", start: "top 80%" } });

    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                gsap.to(window, { duration: 1, scrollTo: { y: target.offsetTop - 80 }, ease: "power2.inOut" });
            }
        });
    });

    // Add product-card class to product divs for hover effects
    document.querySelectorAll('#products .grid > div').forEach(card => {
        card.classList.add('product-card');
    });
});
