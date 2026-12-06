// Show More / Show Less — Trainers profiles panel
const teamSection = document.getElementById("trainers-profiles");
const showMoreBtn = document.getElementById("show-more-btn_profile");
const showLessBtn = document.getElementById("show-less-btn_profile");

if (showMoreBtn && showLessBtn && teamSection) {
    showMoreBtn.addEventListener("click", () => {
        teamSection.classList.remove("hidden");
        teamSection.scrollIntoView({ behavior: "smooth" });
        showMoreBtn.classList.add("hidden");
    });

    showLessBtn.addEventListener("click", () => {
        teamSection.classList.add("hidden");
        showMoreBtn.classList.remove("hidden");
        showMoreBtn.scrollIntoView({ behavior: "smooth" });
    });
}

// Diogo card dropdown toggle

const diogoCardToggle = document.getElementById("diogo-card-toggle");
const diogoCard = document.getElementById("diogo-card");
const diogoCardChevron = document.getElementById("diogo-card-chevron");

if (diogoCardToggle && diogoCard && diogoCardChevron) {
    diogoCardToggle.addEventListener("click", () => {
        const isOpen = !diogoCard.classList.contains("hidden");
        diogoCard.classList.toggle("hidden");
        diogoCardChevron.classList.toggle("rotate-180");
        diogoCardToggle.setAttribute("aria-expanded", String(!isOpen));
    });
}

// Marcelo card dropdown toggle
const marceloCardToggle = document.getElementById("marcelo-card-toggle");
const marceloCard = document.getElementById("marcelo-card");
const marceloCardChevron = document.getElementById("marcelo-card-chevron");

if (marceloCardToggle && marceloCard && marceloCardChevron) {
    marceloCardToggle.addEventListener("click", () => {
        const isOpen = !marceloCard.classList.contains("hidden");
        marceloCard.classList.toggle("hidden");
        marceloCardChevron.classList.toggle("rotate-180");
        marceloCardToggle.setAttribute("aria-expanded", String(!isOpen));
    });
}

// Nelson card dropdown toggle
const nelsonCardToggle = document.getElementById("nelson-card-toggle");
const nelsonCard = document.getElementById("nelson-card");
const nelsonCardChevron = document.getElementById("nelson-card-chevron");

if (nelsonCardToggle && nelsonCard && nelsonCardChevron) {
    nelsonCardToggle.addEventListener("click", () => {
        const isOpen = !nelsonCard.classList.contains("hidden");
        nelsonCard.classList.toggle("hidden");
        nelsonCardChevron.classList.toggle("rotate-180");
        nelsonCardToggle.setAttribute("aria-expanded", String(!isOpen));
    });
}

// Partner card dropdown toggles
["magno", "jordi", "charles", "ramon"].forEach((key) => {
    const toggle = document.getElementById(`${key}-card-toggle`);
    const card = document.getElementById(`${key}-card`);
    const chevron = document.getElementById(`${key}-card-chevron`);
    if (!toggle || !card || !chevron) return;
    toggle.addEventListener("click", () => {
        const isOpen = !card.classList.contains("hidden");
        card.classList.toggle("hidden");
        chevron.classList.toggle("rotate-180");
        toggle.setAttribute("aria-expanded", String(!isOpen));
    });
});

// Contact dropdowns (all trainers & partners)
const contactToggles = document.querySelectorAll('[id^="contact-toggle-"]');

contactToggles.forEach((toggle) => {
    const trainerKey = toggle.id.replace("contact-toggle-", "");
    const panel = document.getElementById(`contact-panel-${trainerKey}`);
    const arrow = document.getElementById(`contact-arrow-${trainerKey}`);

    if (!panel || !arrow) return;

    toggle.addEventListener("click", () => {
        const isOpen = !panel.classList.contains("hidden");
        panel.classList.toggle("hidden");
        arrow.classList.toggle("rotate-180");
        toggle.setAttribute("aria-expanded", String(!isOpen));
    });
});

// Mobile / collapsible "More Info" panels on trainer cards
function updateInfoToggleLabel(toggle, isOpen) {
    const label = toggle.querySelector("[data-i18n]");
    if (!label) return;
    label.dataset.i18n = isOpen ? "less-info-toggle" : "more-info-toggle";
    document.dispatchEvent(new Event("i18n:refresh"));
}

const trainerDetailsToggles = document.querySelectorAll(".trainer-details-toggle");

trainerDetailsToggles.forEach((toggle) => {
    const panel = toggle.nextElementSibling;
    if (!panel) return;

    updateInfoToggleLabel(toggle, !panel.classList.contains("hidden"));

    toggle.addEventListener("click", () => {
        const arrow = toggle.querySelector(".trainer-details-arrow");
        const isOpen = !panel.classList.contains("hidden");

        panel.classList.toggle("hidden");
        if (arrow) arrow.classList.toggle("rotate-180");
        toggle.setAttribute("aria-expanded", String(!isOpen));
        updateInfoToggleLabel(toggle, !isOpen);
    });
});
