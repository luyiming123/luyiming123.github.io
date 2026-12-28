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

  // A long preprint can have several screens of contents. Follow the section
  // the reader is in, including jumps directly to an equation or a table.
  if (tocDetails.closest('.preprint') && headingToLink.size) {
    var headings = Array.from(headingToLink.keys());
    var activeIndex = -1;
    var queued = false;

    function followPreprint() {
      queued = false;
      if (!tocDetails.open || window.innerWidth < 1320) return;
      var lo = 0;
      var hi = headings.length;
      var line = Math.min(window.innerHeight / 4, 200);
      while (lo < hi) {
        var mid = (lo + hi) >> 1;
        if (headings[mid].getBoundingClientRect().top <= line) lo = mid + 1;
        else hi = mid;
      }
      var i = Math.max(0, lo - 1);
      if (i === activeIndex) return;
      activeIndex = i;
      var link = headingToLink.get(headings[i]);
      setActive(link);
      if (tocDetails.matches(':hover, :focus-within')) return;
      var item = link.getBoundingClientRect();
      var box = tocDetails.getBoundingClientRect();
      if (item.top < box.top + 15 || item.bottom > box.bottom - 15) {
        tocDetails.scrollTop += item.top - box.top - box.height / 3;
      }
    }

    function scheduleFollow() {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(followPreprint);
    }

    window.addEventListener('scroll', scheduleFollow, {passive: true});
    window.addEventListener('resize', scheduleFollow);
    tocDetails.addEventListener('toggle', scheduleFollow);
    scheduleFollow();
    return;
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
