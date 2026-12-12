
// FOOTER YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// MOBILE NAVIGATION
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("active");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    menuToggle.textContent = isOpen ? "✕" : "☰";
  });

  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open menu");
      menuToggle.textContent = "☰";
    });
  });
}

// HANGING LAMP ON / OFF
const lampStage = document.getElementById("lampStage");
const lampToggle = document.getElementById("lampToggle");
const lampFormPanel = document.getElementById("lampFormPanel");
const lampMessage = document.getElementById("lampMessage");

if (lampStage && lampToggle && lampFormPanel) {
  lampToggle.addEventListener("click", () => {
    const isOn = lampStage.classList.toggle("lamp-on");

    lampFormPanel.hidden = !isOn;
    lampToggle.setAttribute("aria-expanded", String(isOn));

    if (lampMessage) {
      lampMessage.textContent = isOn
        ? "Your IT support form is ready!"
        : "Pull the chain to get IT support";
    }

    if (isOn) {
      setTimeout(() => {
        lampFormPanel.scrollIntoView({
          behavior: "smooth",
          block: "nearest"
        });
      }, 150);
    }
  });
}

// WHATSAPP ENQUIRY FORM
const supportForm = document.getElementById("supportForm");

if (supportForm) {
  supportForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const phone = document.getElementById("customerPhone").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const service = document.getElementById("service").value;
    const issue = document.getElementById("issue").value.trim();
    const formStatus = document.getElementById("formStatus");

    if (!name || !phone || !service || !issue) {
      formStatus.textContent = "Please fill in all required fields.";
      return;
    }

    const phoneDigits = phone.replace(/\D/g, "");

    if (phoneDigits.length < 10 || phoneDigits.length > 15) {
      formStatus.textContent = "Please enter a valid mobile number.";
      return;
    }

    const message =
      "Hello InfraCoTech,\n\n" +
      "I would like to request IT support.\n\n" +
      "Name: " + name + "\n" +
      "Mobile: " + phone + "\n" +
      "Email: " + (email || "Not provided") + "\n" +
      "Service: " + service + "\n" +
      "Problem: " + issue + "\n\n" +
      "Please contact me.";

    const whatsappURL =
      "https://wa.me/916395555954?text=" +
      encodeURIComponent(message);

    window.open(whatsappURL, "_blank", "noopener,noreferrer");

    formStatus.textContent =
      "WhatsApp is opening. Please review your enquiry and press Send.";
  });
}
