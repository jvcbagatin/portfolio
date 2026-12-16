/**
 * Interações do Portfólio Técnico — João Vitor Bagatin
 * - Fallback inteligente de imagem (foto de perfil e pranchas)
 * - Filtros da Galeria Cartográfica
 * - Carrossel interativo das 8 pranchas EIV (QGIS)
 * - Lightbox modal em alta resolução com zoom e navegação por teclado
 * - Navegação mobile e destaque de seção ativa
 */

(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA || { eivPlates: [], standaloneMaps: {} };
  let activeEivIndex = 0;
  let lightboxState = {
    mode: "single", // "single" | "eiv"
    eivIndex: 0,
    lastTrigger: null
  };

  /* ------------------------------------------------------------------------
     1. Fallback de Foto de Perfil (1fd83414...jpg -> Foto 3x4.jpeg -> Monograma)
     ------------------------------------------------------------------------ */
  function initProfilePhotoFallback() {
    const img = document.getElementById("profile-photo");
    const wrap = document.getElementById("profile-photo-wrap");
    if (!img || !wrap) return;

    let triedAlternate = false;
    img.addEventListener("error", function () {
      if (!triedAlternate) {
        triedAlternate = true;
        img.src = "assets/Imagens/Foto 3x4.jpeg";
      } else {
        wrap.classList.add("is-fallback");
      }
    });
  }

  /* ------------------------------------------------------------------------
     2. Fallback visual para imagens de mapas ainda não copiadas em assets/
     ------------------------------------------------------------------------ */
  function bindMediaFallback(imgEl, boxEl, pathLabelEl) {
    if (!imgEl || !boxEl) return;

    imgEl.addEventListener("load", function () {
      boxEl.classList.remove("is-fallback");
    });

    imgEl.addEventListener("error", function () {
      if (imgEl.dataset.fallbackSrc && imgEl.dataset.triedAlt !== "1") {
        imgEl.dataset.triedAlt = "1";
        imgEl.src = imgEl.dataset.fallbackSrc;
        return;
      }
      boxEl.classList.add("is-fallback");
      if (pathLabelEl) {
        pathLabelEl.textContent = imgEl.getAttribute("src") || "";
      }
    });
  }

  function initStaticMapFallbacks() {
    document.querySelectorAll("[data-media-box]").forEach(function (box) {
      const img = box.querySelector("img");
      const pathEl = box.querySelector(".map-fallback-path");
      bindMediaFallback(img, box, pathEl);
    });
  }

  /* ------------------------------------------------------------------------
     3. Filtros da Galeria Cartográfica
     ------------------------------------------------------------------------ */
  function initGalleryFilters() {
    const filterButtons = document.querySelectorAll("[data-filter]");
    const cards = document.querySelectorAll("[data-category]");
    const countEl = document.getElementById("gallery-count");

    function applyFilter(category) {
      let visibleCount = 0;

      cards.forEach(function (card) {
        const match = category === "all" || card.dataset.category === category;
        card.classList.toggle("is-hidden", !match);
        if (match) visibleCount += 1;
      });

      filterButtons.forEach(function (btn) {
        const isActive = btn.dataset.filter === category;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });

      if (countEl) {
        countEl.textContent =
          visibleCount === 1
            ? "1 estudo exibido"
            : visibleCount + " estudos exibidos";
      }
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyFilter(btn.dataset.filter);
      });
    });

    applyFilter("all");
  }

  /* ------------------------------------------------------------------------
     4. Carrossel / Seletor Interativo das 8 Pranchas EIV
     ------------------------------------------------------------------------ */
  function renderEivPlate(index) {
    const plates = data.eivPlates;
    if (!plates.length) return;

    activeEivIndex = (index + plates.length) % plates.length;
    const plate = plates[activeEivIndex];

    const stageBox = document.getElementById("eiv-stage-box");
    const stageImg = document.getElementById("eiv-stage-img");
    const stagePath = document.getElementById("eiv-stage-path");
    const stageFallbackTitle = document.getElementById("eiv-fallback-title");
    const indicator = document.getElementById("eiv-plate-indicator");
    const titleEl = document.getElementById("eiv-active-title");
    const descEl = document.getElementById("eiv-active-desc");
    const crsEl = document.getElementById("eiv-active-crs");

    const previewSrc = plate.thumbSrc || plate.src;

    if (stageBox && stageImg) {
      stageBox.classList.remove("is-fallback");
      stageImg.dataset.triedAlt = "0";
      stageImg.dataset.fallbackSrc = encodeURI(plate.src);
      stageImg.src = encodeURI(previewSrc);
      stageImg.alt = plate.title;
    }
    if (stagePath) stagePath.textContent = plate.src;
    if (stageFallbackTitle) stageFallbackTitle.textContent = plate.title;
    if (indicator) indicator.textContent = plate.code + " — " + plate.shortTitle;
    if (titleEl) titleEl.textContent = plate.title;
    if (descEl) descEl.textContent = plate.description;
    if (crsEl) crsEl.textContent = plate.crs;

    document.querySelectorAll(".eiv-thumb-btn").forEach(function (btn, idx) {
      const active = idx === activeEivIndex;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  function initEivCarousel() {
    const thumbsContainer = document.getElementById("eiv-thumbs");
    const prevBtn = document.getElementById("eiv-prev-btn");
    const nextBtn = document.getElementById("eiv-next-btn");
    const stageImg = document.getElementById("eiv-stage-img");
    const stageBox = document.getElementById("eiv-stage-box");
    const stagePath = document.getElementById("eiv-stage-path");

    bindMediaFallback(stageImg, stageBox, stagePath);

    if (thumbsContainer && data.eivPlates.length) {
      thumbsContainer.innerHTML = "";
      data.eivPlates.forEach(function (plate, idx) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "eiv-thumb-btn";
        btn.setAttribute("role", "tab");
        btn.innerHTML =
          '<span class="eiv-thumb-code">0' +
          (idx + 1) +
          '</span><span class="eiv-thumb-name">' +
          plate.shortTitle +
          "</span>";
        btn.addEventListener("click", function () {
          renderEivPlate(idx);
        });
        thumbsContainer.appendChild(btn);
      });
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        renderEivPlate(activeEivIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        renderEivPlate(activeEivIndex + 1);
      });
    }

    renderEivPlate(0);
  }

  /* ------------------------------------------------------------------------
     5. Lightbox de Alta Resolução (Zoom + Metadados + Navegação EIV)
     ------------------------------------------------------------------------ */
  function initLightbox() {
    const modal = document.getElementById("map-lightbox");
    if (!modal) return;

    const mediaPane = document.getElementById("lightbox-media-pane");
    const imgEl = document.getElementById("lightbox-img");
    const fallbackPathEl = document.getElementById("lightbox-fallback-path");
    const scopeEl = document.getElementById("lightbox-scope");
    const titleEl = document.getElementById("lightbox-title");
    const descEl = document.getElementById("lightbox-desc");
    const crsEl = document.getElementById("lightbox-crs");
    const toolsEl = document.getElementById("lightbox-tools");
    const pdfBtn = document.getElementById("lightbox-pdf-btn");
    const zoomBtn = document.getElementById("lightbox-zoom-btn");
    const closeBtn = document.getElementById("lightbox-close-btn");
    const prevBtn = document.getElementById("lightbox-prev-btn");
    const nextBtn = document.getElementById("lightbox-next-btn");

    imgEl.addEventListener("load", function () {
      mediaPane.classList.remove("is-fallback");
    });

    imgEl.addEventListener("error", function () {
      mediaPane.classList.add("is-fallback");
      fallbackPathEl.textContent = imgEl.getAttribute("src") || "";
    });

    function populateLightbox(item, isSeries) {
      mediaPane.classList.remove("is-fallback");
      imgEl.classList.remove("is-zoomed");
      zoomBtn.textContent = "Ampliar 155%";

      imgEl.src = encodeURI(item.src);
      imgEl.alt = item.title;
      fallbackPathEl.textContent = item.src;
      scopeEl.textContent = item.scope || "Cartografia Técnica";
      titleEl.textContent = item.title;
      descEl.textContent = item.description;
      crsEl.textContent = item.crs || "SIRGAS 2000";
      toolsEl.textContent = item.tools || "QGIS";

      if (item.pdfSrc) {
        pdfBtn.href = encodeURI(item.pdfSrc);
        pdfBtn.style.display = "inline-flex";
      } else {
        pdfBtn.style.display = "none";
      }

      prevBtn.style.display = isSeries ? "grid" : "none";
      nextBtn.style.display = isSeries ? "grid" : "none";
    }

    function openLightbox(triggerEl) {
      const target = triggerEl.dataset.lightboxTarget;
      lightboxState.lastTrigger = triggerEl;

      if (target === "eiv") {
        lightboxState.mode = "eiv";
        lightboxState.eivIndex = activeEivIndex;
        populateLightbox(data.eivPlates[lightboxState.eivIndex], true);
      } else if (data.standaloneMaps[target]) {
        lightboxState.mode = "single";
        populateLightbox(data.standaloneMaps[target], false);
      } else {
        return;
      }

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    }

    function closeLightbox() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      imgEl.classList.remove("is-zoomed");
      if (lightboxState.lastTrigger) {
        lightboxState.lastTrigger.focus();
      }
    }

    function stepLightbox(delta) {
      if (lightboxState.mode !== "eiv" || !data.eivPlates.length) return;
      const len = data.eivPlates.length;
      lightboxState.eivIndex = (lightboxState.eivIndex + delta + len) % len;
      renderEivPlate(lightboxState.eivIndex);
      populateLightbox(data.eivPlates[lightboxState.eivIndex], true);
    }

    function toggleZoom() {
      const zoomed = imgEl.classList.toggle("is-zoomed");
      zoomBtn.textContent = zoomed ? "Ajustar à tela" : "Ampliar 155%";
    }

    document.querySelectorAll("[data-lightbox-target]").forEach(function (trigger) {
      trigger.addEventListener("click", function (e) {
        e.stopPropagation();
        openLightbox(trigger);
      });
    });

    document.querySelectorAll(".map-media-box").forEach(function (box) {
      box.addEventListener("click", function () {
        const trigger = box.querySelector("[data-lightbox-target]");
        if (trigger) openLightbox(trigger);
      });
    });

    closeBtn.addEventListener("click", closeLightbox);
    zoomBtn.addEventListener("click", toggleZoom);
    imgEl.addEventListener("click", toggleZoom);
    prevBtn.addEventListener("click", function () {
      stepLightbox(-1);
    });
    nextBtn.addEventListener("click", function () {
      stepLightbox(1);
    });

    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", function (e) {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") stepLightbox(-1);
      if (e.key === "ArrowRight") stepLightbox(1);
    });
  }

  /* ------------------------------------------------------------------------
     6. Carrossel Horizontal de Recomendações (LinkedIn)
     ------------------------------------------------------------------------ */
  function initTestimonialsCarousel() {
    const viewport = document.getElementById("testimonials-viewport");
    const track = document.getElementById("testimonials-track");
    const prevBtn = document.getElementById("testimonials-prev");
    const nextBtn = document.getElementById("testimonials-next");
    const counterEl = document.getElementById("testimonials-counter");
    const dotsEl = document.getElementById("testimonials-dots");
    if (!viewport || !track) return;

    const cards = Array.from(track.children);
    if (!cards.length) return;

    let currentIndex = 0;

    function getPerView() {
      return window.innerWidth <= 860 ? 1 : 2;
    }

    function getMaxIndex() {
      return Math.max(0, cards.length - getPerView());
    }

    function renderDots(maxIndex) {
      if (!dotsEl) return;
      dotsEl.innerHTML = "";
      for (let i = 0; i <= maxIndex; i += 1) {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "testimonial-dot" + (i === currentIndex ? " is-active" : "");
        dot.setAttribute("aria-label", "Ir para posição " + (i + 1));
        dot.addEventListener("click", function () {
          goTo(i);
        });
        dotsEl.appendChild(dot);
      }
    }

    function updateCarousel() {
      const perView = getPerView();
      const maxIndex = getMaxIndex();
      if (currentIndex > maxIndex) currentIndex = maxIndex;
      if (currentIndex < 0) currentIndex = 0;

      const offset = cards[currentIndex] ? cards[currentIndex].offsetLeft : 0;
      track.style.transform = "translateX(-" + offset + "px)";

      if (counterEl) {
        const startNum = currentIndex + 1;
        const endNum = Math.min(cards.length, currentIndex + perView);
        counterEl.textContent =
          perView === 1
            ? "Exibindo " + startNum + " de " + cards.length + " recomendações"
            : "Exibindo " + startNum + "–" + endNum + " de " + cards.length + " recomendações";
      }

      renderDots(maxIndex);
    }

    function goTo(index) {
      const maxIndex = getMaxIndex();
      if (index < 0) {
        currentIndex = maxIndex;
      } else if (index > maxIndex) {
        currentIndex = 0;
      } else {
        currentIndex = index;
      }
      updateCarousel();
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        goTo(currentIndex - 1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        goTo(currentIndex + 1);
      });
    }

    // Suporte a swipe em telas touch
    let touchStartX = 0;
    viewport.addEventListener(
      "touchstart",
      function (e) {
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );
    viewport.addEventListener(
      "touchend",
      function (e) {
        const diff = touchStartX - e.changedTouches[0].clientX;
        if (Math.abs(diff) > 40) {
          goTo(diff > 0 ? currentIndex + 1 : currentIndex - 1);
        }
      },
      { passive: true }
    );

    window.addEventListener("resize", updateCarousel);
    updateCarousel();
  }

  /* ------------------------------------------------------------------------
     7. Menu Mobile e Scrollspy de Navegação
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const toggle = document.getElementById("nav-toggle");
    const navList = document.getElementById("nav-links");
    const links = document.querySelectorAll(".nav-links a");

    if (toggle && navList) {
      toggle.addEventListener("click", function () {
        const isOpen = navList.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
      });

      links.forEach(function (link) {
        link.addEventListener("click", function () {
          navList.classList.remove("is-open");
          toggle.setAttribute("aria-expanded", "false");
        });
      });
    }

    // Highlight do link ativo durante rolagem
    const sections = document.querySelectorAll("main section[id]");
    if ("IntersectionObserver" in window && sections.length) {
      const observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            links.forEach(function (link) {
              link.classList.toggle(
                "active",
                link.getAttribute("href") === "#" + id
              );
            });
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );

      sections.forEach(function (sec) {
        observer.observe(sec);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Inicialização Geral
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    initProfilePhotoFallback();
    initStaticMapFallbacks();
    initGalleryFilters();
    initEivCarousel();
    initTestimonialsCarousel();
    initLightbox();
    initNavigation();
  });
})();
