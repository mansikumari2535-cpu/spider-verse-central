/* =========================================
   SPIDER-VERSE CENTRAL
   News Feed
   ========================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const newsGrid = document.getElementById("news-grid");
  const newsStatus = document.getElementById("news-status");
  const refreshButton = document.getElementById("refresh-news");

  // Run only on the News page.
  if (!newsGrid) return;

  /*
    This endpoint will be connected to a secure news backend.
    Do not put private API keys in this public JavaScript file.
  */
  const NEWS_API_URL = "";

  function showMessage(title, message) {
    newsGrid.innerHTML = "";

    const emptyCard = document.createElement("div");
    emptyCard.className = "news-empty";

    const heading = document.createElement("h3");
    heading.textContent = title;

    const paragraph = document.createElement("p");
    paragraph.textContent = message;

    emptyCard.append(heading, paragraph);
    newsGrid.appendChild(emptyCard);
  }

  function createNewsCard(article) {
    const card = document.createElement("article");
    card.className = "news-card";

    const heading = document.createElement("h3");
    heading.textContent = article.title || "Untitled news";

    const description = document.createElement("p");
    description.textContent =
      article.description || "Open the original source to read more.";

    const source = document.createElement("p");
    source.textContent = article.source
      ? `Source: ${article.source}`
      : "Source information unavailable";

    card.append(heading, description, source);

    if (article.url) {
      try {
        const parsedUrl = new URL(article.url);

        if (parsedUrl.protocol === "https:" || parsedUrl.protocol === "http:") {
          const link = document.createElement("a");
          link.href = parsedUrl.href;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = "Read original article ↗";
          card.appendChild(link);
        }
      } catch {
        // Ignore invalid article links.
      }
    }

    return card;
  }

  async function loadNews() {
    if (!NEWS_API_URL) {
      if (newsStatus) {
        newsStatus.textContent = "News service is not connected yet.";
      }

      showMessage(
        "News feed setup pending",
        "Live news will appear here after the secure news backend is connected. No headlines are being invented."
      );

      return;
    }

    if (refreshButton) {
      refreshButton.disabled = true;
      refreshButton.textContent = "Loading...";
    }

    if (newsStatus) newsStatus.textContent = "Fetching the latest news...";

    try {
      const response = await fetch(NEWS_API_URL, {
        method: "GET",
        headers: { Accept: "application/json" },
        cache: "no-store"
      });

      if (!response.ok) {
        throw new Error(`News service returned ${response.status}`);
      }

      const data = await response.json();

      if (!Array.isArray(data.articles)) {
        throw new Error("Unexpected news response format");
      }

      newsGrid.innerHTML = "";

      if (data.articles.length === 0) {
        showMessage("No news available", "Try refreshing later.");
      } else {
        data.articles.forEach((article) => {
          newsGrid.appendChild(createNewsCard(article));
        });
      }

      if (newsStatus) {
        newsStatus.textContent =
          `Showing ${data.articles.length} article(s).`;
      }
    } catch (error) {
      console.error("News loading failed:", error);

      if (newsStatus) {
        newsStatus.textContent = "News could not be loaded.";
      }

      showMessage(
        "News temporarily unavailable",
        "Please try again later. The site will not display fake headlines."
      );
    } finally {
      if (refreshButton) {
        refreshButton.disabled = false;
        refreshButton.textContent = "Refresh News";
      }
    }
  }

  if (refreshButton) {
    refreshButton.addEventListener("click", loadNews);
  }

  loadNews();
});
