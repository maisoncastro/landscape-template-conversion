import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './style.css';

gsap.registerPlugin(ScrollTrigger);

// --- Smooth Scrolling (Lenis) ---
const lenis = new Lenis({
    duration: 1.0,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0, 0);

// Billing Toggle Logic
window.toggleBilling = function (type) {
    const slider = document.getElementById('billing-slider');
    const btnWeekly = document.getElementById('btn-weekly');
    const btnBiweekly = document.getElementById('btn-biweekly');

    if (type === 'biweekly') {
        slider.style.transform = 'translateX(100%)';
        btnBiweekly.classList.remove('text-forest/50');
        btnBiweekly.classList.add('text-forest');
        btnWeekly.classList.add('text-forest/50');
        btnWeekly.classList.remove('text-forest');
    } else {
        slider.style.transform = 'translateX(0)';
        btnWeekly.classList.remove('text-forest/50');
        btnWeekly.classList.add('text-forest');
        btnBiweekly.classList.add('text-forest/50');
        btnBiweekly.classList.remove('text-forest');
    }
};

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
        navbar.classList.add('nav-scrolled');
        navbar.classList.remove('p-6');
        navbar.classList.add('p-4');
    } else {
        navbar.classList.remove('nav-scrolled');
        navbar.classList.add('p-6');
        navbar.classList.remove('p-4');
    }
});

// Quote form submit
const quoteForm = document.getElementById('quote-form');
if (quoteForm) {
    quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Request sent! We will contact you shortly.');
    });
}

// --- Animations ---
window.addEventListener('DOMContentLoaded', () => {
    const tl = gsap.timeline();

    tl.to('.hero-subtext', {
        y: '0%',
        duration: 0.6,
        ease: 'back.out(1.2)',
    })
    .from('.hero-title span', {
        y: '100%',
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
    }, '-=0.4')
    .to('.hero-desc, .hero-btns', {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power2.out',
    }, '-=0.2')
    .to('.hero-img-wrapper', {
        clipPath: 'inset(0% 0 0 0)',
        duration: 1,
        ease: 'power3.inOut',
    }, '-=0.6');

    // Parallax on hero image
    gsap.to('.hero-img', {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero-img-wrapper',
            start: 'top top',
            end: 'bottom top',
            scrub: true,
        },
    });

    // Service rows fade up
    gsap.fromTo(
        '.service-row',
        { y: 30, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: '#services',
                start: 'top 80%',
            },
        }
    );

    // Pricing cards pop in
    gsap.fromTo(
        '.package-card',
        { y: 40, opacity: 0 },
        {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.1,
            ease: 'back.out(1.2)',
            scrollTrigger: {
                trigger: '#packages',
                start: 'top 75%',
            },
        }
    );

    const trustSection = document.getElementById('trust-section');
    if (trustSection) {
        const trustImage = trustSection.querySelector('.trust-image-frame');
        const trustItems = trustSection.querySelectorAll('.trust-copy-item');

        gsap.fromTo(
            trustImage,
            { y: 18, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.55,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: trustSection,
                    start: 'top 78%',
                    once: true,
                },
            }
        );

        gsap.fromTo(
            trustItems,
            { y: 16, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.45,
                stagger: 0.08,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: trustSection,
                    start: 'top 78%',
                    once: true,
                },
            }
        );
    }
});
