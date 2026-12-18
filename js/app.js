/**
 * India Essential Oils — Global Application Runtime
 * Manages Navbar, Sticky Header, Mobile Drawer, Search Autosuggest, Quote Modal,
 * Phase 10 Motion System (Page Transitions, Scroll Reveals, Stat Counters, Toasts, Copy & CTA States).
 */

(function(global) {
  // Phase 10 Section 2 — Shared JS Motion Config mirroring CSS tokens
  var MOTION_TOKENS = {
    easeStandard: "cubic-bezier(0.22, 1, 0.36, 1)",
    easeInOutSoft: "cubic-bezier(0.45, 0, 0.55, 1)",
    easeLiquid: "cubic-bezier(0.16, 1, 0.3, 1)",
    durationInstant: 100,
    durationFast: 180,
    durationBase: 280,
    durationSlow: 450,
    durationAmbient: 90000
  };
  global.MOTION_TOKENS = MOTION_TOKENS;

  function prefersReducedMotion() {
    return !!(global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  // 1. Image Fallback Helper
  global.handleImageFallback = function(img) {
    if (img && !img.dataset.hasFallback) {
      img.dataset.hasFallback = "1";
      img.src = "essential_oil_bottle.jpg";
    }
  };

  // 2. Sticky Header & Scroll Handling
  function initHeaderScroll() {
    var header = document.getElementById("site-header") || document.querySelector("header");
    if (!header) return;

    var isHome = window.location.pathname.endsWith("index.html") ||
                 window.location.pathname.endsWith("/") ||
                 window.location.pathname === "" ||
                 header.classList.contains("header-transparent");

    function updateHeader() {
      var scrolled = window.scrollY > 20;
      if (scrolled || !isHome) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    }

    window.addEventListener("scroll", updateHeader, { passive: true });
    updateHeader();
  }

  // Highlight the current page in the desktop navigation
  function initCurrentNav() {
    var file = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
    var group = file.indexOf("about") === 0 ? "about.html" : file.indexOf("packaging") === 0 ? "packaging.html" : (file === "product-detail.html" ? "products.html" : file);
    document.querySelectorAll(".desktop-nav .nav-link").forEach(function(el) {
      var target = (el.getAttribute("href") || el.getAttribute("data-nav-group") || "").split("?")[0].toLowerCase();
      if (target === group) el.classList.add("is-current");
    });
  }

  // 3. Section 3 — Page-Level Transitions (Main region only; persistent chrome unaffected)
  function initPageTransitions() {
    try {
      if (sessionStorage.getItem("ieo_skip_page_enter") === "1") {
        sessionStorage.removeItem("ieo_skip_page_enter");
        document.documentElement.classList.add("ieo-skip-page-enter");
      }
    } catch (e) {}

    var navFallbackTimer = null;

    function resetPageTransitionState() {
      clearTimeout(navFallbackTimer);
      document.body.classList.remove("ieo-page-leaving");
    }

    // Ensure browser Back/Forward (bfcache) never leaves main faded out
    window.addEventListener("pageshow", resetPageTransitionState);

    // Mark floating dock entrance as complete after initial load so it never replays
    setTimeout(function() {
      document.querySelectorAll(".floating-actions-dock").forEach(function(dock) {
        dock.classList.add("ieo-dock-entered");
      });
    }, MOTION_TOKENS.durationBase + 60);

    document.addEventListener("click", function(e) {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      var link = e.target.closest("a[href]");
      if (!link) return;
      if (link.hasAttribute("download") || (link.target && link.target !== "_self")) return;

      var rawHref = link.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#") || rawHref.startsWith("mailto:") || rawHref.startsWith("tel:") || rawHref.startsWith("javascript:")) return;

      // Skip external links
      if (/^https?:\/\//i.test(rawHref) && !rawHref.startsWith(window.location.origin)) return;

      // Skip same-page hash navigation
      try {
        var resolved = new URL(rawHref, window.location.href);
        if (resolved.pathname === window.location.pathname && resolved.search === window.location.search && resolved.hash) return;
      } catch (err) {
        return;
      }

      e.preventDefault();

      // Safety fallback in case navigation is cancelled
      clearTimeout(navFallbackTimer);
      navFallbackTimer = setTimeout(resetPageTransitionState, 4000);

      document.body.classList.add("ieo-page-leaving");
      var delay = prefersReducedMotion() ? 90 : MOTION_TOKENS.durationFast;
      setTimeout(function() {
        window.location.href = rawHref;
      }, delay);
    });
  }

  // 4. Mobile Drawer Navigation (Unified Section 12 Pattern — Interruptible)
  function initMobileDrawer() {
    var hamburgerBtn = document.getElementById("mobile-menu-toggle");
    var drawer = document.getElementById("mobile-nav-drawer");
    var backdrop = document.getElementById("mobile-drawer-backdrop");
    var closeBtn = document.getElementById("mobile-drawer-close");

    if (!hamburgerBtn || !drawer) return;

    function openDrawer() {
      drawer.classList.add("is-open");
      if (backdrop) backdrop.classList.add("is-open");
      hamburgerBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    }

    function closeDrawer() {
      drawer.classList.remove("is-open");
      if (backdrop) backdrop.classList.remove("is-open");
      hamburgerBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }

    hamburgerBtn.addEventListener("click", function() {
      if (drawer.classList.contains("is-open")) closeDrawer();
      else openDrawer();
    });
    if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
    if (backdrop) backdrop.addEventListener("click", closeDrawer);
    window.addEventListener("keydown", function(e) {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        closeDrawer();
      }
    });

    // Collapsible Mobile Accordions
    var accordions = document.querySelectorAll(".mobile-accordion-toggle");
    accordions.forEach(function(toggle) {
      toggle.addEventListener("click", function() {
        var content = toggle.nextElementSibling;
        var icon = toggle.querySelector(".accordion-icon");
        var isOpen = content.style.display === "block";

        content.style.display = isOpen ? "none" : "block";
        if (icon) {
          icon.style.transform = isOpen ? "rotate(0deg)" : "rotate(180deg)";
        }
      });
    });
  }

  // 5. Live Universal Search Autosuggest (Section 4 — Dropdown drift + 20ms stagger capped at 6)
  function initSearchAutosuggest() {
    var searchInputs = document.querySelectorAll(".universal-search-input");

    searchInputs.forEach(function(input) {
      var dropdown = document.querySelector(input.getAttribute("data-dropdown-target") || "#universal-search-dropdown");
      if (!dropdown) return;

      var debounceTimer = null;

      input.addEventListener("input", function() {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(function() {
          var query = input.value.trim();
          if (!query) {
            dropdown.style.display = "none";
            dropdown.classList.remove("ieo-search-dropdown-open");
            return;
          }

          var results = global.BotanicalSearch ? global.BotanicalSearch.search(query, { limit: 6 }) : [];

          if (results.length === 0) {
            dropdown.innerHTML = "<div style='padding:16px;text-align:center;color:#5B7368;font-size:0.875rem;'>No botanical oils matching \"<strong>" + query + "</strong>\".</div>";
            dropdown.style.display = "block";
            dropdown.classList.remove("ieo-search-dropdown-open");
            void dropdown.offsetWidth;
            dropdown.classList.add("ieo-search-dropdown-open");
            return;
          }

          var html = "<div style='padding:8px 0;'>";
          results.forEach(function(p) {
            html += "<a class='ieo-search-result-row' href='product-detail.html?slug=" + p.slug + "' style='display:flex;align-items:center;gap:12px;padding:10px 16px;text-decoration:none;border-bottom:1px solid #E2EDE7;transition:background var(--duration-fast) var(--ease-standard);' onmouseover='this.style.background=\"#F5F6F2\"' onmouseout='this.style.background=\"transparent\"'>";
            html += "  <img src='" + p.compositeImageUrl + "' alt='" + p.name + "' style='width:36px;height:36px;border-radius:6px;object-fit:cover;background:#F5F6F2;border:1px solid #E2EDE7;' onerror='this.src=\"essential_oil_bottle.jpg\"' />";
            html += "  <div style='flex:1;min-width:0;'>";
            html += "    <div style='font-weight:700;font-size:0.875rem;color:#17362B;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>" + p.name + "</div>";
            html += "    <div style='font-size:0.75rem;color:#5B7368;font-style:italic;'>" + (p.botanicalName || p.categoryName) + " &bull; <span style='color:#2A5A45;font-weight:600;font-style:normal;'>" + p.categoryName + "</span></div>";
            html += "  </div>";
            html += "  <div style='font-size:0.72rem;background:#E2EDE7;color:#17362B;padding:3px 8px;border-radius:8px;font-weight:700;'>MOQ: " + p.moq + "</div>";
            html += "</a>";
          });
          html += "<div style='padding:8px 16px;text-align:center;background:#F5F6F2;'><a href='products.html?q=" + encodeURIComponent(query) + "' style='color:#2A5A45;font-weight:700;font-size:0.82rem;text-decoration:none;'>View All Search Results &rarr;</a></div>";
          html += "</div>";

          dropdown.innerHTML = html;
          dropdown.style.display = "block";
          dropdown.classList.remove("ieo-search-dropdown-open");
          void dropdown.offsetWidth;
          dropdown.classList.add("ieo-search-dropdown-open");
        }, 120);
      });

      // Close dropdown when clicking outside
      document.addEventListener("click", function(e) {
        if (!input.contains(e.target) && !dropdown.contains(e.target)) {
          dropdown.style.display = "none";
          dropdown.classList.remove("ieo-search-dropdown-open");
        }
      });
    });
  }

  // 6. Global Quote Modal Controller (Unified Section 12 Modal Pattern)
  function initQuoteModal() {
    var modal = document.getElementById("quote-modal-overlay");
    if (!modal) return;

    var closeBtns = modal.querySelectorAll(".quote-modal-close");
    var titleEl = document.getElementById("modal-product-title");
    var waBtn = document.getElementById("modal-quote-whatsapp");
    var emailBtn = document.getElementById("modal-quote-email");
    var contactLink = document.getElementById("modal-quote-contact-link");

    function closeModal() {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    closeBtns.forEach(function(btn) {
      btn.addEventListener("click", closeModal);
    });

    modal.addEventListener("click", function(e) {
      if (e.target === modal) closeModal();
    });

    window.addEventListener("keydown", function(e) {
      if (e.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });

    global.openQuoteModal = function(product) {
      var prodName = typeof product === "string" ? product : (product ? product.name : "");
      var prodSlug = typeof product === "object" && product ? product.slug : "";

      if (titleEl) {
        titleEl.innerText = prodName ? ("Request Wholesale Pricing: " + prodName) : "Request Wholesale Pricing & CoA";
      }

      if (waBtn) {
        var waMsg = prodName
          ? ("Hello India Essential Oils Commercial Desk. I would like to request wholesale pricing and CoA for " + prodName + ".")
          : "Hello India Essential Oils Commercial Desk. I am inquiring about commercial wholesale pricing.";
        waBtn.href = "https://wa.me/919999709249?text=" + encodeURIComponent(waMsg);
      }

      if (emailBtn) {
        var mailSubject = prodName ? ("Wholesale Pricing Request: " + prodName) : "Commercial Wholesale Botanical Inquiry";
        var mailBody = "Dear India Essential Oils Commercial Sales Desk,\n\n" +
          (prodName ? ("I am inquiring about procuring " + prodName + ".\n\n") : "") +
          "Please provide formal proforma pricing, MOQ, and batch CoA dossier.\n\nBest regards,";
        emailBtn.href = "mailto:rahul@motherherbs.com?subject=" + encodeURIComponent(mailSubject) + "&body=" + encodeURIComponent(mailBody);
      }

      if (contactLink) {
        contactLink.href = prodSlug ? ("contact.html?product=" + encodeURIComponent(prodSlug)) : "contact.html";
      }

      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    };
  }

  // 7. Section 6 — Scroll-Triggered Reveals (Once per element; NEVER on catalog product grid)
  function initScrollReveals() {
    if (typeof IntersectionObserver === "undefined") return;

    var reduced = prefersReducedMotion();
    var isCatalogPage = !!document.getElementById("catalog-products-grid");

    // Collect eligible sections & explicit [data-reveal] / [data-reveal-stagger] elements
    var targets = [];
    var seen = new Set();

    function addTarget(el, staggerDelayMs) {
      if (!el || seen.has(el)) return;
      if (el.closest("[data-no-reveal]") || el.closest("#catalog-products-grid") || el.classList.contains("catalog-product-card")) return;
      if (isCatalogPage && el.id === "catalog-products-grid") return;
      // Do not hide anything already visible in the initial viewport (prevents CLS/flash)
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.92) return;
      seen.add(el);
      if (staggerDelayMs) {
        el.style.transitionDelay = staggerDelayMs + "ms";
      }
      el.classList.add("ieo-reveal-pending", "ieo-reveal-ready");
      targets.push(el);
    }

    // Staggered grids (certifications, trust pillars, feature grids, packaging grids)
    document.querySelectorAll("[data-reveal-stagger]").forEach(function(grid) {
      if (grid.closest("#catalog-products-grid") || grid.closest("[data-no-reveal]")) return;
      var children = Array.prototype.slice.call(grid.children);
      children.forEach(function(child, idx) {
        var delay = reduced ? 0 : Math.min(idx, 6) * 50;
        addTarget(child, delay);
      });
    });

    // Explicit data-reveal elements & below-fold main sections
    document.querySelectorAll("[data-reveal], main > section, main > div > section").forEach(function(sec) {
      if (sec.querySelector("#catalog-products-grid")) return;
      addTarget(sec, 0);
    });

    if (targets.length === 0) return;

    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add("is-revealed");
        el.classList.remove("ieo-reveal-pending");
        // Clean up inline transitionDelay after reveal completes so hover states stay snappy
        setTimeout(function() {
          el.style.transitionDelay = "";
        }, MOTION_TOKENS.durationBase + 360);
        observer.unobserve(el);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -24px 0px" });

    targets.forEach(function(el) {
      observer.observe(el);
    });
  }

  // 8. Section 6 — Stat-Block Counters (Count up once on first scroll into view, 1.4s ease-out)
  function initStatCounters() {
    var counters = document.querySelectorAll("[data-count-up]");
    if (!counters.length) return;

    var reduced = prefersReducedMotion();

    function formatValue(num, hasCommas, suffix) {
      var rounded = Math.round(num);
      var str = hasCommas ? rounded.toLocaleString("en-US") : String(rounded);
      return str + (suffix || "");
    }

    function animateCounter(el) {
      if (el.dataset.counted === "1") return;
      el.dataset.counted = "1";

      var raw = (el.getAttribute("data-count-up") || el.textContent || "").trim();
      var match = raw.match(/^([\d,]+)(.*)$/);
      if (!match) return;

      var targetNum = parseInt(match[1].replace(/,/g, ""), 10);
      var hasCommas = match[1].indexOf(",") !== -1;
      var suffix = match[2] || "";

      if (isNaN(targetNum) || reduced) {
        el.textContent = raw;
        return;
      }

      var duration = 1400;
      var startTime = null;

      function tick(now) {
        if (!startTime) startTime = now;
        var elapsed = now - startTime;
        var t = Math.min(1, elapsed / duration);
        // Smooth ease-out cubic deceleration
        var eased = 1 - Math.pow(1 - t, 3);
        el.textContent = formatValue(targetNum * eased, hasCommas, suffix);
        if (t < 1) {
          requestAnimationFrame(tick);
        } else {
          el.textContent = raw;
        }
      }

      requestAnimationFrame(tick);
    }

    if (typeof IntersectionObserver === "undefined" || reduced) {
      counters.forEach(animateCounter);
      return;
    }

    var obs = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    counters.forEach(function(el) { obs.observe(el); });
  }

  // 9. Section 5.1 — Primary CTA Loading & Success Confirmation Helper
  function setButtonState(btn, state, options) {
    if (!btn) return;
    options = options || {};
    if (!btn.dataset.originalHtml) {
      btn.dataset.originalHtml = btn.innerHTML;
    }

    if (btn._stateTimer) {
      clearTimeout(btn._stateTimer);
      btn._stateTimer = null;
    }

    if (state === "loading") {
      btn.classList.add("is-loading");
      btn.setAttribute("aria-busy", "true");
      btn.innerHTML = "<span class='ieo-btn-spinner' aria-hidden='true'></span>" +
        (options.loadingLabel ? " <span>" + options.loadingLabel + "</span>" : "");
    } else if (state === "success") {
      btn.classList.remove("is-loading");
      btn.setAttribute("aria-busy", "false");
      btn.innerHTML = "<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.75' stroke-linecap='round' stroke-linejoin='round' style='display:inline-block;vertical-align:middle;'><polyline points='20 6 9 17 4 12'/></svg>" +
        " <span>" + (options.successLabel || "Verified") + "</span>";
      btn._stateTimer = setTimeout(function() {
        btn.innerHTML = btn.dataset.originalHtml;
      }, options.revertMs || 1200);
    } else {
      btn.classList.remove("is-loading");
      btn.setAttribute("aria-busy", "false");
      btn.innerHTML = btn.dataset.originalHtml;
    }
  }

  // 10. Section 5.7 — Delegated Copy Utility Button (Cross-fade to checkmark for ~1s)
  function initCopyButtons() {
    document.addEventListener("click", function(e) {
      var btn = e.target.closest("[data-copy-text]");
      if (!btn) return;
      var text = btn.getAttribute("data-copy-text");
      if (!text) return;

      function markCopied() {
        btn.classList.add("is-copied");
        var label = btn.querySelector(".ieo-copy-label");
        if (label) {
          if (!label.dataset.defaultText) label.dataset.defaultText = label.textContent;
          label.textContent = "Copied";
        }
        clearTimeout(btn._copyTimer);
        btn._copyTimer = setTimeout(function() {
          btn.classList.remove("is-copied");
          if (label && label.dataset.defaultText) label.textContent = label.dataset.defaultText;
        }, 1000);
        showToast("Copied \"" + text + "\" to clipboard", { type: "success" });
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(markCopied).catch(function() {
          fallbackCopy(text, markCopied);
        });
      } else {
        fallbackCopy(text, markCopied);
      }
    });
  }

  function fallbackCopy(text, cb) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      if (cb) cb();
    } catch (err) {}
  }

  // 11. Section 13 — Notifications / Toasts (Max 3 visible, FIFO queue, auto-dismiss 4.5s)
  var toastQueue = [];
  var activeToasts = 0;
  var MAX_VISIBLE_TOASTS = 3;

  function ensureToastContainer() {
    var container = document.getElementById("ieo-toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "ieo-toast-container";
      container.setAttribute("aria-live", "polite");
      container.setAttribute("aria-atomic", "false");
      document.body.appendChild(container);
    }
    return container;
  }

  function renderNextToast() {
    if (activeToasts >= MAX_VISIBLE_TOASTS || toastQueue.length === 0) return;

    var item = toastQueue.shift();
    activeToasts++;

    var container = ensureToastContainer();
    var toast = document.createElement("div");
    toast.className = "ieo-toast" + (item.type ? " ieo-toast--" + item.type : "");
    toast.setAttribute("role", item.type === "error" ? "alert" : "status");

    var textSpan = document.createElement("span");
    textSpan.textContent = item.message;

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "ieo-toast-close";
    closeBtn.setAttribute("aria-label", "Dismiss notification");
    closeBtn.innerHTML = "&times;";

    toast.appendChild(textSpan);
    toast.appendChild(closeBtn);
    container.appendChild(toast);

    var dismissed = false;
    var autoTimer = null;

    function dismiss() {
      if (dismissed) return;
      dismissed = true;
      clearTimeout(autoTimer);
      toast.classList.remove("is-visible");
      toast.classList.add("is-leaving");
      setTimeout(function() {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
        activeToasts = Math.max(0, activeToasts - 1);
        renderNextToast();
      }, MOTION_TOKENS.durationFast);
    }

    closeBtn.addEventListener("click", dismiss);

    requestAnimationFrame(function() {
      requestAnimationFrame(function() {
        toast.classList.add("is-visible");
      });
    });

    if (!item.persistent) {
      autoTimer = setTimeout(dismiss, item.duration || 4500);
    }
  }

  function showToast(message, options) {
    options = options || {};
    toastQueue.push({
      message: String(message || ""),
      type: options.type || "info",
      duration: options.duration || 4500,
      persistent: !!options.persistent
    });
    renderNextToast();
  }

  // 12. Initialize Google Translate Element (delegates to Chatbot's googleTranslateElementInit if present)
  function initGoogleTranslate() {
    if (!window.googleTranslateElementInit) {
      window.googleTranslateElementInit = function() {
        try {
          if (window.google && window.google.translate) {
            var el = document.getElementById("google_translate_element");
            if (el && !el.querySelector("select")) {
              new window.google.translate.TranslateElement({
                pageLanguage: "en",
                autoDisplay: false
              }, "google_translate_element");
            }
          }
        } catch (e) {}
      };
    }

    if (!document.querySelector('script[src*="translate_a/element.js"]')) {
      var script = document.createElement("script");
      script.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
      script.async = true;
      document.head.appendChild(script);
    }
  }

  // 13. Desktop Navigation Dropdown Controller (Debounced Hover + Accessibility)
  function initNavbarDropdowns() {
    var wrappers = document.querySelectorAll(".nav-dropdown-wrapper");
    wrappers.forEach(function(wrapper) {
      var timer = null;

      function clampDropdownViewport() {
        var menu = wrapper.querySelector(".nav-dropdown-menu");
        if (!menu) return;
        menu.style.marginInlineStart = "";
        var rect = menu.getBoundingClientRect();
        var vw = window.innerWidth || document.documentElement.clientWidth;
        var pad = 16;
        if (rect.right > vw - pad) {
          var shiftLeft = rect.right - (vw - pad);
          menu.style.marginInlineStart = (-Math.ceil(shiftLeft)) + "px";
        } else if (rect.left < pad) {
          var shiftRight = pad - rect.left;
          menu.style.marginInlineStart = Math.ceil(shiftRight) + "px";
        }
      }

      function openMenu() {
        if (timer) clearTimeout(timer);
        wrappers.forEach(function(w) {
          if (w !== wrapper) w.classList.remove("open");
        });
        wrapper.classList.add("open");
        requestAnimationFrame(clampDropdownViewport);
      }

      function closeMenu() {
        if (timer) clearTimeout(timer);
        timer = setTimeout(function() {
          wrapper.classList.remove("open");
        }, 220);
      }

      wrapper.addEventListener("mouseenter", openMenu);
      wrapper.addEventListener("mouseleave", closeMenu);

      var triggerBtn = wrapper.querySelector("button.nav-dropdown-trigger");
      if (triggerBtn) {
        triggerBtn.addEventListener("click", function(e) {
          e.preventDefault();
          if (wrapper.classList.contains("open")) {
            wrapper.classList.remove("open");
            triggerBtn.setAttribute("aria-expanded", "false");
          } else {
            openMenu();
            triggerBtn.setAttribute("aria-expanded", "true");
          }
        });
      }

      wrapper.addEventListener("focusin", openMenu);
      wrapper.addEventListener("focusout", function(e) {
        if (!wrapper.contains(e.relatedTarget)) {
          closeMenu();
        }
      });

      var links = wrapper.querySelectorAll(".nav-dropdown-menu a");
      links.forEach(function(l) {
        l.addEventListener("click", function() {
          wrapper.classList.remove("open");
        });
      });
    });

    document.addEventListener("click", function(e) {
      if (!e.target.closest(".nav-dropdown-wrapper")) {
        wrappers.forEach(function(w) { w.classList.remove("open"); });
      }
    });
  }

  /**
   * 9. Adaptive Navbar Overflow Guard (Long-Script / Translated Languages)
   * Automatically detects if translated nav labels (e.g. Russian, German, Greek,
   * Tamil) overflow the desktop navbar and progressively applies compact /
   * ultra-compact wrapping or switches cleanly to the mobile drawer trigger.
   * Zero change when links fit naturally (e.g. English desktop).
   */
  function initNavbarOverflowGuard() {
    var header = document.getElementById("site-header");
    if (!header) return;
    var headerRow = header.firstElementChild;
    var desktopNav = header.querySelector(".desktop-nav");
    var navPill = header.querySelector(".desktop-nav .nav-pill");
    if (!headerRow || !desktopNav || !navPill) return;

    var rafId = null;

    function isOverflowing() {
      var vw = window.innerWidth || document.documentElement.clientWidth;
      var rowRect = headerRow.getBoundingClientRect();
      var navRect = desktopNav.getBoundingClientRect();
      var pillRect = navPill.getBoundingClientRect();
      if (headerRow.scrollWidth > headerRow.clientWidth + 2) return true;
      if (navPill.scrollWidth > navPill.clientWidth + 2) return true;
      if (navRect.right > vw - 2 || pillRect.right > vw - 2) return true;
      if (navRect.left < 0 || rowRect.right > vw + 2) return true;

      var brandWrap = headerRow.firstElementChild;
      if (brandWrap && brandWrap !== desktopNav) {
        var brandRect = brandWrap.getBoundingClientRect();
        var isRtl = document.documentElement.getAttribute("dir") === "rtl";
        if (!isRtl && brandRect.right > navRect.left - 8) return true;
        if (isRtl && navRect.right > brandRect.left - 8) return true;
      }

      var links = navPill.querySelectorAll(".nav-link, .ieo-btn-primary");
      for (var i = 0; i < links.length; i++) {
        if (links[i].getBoundingClientRect().height > 48) return true;
      }
      return false;
    }

    function evaluate() {
      rafId = null;
      var vw = window.innerWidth || document.documentElement.clientWidth;
      header.classList.remove("nav-compact", "nav-ultra-compact", "nav-force-mobile");

      if (vw <= 1080) return;

      if (!isOverflowing()) return;

      header.classList.add("nav-compact");
      if (!isOverflowing()) return;

      header.classList.remove("nav-compact");
      header.classList.add("nav-ultra-compact");
      if (!isOverflowing()) return;

      header.classList.remove("nav-ultra-compact");
      header.classList.add("nav-force-mobile");
    }

    function scheduleEvaluate() {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(evaluate);
    }

    evaluate();
    window.addEventListener("resize", scheduleEvaluate, { passive: true });
    window.addEventListener("load", scheduleEvaluate, { passive: true });
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(scheduleEvaluate).catch(function() {});
    }

    if (typeof MutationObserver !== "undefined") {
      var textObserver = new MutationObserver(scheduleEvaluate);
      textObserver.observe(headerRow, {
        childList: true,
        subtree: true,
        characterData: true
      });
      var htmlObserver = new MutationObserver(scheduleEvaluate);
      htmlObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["lang", "class", "dir"]
      });
    }
  }

  // Initialize all client subsystems on DOMContentLoaded
  function initApp() {
    initPageTransitions();
    initCurrentNav();
    initHeaderScroll();
    initNavbarDropdowns();
    initNavbarOverflowGuard();
    initMobileDrawer();
    initSearchAutosuggest();
    initQuoteModal();
    initScrollReveals();
    initStatCounters();
    initCopyButtons();
    initGoogleTranslate();
  }

  if (typeof document !== "undefined") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initApp);
    } else {
      initApp();
    }
  }

  global.App = {
    init: initApp,
    initHeaderScroll: initHeaderScroll,
    initMobileDrawer: initMobileDrawer,
    showToast: showToast,
    setButtonState: setButtonState,
    MOTION_TOKENS: MOTION_TOKENS
  };
})(typeof window !== "undefined" ? window : globalThis);
