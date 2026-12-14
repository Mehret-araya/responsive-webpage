"use strict";

const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");
const toastRegion = document.querySelector("#toastRegion");

if (contactForm && formStatus) {
    const fields = Array.from(contactForm.querySelectorAll("input, textarea"));

    fields.forEach((field) => {
        field.addEventListener("input", () => {
            if (field.checkValidity()) {
                field.removeAttribute("aria-invalid");
            }
        });
    });

    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();
        const invalidField = fields.find((field) => !field.checkValidity());

        if (invalidField) {
            fields.forEach((field) => {
                field.setAttribute("aria-invalid", String(!field.checkValidity()));
            });
            formStatus.textContent = "Please check the highlighted fields and try again.";
            formStatus.classList.add("is-error");
            formStatus.hidden = false;
            invalidField.focus();
            return;
        }

        fields.forEach((field) => field.removeAttribute("aria-invalid"));
        const name = contactForm.elements.name.value.trim();
        formStatus.textContent = `Thanks, ${name}. Your message is ready, but this demo does not send messages yet.`;
        formStatus.classList.remove("is-error");
        formStatus.hidden = false;
    });
}

if (toastRegion) {
    let basketCount = 0;
    let toastTimer;

    document.querySelectorAll(".add-to-cart").forEach((button) => {
        button.addEventListener("click", () => {
            const productName = button.closest(".product-card")?.querySelector(".card-title")?.textContent.trim() || "Item";
            basketCount += 1;
            toastRegion.replaceChildren();

            const toast = document.createElement("div");
            toast.className = "basket-toast";
            toast.setAttribute("role", "status");
            toast.textContent = `${productName} added to your basket. ${basketCount} ${basketCount === 1 ? "item" : "items"} in this session. Checkout is not available in this demo.`;
            toastRegion.append(toast);

            window.clearTimeout(toastTimer);
            toastTimer = window.setTimeout(() => toast.remove(), 4500);
        });
    });
}

// Close the Bootstrap mobile menu after a section link is chosen.
document.querySelectorAll("#navbarNav .nav-link, #navbarNav .btn").forEach((link) => {
    link.addEventListener("click", () => {
        const menu = document.querySelector("#navbarNav");
        if (menu?.classList.contains("show") && window.bootstrap?.Collapse) {
            window.bootstrap.Collapse.getOrCreateInstance(menu).hide();
        }
    });
});
