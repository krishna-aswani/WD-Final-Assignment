// Small interactions for the page: mobile menu, product preselection and enquiry.
const menuButton = document.querySelector(".menu-toggle");
const mainNav = document.querySelector("#main-nav");
const productSelect = document.querySelector("#product-select");
const enquiryForm = document.querySelector("#enquiry-form");
const formStatus = document.querySelector("#form-status");

// Show or hide the navigation links on narrow screens.
menuButton.addEventListener("click", function () {
    const menuIsOpen = mainNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", menuIsOpen);
    menuButton.querySelector(".visually-hidden").textContent = menuIsOpen
        ? "Close navigation"
        : "Open navigation";
});

// Close the mobile menu after someone chooses a section.
mainNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
        mainNav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.querySelector(".visually-hidden").textContent =
            "Open navigation";
    });
});

// Fill in the enquiry product when a product card link is clicked.
document.querySelectorAll("[data-product]").forEach(function (link) {
    link.addEventListener("click", function () {
        const productName = link.getAttribute("data-product");
        const matchingOption = Array.from(productSelect.options).find(
            function (option) {
                return (
                    option.value === productName ||
                    option.textContent === productName
                );
            },
        );

        if (matchingOption) {
            productSelect.value = matchingOption.value;
        } else if (productName.toLowerCase().includes("branded")) {
            productSelect.value = "Branded spices";
        } else if (productName.toLowerCase().includes("whole")) {
            productSelect.value = "Other whole spices";
        }
    });
});

// Build a WhatsApp message from the form. The website does not store enquiries.
enquiryForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const customerName = document.querySelector("#customer-name").value.trim();
    const businessName = document.querySelector("#business-name").value.trim();
    const productName = productSelect.value;
    const customerMessage = document
        .querySelector("#customer-message")
        .value.trim();

    let message =
        "Hello Jai Mahakaal Enterprises, I would like to enquire about wholesale spices.\n";
    message += "Name: " + customerName + "\n";
    if (businessName) {
        message += "Business: " + businessName + "\n";
    }
    message += "Interested in: " + productName;
    if (customerMessage) {
        message += "\nQuantity / message: " + customerMessage;
    }

    const whatsappUrl =
        "https://wa.me/918718813786?text=" + encodeURIComponent(message);
    const whatsappWindow = window.open(whatsappUrl, "_blank");

    if (whatsappWindow) {
        formStatus.textContent =
            "WhatsApp opened with your message. Please review and send it there.";
    } else {
        formStatus.innerHTML =
            'WhatsApp could not open automatically. <a href="' +
            whatsappUrl +
            '" target="_blank" rel="noopener">Tap here to continue</a>.';
    }
});

// Keep the copyright year current.
document.querySelector("#year").textContent = new Date().getFullYear();
