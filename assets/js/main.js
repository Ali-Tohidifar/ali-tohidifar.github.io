(function () {
  var root = document.documentElement;

  // Theme toggle (preference is a per-visitor convenience; page works without storage)
  document.getElementById("theme-btn").addEventListener("click", function () {
    var dark = root.getAttribute("data-theme") === "dark";
    var next = dark ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // Mobile menu
  var menu = document.getElementById("menu");
  var menuBtn = document.getElementById("menu-btn");
  menuBtn.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  menu.addEventListener("click", function (e) {
    if (e.target.tagName === "A") { menu.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
  });

  // Publication filters
  var filters = document.querySelectorAll(".filters button");
  var pubs = document.querySelectorAll(".pub");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var f = btn.getAttribute("data-filter");
      filters.forEach(function (b) { b.setAttribute("aria-pressed", b === btn); });
      pubs.forEach(function (p) {
        p.hidden = !(f === "all" || p.getAttribute("data-type") === f || (f === "first" && p.hasAttribute("data-first")));
      });
    });
  });


  // Figure lightbox
  var box = document.getElementById("lightbox");
  if (box && box.showModal) {
    var boxImg = box.querySelector("img"), boxCap = box.querySelector("p");
    document.querySelectorAll(".paper figure img").forEach(function (img) {
      img.tabIndex = 0;
      function open() {
        boxImg.src = img.currentSrc || img.src; boxImg.alt = img.alt;
        var cap = img.parentNode.querySelector("figcaption");
        boxCap.textContent = cap ? cap.textContent : "";
        box.showModal();
      }
      img.addEventListener("click", open);
      img.addEventListener("keydown", function (e) { if (e.key === "Enter") open(); });
    });
    box.addEventListener("click", function (e) { if (e.target === box || e.target.id === "lightbox-close") box.close(); });
  }

  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("in"); });
    return;
  }

  // Reveal on scroll
  var revealObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); revealObs.unobserve(en.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach(function (el) { revealObs.observe(el); });

  // Active nav link
  var links = {};
  menu.querySelectorAll("a").forEach(function (a) { links[a.getAttribute("href").slice(1)] = a; });
  var navObs = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      Object.keys(links).forEach(function (k) { links[k].classList.toggle("active", k === en.target.id); });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  document.querySelectorAll("main section[id]").forEach(function (s) { if (links[s.id]) navObs.observe(s); });
})();
