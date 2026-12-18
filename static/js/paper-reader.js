/* ==========================================================================
   Paper Reader Engine: Lazy PDF.js + Two-Way Cross-Linking (Note <-> Paper)
   ========================================================================== */

const workspace = document.getElementById('paper-workspace');

if (workspace && workspace.dataset.hasPaper === 'true') {
  const splitToggleBtn = document.getElementById('paper-split-toggle');
  const notePane = document.getElementById('paper-note-pane');
  const splitter = document.getElementById('paper-splitter');
  const readerPane = document.getElementById('paper-reader-pane');
  const pagesContainer = document.getElementById('pdf-pages-container');
  const statusEl = document.getElementById('pdf-status');
  const backlinksBar = document.getElementById('pdf-backlinks-bar');

  const prevBtn = document.getElementById('pdf-prev-btn');
  const nextBtn = document.getElementById('pdf-next-btn');
  const pageInput = document.getElementById('pdf-page-input');
  const pageCountEl = document.getElementById('pdf-page-count');
  const zoomOutBtn = document.getElementById('pdf-zoom-out');
  const zoomInBtn = document.getElementById('pdf-zoom-in');
  const zoomFitBtn = document.getElementById('pdf-zoom-fit');
  const zoomLabel = document.getElementById('pdf-zoom-label');
  const localBtn = document.getElementById('pdf-local-btn');
  const localInput = document.getElementById('pdf-local-input');
  const closeBtn = document.getElementById('paper-close-btn');
  const miniExitBtn = document.getElementById('paper-mini-exit');
  const bibtexBtn = document.getElementById('paper-bibtex-btn');
  const searchInput = document.getElementById('pdf-search-input');
  const searchPrevBtn = document.getElementById('pdf-search-prev');
  const searchNextBtn = document.getElementById('pdf-search-next');
  const searchStatusEl = document.getElementById('pdf-search-status');

  const pdfUrl = workspace.dataset.pdfUrl || '';
  const pdfjsBase = workspace.dataset.pdfjsBase || '/pdfjs/';

  let pdfjsLib = null;
  let pdfDoc = null;
  let currentPdfSource = pdfUrl;
  let isOpen = false;
  let isLoadingPdf = false;
  let zoomMode = 'fit'; // 'fit' | number
  let currentScale = 1.0;
  let currentPage = 1;
  let activeHitQuery = '';
  let activeHitPage = 0;

  /** @type {Map<number, string>} */
  const pageTextCache = new Map();
  let searchQuery = '';
  let searchMatches = []; // array of page numbers
  let searchMatchIdx = -1;

  /** @type {Map<number, { sheet: HTMLElement, renderedScale: number, rendering: boolean }>} */
  const pageStates = new Map();
  let pageObserver = null;

  /** @type {Map<number, Array<{ id: string, label: string, heading: string, page: number, query: string }>>} */
  const refsByPage = new Map();

  /* ------------------------------------------------------------------------
     1. Parse #pN links in note content and build reverse index
     ------------------------------------------------------------------------ */
  function findNearestHeading(el) {
    let cur = el.closest('p, li, blockquote, div, td, th') || el;
    while (cur && cur !== notePane) {
      let prev = cur.previousElementSibling;
      while (prev) {
        if (/^H[1-6]$/.test(prev.tagName)) {
          return prev.textContent.replace(/#\s*$/, '').trim();
        }
        prev = prev.previousElementSibling;
      }
      cur = cur.parentElement;
    }
    return '';
  }

  function initNoteCitations() {
    const links = document.querySelectorAll('.post-content a[href^="#p"]');
    let counter = 0;

    links.forEach((link) => {
      const href = link.getAttribute('href') || '';
      const match = href.match(/^#p(\d+)$/i);
      if (!match) return;

      const pageNum = parseInt(match[1], 10);
      if (!Number.isFinite(pageNum) || pageNum < 1) return;

      counter += 1;
      const refId = `paper-ref-${counter}`;
      const query = (link.getAttribute('title') || '').trim();
      const label = (link.textContent || `p.${pageNum}`).trim();
      const heading = findNearestHeading(link);

      link.id = refId;
      link.setAttribute('href', `#${refId}`);
      link.classList.add('paper-ref');
      link.dataset.paperPage = String(pageNum);
      if (query) {
        link.dataset.paperQuery = query;
      }
      link.dataset.tooltip = query
        ? `p.${pageNum} · "${query}"`
        : `Jump to page ${pageNum}`;
      link.removeAttribute('title');
      link.setAttribute(
        'aria-label',
        query
          ? `Jump to page ${pageNum} and highlight "${query}"`
          : `Jump to page ${pageNum}`
      );

      const bq = link.closest('blockquote');
      if (bq) {
        bq.classList.add('paper-quote');
      }

      if (!refsByPage.has(pageNum)) {
        refsByPage.set(pageNum, []);
      }
      refsByPage.get(pageNum).push({
        id: refId,
        label,
        heading,
        page: pageNum,
        query,
      });

      link.addEventListener(
        'click',
        (e) => {
          e.preventDefault();
          e.stopPropagation();
          e.stopImmediatePropagation();
          openAndJump(pageNum, query);
        },
        true
      );
    });
  }

  /* ------------------------------------------------------------------------
     2. Reverse Navigation Bar (Paper -> Note)
     ------------------------------------------------------------------------ */
  function updateBacklinksBar(pageNum) {
    if (!backlinksBar) return;
    const refs = refsByPage.get(pageNum) || [];
    if (!refs.length) {
      backlinksBar.hidden = true;
      backlinksBar.innerHTML = '';
      return;
    }

    backlinksBar.hidden = false;
    backlinksBar.innerHTML = '';

    const titleSpan = document.createElement('span');
    titleSpan.className = 'paper-backlinks-title';
    titleSpan.textContent = `Notes on p.${pageNum} (${refs.length}):`;
    backlinksBar.appendChild(titleSpan);

    refs.forEach((ref) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'paper-backlink-chip';
      btn.textContent = ref.heading ? `${ref.heading} · ${ref.label}` : ref.label;
      btn.addEventListener('click', () => {
        jumpBackToNote(ref.id);
      });
      backlinksBar.appendChild(btn);
    });
  }

  function jumpBackToNote(refId) {
    const target = document.getElementById(refId);
    if (!target) return;

    // On mobile, close full-screen PDF overlay so user sees the note
    if (window.innerWidth <= 960 && isOpen) {
      setSplitOpen(false);
    }

    const block = target.closest('p, li, blockquote') || target;
    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
    block.classList.remove('paper-ref-flash');
    void block.offsetWidth;
    block.classList.add('paper-ref-flash');
  }

  /* ------------------------------------------------------------------------
     3. Split-View Open / Close & Draggable Splitter
     ------------------------------------------------------------------------ */
  function setSplitOpen(open) {
    isOpen = open;
    document.body.classList.toggle('paper-split-open', open);
    if (readerPane) readerPane.hidden = !open;
    if (splitter) splitter.hidden = !open;
    if (splitToggleBtn) {
      splitToggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      splitToggleBtn.textContent = open
        ? '[Close Paper Split-View]'
        : '[Open Paper Split-View]';
    }
  }

  async function openAndJump(pageNum, query = '') {
    if (!isOpen) {
      setSplitOpen(true);
    }
    if (!pdfDoc && currentPdfSource) {
      await loadPdf(currentPdfSource);
    }
    if (pdfDoc && pageNum) {
      await goToPage(pageNum, query);
    }
  }

  if (splitToggleBtn) {
    splitToggleBtn.addEventListener('click', async () => {
      if (isOpen) {
        setSplitOpen(false);
      } else {
        setSplitOpen(true);
        if (!pdfDoc && currentPdfSource) {
          await loadPdf(currentPdfSource);
        } else if (pdfDoc && zoomMode === 'fit') {
          await relayoutPages();
        }
      }
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => setSplitOpen(false));
  }
  if (miniExitBtn) {
    miniExitBtn.addEventListener('click', () => setSplitOpen(false));
  }

  /* ------------------------------------------------------------------------
     3b. BibTeX Copy Button
     ------------------------------------------------------------------------ */
  if (bibtexBtn) {
    bibtexBtn.addEventListener('click', async () => {
      const bib = bibtexBtn.dataset.bibtex || '';
      if (!bib) return;
      let copied = false;
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(bib);
          copied = true;
        }
      } catch (_err) {}

      if (!copied) {
        const ta = document.createElement('textarea');
        ta.value = bib;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try {
          copied = document.execCommand('copy');
        } catch (_e) {}
        ta.remove();
      }

      if (copied) {
        const prev = bibtexBtn.textContent;
        bibtexBtn.textContent = '[Copied BibTeX ✓]';
        setTimeout(() => {
          bibtexBtn.textContent = prev || '[BibTeX]';
        }, 1800);
      }
    });
  }

  if (splitter) {
    let dragging = false;

    splitter.addEventListener('pointerdown', (e) => {
      dragging = true;
      splitter.classList.add('is-dragging');
      splitter.setPointerCapture(e.pointerId);
      document.body.style.userSelect = 'none';
    });

    splitter.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const rect = workspace.getBoundingClientRect();
      const pct = ((e.clientX - rect.left) / rect.width) * 100;
      const clamped = Math.max(28, Math.min(72, pct));
      workspace.style.setProperty('--paper-split-left', `${clamped.toFixed(2)}%`);
    });

    const endDrag = async () => {
      if (!dragging) return;
      dragging = false;
      splitter.classList.remove('is-dragging');
      document.body.style.userSelect = '';
      if (pdfDoc && zoomMode === 'fit') {
        await relayoutPages();
      }
    };

    splitter.addEventListener('pointerup', endDrag);
    splitter.addEventListener('pointercancel', endDrag);
  }

  /* ------------------------------------------------------------------------
     4. PDF.js Lazy Loading, Page Rendering & TextLayer Highlighting
     ------------------------------------------------------------------------ */
  async function ensurePdfJs() {
    if (pdfjsLib) return pdfjsLib;
    const mod = await import(`${pdfjsBase}pdf.min.mjs`);
    mod.GlobalWorkerOptions.workerSrc = `${pdfjsBase}pdf.worker.min.mjs`;
    pdfjsLib = mod;
    return pdfjsLib;
  }

  function showStatus(msg) {
    if (!statusEl) return;
    statusEl.hidden = false;
    statusEl.textContent = msg;
  }

  function hideStatus() {
    if (statusEl) statusEl.hidden = true;
  }

  async function computeFitScale(page) {
    const baseVp = page.getViewport({ scale: 1 });
    const availWidth = Math.max(280, (pagesContainer?.clientWidth || 520) - 36);
    return Math.max(0.5, Math.min(2.25, availWidth / baseVp.width));
  }

  async function buildPagePlaceholders() {
    if (!pdfDoc || !pagesContainer) return;

    if (pageObserver) {
      pageObserver.disconnect();
      pageObserver = null;
    }
    pageStates.clear();
    pagesContainer.innerHTML = '';
    if (statusEl) pagesContainer.appendChild(statusEl);
    hideStatus();

    const firstPage = await pdfDoc.getPage(1);
    currentScale =
      zoomMode === 'fit' ? await computeFitScale(firstPage) : zoomMode;
    if (zoomLabel) {
      zoomLabel.textContent =
        zoomMode === 'fit' ? 'Fit' : `${Math.round(currentScale * 100)}%`;
    }

    for (let p = 1; p <= pdfDoc.numPages; p++) {
      const page = p === 1 ? firstPage : await pdfDoc.getPage(p);
      const vp = page.getViewport({ scale: currentScale });

      const sheet = document.createElement('div');
      sheet.className = 'pdf-page-sheet';
      sheet.dataset.page = String(p);
      sheet.style.width = `${Math.floor(vp.width)}px`;
      sheet.style.height = `${Math.floor(vp.height)}px`;

      const badge = document.createElement('span');
      badge.className = 'pdf-page-badge';
      badge.textContent = `${p}`;
      sheet.appendChild(badge);

      pagesContainer.appendChild(sheet);
      pageStates.set(p, { sheet, renderedScale: 0, rendering: false });
    }

    pageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const p = parseInt(entry.target.dataset.page || '0', 10);
            if (p >= 1) renderPage(p);
          }
        });
      },
      { root: pagesContainer, rootMargin: '240px 0px' }
    );

    pageStates.forEach((st) => pageObserver.observe(st.sheet));
    updateBacklinksBar(currentPage);
  }

  async function renderPage(pageNum) {
    const state = pageStates.get(pageNum);
    if (!state || !pdfDoc) return;
    if (state.rendering || state.renderedScale === currentScale) return;

    state.rendering = true;
    try {
      const page = await pdfDoc.getPage(pageNum);
      const viewport = page.getViewport({ scale: currentScale });
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      const sheet = state.sheet;
      sheet.style.width = `${Math.floor(viewport.width)}px`;
      sheet.style.height = `${Math.floor(viewport.height)}px`;

      // Clear previous canvas / textLayer while keeping page badge
      Array.from(sheet.children).forEach((child) => {
        if (!child.classList.contains('pdf-page-badge')) {
          child.remove();
        }
      });

      const canvas = document.createElement('canvas');
      canvas.width = Math.floor(viewport.width * dpr);
      canvas.height = Math.floor(viewport.height * dpr);
      canvas.style.width = `${Math.floor(viewport.width)}px`;
      canvas.style.height = `${Math.floor(viewport.height)}px`;

      const ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      sheet.prepend(canvas);

      await page.render({ canvasContext: ctx, viewport }).promise;

      const textLayerDiv = document.createElement('div');
      textLayerDiv.className = 'textLayer';
      textLayerDiv.style.setProperty('--scale-factor', String(viewport.scale));
      sheet.appendChild(textLayerDiv);

      const textLayer = new pdfjsLib.TextLayer({
        textContentSource: page.streamTextContent(),
        container: textLayerDiv,
        viewport,
      });
      await textLayer.render();

      state.renderedScale = currentScale;

      if (activeHitPage === pageNum && activeHitQuery) {
        applyHighlightOnPage(pageNum, activeHitQuery);
      }
    } finally {
      state.rendering = false;
    }
  }

  function clearAllHighlights() {
    if (!pagesContainer) return;
    pagesContainer
      .querySelectorAll('.textLayer span.pdf-hit')
      .forEach((el) => el.classList.remove('pdf-hit'));
  }

  function normalizeWithMap(raw) {
    return raw.replace(/\s+/g, ' ').trim();
  }

  function applyHighlightOnPage(pageNum, query) {
    clearAllHighlights();
    if (!query) return null;

    const state = pageStates.get(pageNum);
    if (!state) return null;

    const spans = Array.from(state.sheet.querySelectorAll('.textLayer span'));
    if (!spans.length) return null;

    const segments = [];
    let combined = '';
    for (const span of spans) {
      const text = (span.textContent || '').replace(/\s+/g, ' ');
      if (!text.trim()) continue;
      if (combined.length > 0 && !combined.endsWith(' ') && !text.startsWith(' ')) {
        combined += ' ';
      }
      const start = combined.length;
      combined += text;
      const end = combined.length;
      segments.push({ span, start, end });
    }

    const needle = normalizeWithMap(query).toLowerCase();
    const haystack = combined.toLowerCase();
    const idx = haystack.indexOf(needle);
    if (idx === -1) return null;

    const matchEnd = idx + needle.length;
    let firstSpan = null;
    for (const seg of segments) {
      if (seg.end > idx && seg.start < matchEnd) {
        seg.span.classList.add('pdf-hit');
        if (!firstSpan) firstSpan = seg.span;
      }
    }
    return firstSpan;
  }

  async function goToPage(pageNum, query = '') {
    if (!pdfDoc || !pagesContainer) return;
    const clamped = Math.max(1, Math.min(pdfDoc.numPages, pageNum));
    currentPage = clamped;
    if (pageInput) pageInput.value = String(clamped);
    updateBacklinksBar(clamped);

    const state = pageStates.get(clamped);
    if (!state) return;

    activeHitPage = query ? clamped : 0;
    activeHitQuery = query || '';

    state.sheet.scrollIntoView({ behavior: 'auto', block: 'start' });
    await renderPage(clamped);

    if (query) {
      const hitSpan = applyHighlightOnPage(clamped, query);
      if (hitSpan) {
        hitSpan.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    } else {
      clearAllHighlights();
    }
  }

  async function relayoutPages() {
    if (!pdfDoc) return;
    const savedPage = currentPage;
    await buildPagePlaceholders();
    await goToPage(savedPage, activeHitPage === savedPage ? activeHitQuery : '');
  }

  async function loadPdf(source) {
    if (isLoadingPdf) return;
    isLoadingPdf = true;
    showStatus('Loading paper PDF...');

    try {
      const lib = await ensurePdfJs();
      const loadingTask = lib.getDocument({
        url: source,
        standardFontDataUrl: `${pdfjsBase}standard_fonts/`,
      });
      pdfDoc = await loadingTask.promise;
      if (pageCountEl) pageCountEl.textContent = String(pdfDoc.numPages);
      if (pageInput) pageInput.max = String(pdfDoc.numPages);
      pageTextCache.clear();
      searchMatches = [];
      searchMatchIdx = -1;
      if (searchStatusEl) searchStatusEl.textContent = '';
      currentPage = 1;
      await buildPagePlaceholders();
      await renderPage(1);
    } catch (err) {
      console.error('Failed to load PDF:', err);
      showStatus(
        'Could not load the PDF automatically. You can click "Local PDF" above or drop a PDF file here to view it locally.'
      );
    } finally {
      isLoadingPdf = false;
    }
  }

  /* ------------------------------------------------------------------------
     5. Toolbar Controls, Scroll Sync & Local PDF Drop
     ------------------------------------------------------------------------ */
  if (prevBtn) {
    prevBtn.addEventListener('click', () => goToPage(currentPage - 1));
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => goToPage(currentPage + 1));
  }
  if (pageInput) {
    pageInput.addEventListener('change', () => {
      const val = parseInt(pageInput.value, 10);
      if (Number.isFinite(val)) goToPage(val);
    });
  }
  if (zoomInBtn) {
    zoomInBtn.addEventListener('click', async () => {
      zoomMode = Math.min(2.25, Number((currentScale + 0.2).toFixed(2)));
      await relayoutPages();
    });
  }
  if (zoomOutBtn) {
    zoomOutBtn.addEventListener('click', async () => {
      zoomMode = Math.max(0.6, Number((currentScale - 0.2).toFixed(2)));
      await relayoutPages();
    });
  }
  if (zoomFitBtn) {
    zoomFitBtn.addEventListener('click', async () => {
      zoomMode = 'fit';
      await relayoutPages();
    });
  }

  if (localBtn && localInput) {
    localBtn.addEventListener('click', () => localInput.click());
    localInput.addEventListener('change', async () => {
      const file = localInput.files && localInput.files[0];
      if (!file) return;
      currentPdfSource = URL.createObjectURL(file);
      await loadPdf(currentPdfSource);
    });
  }

  if (readerPane) {
    readerPane.addEventListener('dragover', (e) => {
      e.preventDefault();
      readerPane.classList.add('is-drop-target');
    });
    readerPane.addEventListener('dragleave', () => {
      readerPane.classList.remove('is-drop-target');
    });
    readerPane.addEventListener('drop', async (e) => {
      e.preventDefault();
      readerPane.classList.remove('is-drop-target');
      const file = e.dataTransfer?.files?.[0];
      if (file && file.type === 'application/pdf') {
        currentPdfSource = URL.createObjectURL(file);
        await loadPdf(currentPdfSource);
      }
    });
  }

  if (pagesContainer) {
    let scrollTick = false;
    pagesContainer.addEventListener('scroll', () => {
      if (scrollTick || !pdfDoc) return;
      scrollTick = true;
      requestAnimationFrame(() => {
        scrollTick = false;
        const containerTop = pagesContainer.getBoundingClientRect().top;
        let bestPage = currentPage;
        let bestDist = Infinity;

        pageStates.forEach((st, p) => {
          const rect = st.sheet.getBoundingClientRect();
          const dist = Math.abs(rect.top - containerTop - 16);
          if (dist < bestDist) {
            bestDist = dist;
            bestPage = p;
          }
        });

        if (bestPage !== currentPage) {
          currentPage = bestPage;
          if (pageInput) pageInput.value = String(bestPage);
          updateBacklinksBar(bestPage);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Cross-Page PDF Search, Keyboard Shortcuts & URL Deep-Linking
     ------------------------------------------------------------------------ */
  async function getNormalizedPageText(pageNum) {
    if (pageTextCache.has(pageNum)) return pageTextCache.get(pageNum);
    if (!pdfDoc) return '';
    const page = await pdfDoc.getPage(pageNum);
    const tc = await page.getTextContent();
    const text = tc.items
      .map((item) => item.str || '')
      .join(' ')
      .replace(/\s+/g, ' ')
      .toLowerCase();
    pageTextCache.set(pageNum, text);
    return text;
  }

  async function runPdfSearch(direction = 1) {
    if (!pdfDoc || !searchInput) return;
    const q = searchInput.value.trim();
    if (!q) {
      searchQuery = '';
      searchMatches = [];
      searchMatchIdx = -1;
      if (searchStatusEl) searchStatusEl.textContent = '';
      clearAllHighlights();
      return;
    }

    const lowerQ = q.toLowerCase();
    if (lowerQ !== searchQuery) {
      searchQuery = lowerQ;
      searchMatches = [];
      searchMatchIdx = -1;
      if (searchStatusEl) searchStatusEl.textContent = '...';
      for (let p = 1; p <= pdfDoc.numPages; p++) {
        const text = await getNormalizedPageText(p);
        if (text.includes(lowerQ)) {
          searchMatches.push(p);
        }
      }
    }

    if (!searchMatches.length) {
      if (searchStatusEl) searchStatusEl.textContent = '0 hits';
      clearAllHighlights();
      return;
    }

    if (searchMatchIdx === -1) {
      searchMatchIdx = direction >= 0 ? 0 : searchMatches.length - 1;
    } else {
      searchMatchIdx =
        (searchMatchIdx + direction + searchMatches.length) %
        searchMatches.length;
    }

    if (searchStatusEl) {
      searchStatusEl.textContent = `${searchMatchIdx + 1}/${searchMatches.length}`;
    }
    await goToPage(searchMatches[searchMatchIdx], q);
  }

  if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        runPdfSearch(e.shiftKey ? -1 : 1);
      }
    });
  }
  if (searchNextBtn) {
    searchNextBtn.addEventListener('click', () => runPdfSearch(1));
  }
  if (searchPrevBtn) {
    searchPrevBtn.addEventListener('click', () => runPdfSearch(-1));
  }

  document.addEventListener('keydown', (e) => {
    if (!isOpen) return;
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA') {
      if (e.key === 'Escape') {
        document.activeElement.blur();
      }
      return;
    }
    if (e.key === 'Escape') {
      setSplitOpen(false);
    } else if (e.key === 'ArrowLeft' || e.key === '[') {
      e.preventDefault();
      goToPage(currentPage - 1);
    } else if (e.key === 'ArrowRight' || e.key === ']') {
      e.preventDefault();
      goToPage(currentPage + 1);
    }
  });

  initNoteCitations();

  // URL Deep-Linking: ?split=1&p=4&q=...
  const params = new URLSearchParams(window.location.search);
  const splitParam = params.get('split');
  const pageParam = parseInt(params.get('p') || '', 10);
  const queryParam = params.get('q') || '';
  if (splitParam === '1' || (Number.isFinite(pageParam) && pageParam >= 1)) {
    openAndJump(Number.isFinite(pageParam) && pageParam >= 1 ? pageParam : 1, queryParam);
  }
}
