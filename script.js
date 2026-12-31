document.documentElement.classList.add("js-enabled");

(() => {
  const root = document.documentElement;
  const header = document.querySelector(".site-header");
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const introOverlay = document.getElementById("intro-overlay");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // GlamourX intro choreography (runs on initial load only)
  let introRunId = 0;
  let activeAutoDismiss = null;
  let activeHeroTimer = null;
  let activeDoneTimer = null;
  let activeSafetyTimer = null;
  let activeHeroReplayTimer = null;
  let activeDismissHandler = null;
  const heroSection = document.getElementById("home");

  const clearIntroTimers = () => {
    window.clearTimeout(activeAutoDismiss);
    window.clearTimeout(activeHeroTimer);
    window.clearTimeout(activeDoneTimer);
    window.clearTimeout(activeSafetyTimer);
    activeAutoDismiss = null;
    activeHeroTimer = null;
    activeDoneTimer = null;
    activeSafetyTimer = null;
  };

  const cleanupIntroListeners = () => {
    if (!activeDismissHandler) return;
    if (introOverlay) introOverlay.removeEventListener("click", activeDismissHandler);
    window.removeEventListener("keydown", activeDismissHandler);
    activeDismissHandler = null;
  };

  const playIntro = () => {
    if (!introOverlay || prefersReducedMotion) {
      root.classList.remove("intro-active");
      root.classList.add("hero-ready");
      return;
    }

    const runId = ++introRunId;
    let dismissed = false;
    let heroTriggered = false;

    clearIntroTimers();
    cleanupIntroListeners();

    const triggerHero = () => {
      if (runId !== introRunId || heroTriggered) return;
      heroTriggered = true;
      root.classList.add("hero-ready");
    };

    const finishIntro = () => {
      if (runId !== introRunId) return;
      cleanupIntroListeners();
      introOverlay.classList.add("is-done");
      root.classList.add("intro-done");
      document.body.style.overflow = "";
    };

    const dismissIntro = () => {
      if (runId !== introRunId || dismissed) return;
      dismissed = true;
      clearIntroTimers();
      cleanupIntroListeners();
      introOverlay.classList.add("is-leaving");
      activeHeroTimer = window.setTimeout(triggerHero, 240);
      activeDoneTimer = window.setTimeout(finishIntro, 900);
      activeSafetyTimer = window.setTimeout(() => {
        triggerHero();
        finishIntro();
      }, 1600);
    };

    activeDismissHandler = dismissIntro;
    // Allow users to click or press a key to skip right into the site
    introOverlay.addEventListener("click", dismissIntro);
    window.addEventListener("keydown", dismissIntro);

    activeAutoDismiss = window.setTimeout(dismissIntro, 1650);

    // Hard safety fallback so the overlay can never remain stuck
    activeSafetyTimer = window.setTimeout(() => {
      triggerHero();
      finishIntro();
    }, 3200);
  };

  const replayHeroText = () => {
    if (prefersReducedMotion || !heroSection) return;

    // Immediately finish the initial intro overlay if still running
    ++introRunId;
    clearIntroTimers();
    cleanupIntroListeners();
    window.clearTimeout(activeHeroReplayTimer);
    activeHeroReplayTimer = null;

    if (introOverlay) {
      introOverlay.classList.remove("is-leaving");
      introOverlay.classList.add("is-done");
    }
    document.body.style.overflow = "";

    root.classList.remove("intro-active", "hero-text-replay");
    root.classList.add("intro-done", "hero-ready");

    window.scrollTo({ top: 0, behavior: "instant" });
    if (window.location.hash !== "#home") {
      try {
        window.history.replaceState(null, "", "#home");
      } catch (_) {}
    }

    // Force reflow so only hero text CSS keyframes restart
    void heroSection.offsetWidth;
    root.classList.add("hero-text-replay");

    activeHeroReplayTimer = window.setTimeout(() => {
      root.classList.remove("hero-text-replay");
      activeHeroReplayTimer = null;
    }, 1700);
  };

  window.addEventListener(
    "beforeunload",
    () => {
      clearIntroTimers();
      window.clearTimeout(activeHeroReplayTimer);
      cleanupIntroListeners();
    },
    { once: true }
  );

  if (introOverlay && root.classList.contains("intro-active") && !prefersReducedMotion) {
    playIntro();
  } else {
    root.classList.remove("intro-active");
    root.classList.add("hero-ready");
  }

  // Replay only hero text animation when clicking Home (nav link or brand mark)
  const homeLinks = Array.from(document.querySelectorAll('a[href="#home"]'));
  homeLinks.forEach((link) => {
    link.addEventListener("click", (event) => {
      if (prefersReducedMotion) return;
      event.preventDefault();
      replayHeroText();
    });
  });

  // Header elevation on scroll
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 16);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // Mobile navigation toggle
  if (menuToggle && nav) {
    const closeMenu = () => {
      menuToggle.setAttribute("aria-expanded", "false");
      nav.classList.remove("open");
    };

    menuToggle.addEventListener("click", () => {
      const expanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("open", !expanded);
    });

    navLinks.forEach((link) => link.addEventListener("click", closeMenu));

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
  }

  // Active nav highlight based on scroll position
  if (sections.length && navLinks.length && "IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  // Scroll reveal animation
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    reveals.forEach((el) => revealObserver.observe(el));

    // Safety fallback so nothing remains hidden
    window.setTimeout(() => {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }, 1800);
  }

  // KPI counter animation
  const counters = Array.from(document.querySelectorAll("[data-count-to]"));
  const animateCounter = (el) => {
    const target = Number(el.getAttribute("data-count-to"));
    const suffix = el.getAttribute("data-suffix") || "";
    if (!Number.isFinite(target) || prefersReducedMotion) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 1100;
    const startTime = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(eased * target);
      el.textContent = `${value}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  if (counters.length && "IntersectionObserver" in window) {
    const counterObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach((el) => counterObserver.observe(el));
  } else {
    counters.forEach((el) => animateCounter(el));
  }

  // Interactive gallery lightbox
  const galleryItems = Array.from(document.querySelectorAll("[data-lightbox]"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.querySelector(".lightbox-close");
  const prevBtn = document.querySelector(".lightbox-prev");
  const nextBtn = document.querySelector(".lightbox-next");
  let activeIndex = -1;

  const renderLightbox = () => {
    const item = galleryItems[activeIndex];
    if (!item || !lightboxImg || !lightboxCaption) return;
    const img = item.querySelector("img");
    if (!img) return;
    lightboxImg.src = img.currentSrc || img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = item.getAttribute("data-caption") || img.alt;
  };

  const openLightbox = (index) => {
    if (!lightbox || !galleryItems.length) return;
    activeIndex = (index + galleryItems.length) % galleryItems.length;
    renderLightbox();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    activeIndex = -1;
  };

  galleryItems.forEach((item, index) => {
    item.setAttribute("tabindex", "0");
    item.setAttribute("role", "button");
    item.setAttribute("aria-label", `Inspect image: ${item.getAttribute("data-caption") || "Project photo"}`);
    item.addEventListener("click", () => openLightbox(index));
    item.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openLightbox(index);
      }
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
  if (prevBtn) prevBtn.addEventListener("click", () => openLightbox(activeIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => openLightbox(activeIndex + 1));
  if (lightbox) {
    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (activeIndex < 0) return;
    if (event.key === "Escape") closeLightbox();
    if (event.key === "ArrowLeft") openLightbox(activeIndex - 1);
    if (event.key === "ArrowRight") openLightbox(activeIndex + 1);
  });

  // Terms of Business: load Markdown dynamically when served over HTTP, with fallback HTML preserved for file://
  const termsSection = document.getElementById("terms");
  const termsIntro = document.getElementById("terms-intro");
  const termsAccordion = document.getElementById("terms-accordion");
  const termsFooter = document.getElementById("terms-footer");
  const termsSearch = document.getElementById("terms-search");
  const termsCount = document.getElementById("terms-count");
  const termsToggleAll = document.getElementById("terms-toggle-all");
  const termsEmpty = document.getElementById("terms-empty");

  const appendFormattedText = (parent, text) => {
    const tokenPattern =
      /(\*\*[^*]+\*\*|\*[^*]+\*|https?:\/\/[^\s<]+?[.,;:)]*(?=\s|$)|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
    let lastIndex = 0;
    let match;

    while ((match = tokenPattern.exec(text)) !== null) {
      if (match.index > lastIndex) {
        parent.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      }

      const token = match[0];
      if (token.startsWith("**") && token.endsWith("**")) {
        const strong = document.createElement("strong");
        strong.textContent = token.slice(2, -2);
        parent.appendChild(strong);
      } else if (token.startsWith("*") && token.endsWith("*")) {
        const em = document.createElement("em");
        em.textContent = token.slice(1, -1);
        parent.appendChild(em);
      } else if (/^https?:\/\//.test(token)) {
        const trailingMatch = token.match(/([.,;:)]+)$/);
        const trailing = trailingMatch ? trailingMatch[1] : "";
        const url = trailing ? token.slice(0, -trailing.length) : token;
        const link = document.createElement("a");
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = url;
        parent.appendChild(link);
        if (trailing) parent.appendChild(document.createTextNode(trailing));
      } else if (token.includes("@")) {
        const link = document.createElement("a");
        link.href = `mailto:${token}`;
        link.textContent = token;
        parent.appendChild(link);
      } else {
        parent.appendChild(document.createTextNode(token));
      }

      lastIndex = match.index + token.length;
    }

    if (lastIndex < text.length) {
      parent.appendChild(document.createTextNode(text.slice(lastIndex)));
    }
  };

  const renderMarkdownBlocks = (lines, container) => {
    let i = 0;
    while (i < lines.length) {
      const rawLine = lines[i];
      const trimmed = rawLine.trim();
      if (!trimmed) {
        i += 1;
        continue;
      }

      if (trimmed === "---") {
        const hr = document.createElement("hr");
        hr.className = "terms-rule";
        container.appendChild(hr);
        i += 1;
        continue;
      }

      if (rawLine.startsWith("> ")) {
        const quoteLines = [];
        while (i < lines.length && lines[i].startsWith("> ")) {
          quoteLines.push(lines[i].slice(2).trim());
          i += 1;
        }
        const blockquote = document.createElement("blockquote");
        blockquote.className = "terms-notice";
        const p = document.createElement("p");
        appendFormattedText(p, quoteLines.join(" "));
        blockquote.appendChild(p);
        container.appendChild(blockquote);
        continue;
      }

      if (rawLine.startsWith("- ")) {
        const ul = document.createElement("ul");
        ul.className = "terms-list";
        while (i < lines.length && lines[i].startsWith("- ")) {
          const li = document.createElement("li");
          appendFormattedText(li, lines[i].slice(2).trim());
          ul.appendChild(li);
          i += 1;
        }
        container.appendChild(ul);
        continue;
      }

      const paraLines = [];
      while (
        i < lines.length &&
        lines[i].trim() &&
        !lines[i].startsWith("- ") &&
        !lines[i].startsWith("> ") &&
        lines[i].trim() !== "---"
      ) {
        paraLines.push(lines[i].trim());
        i += 1;
      }
      const p = document.createElement("p");
      paraLines.forEach((lineText, idx) => {
        appendFormattedText(p, lineText);
        if (idx < paraLines.length - 1) p.appendChild(document.createElement("br"));
      });
      container.appendChild(p);
    }
  };

  const renderTermsMarkdown = (markdown) => {
    if (!termsIntro || !termsAccordion || !termsFooter) return;
    const lines = markdown.replace(/\r\n/g, "\n").split("\n");
    let docTitle = "";
    const introMetaLines = [];
    const introNoticeLines = [];
    const clauses = [];
    const footerLines = [];
    let currentClause = null;
    let inFooter = false;

    for (const line of lines) {
      if (line.startsWith("# ") && !docTitle) {
        docTitle = line.slice(2).trim();
        continue;
      }
      if (line.startsWith("## ")) {
        if (currentClause) clauses.push(currentClause);
        const heading = line.slice(3).trim();
        const match = heading.match(/^(\d+)\.\s+(.*)$/);
        currentClause = {
          num: match ? match[1].padStart(2, "0") : "",
          title: match ? match[2] : heading,
          lines: [],
        };
        continue;
      }
      if (currentClause) {
        if (line.trim() === "---") {
          inFooter = true;
          clauses.push(currentClause);
          currentClause = null;
          continue;
        }
        currentClause.lines.push(line);
      } else if (inFooter) {
        footerLines.push(line);
      } else if (line.startsWith("> ")) {
        introNoticeLines.push(line);
      } else {
        introMetaLines.push(line);
      }
    }
    if (currentClause) clauses.push(currentClause);
    if (!clauses.length) return;

    termsIntro.textContent = "";
    const docHeader = document.createElement("div");
    docHeader.className = "terms-doc-header";
    const h3 = document.createElement("h3");
    h3.className = "terms-doc-title";
    h3.textContent = docTitle || "Terms of Business";
    const metaWrap = document.createElement("div");
    metaWrap.className = "terms-doc-meta";
    renderMarkdownBlocks(introMetaLines, metaWrap);
    docHeader.appendChild(h3);
    docHeader.appendChild(metaWrap);
    termsIntro.appendChild(docHeader);
    renderMarkdownBlocks(introNoticeLines, termsIntro);

    termsAccordion.textContent = "";
    clauses.forEach((clause) => {
      const details = document.createElement("details");
      details.className = "terms-clause";
      const summary = document.createElement("summary");
      summary.className = "terms-clause-summary";

      if (clause.num) {
        const numSpan = document.createElement("span");
        numSpan.className = "terms-clause-num";
        numSpan.textContent = clause.num;
        summary.appendChild(numSpan);
      }

      const titleSpan = document.createElement("span");
      titleSpan.className = "terms-clause-title";
      titleSpan.textContent = clause.title;
      summary.appendChild(titleSpan);

      const iconSpan = document.createElement("span");
      iconSpan.className = "terms-clause-icon";
      iconSpan.setAttribute("aria-hidden", "true");
      summary.appendChild(iconSpan);

      const body = document.createElement("div");
      body.className = "terms-clause-body";
      renderMarkdownBlocks(clause.lines, body);

      details.appendChild(summary);
      details.appendChild(body);
      termsAccordion.appendChild(details);
    });

    termsFooter.textContent = "";
    renderMarkdownBlocks(footerLines, termsFooter);
  };

  const bindTermsControls = () => {
    if (!termsAccordion) return;
    const getClauses = () => Array.from(termsAccordion.querySelectorAll(".terms-clause"));

    const syncToggleButton = () => {
      if (!termsToggleAll) return;
      const visibleClauses = getClauses().filter((el) => !el.hidden);
      const allOpen = visibleClauses.length > 0 && visibleClauses.every((el) => el.open);
      termsToggleAll.textContent = allOpen ? "Collapse all" : "Expand all";
      termsToggleAll.setAttribute("aria-expanded", String(allOpen));
    };

    const applyFilter = () => {
      const query = termsSearch ? termsSearch.value.trim().toLowerCase() : "";
      const clauses = getClauses();
      let shown = 0;

      clauses.forEach((clause) => {
        const text = clause.textContent.toLowerCase();
        const matches = !query || text.includes(query);
        clause.hidden = !matches;
        if (matches) {
          shown += 1;
          if (query) clause.open = true;
        }
      });

      if (termsCount) {
        termsCount.textContent = query
          ? `${shown} of ${clauses.length} clauses`
          : `${clauses.length} ${clauses.length === 1 ? "clause" : "clauses"}`;
      }
      if (termsEmpty) termsEmpty.hidden = shown > 0;
      syncToggleButton();
    };

    if (termsSearch) {
      termsSearch.addEventListener("input", applyFilter);
    }

    if (termsToggleAll) {
      termsToggleAll.addEventListener("click", () => {
        const visibleClauses = getClauses().filter((el) => !el.hidden);
        const shouldOpen = visibleClauses.some((el) => !el.open);
        visibleClauses.forEach((el) => {
          el.open = shouldOpen;
        });
        syncToggleButton();
      });
    }

    termsAccordion.addEventListener(
      "toggle",
      (event) => {
        if (event.target && event.target.classList && event.target.classList.contains("terms-clause")) {
          syncToggleButton();
        }
      },
      true
    );

    applyFilter();
  };

  if (termsSection && termsAccordion) {
    const mdSrc = termsSection.getAttribute("data-terms-src");
    bindTermsControls();
    if (mdSrc && window.location.protocol !== "file:") {
      fetch(mdSrc)
        .then((res) => (res.ok ? res.text() : Promise.reject(new Error(`HTTP ${res.status}`))))
        .then((markdown) => {
          renderTermsMarkdown(markdown);
          if (termsSearch && termsSearch.value.trim()) {
            termsSearch.dispatchEvent(new Event("input"));
          } else if (termsCount) {
            const count = termsAccordion.querySelectorAll(".terms-clause").length;
            termsCount.textContent = `${count} ${count === 1 ? "clause" : "clauses"}`;
          }
          if (termsToggleAll) {
            termsToggleAll.textContent = "Expand all";
            termsToggleAll.setAttribute("aria-expanded", "false");
          }
        })
        .catch(() => {
          // Keep pre-rendered HTML fallback if fetch fails
        });
    }
  }

  // Contact form validation & local feedback (no external backend attached)
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");

  if (form && statusEl) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const firstName = form.elements.namedItem("firstName");
      const lastName = form.elements.namedItem("lastName");
      const email = form.elements.namedItem("email");
      const fields = [firstName, lastName, email];
      let hasError = false;

      fields.forEach((field) => {
        if (!field) return;
        const val = field.value.trim();
        const invalid =
          !val || (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val));
        field.classList.toggle("invalid", invalid);
        if (invalid) hasError = true;
      });

      if (hasError) {
        statusEl.className = "form-status error";
        statusEl.textContent = "Please fill in your first name, last name, and a valid email address.";
        return;
      }

      statusEl.className = "form-status";
      statusEl.textContent =
        "Thank you — your message passed validation (demo mode: no mail backend is connected).";
      form.reset();
    });

    form.querySelectorAll("input, textarea").forEach((field) => {
      field.addEventListener("input", () => field.classList.remove("invalid"));
    });
  }
})();
