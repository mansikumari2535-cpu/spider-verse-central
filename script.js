/* =========================================
   SPIDER-VERSE CENTRAL
   Common JavaScript
   ========================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  // Highlight the current page in navigation.
  const currentPage = window.location.pathname.split("/").pop() || "index.html";

  document.querySelectorAll(".nav-link").forEach((link) => {
    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    } else {
      link.classList.remove("active");
      link.removeAttribute("aria-current");
    }
  });

  // Update the copyright year automatically.
  document.querySelectorAll(".copyright").forEach((element) => {
    element.textContent = element.textContent.replace(
      /\b20\d{2}\b/,
      String(new Date().getFullYear())
    );
  });

  // Add a small visual effect to cards without external libraries.
  const cards = document.querySelectorAll(
    ".hub-card, .character-card, .movie-card, .gallery-card, .theory-card"
  );

  cards.forEach((card) => {
    card.addEventListener("mouseenter", () => {
      card.classList.add("card-hovered");
    });

    card.addEventListener("mouseleave", () => {
      card.classList.remove("card-hovered");
    });
  });

  // Prevent empty placeholder links from jumping to the top.
  document.querySelectorAll('a[href="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
    });
  });
});
