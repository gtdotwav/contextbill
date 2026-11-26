/* ContextBill — front-end interactions */
(function () {
  "use strict";

  /* today's dateline */
  var el = document.getElementById("today");
  if (el) {
    try {
      var d = new Date();
      var opts = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
      el.textContent = d.toLocaleDateString("en-US", opts).toUpperCase() + " · LEONIDA DESK";
    } catch (e) {}
  }

  /* reveal on scroll */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    reveals.forEach(function (r, i) {
      r.style.transitionDelay = (Math.min(i % 3, 2) * 0.08) + "s";
      io.observe(r);
    });
  } else {
    reveals.forEach(function (r) { r.classList.add("in"); });
  }

  /* active nav on scroll (front page anchors) */
  var navLinks = document.querySelectorAll(".nav a[href^='#']");
  if (navLinks.length && "IntersectionObserver" in window) {
    var map = {};
    navLinks.forEach(function (a) {
      var id = a.getAttribute("href").slice(1);
      var sec = document.getElementById(id);
      if (sec) map[id] = a;
    });
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          navLinks.forEach(function (a) { a.classList.remove("active"); });
          var a = map[en.target.id];
          if (a) a.classList.add("active");
        }
      });
    }, { threshold: 0.4 });
    Object.keys(map).forEach(function (id) { secObs.observe(document.getElementById(id)); });
  }

  /* lightbox for edition galleries */
  var lb = document.querySelector(".lb");
  if (lb) {
    var lbImg = lb.querySelector("img");
    document.querySelectorAll("[data-zoom]").forEach(function (img) {
      img.addEventListener("click", function () {
        lbImg.src = img.getAttribute("src");
        lbImg.alt = img.getAttribute("alt") || "";
        lb.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    });
    function close() { lb.classList.remove("open"); document.body.style.overflow = ""; }
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target.classList.contains("lb__close")) close(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }

  /* subscribe (front-end only; stores locally, no backend) */
  var form = document.getElementById("subForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var input = form.querySelector("input[type=email]");
      var note = document.getElementById("subNote");
      var val = (input.value || "").trim();
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
      if (!ok) { if (note) note.textContent = "Enter a valid email, and Bill will do the rest."; return; }
      try {
        var list = JSON.parse(localStorage.getItem("cb_subs") || "[]");
        if (list.indexOf(val) === -1) list.push(val);
        localStorage.setItem("cb_subs", JSON.stringify(list));
      } catch (e2) {}
      form.reset();
      if (note) note.textContent = "You're on the desk. Context incoming.";
    });
  }
})();
