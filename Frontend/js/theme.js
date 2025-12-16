// js/terms.js
document.addEventListener('DOMContentLoaded', () => {

  // 1️⃣ Scroll Animation
  const termsSections = document.querySelectorAll('.terms-box h2, .terms-box p, .terms-box ul');
  const observerOptions = { root: null, rootMargin: '0px', threshold: 0.1 };
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if(entry.isIntersecting){
        entry.target.classList.add('fade-in');
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);
  termsSections.forEach(section => {
    section.classList.add('fade-hidden');
    observer.observe(section);
  });

  // 2️⃣ Apply Theme
  const body = document.body;
  const savedTheme = localStorage.getItem("theme") || "light";
  if(savedTheme === "dark") body.classList.add("dark-mode");
  else body.classList.remove("dark-mode");

  window.toggleTheme = function() {
    body.classList.toggle("dark-mode");
    localStorage.setItem("theme", body.classList.contains("dark-mode") ? "dark" : "light");
  }

  // 3️⃣ Apply Language
  const savedLang = localStorage.getItem('lang') || 'en';
  setLanguage(savedLang);

});

function setLanguage(lang) {
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.dataset.i18n;
    if(translations[lang] && translations[lang][key]) {
      el.textContent = translations[lang][key];
    }
  });
}
