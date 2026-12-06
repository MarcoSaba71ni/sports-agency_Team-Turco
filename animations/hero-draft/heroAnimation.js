gsap.registerPlugin(ScrollTrigger);

gsap.set("#scroll-indicator", { opacity: 0 });

const tl = gsap.timeline({ delay: 0.3 });

// 1. Fade in logo
tl.from("#hero-logo", {
    opacity: 0,
    duration: 0.5,
    ease: "power2.out",
});

// 2. Scale up logo
tl.to("#hero-logo", {
    scale: 1.3,
    duration: 0.7,
    ease: "power1.inOut",
});

// 3. Hero title stagger + stat counters in parallel
const split = new SplitText("#hero-title", { type: "chars" });
tl.from(split.chars, {
    opacity: 0,
    y: 20,
    duration: 1.5,
    stagger: 0.05,
    ease: "power2.out",
});

const heroStatData = [
    { id: "#hero-stat-athletes", end: 47 },
    { id: "#hero-stat-countries", end: 5 },
    { id: "#hero-stat-medals", end: 83 },
];
heroStatData.forEach((counter) => {
    const obj = { val: 0 };
    tl.to(obj, {
        val: counter.end,
        duration: 1.5,
        ease: "power1.out",
        onUpdate() {
            const el = document.querySelector(counter.id);
            if (el) el.textContent = Math.round(obj.val);
        },
    }, "<");
});

// 5. Slogans stagger
tl.from("#hero-slogan-one", {
    opacity: 0,
    y: 15,
    duration: 0.6,
    ease: "power2.out",
});
tl.from("#hero-slogan-two", {
    opacity: 0,
    y: 15,
    duration: 0.6,
    ease: "power2.out",
}, "-=0.3");

// 4. Blue glow
tl.fromTo("#hero-logo",
    { filter: "drop-shadow(0 0 0px rgba(0, 100, 255, 0))" },
    { filter: "drop-shadow(0 0 100px rgba(0, 102, 255, 0.6))", duration: 1.4, ease: "power2.out" }
);



// 6. Scroll indicator
tl.to("#scroll-indicator", {
    opacity: 1,
    duration: 0.5,
    ease: "power2.out",
});
tl.to("#scroll-indicator-icon", {
    opacity: 1,
    duration: 0.5,
    ease: "power2.out",
});



// Pinned hero — dismantle title + parallax spin logo on scroll
const tlScroll = gsap.timeline({
    scrollTrigger: {
        trigger: "#hero-section",
        start: "top top",
        end: "+=100%",
        pin: true,
        scrub: true,
    }
});

tlScroll.to(split.chars, {
    opacity: 0,
    y: -60,
    stagger: { each: 0.03, from: "center" },
    ease: "power2.in",
});

tlScroll.to("#hero-logo", {
    y: -40,
    rotationY: 360,
    transformOrigin: "center center",
}, "<");

// Stats section counters (scroll-triggered)
const counters = [
    { id: "#stat-athletes", end: 47 },
    { id: "#stat-countries", end: 5 },
    { id: "#stat-medals", end: 83 },
];

counters.forEach(counter => {
    const obj = { val: 0 };
    gsap.to(obj, {
        val: counter.end,
        duration: 2,
        ease: "power1.out",
        scrollTrigger: {
            trigger: "#stats-section",
            start: "top 80%",
            toggleActions: "play none none none",
        },
        onUpdate() {
            document.querySelector(counter.id).textContent = Math.round(obj.val);
        },
    });
});

// Athlete image clipPath reveal
gsap.utils.toArray(".athlete-reveal").forEach((img, i) => {
    gsap.from(img, {
        clipPath: "inset(0 100% 0 0)",
        duration: 1.2,
        ease: "power2.inOut",
        delay: i * 0.15,
        scrollTrigger: {
            trigger: img,
            start: "top 85%",
            toggleActions: "play none none none",
        },
    });
});
