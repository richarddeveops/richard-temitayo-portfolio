/* =========================================================
   RICHARD TEMITAYO / RICHARDSYOPS — PORTFOLIO INTERACTIONS
   Themes, project filters, avatar placeholder and contact flow
   ========================================================= */
(() => {
  "use strict";

  const body = document.body;
  const themeSelect = document.getElementById("themeSelect");
  const validThemes = ["purple", "light", "green", "blue"];
  const themeStorageKey = "rt-portfolio-theme";

  const applyTheme = (theme) => {
    const selectedTheme = validThemes.includes(theme) ? theme : "purple";
    body.dataset.theme = selectedTheme;
    if (themeSelect) themeSelect.value = selectedTheme;
    try {
      localStorage.setItem(themeStorageKey, selectedTheme);
    } catch (error) {
      // Theme switching still works if browser storage is unavailable.
    }
  };

  let savedTheme = "purple";
  try {
    savedTheme = localStorage.getItem(themeStorageKey) || "purple";
  } catch (error) {
    // Purple remains the safe default.
  }
  applyTheme(savedTheme);

  if (themeSelect) {
    themeSelect.addEventListener("change", (event) => applyTheme(event.target.value));
  }

  // Keep the portrait area blank until a real image is supplied.
  const avatarImage = document.getElementById("avatarImage");
  const avatarFrame = document.getElementById("avatarFrame");
  if (avatarImage && avatarFrame) {
    const showAvatar = () => avatarFrame.classList.add("has-image");
    const keepAvatarBlank = () => avatarFrame.classList.remove("has-image");
    avatarImage.addEventListener("load", showAvatar);
    avatarImage.addEventListener("error", keepAvatarBlank);
    if (avatarImage.complete && avatarImage.naturalWidth > 0) showAvatar();
    else if (avatarImage.complete) keepAvatarBlank();
  }

  // Filter the project cards without hiding them from assistive technology when active.
  const filterButtons = document.querySelectorAll(".filter-button");
  const projectCards = document.querySelectorAll(".project-card[data-category]");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter || "all";
      filterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });
      projectCards.forEach((card) => {
        const categories = (card.dataset.category || "").split(/\s+/);
        card.hidden = filter !== "all" && !categories.includes(filter);
      });
    });
  });

  // Update the copyright year.
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  // This is a mailto hand-off, not a server-side form submission.
  const form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const name = document.getElementById("name")?.value.trim() || "";
      const email = document.getElementById("email")?.value.trim() || "";
      const message = document.getElementById("message")?.value.trim() || "";
      const subject = encodeURIComponent("Portfolio enquiry from " + name);
      const bodyText = encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message);
      const mailto = "mailto:temitayooladele065@gmail.com?subject=" + subject + "&body=" + bodyText;
      const formNote = document.getElementById("formNote");
      if (formNote) formNote.textContent = "Your email app should open with the message prepared. Review it and press Send to deliver it.";
      window.location.href = mailto;
    });
  }

  // Close the mobile navigation after a visitor chooses a section.
  document.querySelectorAll("#siteNav .nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      const nav = document.getElementById("siteNav");
      if (nav && nav.classList.contains("show") && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }
    });
  });
})();
