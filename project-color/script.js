document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("theme-toggle");
  const body = document.body;

  toggleBtn.addEventListener("click", () => {
    body.classList.toggle("dark");
    body.classList.toggle("light");

    if (body.classList.contains("dark")) {
      toggleBtn.textContent = "☀️ Mode Clair";
    } else {
      toggleBtn.textContent = "🌙 Mode Sombre";
    }
  });

  // Animation d'apparition progressive des cartes
  const cards = document.querySelectorAll(".fade-in");
  cards.forEach((card, index) => {
    setTimeout(() => {
      card.style.opacity = "1";
    }, index * 300);
  });
});
