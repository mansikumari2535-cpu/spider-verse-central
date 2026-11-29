/* =========================================
   SPIDER-VERSE CENTRAL
   Brand New Day Countdown
   ========================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const countdown = document.getElementById("countdown");

  // Do nothing if this page has no countdown.
  if (!countdown) return;

  const status = document.getElementById("countdown-status");

  /*
    IMPORTANT:
    Keep the release date unset until an official,
    verified date is confirmed for the target region.

    Never display a made-up countdown.
  */

  const releaseDate = null;

  if (!releaseDate) {
    countdown.innerHTML = `
      <div class="news-empty">
        <h3>Release countdown coming soon</h3>
        <p>
          The countdown will appear here once the official
          release date is confirmed.
        </p>
      </div>
    `;

    if (status) {
      status.textContent = "Waiting for a verified release date.";
    }

    return;
  }

  const targetDate = new Date(releaseDate);

  if (Number.isNaN(targetDate.getTime())) {
    if (status) status.textContent = "Release date is not available.";
    return;
  }

  function updateCountdown() {
    const now = new Date();
    const difference = targetDate.getTime() - now.getTime();

    if (difference <= 0) {
      countdown.innerHTML = `
        <div class="news-empty">
          <h3>It's release time!</h3>
          <p>Check official movie listings for local showtimes.</p>
        </div>
      `;

      if (status) status.textContent = "The scheduled release date has arrived.";
      clearInterval(timer);
      return;
    }

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference % 86400000) / 3600000);
    const minutes = Math.floor((difference % 3600000) / 60000);
    const seconds = Math.floor((difference % 60000) / 1000);

    countdown.innerHTML = `
      <div class="countdown-box">
        <strong>${days}</strong>
        <span>Days</span>
      </div>
      <div class="countdown-box">
        <strong>${hours}</strong>
        <span>Hours</span>
      </div>
      <div class="countdown-box">
        <strong>${minutes}</strong>
        <span>Minutes</span>
      </div>
      <div class="countdown-box">
        <strong>${seconds}</strong>
        <span>Seconds</span>
      </div>
    `;

    if (status) status.textContent = "Countdown to the scheduled release date.";
  }

  updateCountdown();
  const timer = setInterval(updateCountdown, 1000);
});
