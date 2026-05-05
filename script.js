document.addEventListener('DOMContentLoaded', () => {
    const header = document.getElementById('main-header');
    
    // Header transition on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            mobileBtn.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            mobileBtn.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Parallax effect for hero
    const heroVisual = document.querySelector('.hero-visual');
    window.addEventListener('scroll', () => {
        const scrollValue = window.scrollY;
        if (heroVisual && scrollValue < window.innerHeight) {
            heroVisual.style.transform = `translateY(${scrollValue * 0.3}px)`;
        }
    });

    // Reveal animations on scroll
    const reveals = document.querySelectorAll('.feature-card, .showcase-content, .showcase-visual');
    
    const revealOnScroll = () => {
        for (let i = 0; i < reveals.length; i++) {
            const windowHeight = window.innerHeight;
            const elementTop = reveals[i].getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                reveals[i].classList.add('active');
                reveals[i].style.opacity = "1";
                reveals[i].style.transform = "translateY(0)";
            }
        }
    };

    // Initialize reveal styles
    reveals.forEach(el => {
        el.style.opacity = "0";
        el.style.transform = "translateY(30px)";
        el.style.transition = "all 0.8s ease-out";
    });

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Run once on load

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});
