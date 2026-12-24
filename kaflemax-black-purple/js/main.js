document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.current-year').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!contactForm.reportValidity()) return;
      document.getElementById('successMessage').style.display = 'block';
      contactForm.reset();
    });
  }
});
