
document.addEventListener("DOMContentLoaded", function () {

  // FOOTER YEAR
  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  // MOBILE NAVIGATION
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("active");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
      );
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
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
  const lampPullArea = document.querySelector(".lamp-pull-area");
  const lampFormPanel = document.getElementById("lampFormPanel");
  const lampMessage = document.getElementById("lampMessage");

  if (lampStage && lampToggle && lampPullArea && lampFormPanel) {
    lampFormPanel.hidden = true;

    function toggleLamp() {
      const isOn = lampStage.classList.toggle("lamp-on");

      lampFormPanel.hidden = !isOn;
      lampToggle.setAttribute("aria-expanded", String(isOn));

      if (lampMessage) {
        lampMessage.textContent = isOn
          ? "Your IT support form is ready!"
          : "Pull the chain to switch on the light and open your enquiry form.";
      }

      if (isOn) {
        setTimeout(function () {
          lampFormPanel.scrollIntoView({
            behavior: "smooth",
            block: "nearest"
          });
        }, 200);
      }
    }

    // Chain aur button dono par click se lamp toggle hoga
    lampPullArea.addEventListener("click", toggleLamp);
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
        if (formStatus) {
          formStatus.textContent = "Please fill in all required fields.";
        }
        return;
      }

      const phoneDigits = phone.replace(/\D/g, "");

      if (phoneDigits.length < 10 || phoneDigits.length > 15) {
        if (formStatus) {
          formStatus.textContent = "Please enter a valid mobile number.";
        }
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

      if (formStatus) {
        formStatus.textContent =
          "WhatsApp is opening. Please review your enquiry and press Send.";
      }

    });
  }

});
