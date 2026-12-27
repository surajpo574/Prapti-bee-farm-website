"use strict";
// Mobile menu, gallery filter and lightbox. Pages remain usable without this file.
(() => {
  document.documentElement.classList.add("js");

  const button = document.querySelector(".menu-button");
  const menu = document.getElementById("site-menu");
  if (button && menu) {
    button.hidden = false;
    const setOpen = (open) => {
      menu.classList.toggle("open", open);
      button.setAttribute("aria-expanded", String(open));
    };
    button.addEventListener("click", () => setOpen(button.getAttribute("aria-expanded") !== "true"));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && menu.classList.contains("open")) {
        setOpen(false);
        button.focus();
      }
    });
  }

  const filters = document.querySelector(".filters");
  if (filters) {
    filters.hidden = false;
    const items = [...document.querySelectorAll(".gallery-grid > li")];
    const empty = document.querySelector(".gallery-empty");
    filters.addEventListener("click", (event) => {
      const chosen = event.target.closest("button[data-filter]");
      if (!chosen) return;
      filters.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === chosen)));
      let visible = 0;
      items.forEach((item) => {
        item.hidden = chosen.dataset.filter !== "all" && item.dataset.category !== chosen.dataset.filter;
        if (!item.hidden) visible += 1;
      });
      empty.hidden = visible > 0;
    });
  }

  const dialog = document.querySelector("dialog.lightbox");
  if (dialog && typeof dialog.showModal === "function") {
    const image = dialog.querySelector("img");
    const caption = dialog.querySelector("figcaption");
    let links = [];
    let index = 0;
    const show = (next) => {
      index = (next + links.length) % links.length;
      const link = links[index];
      image.src = link.href;
      image.alt = link.querySelector("img").alt;
      caption.textContent = link.dataset.caption;
    };
    document.addEventListener("click", (event) => {
      const link = event.target.closest(".lightbox-link");
      if (!link || event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      links = [...document.querySelectorAll(".lightbox-link")].filter((a) => !a.closest("li").hidden);
      show(links.indexOf(link));
      dialog.showModal(); // traps focus, and Escape closes it
    });
    dialog.querySelector(".lb-close").addEventListener("click", () => dialog.close());
    dialog.querySelector(".lb-prev").addEventListener("click", () => show(index - 1));
    dialog.querySelector(".lb-next").addEventListener("click", () => show(index + 1));
    dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") show(index - 1);
      if (event.key === "ArrowRight") show(index + 1);
    });
  }
})();
