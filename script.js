
document.addEventListener("DOMContentLoaded", function () {

  // =====================================
  // FOOTER YEAR
  // =====================================

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  // =====================================
  // MOBILE NAVIGATION
  // =====================================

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


  // =====================================
  // HANGING LAMP - REAL PULL INTERACTION
  // =====================================

  const lampStage = document.getElementById("lampStage");
  const lampToggle = document.getElementById("lampToggle");
  const lampPullArea = document.querySelector(".lamp-pull-area");
  const lampChain = document.querySelector(".lamp-chain");
  const lampFormPanel = document.getElementById("lampFormPanel");
  const lampMessage = document.getElementById("lampMessage");

  if (
    lampStage &&
    lampToggle &&
    lampPullArea &&
    lampChain &&
    lampFormPanel
  ) {

    lampFormPanel.hidden = true;

    let startY = 0;
    let isDragging = false;
    let hasMoved = false;
    let pointerId = null;

    // LAMP ON / OFF FUNCTION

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


    // START PULL

    function startPull(event) {

      if (event.button !== undefined && event.button !== 0) {
        return;
      }

      isDragging = true;
      hasMoved = false;

      startY = event.clientY;
      pointerId = event.pointerId;

      lampPullArea.classList.add("pulling");

      lampPullArea.setPointerCapture(event.pointerId);

    }


    // MOVE CHAIN DOWN

    function movePull(event) {

      if (!isDragging || event.pointerId !== pointerId) {
        return;
      }

      const distance = event.clientY - startY;

      if (distance > 25) {
        hasMoved = true;
      }

      const pullDistance = Math.max(0, Math.min(distance, 35));

      lampChain.style.transform =
        "translateY(" + pullDistance + "px)";

      lampToggle.style.transform =
        "translateY(" + pullDistance + "px)";

    }


    // RELEASE CHAIN

    function endPull(event) {

      if (!isDragging || event.pointerId !== pointerId) {
        return;
      }

      isDragging = false;

      lampPullArea.classList.remove("pulling");

      lampChain.style.transform = "";
      lampToggle.style.transform = "";

      if (hasMoved) {

        toggleLamp();

      }

      pointerId = null;

    }


    // MOUSE AND MOBILE TOUCH EVENTS

    lampPullArea.addEventListener("pointerdown", startPull);

    lampPullArea.addEventListener("pointermove", movePull);

    lampPullArea.addEventListener("pointerup", endPull);

    lampPullArea.addEventListener("pointercancel", endPull);


    // NORMAL KNOB CLICK

    lampToggle.addEventListener("click", function () {

      if (hasMoved) {
        return;
      }

      toggleLamp();

    });


    // KEYBOARD ACCESSIBILITY

    lampToggle.addEventListener("keydown", function (event) {

      if (event.key === "Enter" || event.key === " ") {

        event.preventDefault();

        toggleLamp();

      }

    });

  }


  // =====================================
  // WHATSAPP ENQUIRY FORM
  // =====================================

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


      // REQUIRED FIELD VALIDATION

      if (!name || !phone || !service || !issue) {

        if (formStatus) {
          formStatus.textContent = "Please fill in all required fields.";
        }

        return;

      }


      // PHONE NUMBER VALIDATION

      const phoneDigits = phone.replace(/\D/g, "");

      if (phoneDigits.length < 10 || phoneDigits.length > 15) {

        if (formStatus) {
          formStatus.textContent = "Please enter a valid mobile number.";
        }

        return;

      }


      // WHATSAPP MESSAGE

      const message =
        "Hello InfraCoTech,\n\n" +
        "I would like to request IT support.\n\n" +
        "Name: " + name + "\n" +
        "Mobile: " + phone + "\n" +
        "Email: " + (email || "Not provided") + "\n" +
        "Service: " + service + "\n" +
        "Problem: " + issue + "\n\n" +
        "Please contact me.";


      // OPEN WHATSAPP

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
