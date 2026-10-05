const goalsSection = document.getElementById("goals-values-mission");
const gsapInstance = window.gsap;
const scrollTriggerPlugin = window.ScrollTrigger;

if (gsapInstance && scrollTriggerPlugin && goalsSection) {
    gsapInstance.registerPlugin(scrollTriggerPlugin);
    gsapInstance.from("#goals-values-mission > div", {
        scrollTrigger: {
            trigger: "#goals-values-mission",
            start: "top 75%",
            once: true
        },
        opacity: 0,
        y: 36,
        duration: 2.0,
        ease: "power2.out",
        stagger: 0.2
    });
}
