document.addEventListener("DOMContentLoaded", () => {
    // --- Scroll Debugger Logic ---
    const scrollValue = document.getElementById("scroll-value");
    window.addEventListener("scroll", () => {
        if (scrollValue) scrollValue.innerText = Math.round(window.scrollY);
    });

    const mouseX = document.getElementById("mouse-x");
    const mouseY = document.getElementById("mouse-y");
    window.addEventListener("mousemove", (e) => {
        if (mouseX) mouseX.innerText = Math.round(e.clientX);
        if (mouseY) mouseY.innerText = Math.round(e.clientY);
    });

    // --- Stats Counter Animation ---
    const animateStats = () => {
        const stats = document.querySelectorAll('.stat-number');
        stats.forEach(stat => {
            const updateCount = () => {
                const target = +stat.getAttribute('data-target');
                const count = +stat.innerText;
                const inc = Math.max(1, target / 100);
                if (count < target) {
                    stat.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 30);
                } else {
                    stat.innerText = target;
                }
            };
            const observer = new IntersectionObserver((entries) => {
                if (entries[0].isIntersecting) {
                    updateCount();
                    observer.unobserve(stat);
                }
            }, { threshold: 0.1 });
            observer.observe(stat);
        });
    };

    animateStats();

    // --- Initial Animations ---
    gsap.from(".header", { y: -50, opacity: 0, duration: 1, ease: "power3.out" });
    gsap.from(".hero-title", { y: 30, opacity: 0, duration: 1, ease: "power3.out", delay: 0.2 });
    gsap.from(".hero-description", { y: 30, opacity: 0, duration: 1, ease: "power3.out", delay: 0.4 });
    gsap.from(".hero-buttons", { y: 30, opacity: 0, duration: 1, ease: "power3.out", delay: 0.5 });
    gsap.from(".hero-stats", { y: 30, opacity: 0, duration: 1, ease: "power3.out", delay: 0.8 });

    // --- Services Bento Grid Entrance ---
    const serviceCards = document.querySelectorAll(".service-card");
    const observerOptions = {
        threshold: 0.2
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                gsap.to(entry.target, {
                    y: 0,
                    opacity: 1,
                    duration: 1,
                    ease: "power3.out",
                    delay: Array.from(serviceCards).indexOf(entry.target) * 0.1
                });
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    serviceCards.forEach(card => {
        gsap.set(card, { y: 50, opacity: 0 }); 
        observer.observe(card);
    });

    // --- Service Cards Interaction (Accordion) ---
    serviceCards.forEach(card => {
        card.addEventListener("mouseenter", () => {
            serviceCards.forEach(c => c.classList.remove("expanded"));
            card.classList.add("expanded");
        });
    });

    // --- Values Square Reveal ---
    gsap.registerPlugin(ScrollTrigger);

    const valuesSquare = document.querySelector(".values-square");
    const valuesReveal = document.querySelector(".values-reveal");

    if (valuesSquare && valuesReveal) {
        const targetW = window.innerWidth - 24;
        const targetH = window.innerHeight - 24;
        const initLeft = (window.innerWidth - 100) / 2;

        gsap.fromTo(valuesSquare,
            {
                top: 450,
                left: initLeft,
                width: 100,
                height: 100,
                borderRadius: "50px",
                opacity: 1,
            },
            {
                top: 12,
                left: 0,
                width: targetW,
                height: targetH,
                borderRadius: "32px",
                opacity: 1,
                ease: "none",
                scrollTrigger: {
                    trigger: valuesReveal,
                    start: "top top",
                    end: "+=600",
                    scrub: true,
                    pin: true,
                    pinSpacing: true,
                }
            }
        );

        gsap.from(".values-header", {
            y: 40,
            opacity: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".values-content",
                start: "top 80%",
            }
        });

        gsap.from(".value-card", {
            y: 50,
            opacity: 0,
            duration: 0.8,
            stagger: 0.12,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".values-content",
                start: "top 70%",
            }
        });
    }

    // تنشيط AOS لضمان عمل كامل الأنيميشنز في الصفحة
    AOS.init({
        duration: 800,
        once: true,
        offset: 100
    });
});
