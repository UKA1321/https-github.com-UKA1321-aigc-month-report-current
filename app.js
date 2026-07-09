const mindmap = document.querySelector("[data-mindmap]");

if (mindmap) {
  const branchTriggers = [...mindmap.querySelectorAll(".main-node")];

  const setActive = (branch) => {
    mindmap.dataset.active = branch;
  };

  const clearActive = () => {
    delete mindmap.dataset.active;
  };

  branchTriggers.forEach((trigger) => {
    const branch = trigger.dataset.mapNode;

    trigger.addEventListener("mouseenter", () => setActive(branch));
    trigger.addEventListener("focus", () => setActive(branch));
    trigger.addEventListener("click", () => {
      if (mindmap.dataset.active === branch) {
        clearActive();
        return;
      }
      setActive(branch);
    });
  });

  mindmap.addEventListener("mouseleave", clearActive);
  mindmap.addEventListener("focusout", (event) => {
    if (!mindmap.contains(event.relatedTarget)) {
      clearActive();
    }
  });
}

const lightboxTriggers = [...document.querySelectorAll("[data-lightbox-src]")];

if (lightboxTriggers.length) {
  let activeTrigger = null;

  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  lightbox.setAttribute("role", "dialog");
  lightbox.setAttribute("aria-modal", "true");
  lightbox.setAttribute("aria-labelledby", "lightbox-title");
  lightbox.setAttribute("aria-hidden", "true");
  lightbox.innerHTML = `
    <div class="lightbox-panel" role="document">
      <div class="lightbox-header">
        <strong class="lightbox-title" id="lightbox-title"></strong>
        <button class="lightbox-close" type="button" aria-label="关闭图片预览">×</button>
      </div>
      <figure class="lightbox-figure">
        <img class="lightbox-image" alt="" />
      </figure>
    </div>
  `;

  document.body.appendChild(lightbox);

  const title = lightbox.querySelector(".lightbox-title");
  const image = lightbox.querySelector(".lightbox-image");
  const closeButton = lightbox.querySelector(".lightbox-close");

  const closeLightbox = () => {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-lightbox-open");
    image.removeAttribute("src");

    if (activeTrigger) {
      activeTrigger.focus();
      activeTrigger = null;
    }
  };

  const openLightbox = (trigger) => {
    activeTrigger = trigger;
    const src = trigger.dataset.lightboxSrc;
    const label = trigger.dataset.lightboxTitle || trigger.querySelector("img")?.alt || "图片预览";

    title.textContent = label;
    image.src = src;
    image.alt = label;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-lightbox-open");
    closeButton.focus();
  };

  lightboxTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => openLightbox(trigger));
  });

  closeButton.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("is-open")) {
      closeLightbox();
    }
  });
}
