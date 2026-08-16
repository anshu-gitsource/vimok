/* =====================================================================
   VIMOK FILMS — script.js
   Progressive enhancement only: all content and navigation works
   with JavaScript disabled (anchor links, native video controls).
   ===================================================================== */

(function () {
  "use strict";

  var prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* -------------------------------------------------------------
     Navigation: shrink + backdrop on scroll
  ------------------------------------------------------------- */
  var siteNav = document.getElementById("siteNav");
  var lastScrollCheck = false;

  function updateNavState() {
    var scrolled = window.scrollY > 40;
    if (scrolled !== lastScrollCheck) {
      siteNav.classList.toggle("is-scrolled", scrolled);
      lastScrollCheck = scrolled;
    }
  }

  if (siteNav) {
    updateNavState();
    window.addEventListener("scroll", updateNavState, { passive: true });
  }

  /* -------------------------------------------------------------
     Mobile menu
  ------------------------------------------------------------- */
  var navToggle = document.getElementById("navToggle");
  var mobileMenu = document.getElementById("mobileMenu");

  if (navToggle && mobileMenu) {
    navToggle.addEventListener("click", function () {
      var isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
      mobileMenu.classList.toggle("is-open", !isOpen);
      document.body.style.overflow = isOpen ? "" : "hidden";
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.setAttribute("aria-label", "Open menu");
        mobileMenu.classList.remove("is-open");
        document.body.style.overflow = "";
      });
    });
  }

  /* -------------------------------------------------------------
     Smooth scrolling for in-page anchors (native CSS already
     handles most of this; this adds the offset for the fixed nav)
  ------------------------------------------------------------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (e) {
      var id = link.getAttribute("href");
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var navHeight = siteNav ? siteNav.offsetHeight : 0;
      var top = target.getBoundingClientRect().top + window.scrollY - navHeight;
      window.scrollTo({ top: top, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  });

  /* -------------------------------------------------------------
     Reveal-on-scroll
  ------------------------------------------------------------- */
  var revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !prefersReducedMotion) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry, i) {
          if (entry.isIntersecting) {
            var el = entry.target;
            var delay = (i % 6) * 60;
            setTimeout(function () {
              el.classList.add("is-visible");
            }, delay);
            revealObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    // No IntersectionObserver support, or reduced motion: show everything.
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* -------------------------------------------------------------
     Project detail overlay
  ------------------------------------------------------------- */
  var overlay = document.getElementById("projectOverlay");
  var overlayClose = document.getElementById("overlayClose");
  var overlayTitle = document.getElementById("overlayTitle");
  var overlaySub = document.getElementById("overlaySub");
  var overlayIndex = document.getElementById("overlayIndex");
  var overlayImage = document.getElementById("overlayImage");
  var workTriggers = document.querySelectorAll(".work-trigger");
  var lastFocusedEl = null;

  function openOverlay(item, index) {
    if (!overlay) return;
    lastFocusedEl = document.activeElement;

    var title = item.getAttribute("data-title") || "";
    var year = item.getAttribute("data-year") || "";
    var type = item.getAttribute("data-type") || "";
    var img = item.querySelector("img");

    overlayTitle.textContent = title;
    overlaySub.textContent = type + " — " + year;
    overlayIndex.textContent = index;
    if (img) {
      overlayImage.src = img.getAttribute("src");
      overlayImage.alt = img.getAttribute("alt") || "";
    }

    overlay.classList.add("is-open");
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    overlayClose.focus();
  }

  function closeOverlay() {
    if (!overlay) return;
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  workTriggers.forEach(function (trigger, i) {
    trigger.addEventListener("click", function () {
      var item = trigger.closest(".work-item");
      var index = item.querySelector(".work-index").textContent;
      openOverlay(item, index);
    });
  });

  if (overlayClose) {
    overlayClose.addEventListener("click", closeOverlay);
  }

  if (overlay) {
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeOverlay();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && overlay.classList.contains("is-open")) {
        closeOverlay();
      }
    });
  }

  /* -------------------------------------------------------------
     Showreel play button
  ------------------------------------------------------------- */
  var showreelVideo = document.getElementById("showreelVideo");
  var showreelPlay = document.getElementById("showreelPlay");

  if (showreelVideo && showreelPlay) {
    showreelPlay.addEventListener("click", function () {
      showreelVideo.play();
    });
    showreelVideo.addEventListener("play", function () {
      showreelPlay.classList.add("is-hidden");
    });
    showreelVideo.addEventListener("pause", function () {
      showreelPlay.classList.remove("is-hidden");
    });
  }

  /* -------------------------------------------------------------
     Custom cursor (desktop only — feature-detects fine pointer)
  ------------------------------------------------------------- */
  var cursorDot = document.querySelector(".cursor-dot");
  var supportsFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (cursorDot && supportsFinePointer && !prefersReducedMotion) {
    var cursorX = 0, cursorY = 0;
    var dotX = 0, dotY = 0;

    window.addEventListener("mousemove", function (e) {
      cursorX = e.clientX;
      cursorY = e.clientY;
      cursorDot.classList.add("is-active");
    });

    function animateCursor() {
      dotX += (cursorX - dotX) * 0.18;
      dotY += (cursorY - dotY) * 0.18;
      cursorDot.style.transform = "translate(" + dotX + "px, " + dotY + "px) translate(-50%, -50%)";
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    var hoverTargets = document.querySelectorAll("a, button, .work-trigger");
    hoverTargets.forEach(function (el) {
      el.addEventListener("mouseenter", function () { cursorDot.classList.add("is-hover"); });
      el.addEventListener("mouseleave", function () { cursorDot.classList.remove("is-hover"); });
    });

    document.addEventListener("mouseleave", function () {
      cursorDot.classList.remove("is-active");
    });
  } else if (cursorDot) {
    cursorDot.style.display = "none";
  }

  /* -------------------------------------------------------------
     Hero video: pause gracefully if source is missing
  ------------------------------------------------------------- */
  var heroVideo = document.querySelector(".hero-video");
  if (heroVideo) {
    heroVideo.addEventListener("error", function () {
      heroVideo.style.display = "none";
    });
  }

})();
