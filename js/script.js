(() => {
  const body = document.body;
  const themeSelect = document.getElementById('themeSelect');
  const savedTheme = localStorage.getItem('rt-portfolio-theme');
  const validThemes = ['purple', 'light', 'green', 'blue'];
  const applyTheme = (theme) => {
    const selected = validThemes.includes(theme) ? theme : 'purple';
    body.dataset.theme = selected;
    themeSelect.value = selected;
    localStorage.setItem('rt-portfolio-theme', selected);
  };
  applyTheme(savedTheme || 'purple');
  themeSelect.addEventListener('change', (event) => applyTheme(event.target.value));

  document.getElementById('year').textContent = new Date().getFullYear();

  const form = document.getElementById('contactForm');
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const subject = encodeURIComponent('Portfolio enquiry from ' + name);
    const bodyText = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
    // Later: replace this mailto flow with a Formspree endpoint (or fetch POST) when the form backend is configured.
    const mailto = 'mailto:temitayooladele065@gmail.com?subject=' + subject + '&body=' + bodyText;
    document.getElementById('formNote').textContent = 'Your email app should open with the message prepared. Review it and press Send to deliver it.';
    window.location.href = mailto;
  });

  // Close the mobile navigation after selecting a section.
  document.querySelectorAll('#siteNav .nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      const nav = document.getElementById('siteNav');
      if (nav.classList.contains('show') && window.bootstrap) {
        window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
      }
    });
  });
})();