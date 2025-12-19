document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("themeToggle");
  const root = document.documentElement;

  const saved = localStorage.getItem("theme") || "light";
  root.setAttribute("data-theme", saved);

  if (!btn) return;

  btn.addEventListener("click", () => {
    const next =
      root.getAttribute("data-theme") === "dark" ? "light" : "dark";

    root.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });
});
