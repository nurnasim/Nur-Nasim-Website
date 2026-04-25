/* ============================================
   NUR NASIM — Personal Website v2
   Interactive JavaScript
   ============================================ */

(function() {
    'use strict';

    // ========== SCROLL REVEAL ANIMATION ==========
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animate stat counters when stats section is visible
                if (entry.target.classList.contains('stat-card')) {
                    const counter = entry.target.querySelector('.counter');
                    if (counter && !counter.classList.contains('animated')) {
                        animateCounter(counter);
                        counter.classList.add('animated');
                    }
                }
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // ========== COUNTER ANIMATION ==========
    function animateCounter(counter) {
        const target = parseInt(counter.dataset.target, 10);
        const duration = 1800;
        const startTime = performance.now();
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
            const currentValue = Math.floor(easeOut * target);
            
            counter.textContent = currentValue;
            
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                counter.textContent = target;
            }
        }
        
        requestAnimationFrame(update);
    }

    // ========== NAVIGATION SCROLL BEHAVIOR ==========
    let lastScrollY = window.scrollY;
    const nav = document.querySelector('.nav');
    
    window.addEventListener('scroll', () => {
        const currentScrollY = window.scrollY;
        
        if (currentScrollY > 20) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
        
        if (currentScrollY > 400) {
            if (currentScrollY > lastScrollY) {
                nav.classList.add('hidden');
            } else {
                nav.classList.remove('hidden');
            }
        } else {
            nav.classList.remove('hidden');
        }
        
        lastScrollY = currentScrollY;
    }, { passive: true });

    // ========== MOBILE MENU ==========
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (navMenu) {
        navMenu.addEventListener('click', () => {
            navLinks.classList.toggle('open');
            navMenu.classList.toggle('open');
        });
        
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                navMenu.classList.remove('open');
            });
        });
    }

    // ========== SMOOTH SCROLL ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                return;
            }
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ========== PARALLAX MOUSE EFFECT ==========
    const haloContainer = document.querySelector('.halo-container');
    const heroVisual = document.querySelector('.hero-visual');
    
    if (heroVisual && haloContainer) {
        let mouseX = 0, mouseY = 0;
        let currentX = 0, currentY = 0;
        
        document.addEventListener('mousemove', (e) => {
            const rect = heroVisual.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            mouseX = (e.clientX - centerX) / window.innerWidth;
            mouseY = (e.clientY - centerY) / window.innerHeight;
        });
        
        function animateParallax() {
            currentX += (mouseX - currentX) * 0.06;
            currentY += (mouseY - currentY) * 0.06;
            
            const translateX = currentX * 8;
            const translateY = currentY * 8;
            
            // Apply subtle parallax to the halo arc and tools
            const haloArc = document.querySelector('.halo-arc');
            const haloTools = document.querySelector('.halo-tools');
            if (haloArc) haloArc.style.transform = `translate(${translateX * 0.5}px, ${translateY * 0.5}px)`;
            if (haloTools) haloTools.style.transform = `translate(${translateX}px, ${translateY}px)`;
            
            requestAnimationFrame(animateParallax);
        }
        
        animateParallax();
    }

    // ========== GOOGLE CALENDAR INTEGRATION ==========
    const GOOGLE_CALENDAR_URL = 'https://calendar.app.google/YOUR_LINK_HERE';
    
    const calendarButton = document.getElementById('open-calendar');
    if (calendarButton) {
        calendarButton.addEventListener('click', (e) => {
            e.preventDefault();
            if (GOOGLE_CALENDAR_URL === 'https://calendar.app.google/YOUR_LINK_HERE') {
                alert('Please add your Google Calendar link in script.js');
                return;
            }
            window.open(GOOGLE_CALENDAR_URL, '_blank', 'noopener,noreferrer');
        });
    }

    // ========== TIMELINE PROGRESSIVE ANIMATION ==========
    const timeline = document.querySelector('.timeline-v2');
    
    if (timeline) {
        const timelineObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    timeline.classList.add('animate');
                }
            });
        }, { threshold: 0.1 });
        
        timelineObserver.observe(timeline);
    }

    // ========== HALO TOOL HOVER (optional enhancement) ==========
    const haloTools = document.querySelectorAll('.halo-tool');
    haloTools.forEach(tool => {
        tool.addEventListener('mouseenter', () => {
            tool.style.animationPlayState = 'paused';
        });
        
        tool.addEventListener('mouseleave', () => {
            tool.style.animationPlayState = 'running';
        });
    });

    // ========== REDUCED MOTION ==========
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
        document.querySelectorAll('.reveal').forEach(el => el.classList.add('visible'));
    }

    // ========== CONSOLE EASTER EGG ==========
    console.log('%c👋 Hey there, fellow developer!', 'font-size: 16px; font-weight: bold; color: #2563EB;');
    console.log('%cLike what you see? Let\'s build something together.', 'font-size: 13px; color: #64748B;');
    console.log('%c→ hello@nurnasim.com', 'font-size: 13px; color: #2563EB; font-weight: 600;');

})();
