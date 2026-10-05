const triggers = document.querySelectorAll(".card-trigger");

triggers.forEach(trigger => {
    trigger.addEventListener("click", () => {
        const body = trigger.nextElementSibling;
        const icon = trigger.querySelector(".card-icon");
        const isOpen = body.style.maxHeight && body.style.maxHeight !== "0px";

        if (isOpen) {
            body.style.maxHeight = "0px";
            icon.classList.remove("rotate-180");
        } else {
            body.style.maxHeight = body.scrollHeight + "px";
            icon.classList.add("rotate-180");
        }
    });
});
