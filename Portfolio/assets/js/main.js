// Portfolio interactions: theme switcher, scroll reveal and current year.
document.addEventListener("DOMContentLoaded", function () {
  const yearElement = document.getElementById("year");
  if (yearElement) yearElement.textContent = new Date().getFullYear();

  const themeButton = document.getElementById("theme-toggle");
  const themeIcon = themeButton ? themeButton.querySelector(".theme-icon") : null;

  // Read the saved theme safely. Dark mode is the default.
  let currentTheme = "dark";
  try {
    const savedTheme = window.localStorage.getItem("parth-portfolio-theme");
    if (savedTheme === "light" || savedTheme === "dark") {
      currentTheme = savedTheme;
    }
  } catch (error) {
    // Theme switching still works when browser storage is unavailable.
  }

  function setTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute("data-theme", theme);

    if (themeIcon) {
      themeIcon.textContent = theme === "dark" ? "☀" : "☾";
    }
    if (themeButton) {
      const nextTheme = theme === "dark" ? "light" : "dark";
      themeButton.setAttribute("aria-label", "Switch to " + nextTheme + " mode");
      themeButton.setAttribute("title", "Switch to " + nextTheme + " mode");
    }

    try {
      window.localStorage.setItem("parth-portfolio-theme", theme);
    } catch (error) {
      // Ignore storage restrictions; current page theme remains active.
    }
  }

  setTheme(currentTheme);

  if (themeButton) {
    themeButton.addEventListener("click", function () {
      setTheme(currentTheme === "dark" ? "light" : "dark");
    });
  }

  // Reveal content as it enters the viewport.
  const revealTargets = document.querySelectorAll(
    ".content-section > *, .skill-card, .tech-list span, .info-card, .project-card, .contact-item"
  );

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries, currentObserver) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    revealTargets.forEach(function (element) {
      element.classList.add("reveal");
      observer.observe(element);
    });
  } else {
    revealTargets.forEach(function (element) {
      element.classList.add("is-visible");
    });
  }
});
