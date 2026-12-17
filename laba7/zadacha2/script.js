document.addEventListener("DOMContentLoaded", function () {
    const cookieBanner = document.getElementById("cookie-banner");
    const acceptCookies = document.getElementById("accept-cookies");
    const closeCookies = document.getElementById("close-cookies");

    function hideCookieBanner() {
        cookieBanner.style.display = "none";
        sessionStorage.setItem("cookiesAccepted", "true");
    }

    if (sessionStorage.getItem("cookiesAccepted") === "true") {
        cookieBanner.style.display = "none";
    }

    acceptCookies.addEventListener("click", hideCookieBanner);
    closeCookies.addEventListener("click", hideCookieBanner);

    const faqItems = document.querySelectorAll(".faq-list details");

    faqItems.forEach(function (item) {
        item.addEventListener("toggle", function () {
            if (item.open) {
                faqItems.forEach(function (otherItem) {
                    if (otherItem !== item) {
                        otherItem.open = false;
                    }
                });
            }
        });
    });

    const emailForms = document.querySelectorAll(".email-form");

    emailForms.forEach(function (form) {
        form.addEventListener("submit", function (event) {
            event.preventDefault();

            const input = form.querySelector("input[type='email']");

            if (!input || !input.checkValidity()) {
                if (input) {
                    input.reportValidity();
                }
                return;
            }

            const message = form.parentElement.querySelector(".form-message");

            if (message) {
                message.textContent = "Thank you for subscribing!";
                message.style.color = "#176b35";
            }

            input.value = "";
        });
    });

    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function (event) {
            const targetId = link.getAttribute("href");

            if (targetId === "#") {
                event.preventDefault();
                window.scrollTo({
                    top: 0,
                    behavior: "smooth"
                });
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });
});