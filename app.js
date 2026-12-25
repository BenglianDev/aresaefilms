// Aresa E Films — progressive enhancement only.
// The site is fully readable without JavaScript. Reveal animations are an
// enhancement and must never leave content hidden.
(function () {
  document.documentElement.classList.add("js");

  var reveals = document.querySelectorAll(".reveal");
  var prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  function showAll() {
    reveals.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  if (prefersReduced || !("IntersectionObserver" in window)) {
    showAll();
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
  );

  reveals.forEach(function (el) {
    observer.observe(el);
  });

  // Safety net: never leave content hidden, even if the observer misbehaves.
  setTimeout(showAll, 1200);
})();