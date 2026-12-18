/* ==========================================================================
   Sticky Side TOC & Active Section Scrollspy (Wide Desktop Single-Column)
   ========================================================================== */
(function () {
  var tocDetails = document.querySelector('.post-single details.toc');
  if (!tocDetails) return;

  function syncTocOpenState() {
    var inSplit = document.body.classList.contains('paper-split-open');
    if (window.innerWidth >= 1320 && !inSplit) {
      tocDetails.open = true;
    }
  }

  syncTocOpenState();
  window.addEventListener('resize', syncTocOpenState);

  var tocLinks = Array.prototype.slice.call(
    document.querySelectorAll('.post-single .toc .inner a[href^="#"]')
  );
  if (!tocLinks.length || !('IntersectionObserver' in window)) return;

  var headingToLink = new Map();
  tocLinks.forEach(function (link) {
    var id = decodeURIComponent(link.getAttribute('href').slice(1));
    var heading = document.getElementById(id);
    if (heading) headingToLink.set(heading, link);
  });

  function setActive(activeLink) {
    tocLinks.forEach(function (l) {
      l.classList.toggle('toc-active', l === activeLink);
    });
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var matched = headingToLink.get(entry.target);
          if (matched) setActive(matched);
        }
      });
    },
    { rootMargin: '-12% 0px -72% 0px', threshold: 0 }
  );

  headingToLink.forEach(function (_link, heading) {
    observer.observe(heading);
  });
})();
