/* NexBiome static website — minimal, cookie-free JavaScript */
(function () {
  "use strict";

  /* ---------------- Obfuscated e-mail addresses ---------------- */
  var CONTACT_EMAIL = window.atob("Y29udGFjdEBuZXhiaW9tZS5jb20=");
  Array.prototype.forEach.call(
    document.querySelectorAll("[data-eu][data-ed]"),
    function (el) {
      var email = "";
      try {
        email =
          window.atob(el.getAttribute("data-eu")) +
          "@" +
          window.atob(el.getAttribute("data-ed"));
      } catch (e) {
        return;
      }
      if (!email) return;
      if (el.tagName === "A") el.setAttribute("href", "mailto:" + email);
      el.textContent = email;
    }
  );

  var header = document.querySelector(".site-header");
  var nav = document.getElementById("site-nav");
  var navToggle = document.querySelector(".nav-toggle");
  var dropdownToggles = Array.prototype.slice.call(
    document.querySelectorAll(".dropdown-toggle")
  );
  var scrollTopButton = document.querySelector(".scroll-top");

  /* ---------------- Mobile navigation ---------------- */
  function closeNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("nav-open");
  }

  function openNav() {
    if (!nav || !navToggle) return;
    nav.classList.add("open");
    navToggle.setAttribute("aria-expanded", "true");
    navToggle.setAttribute("aria-label", "Close menu");
    document.body.classList.add("nav-open");
  }

  if (nav && navToggle) {
    navToggle.addEventListener("click", function () {
      if (nav.classList.contains("open")) {
        closeNav();
      } else {
        openNav();
      }
    });

    nav.addEventListener("click", function (event) {
      var link = event.target.closest("a");
      if (!link) return;
      closeNav();
      dropdownToggles.forEach(function (button) {
        button.setAttribute("aria-expanded", "false");
        if (button.parentElement) button.parentElement.classList.remove("open");
      });
    });
  }

  /* ---------------- About dropdown ---------------- */
  function closeDropdowns(except) {
    dropdownToggles.forEach(function (button) {
      if (button === except) return;
      button.setAttribute("aria-expanded", "false");
      if (button.parentElement) button.parentElement.classList.remove("open");
    });
  }

  dropdownToggles.forEach(function (button) {
    button.addEventListener("click", function (event) {
      event.stopPropagation();
      var isOpen = button.getAttribute("aria-expanded") === "true";
      closeDropdowns(button);
      button.setAttribute("aria-expanded", isOpen ? "false" : "true");
      if (button.parentElement) {
        button.parentElement.classList.toggle("open", !isOpen);
      }
    });
  });

  document.addEventListener("click", function (event) {
    if (!event.target.closest(".has-dropdown")) {
      closeDropdowns();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    closeDropdowns();
    closeNav();
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 991) {
      closeNav();
      closeDropdowns();
    }
  });

  /* ---------------- Header shadow + scroll-to-top ---------------- */
  function onScroll() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (header) header.classList.toggle("scrolled", y > 8);
    if (scrollTopButton) scrollTopButton.classList.toggle("visible", y > 300);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (scrollTopButton) {
    scrollTopButton.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------------- Scroll spy on the home page ---------------- */
  var spySections = Array.prototype.slice.call(
    document.querySelectorAll("[data-nav-spy]")
  );
  if (spySections.length && "IntersectionObserver" in window) {
    var navLinks = Array.prototype.slice.call(
      document.querySelectorAll(".nav-list > li > a")
    );
    var aboutToggle = document.querySelector(".nav-list .dropdown-toggle");

    function setActive(id) {
      navLinks.forEach(function (link) {
        var target = link.getAttribute("data-section") || link.getAttribute("href");
        if (!target) return;
        if (target.charAt(0) === "#") target = target.slice(1);
        link.classList.toggle("active", target === id);
      });
      if (aboutToggle) {
        aboutToggle.classList.toggle(
          "active",
          id === "skills" || id === "values" || id === "faith"
        );
      }
    }

    var visible = {};
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          visible[entry.target.id] = entry.isIntersecting;
        });
        var current = null;
        spySections.forEach(function (section) {
          if (visible[section.id]) current = section.id;
        });
        if (current) setActive(current);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    spySections.forEach(function (section) {
      observer.observe(section);
    });
  }

  /* ---------------- Legal notice language switch ---------------- */
  var langButtons = Array.prototype.slice.call(
    document.querySelectorAll("[data-lang-btn]")
  );
  if (langButtons.length) {
    langButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        var lang = button.getAttribute("data-lang-btn");
        langButtons.forEach(function (other) {
          var isActive = other === button;
          other.classList.toggle("active", isActive);
          other.setAttribute("aria-pressed", isActive ? "true" : "false");
        });
        document.querySelectorAll("[data-lang-panel]").forEach(function (panel) {
          panel.hidden = panel.getAttribute("data-lang-panel") !== lang;
        });
      });
    });
  }

  /* ---------------- Interactive OpenStreetMap (Leaflet) ---------------- */
  var mapElement = document.getElementById("osm-map");
  if (mapElement && window.L) {
    var nexbiomeCoords = [45.7591487, 3.1300515];
    var osmMap = window.L.map(mapElement, {
      center: nexbiomeCoords,
      zoom: 16,
      minZoom: 3,
      maxZoom: 19,
      scrollWheelZoom: true,
      attributionControl: true,
    });
    window.L
      .tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
      })
      .addTo(osmMap);
    var pinIcon = window.L.divIcon({
      className: "map-pin-icon",
      html: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 22s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12zm0-9.2a2.8 2.8 0 1 1 0-5.6 2.8 2.8 0 0 1 0 5.6z"/></svg>',
      iconSize: [40, 40],
      iconAnchor: [20, 40],
      popupAnchor: [0, -36],
    });
    window.L
      .marker(nexbiomeCoords, {
        icon: pinIcon,
        title: "NexBiome Therapeutics",
        alt: "NexBiome Therapeutics — 22 Allée Alan Turing, 63000 Clermont-Ferrand",
      })
      .addTo(osmMap)
      .bindPopup(
        "<strong>NexBiome Therapeutics</strong><br>22 Allée Alan Turing<br>63000 Clermont-Ferrand"
      );
  }

  /* ---------------- Contact form (mailto, no backend) ---------------- */
  var contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }

      var data = new FormData(contactForm);
      var name = String(data.get("name") || "").trim();
      var firstname = String(data.get("firstname") || "").trim();
      var email = String(data.get("email") || "").trim();
      var subject = String(data.get("subject") || "").trim();
      var message = String(data.get("message") || "").trim();

      var mailSubject = "[Website] " + subject;
      var mailBody = [
        "Name: " + name,
        "Firstname: " + firstname,
        "E-mail: " + email,
        "",
        message,
      ].join("\r\n");

      var status = document.getElementById("form-status");
      if (status) {
        status.textContent =
          "Opening your email client… If nothing happens, please write to " +
          CONTACT_EMAIL +
          ".";
      }

      window.location.href =
        "mailto:" +
        CONTACT_EMAIL +
        "?subject=" +
        encodeURIComponent(mailSubject) +
        "&body=" +
        encodeURIComponent(mailBody);
    });
  }
})();
