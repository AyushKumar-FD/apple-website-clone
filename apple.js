// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

// 1. Navbar & Header smooth slide-down on load
gsap.from(".navbar", {
    y: -50,
    opacity: 0,
    duration: 1,
    ease: "power3.out"
});

// 2. Generic Apple Sections Scroll Reveal (Fade Up effect)
const sections = document.querySelectorAll(".iphoneduo, .iphone18, .iphone, .macbook, .ipadair, .watch, .ultra3, .airpods, .mackbookpro, .ipadpro, .tradein");

sections.forEach((section) => {
    gsap.from(section, {
        scrollTrigger: {
            trigger: section,
            start: "top 85%", // Jab section viewport ke 85% par aayega tab animation shuru hogi
            toggleActions: "play none none reverse"
        },
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out"
    });
});

// 3. Text Stagger Animations inside sections (Heading aur Paragraphs ek ke baad ek aayेंगे)
sections.forEach((section) => {
    const headings = section.querySelectorAll("h1, h2, p");
    if (headings.length > 0) {
        gsap.from(headings, {
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
            },
            y: 30,
            opacity: 0,
            duration: 0.9,
            stagger: 0.15, // Ek ke baad ek element aayega
            ease: "power2.out"
        });
    }
});