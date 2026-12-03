const video = document.querySelector("#battle-video");
const toggle = document.querySelector("#battle-toggle");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function renderVideoControl(isPlaying) {
  const icon = toggle.querySelector(".control-icon");
  const label = toggle.querySelector(".control-label");
  icon.textContent = isPlaying ? "Ⅱ" : "▶";
  label.textContent = isPlaying ? "Pause footage" : "Play footage";
  toggle.setAttribute("aria-label", isPlaying ? "Pause battle footage" : "Play battle footage");
}

if (video && toggle) {
  const stopForReducedMotion = () => {
    if (reducedMotion.matches) {
      video.pause();
      video.currentTime = 0;
      renderVideoControl(false);
    }
  };

  if (!reducedMotion.matches) {
    video.play().then(() => renderVideoControl(true)).catch(() => renderVideoControl(false));
  } else {
    renderVideoControl(false);
  }

  toggle.addEventListener("click", () => {
    if (video.paused) {
      video.play().then(() => renderVideoControl(true)).catch(() => renderVideoControl(false));
    } else {
      video.pause();
      renderVideoControl(false);
    }
  });

  video.addEventListener("play", () => renderVideoControl(true));
  video.addEventListener("pause", () => renderVideoControl(false));
  reducedMotion.addEventListener("change", stopForReducedMotion);
}

document.querySelectorAll("[data-year]").forEach((node) => {
  node.textContent = String(new Date().getFullYear());
});
