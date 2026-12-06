/* =========================================================
   RICHARD TEMITAYO — PORTFOLIO INTERACTIONS
   Theme selection, image placeholder, contact and navigation
   ========================================================= */

(() => {
  "use strict";

  const body = document.body;
  const themeSelect = document.getElementById("themeSelect");
  const validThemes = ["purple", "light", "green", "blue"];
  const themeStorageKey = "rt-portfolio-theme";

  // Keep the visitor's selected theme between page visits.
  const applyTheme = (theme) => {
    const selectedTheme = validThemes.includes(theme) ? theme : "purple";
    body.dataset.theme = selectedTheme;
    if (themeSelect) themeSelect.value = selectedTheme;

    try {
      localStorage.setItem(themeStorageKey, selectedTheme);
    } catch (error) {
      // The site still works when browser storage is unavailable.
    }
  };

  let savedTheme = "purple";
  try {
    savedTheme = localStorage.getItem(themeStorageKey) || "purple";
  } catch (error) {
    // Use the purple default when browser storage is unavailable.
  }
  applyTheme(savedTheme);

  if (themeSelect) {
    themeSelect.addEventListener("change", (event) => applyTheme(event.target.value));
  }

  // Show the portrait only after images/avatar.png has loaded successfully.
  // Uploading a replacement image at that exact path makes it appear automatically.
  const avatarImage = document.getElementById("avatarImage");
  const avatarFrame = document.getElementById("avatarFrame");

  if (avatarImage && avatarFrame) {
    const showAvatar = () => avatarFrame.classList.add("has-image");
    const keepAvatarBlank = () => avatarFrame.classList.remove("has-image");

    avatarImage.addEventListener("load", showAvatar);
    avatarImage.addEventListener("error", keepAvatarBlank);

    if (avatarImage.complete && avatarImage.naturalWidth > 0) {
      showAvatar();
    } else if (avatarImage.complete) {
      keepAvatarBlank();
    }
  }

  // Update the copyright year automatically.
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // Prepare a message in the visitor's email application.
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();
      const subject = encodeURIComponent("Portfolio enquiry from " + name);
      const bodyText = encodeURIComponent(
        "Name: " + name + "\nEmail: " + email + "\n\n" + message
      );
      const mailto = "mailto:temitayooladele065@gmail.com?subject=" + subject + "&body=" + bodyText;

      const formNote = document.getElementById("formNote");
      if (formNote) {
        formNote.textContent = "Your email app should open with the message prepared. Review it and press Send to deliver it.";
      }
      window.location.href = mailto;
    });
  }

  // Close the mobile menu after a visitor selects a section.
  document.querySelectorAll("#siteNav .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      const nav = document.getElementById("siteNav");
      if (nav && nav.classList.contains("show") && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }
    });
  });
})();
