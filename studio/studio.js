/* ==========================================================================
   Paper Studio Frontend Logic
   ========================================================================== */

const postSelect = document.getElementById('post-select');
const btnNewArxiv = document.getElementById('btn-new-arxiv');
const btnNewNote = document.getElementById('btn-new-note');
const tabWrite = document.getElementById('tab-write');
const tabPreview = document.getElementById('tab-preview');
const saveStatusEl = document.getElementById('save-status');
const btnSave = document.getElementById('btn-save');
const btnPublish = document.getElementById('btn-publish');

const writePanel = document.getElementById('write-panel');
const previewPanel = document.getElementById('preview-panel');
const previewContent = document.getElementById('preview-content');
const mdEditor = document.getElementById('md-editor');

const metaFields = {
  title: document.getElementById('meta-title'),
  date: document.getElementById('meta-date'),
  summary: document.getElementById('meta-summary'),
  tags: document.getElementById('meta-tags'),
  draft: document.getElementById('meta-draft'),
  showOnHomepage: document.getElementById('meta-homepage'),
  paperTitle: document.getElementById('meta-paper-title'),
  paperAuthors: document.getElementById('meta-paper-authors'),
  paperVenue: document.getElementById('meta-paper-venue'),
  paperYear: document.getElementById('meta-paper-year'),
  paperArxiv: document.getElementById('meta-paper-arxiv'),
  paperDoi: document.getElementById('meta-paper-doi'),
  paperCode: document.getElementById('meta-paper-code'),
  paperPdf: document.getElementById('meta-paper-pdf'),
};

const workspace = document.getElementById('studio-workspace');
const splitter = document.getElementById('studio-splitter');
const pdfPane = document.getElementById('studio-pdf-pane');
const pagesContainer = document.getElementById('pdf-pages-container');
const pdfStatusEl = document.getElementById('pdf-status');
const prevBtn = document.getElementById('pdf-prev-btn');
const nextBtn = document.getElementById('pdf-next-btn');
const pageInput = document.getElementById('pdf-page-input');
const pageCountEl = document.getElementById('pdf-page-count');
const zoomInBtn = document.getElementById('pdf-zoom-in');
const zoomOutBtn = document.getElementById('pdf-zoom-out');
const zoomFitBtn = document.getElementById('pdf-zoom-fit');
const zoomLabel = document.getElementById('pdf-zoom-label');
const searchInput = document.getElementById('pdf-search-input');
const searchPrevBtn = document.getElementById('pdf-search-prev');
const searchNextBtn = document.getElementById('pdf-search-next');
const searchStatusEl = document.getElementById('pdf-search-status');
const btnUploadPdf = document.getElementById('btn-upload-pdf');
const btnMetaUploadPdf = document.getElementById('btn-meta-upload-pdf');
const pdfUploadInput = document.getElementById('pdf-upload-input');

const selPopover = document.getElementById('pdf-selection-popover');
const btnInsertCite = document.getElementById('btn-insert-cite');
const btnInsertQuote = document.getElementById('btn-insert-quote');

const modal = document.getElementById('studio-modal');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalInput = document.getElementById('modal-input');
const modalCheckWrap = document.getElementById('modal-check-wrap');
const modalIsPaper = document.getElementById('modal-is-paper');
const modalLog = document.getElementById('modal-log');
const modalCancel = document.getElementById('modal-cancel');
const modalConfirm = document.getElementById('modal-confirm');

const toastEl = document.getElementById('studio-toast');
const publishDrawer = document.getElementById('publish-drawer');
const publishDrawerTitle = document.getElementById('publish-drawer-title');
const publishDrawerLog = document.getElementById('publish-drawer-log');
const publishDrawerClose = document.getElementById('publish-drawer-close');

import { sealPost, openSealedPost } from '/js/post-lock.js';

const lockButton = document.querySelector('#btn-lock');
const lockDialog = document.querySelector('#lock-dialog');
let postPassword = '';
let savedLocked = false;
let saving = false;

function requestPassword(unlocking) {
  const [first, repeat] = lockDialog.querySelectorAll('input');
  lockDialog.querySelector('h2').textContent = unlocking ? 'Unlock Post' : 'Set a password (at least 12 characters)';
  first.minLength = unlocking ? 1 : 12;
  repeat.hidden = repeat.disabled = unlocking;
  repeat.required = !unlocking;
  lockDialog.querySelector('[value=remove]').hidden = unlocking || !postPassword;
  first.oninput = repeat.oninput = () => {
    repeat.setCustomValidity(first.value === repeat.value ? '' : 'Passwords do not match.');
    first.setCustomValidity(first.value.trim() ? '' : 'Enter a password.');
  };
  first.setCustomValidity('');
  repeat.setCustomValidity('');
  lockDialog.returnValue = '';
  lockDialog.showModal();
  return new Promise(resolve => {
    lockDialog.onclose = () => {
      const action = lockDialog.returnValue;
      resolve(action === 'apply' ? first.value : action === 'remove' ? '' : null);
      first.value = repeat.value = '';
    };
  });
}

lockButton.onclick = async () => {
  const next = await requestPassword(false);
  if (next === null || (!next && !confirm('Remove the password? The post and summary will be public once published.'))) return;
  postPassword = next;
  updateHomepageChoice();
  lockButton.textContent = next ? 'Change Password' : 'Set Password';
  setDirty(true);
  await saveCurrentPost();
};

let currentFile = '';
let currentMeta = {};
let isDirty = false;
let activeMode = 'write'; // 'write' | 'preview'

let pdfjsLib = null;
let pdfDoc = null;
let currentPdfUrl = '';
let currentScale = 1.0;
let zoomMode = 'fit';
let currentPage = 1;
let activeHitPage = 0;
let activeHitQuery = '';
let zoomRenderTimer = null;
let pageObserver = null;
const pageStates = new Map();
const pageTextCache = new Map();
let searchQuery = '';
let searchMatches = [];
let searchMatchIdx = -1;

let pendingSelection = null; // { page: number, text: string, phrase: string }
let toastTimer = null;

function showToast(msg) {
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2400);
}

function setDirty(dirty) {
  isDirty = dirty;
  if (!saveStatusEl) return;
  saveStatusEl.textContent = dirty ? 'Unsaved*' : 'Saved';
  saveStatusEl.classList.toggle('is-dirty', dirty);
}

function slugFromFile(fname) {
  return fname.replace(/\.md$/i, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'post';
}

/* --------------------------------------------------------------------------
   1. Posts Loading, Form Sync, Save & Paste Image Upload
   -------------------------------------------------------------------------- */
async function refreshPostsList(selectFilename = '') {
  const res = await fetch('/api/posts');
  const data = await res.json();
  const posts = data.posts || [];
  postSelect.innerHTML = '';

  posts.forEach((p) => {
    const opt = document.createElement('option');
    opt.value = p.filename;
    const prefix = p.hasPaper ? '[Paper] ' : '';
    const draft = p.draft ? ' (draft)' : '';
    opt.textContent = (p.locked ? '🔒 ' : '') + `${prefix}${p.title}${draft}`;
    postSelect.appendChild(opt);
  });

  const target =
    selectFilename ||
    (posts.find((p) => !p.locked) || posts[0])?.filename;

  if (target) {
    postSelect.value = target;
    await openPost(target);
  }
}

function updateHomepageChoice() {
  const field = metaFields.showOnHomepage;
  field.disabled = !currentFile || Boolean(postPassword);
  if (field.disabled) field.checked = false;
  field.parentElement.title = postPassword
    ? 'Password-protected posts stay off the homepage.'
    : 'Include this post in Expository Notes & Writing once it is public.';
}

function populateMetaForm(meta) {
  const paper = meta.paper && typeof meta.paper === 'object' ? meta.paper : {};
  metaFields.title.value = meta.title || '';
  metaFields.date.value = String(meta.date || '').slice(0, 10);
  metaFields.summary.value = meta.summary || '';
  metaFields.tags.value = Array.isArray(meta.tags) ? meta.tags.join(', ') : '';
  metaFields.draft.checked = Boolean(meta.draft);
  metaFields.showOnHomepage.checked = meta.showOnHomepage === true;
  updateHomepageChoice();

  metaFields.paperTitle.value = paper.title || '';
  metaFields.paperAuthors.value = paper.authors || '';
  metaFields.paperVenue.value = paper.venue || '';
  metaFields.paperYear.value = paper.year ? String(paper.year) : '';
  metaFields.paperArxiv.value = paper.arxiv || '';
  metaFields.paperDoi.value = paper.doi || '';
  metaFields.paperCode.value = paper.code || '';
  metaFields.paperPdf.value = paper.pdf || '';
}

function collectMetaFromForm() {
  const meta = { ...currentMeta };
  meta.title = metaFields.title.value.trim() || currentFile.replace(/\.md$/i, '');
  if (metaFields.date.value && metaFields.date.value !== String(meta.date || '').slice(0, 10)) {
    meta.date = metaFields.date.value;
  }
  meta.draft = metaFields.draft.checked;
  meta.showOnHomepage = metaFields.showOnHomepage.checked;
  meta.summary = metaFields.summary.value.trim();
  const tags = metaFields.tags.value
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
  if (tags.length) meta.tags = tags;
  else delete meta.tags;
  if (meta.ShowToc === undefined) meta.ShowToc = true;

  const paperObj = {
    ...(meta.paper && typeof meta.paper === 'object' ? meta.paper : {}),
    title: metaFields.paperTitle.value.trim(),
    authors: metaFields.paperAuthors.value.trim(),
    venue: metaFields.paperVenue.value.trim(),
    year: metaFields.paperYear.value.trim()
      ? parseInt(metaFields.paperYear.value.trim(), 10)
      : '',
    arxiv: metaFields.paperArxiv.value.trim(),
    doi: metaFields.paperDoi.value.trim(),
    code: metaFields.paperCode.value.trim(),
    pdf: metaFields.paperPdf.value.trim(),
  };

  const hasAnyPaper = Object.values(paperObj).some((v) => v !== '' && v !== null);
  if (hasAnyPaper) {
    meta.paper = paperObj;
  } else {
    delete meta.paper;
  }
  return meta;
}

async function openPost(filename) {
  const res = await fetch(`/api/post?file=${encodeURIComponent(filename)}`);
  if (!res.ok) return;
  const data = await res.json();
  let password = '';
  if (data.meta?.sealed) {
    while (true) {
      password = await requestPassword(true);
      if (!password) {
        postSelect.value = currentFile;
        return;
      }
      try {
        const post = await openSealedPost(password, data.meta.sealed);
        data.body = post.body;
        data.meta.summary = post.summary;
        for (const name of ['ShowReadingTime', 'ShowWordCount']) {
          if (post.display?.[name] === undefined) delete data.meta[name];
          else data.meta[name] = post.display[name];
        }
        delete data.meta.sealed;
        break;
      } catch {
        alert('Incorrect password or damaged post. Please try again.');
      }
    }
  }
  postPassword = password;
  savedLocked = Boolean(password);
  lockButton.disabled = false;
  lockButton.textContent = password ? 'Change Password' : 'Set Password';
  currentFile = data.filename;
  currentMeta = data.meta || {};
  mdEditor.value = data.body || '';
  populateMetaForm(currentMeta);
  setDirty(false);

  if (activeMode === 'preview') renderPreview();

  const pdfPath = currentMeta.paper?.pdf || '';
  if (pdfPath) {
    await loadPdf(pdfPath);
  } else {
    clearPdfView('No PDF attached yet. Click "Upload PDF" or drop a .pdf file here.');
  }
}

async function saveCurrentPost() {
  if (!currentFile || saving) return false;
  const filename = currentFile;
  const meta = collectMetaFromForm();
  const body = mdEditor.value;
  const payload = { filename, meta: { ...meta }, body, removeLock: savedLocked && !postPassword };
  saving = true;
  lockButton.disabled = btnSave.disabled = postSelect.disabled = true;
  btnNewArxiv.disabled = btnNewNote.disabled = true;
  try {
    if (postPassword) {
      const rendered = document.createElement('div');
      renderMarkdown(body, rendered);
      payload.meta.sealed = await sealPost(postPassword, {
        body, summary: meta.summary, html: rendered.innerHTML,
        display: { ShowReadingTime: meta.ShowReadingTime, ShowWordCount: meta.ShowWordCount },
      });
      payload.meta.summary = 'This post is encrypted.';
      payload.meta.ShowReadingTime = false;
      payload.meta.ShowWordCount = false;
      payload.body = '';
    }
    const res = await fetch('/api/post', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!data.ok) throw new Error(data.error);
    if (currentFile !== filename) return false;
    savedLocked = Boolean(postPassword);
    const option = Array.from(postSelect.options).find(o => o.value === filename);
    if (option) option.textContent = (savedLocked ? '🔒 ' : '') + option.textContent.replace(/^🔒 /, '');
    const changed = body !== mdEditor.value || JSON.stringify(meta) !== JSON.stringify(collectMetaFromForm());
    currentMeta = meta;
    setDirty(changed);
    showToast('Saved ' + filename);
    return !changed;
  } catch (error) {
    showToast('Save failed: ' + error.message);
    return false;
  } finally {
    saving = false;
    lockButton.disabled = btnSave.disabled = postSelect.disabled = false;
    btnNewArxiv.disabled = btnNewNote.disabled = false;
  }
}

Object.values(metaFields).forEach((el) => {
  if (!el) return;
  el.addEventListener('input', () => setDirty(true));
  el.addEventListener('change', () => setDirty(true));
});

mdEditor.addEventListener('input', () => {
  setDirty(true);
});

document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
    e.preventDefault();
    if (!lockDialog.open && modal.hidden) saveCurrentPost();
  }
});

mdEditor.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    e.preventDefault();
    insertAtCursor('  ');
  }
});

mdEditor.addEventListener('paste', async (e) => {
  const items = e.clipboardData?.items;
  if (!items) return;
  for (const item of items) {
    if (item.type.startsWith('image/')) {
      e.preventDefault();
      const blob = item.getAsFile();
      if (!blob) return;
      const ext = (item.type.split('/')[1] || 'png').replace(/[^a-z0-9]/gi, '');
      const slug = slugFromFile(currentFile);
      const res = await fetch(
        `/api/upload-image?slug=${encodeURIComponent(slug)}&ext=${encodeURIComponent(ext)}`,
        { method: 'POST', body: blob }
      );
      const data = await res.json();
      if (data.ok && data.url) {
        insertAtCursor(`![figure](${data.url})`);
        showToast(`Uploaded image -> ${data.url}`);
      } else {
        showToast('Image upload failed');
      }
      return;
    }
  }
});

function insertAtCursor(text) {
  const start = mdEditor.selectionStart ?? mdEditor.value.length;
  const end = mdEditor.selectionEnd ?? mdEditor.value.length;
  mdEditor.setRangeText(text, start, end, 'end');
  mdEditor.focus();
  setDirty(true);
  if (activeMode === 'preview') renderPreview();
}

postSelect.addEventListener('change', async () => {
  if (isDirty && !(await saveCurrentPost())) {
    postSelect.value = currentFile;
    return;
  }
  await openPost(postSelect.value);
});

btnSave.addEventListener('click', saveCurrentPost);

/* --------------------------------------------------------------------------
   2. Live Markdown + KaTeX Preview (Math-Protected)
   -------------------------------------------------------------------------- */
function renderPreview() {
  if (!previewContent || !window.marked) return;
  renderMarkdown(mdEditor.value, previewContent);
}

function renderMarkdown(raw, previewContent) {
  const mathTokens = [];

  const protect = (src) =>
    src.replace(
      /(\$\$[\s\S]+?\$\$|\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$(?:\\.|[^$\n])+?\$)/g,
      (match) => {
        const key = `@@MATH_TOKEN_${mathTokens.length}@@`;
        mathTokens.push(match);
        return key;
      }
    );

  const safeMd = protect(raw);
  let html = window.marked.parse(safeMd, { breaks: false, gfm: true });
  mathTokens.forEach((tok, idx) => {
    html = html.replace(`@@MATH_TOKEN_${idx}@@`, () => tok);
  });

  previewContent.innerHTML = html;

  if (window.renderMathInElement) {
    window.renderMathInElement(previewContent, {
      delimiters: [
        { left: '$$', right: '$$', display: true },
        { left: '\\[', right: '\\]', display: true },
        { left: '$', right: '$', display: false },
        { left: '\\(', right: '\\)', display: false },
      ],
      throwOnError: false,
    });
  }

  if (!previewContent.isConnected) return;
  previewContent.querySelectorAll('a[href^="#p"]').forEach((link) => {
    const m = (link.getAttribute('href') || '').match(/^#p(\d+)$/i);
    if (!m) return;
    const p = parseInt(m[1], 10);
    const q = (link.getAttribute('title') || '').trim();
    link.classList.add('paper-ref');
    link.removeAttribute('title');
    const bq = link.closest('blockquote');
    if (bq) bq.classList.add('paper-quote');
    link.addEventListener('click', (e) => {
      e.preventDefault();
      if (pdfDoc) goToPage(p, q);
    });
  });
}

function setEditorMode(mode) {
  activeMode = mode;
  const isWrite = mode === 'write';
  tabWrite.classList.toggle('is-active', isWrite);
  tabPreview.classList.toggle('is-active', !isWrite);
  tabWrite.setAttribute('aria-selected', isWrite ? 'true' : 'false');
  tabPreview.setAttribute('aria-selected', !isWrite ? 'true' : 'false');
  writePanel.hidden = !isWrite;
  previewPanel.hidden = isWrite;
  if (!isWrite) renderPreview();
}

tabWrite.addEventListener('click', () => setEditorMode('write'));
tabPreview.addEventListener('click', () => setEditorMode('preview'));

/* --------------------------------------------------------------------------
   3. Splitter Dragging
   -------------------------------------------------------------------------- */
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
    const pct = Math.max(28, Math.min(72, ((e.clientX - rect.left) / rect.width) * 100));
    workspace.style.setProperty('--studio-left', `${pct.toFixed(2)}%`);
  });
  const endDrag = async () => {
    if (!dragging) return;
    dragging = false;
    splitter.classList.remove('is-dragging');
    document.body.style.userSelect = '';
    if (pdfDoc && zoomMode === 'fit') {
      const firstPage = await pdfDoc.getPage(1);
      const fitScale = await computeFitScale(firstPage);
      applyZoom(fitScale, undefined, undefined, true);
    }
  };
  splitter.addEventListener('pointerup', endDrag);
  splitter.addEventListener('pointercancel', endDrag);
}

/* --------------------------------------------------------------------------
   4. Self-Hosted PDF.js Renderer + Independent Trackpad Zoom + Search
   -------------------------------------------------------------------------- */
async function ensurePdfJs() {
  if (pdfjsLib) return pdfjsLib;
  const mod = await import('/pdfjs/pdf.min.mjs');
  mod.GlobalWorkerOptions.workerSrc = '/pdfjs/pdf.worker.min.mjs';
  pdfjsLib = mod;
  return pdfjsLib;
}

function clearPdfView(message) {
  pdfDoc = null;
  currentPdfUrl = '';
  pageStates.clear();
  pageTextCache.clear();
  if (pageObserver) {
    pageObserver.disconnect();
    pageObserver = null;
  }
  pagesContainer.innerHTML = '';
  pdfStatusEl.hidden = false;
  pdfStatusEl.textContent = message;
  pagesContainer.appendChild(pdfStatusEl);
  pageCountEl.textContent = '–';
  pageInput.value = '1';
  searchStatusEl.textContent = '';
}

async function computeFitScale(page) {
  const baseVp = page.getViewport({ scale: 1 });
  const availWidth = Math.max(280, (pagesContainer.clientWidth || 520) - 36);
  return Math.max(0.5, Math.min(2.25, availWidth / baseVp.width));
}

async function buildPagePlaceholders() {
  if (!pdfDoc) return;
  if (pageObserver) {
    pageObserver.disconnect();
    pageObserver = null;
  }
  pageStates.clear();
  pagesContainer.innerHTML = '';
  pdfStatusEl.hidden = true;
  pagesContainer.appendChild(pdfStatusEl);

  const firstPage = await pdfDoc.getPage(1);
  currentScale = zoomMode === 'fit' ? await computeFitScale(firstPage) : zoomMode;
  zoomLabel.textContent = zoomMode === 'fit' ? 'Fit' : `${Math.round(currentScale * 100)}%`;

  for (let p = 1; p <= pdfDoc.numPages; p++) {
    const page = p === 1 ? firstPage : await pdfDoc.getPage(p);
    const baseVp = page.getViewport({ scale: 1 });
    const sheet = document.createElement('div');
    sheet.className = 'pdf-page-sheet';
    sheet.dataset.page = String(p);
    sheet.style.width = `${Math.floor(baseVp.width * currentScale)}px`;
    sheet.style.height = `${Math.floor(baseVp.height * currentScale)}px`;

    const badge = document.createElement('span');
    badge.className = 'pdf-page-badge';
    badge.textContent = `${p}`;
    sheet.appendChild(badge);

    pagesContainer.appendChild(sheet);
    pageStates.set(p, {
      sheet,
      baseWidth: baseVp.width,
      baseHeight: baseVp.height,
      renderedScale: 0,
      rendering: false,
    });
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
}

async function renderPage(pageNum) {
  const state = pageStates.get(pageNum);
  if (!state || !pdfDoc || state.rendering || state.renderedScale === currentScale) return;

  state.rendering = true;
  try {
    const page = await pdfDoc.getPage(pageNum);
    const viewport = page.getViewport({ scale: currentScale });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const sheet = state.sheet;
    sheet.style.width = `${Math.floor(viewport.width)}px`;
    sheet.style.height = `${Math.floor(viewport.height)}px`;

    Array.from(sheet.children).forEach((ch) => {
      if (!ch.classList.contains('pdf-page-badge')) ch.remove();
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
  pagesContainer
    .querySelectorAll('.textLayer span.pdf-hit')
    .forEach((el) => el.classList.remove('pdf-hit'));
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
    segments.push({ span, start, end: combined.length });
  }

  const needle = query.replace(/\s+/g, ' ').trim().toLowerCase();
  const idx = combined.toLowerCase().indexOf(needle);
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
  if (!pdfDoc) return;
  const clamped = Math.max(1, Math.min(pdfDoc.numPages, pageNum));
  currentPage = clamped;
  pageInput.value = String(clamped);

  const state = pageStates.get(clamped);
  if (!state) return;

  activeHitPage = query ? clamped : 0;
  activeHitQuery = query || '';

  state.sheet.scrollIntoView({ behavior: 'auto', block: 'start' });
  await renderPage(clamped);

  if (query) {
    const hitSpan = applyHighlightOnPage(clamped, query);
    if (hitSpan) hitSpan.scrollIntoView({ behavior: 'smooth', block: 'center' });
  } else {
    clearAllHighlights();
  }
}

async function rerenderVisiblePages() {
  if (!pdfDoc) return;
  const containerRect = pagesContainer.getBoundingClientRect();
  const tasks = [];
  pageStates.forEach((st, p) => {
    if (st.renderedScale === 0 || st.renderedScale === currentScale) return;
    const rect = st.sheet.getBoundingClientRect();
    if (rect.bottom >= containerRect.top - 300 && rect.top <= containerRect.bottom + 300) {
      tasks.push(renderPage(p));
    }
  });
  await Promise.all(tasks);
}

function applyZoom(nextScale, anchorX, anchorY, isFit = false) {
  if (!pdfDoc || !pageStates.size) return;
  const clamped = Math.max(0.5, Math.min(3.0, Number(nextScale.toFixed(4))));
  const oldScale = currentScale || 1;
  zoomMode = isFit ? 'fit' : clamped;
  zoomLabel.textContent = isFit ? 'Fit' : `${Math.round(clamped * 100)}%`;

  if (Math.abs(clamped - oldScale) < 0.001) return;

  const rect = pagesContainer.getBoundingClientRect();
  const ax = Number.isFinite(anchorX) ? anchorX : rect.left + rect.width / 2;
  const ay = Number.isFinite(anchorY) ? anchorY : rect.top + rect.height / 2;
  const relX = ax - rect.left;
  const relY = ay - rect.top;
  const contentX = pagesContainer.scrollLeft + relX;
  const contentY = pagesContainer.scrollTop + relY;
  const ratio = clamped / oldScale;
  currentScale = clamped;

  pageStates.forEach((st) => {
    st.sheet.style.width = `${Math.floor(st.baseWidth * clamped)}px`;
    st.sheet.style.height = `${Math.floor(st.baseHeight * clamped)}px`;
    const tl = st.sheet.querySelector('.textLayer');
    if (tl && st.renderedScale > 0) {
      tl.style.transform = `scale(${clamped / st.renderedScale})`;
      tl.style.transformOrigin = '0 0';
    }
  });

  pagesContainer.scrollLeft = Math.max(0, contentX * ratio - relX);
  pagesContainer.scrollTop = Math.max(0, contentY * ratio - relY);

  clearTimeout(zoomRenderTimer);
  zoomRenderTimer = setTimeout(() => {
    rerenderVisiblePages();
  }, 180);
}

async function loadPdf(url) {
  if (!url) return;
  currentPdfUrl = url;
  pdfStatusEl.hidden = false;
  pdfStatusEl.textContent = 'Loading PDF...';
  try {
    const lib = await ensurePdfJs();
    pdfDoc = await lib.getDocument({
      url,
      standardFontDataUrl: '/pdfjs/standard_fonts/',
    }).promise;
    pageCountEl.textContent = String(pdfDoc.numPages);
    pageInput.max = String(pdfDoc.numPages);
    pageTextCache.clear();
    searchMatches = [];
    searchMatchIdx = -1;
    searchStatusEl.textContent = '';
    currentPage = 1;
    zoomMode = 'fit';
    await buildPagePlaceholders();
    await renderPage(1);
  } catch (err) {
    console.error(err);
    clearPdfView('Failed to load PDF. Try uploading a local PDF file.');
  }
}

prevBtn.addEventListener('click', () => goToPage(currentPage - 1));
nextBtn.addEventListener('click', () => goToPage(currentPage + 1));
pageInput.addEventListener('change', () => {
  const v = parseInt(pageInput.value, 10);
  if (Number.isFinite(v)) goToPage(v);
});
zoomInBtn.addEventListener('click', () => applyZoom(currentScale + 0.2));
zoomOutBtn.addEventListener('click', () => applyZoom(currentScale - 0.2));
zoomFitBtn.addEventListener('click', async () => {
  if (!pdfDoc) return;
  const firstPage = await pdfDoc.getPage(1);
  applyZoom(await computeFitScale(firstPage), undefined, undefined, true);
});

pdfPane.addEventListener(
  'wheel',
  (e) => {
    if (!pdfDoc || !(e.ctrlKey || e.metaKey)) return;
    e.preventDefault();
    applyZoom(currentScale * Math.exp(-e.deltaY * 0.008), e.clientX, e.clientY, false);
  },
  { passive: false }
);

pagesContainer.addEventListener('scroll', () => {
  if (!pdfDoc) return;
  const top = pagesContainer.getBoundingClientRect().top;
  let best = currentPage;
  let bestDist = Infinity;
  pageStates.forEach((st, p) => {
    const dist = Math.abs(st.sheet.getBoundingClientRect().top - top - 16);
    if (dist < bestDist) {
      bestDist = dist;
      best = p;
    }
  });
  if (best !== currentPage) {
    currentPage = best;
    pageInput.value = String(best);
  }
});

async function runPdfSearch(dir = 1) {
  if (!pdfDoc) return;
  const q = searchInput.value.trim();
  if (!q) {
    searchQuery = '';
    searchMatches = [];
    searchMatchIdx = -1;
    searchStatusEl.textContent = '';
    clearAllHighlights();
    return;
  }
  const lowerQ = q.toLowerCase();
  if (lowerQ !== searchQuery) {
    searchQuery = lowerQ;
    searchMatches = [];
    searchMatchIdx = -1;
    searchStatusEl.textContent = '...';
    for (let p = 1; p <= pdfDoc.numPages; p++) {
      if (!pageTextCache.has(p)) {
        const page = await pdfDoc.getPage(p);
        const tc = await page.getTextContent();
        pageTextCache.set(
          p,
          tc.items.map((i) => i.str || '').join(' ').replace(/\s+/g, ' ').toLowerCase()
        );
      }
      if (pageTextCache.get(p).includes(lowerQ)) searchMatches.push(p);
    }
  }
  if (!searchMatches.length) {
    searchStatusEl.textContent = '0 hits';
    clearAllHighlights();
    return;
  }
  searchMatchIdx =
    searchMatchIdx === -1
      ? dir >= 0 ? 0 : searchMatches.length - 1
      : (searchMatchIdx + dir + searchMatches.length) % searchMatches.length;
  searchStatusEl.textContent = `${searchMatchIdx + 1}/${searchMatches.length}`;
  await goToPage(searchMatches[searchMatchIdx], q);
}

searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    runPdfSearch(e.shiftKey ? -1 : 1);
  }
});
searchNextBtn.addEventListener('click', () => runPdfSearch(1));
searchPrevBtn.addEventListener('click', () => runPdfSearch(-1));

/* --------------------------------------------------------------------------
   5. PDF Text Selection -> [+ Cite p.N] / [+ Quote p.N] Insertion
   -------------------------------------------------------------------------- */
function makeShortPhrase(text) {
  const words = text.replace(/\s+/g, ' ').trim().split(' ');
  const chunk = words.slice(0, 6).join(' ');
  return chunk.length > 48 ? chunk.slice(0, 48).trim() : chunk;
}

function updateSelectionPopover() {
  const sel = window.getSelection();
  if (!sel || sel.isCollapsed) {
    selPopover.hidden = true;
    pendingSelection = null;
    return;
  }
  const text = sel.toString().replace(/\s+/g, ' ').trim();
  if (!text) {
    selPopover.hidden = true;
    pendingSelection = null;
    return;
  }
  const anchorEl =
    sel.anchorNode?.nodeType === Node.TEXT_NODE
      ? sel.anchorNode.parentElement
      : sel.anchorNode;
  const sheet = anchorEl?.closest?.('.pdf-page-sheet');
  if (!sheet || !pagesContainer.contains(sheet)) {
    selPopover.hidden = true;
    pendingSelection = null;
    return;
  }

  const pageNum = parseInt(sheet.dataset.page || '1', 10);
  const range = sel.getRangeAt(0);
  const rect = range.getBoundingClientRect();
  pendingSelection = {
    page: pageNum,
    text,
    phrase: makeShortPhrase(text),
  };

  btnInsertCite.textContent = `[+ Cite p.${pageNum}]`;
  btnInsertQuote.textContent = `[+ Quote p.${pageNum}]`;
  selPopover.hidden = false;
  selPopover.style.left = `${Math.max(12, Math.min(window.innerWidth - 220, rect.left))}px`;
  selPopover.style.top = `${Math.max(54, rect.top - 38)}px`;
}

pagesContainer.addEventListener('mouseup', () => {
  setTimeout(updateSelectionPopover, 10);
});

document.addEventListener('mousedown', (e) => {
  if (!selPopover.contains(e.target) && !pagesContainer.contains(e.target)) {
    selPopover.hidden = true;
  }
});

btnInsertCite.addEventListener('click', () => {
  if (!pendingSelection) return;
  const { page, phrase } = pendingSelection;
  const safePhrase = phrase.replace(/"/g, '\\"');
  insertAtCursor(`[p.${page}](#p${page} "${safePhrase}")`);
  selPopover.hidden = true;
  window.getSelection()?.removeAllRanges();
  showToast(`Inserted citation for p.${page}`);
});

btnInsertQuote.addEventListener('click', () => {
  if (!pendingSelection) return;
  const { page, text, phrase } = pendingSelection;
  const safePhrase = phrase.replace(/"/g, '\\"');
  insertAtCursor(`\n> "${text}" [p.${page}](#p${page} "${safePhrase}")\n\n`);
  selPopover.hidden = true;
  window.getSelection()?.removeAllRanges();
  showToast(`Inserted quote for p.${page}`);
});

/* --------------------------------------------------------------------------
   6. PDF Upload, Modals (+ arXiv / + New Note), & One-Click Publish
   -------------------------------------------------------------------------- */
async function uploadPdfFile(file) {
  if (!file || !file.name.toLowerCase().endsWith('.pdf')) {
    showToast('Please select a .pdf file');
    return;
  }
  showToast(`Uploading ${file.name}...`);
  const res = await fetch(
    `/api/upload-pdf?filename=${encodeURIComponent(file.name)}`,
    { method: 'POST', body: file }
  );
  const data = await res.json();
  if (data.ok && data.pdf) {
    metaFields.paperPdf.value = data.pdf;
    setDirty(true);
    await loadPdf(data.pdf);
    showToast(`Attached ${data.pdf}`);
  } else {
    showToast(`Upload failed: ${data.error || 'error'}`);
  }
}

btnUploadPdf.addEventListener('click', () => pdfUploadInput.click());
btnMetaUploadPdf.addEventListener('click', () => pdfUploadInput.click());
pdfUploadInput.addEventListener('change', async () => {
  const file = pdfUploadInput.files?.[0];
  if (file) await uploadPdfFile(file);
  pdfUploadInput.value = '';
});

pdfPane.addEventListener('dragover', (e) => {
  e.preventDefault();
  pdfPane.classList.add('is-drop-target');
});
pdfPane.addEventListener('dragleave', () => {
  pdfPane.classList.remove('is-drop-target');
});
pdfPane.addEventListener('drop', async (e) => {
  e.preventDefault();
  pdfPane.classList.remove('is-drop-target');
  const file = e.dataTransfer?.files?.[0];
  if (file) await uploadPdfFile(file);
});

let modalMode = 'arxiv'; // 'arxiv' | 'note'
function openModal(mode) {
  modalMode = mode;
  modalLog.hidden = true;
  modalLog.textContent = '';
  modalInput.value = '';
  modalConfirm.disabled = false;

  if (mode === 'arxiv') {
    modalTitle.textContent = 'New Paper from arXiv';
    modalDesc.textContent = 'Enter an arXiv ID or URL (e.g. 1706.03762) to fetch metadata and download the PDF automatically.';
    modalInput.placeholder = '1706.03762 or https://arxiv.org/abs/...';
    modalCheckWrap.hidden = true;
    modalConfirm.textContent = 'Fetch & Create';
  } else {
    modalTitle.textContent = 'New Note';
    modalDesc.textContent = 'Enter a title for your new Markdown post.';
    modalInput.placeholder = 'Post title...';
    modalCheckWrap.hidden = false;
    modalConfirm.textContent = 'Create Note';
  }
  modal.hidden = false;
  modalInput.focus();
}

btnNewArxiv.addEventListener('click', () => openModal('arxiv'));
btnNewNote.addEventListener('click', () => openModal('note'));
modalCancel.addEventListener('click', () => {
  modal.hidden = true;
});

modalConfirm.addEventListener('click', async () => {
  const val = modalInput.value.trim();
  if (!val) return;
  modalConfirm.disabled = true;

  if (modalMode === 'arxiv') {
    modalLog.hidden = false;
    modalLog.textContent = 'Fetching arXiv metadata and PDF...';
    const res = await fetch('/api/new-arxiv', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ arxivId: val }),
    });
    const data = await res.json();
    modalLog.textContent = data.output || data.error || 'Done';
    if (data.ok && data.filename) {
      await refreshPostsList(data.filename);
      modal.hidden = true;
      showToast(`Created ${data.filename}`);
    } else {
      modalConfirm.disabled = false;
    }
  } else {
    const res = await fetch('/api/new-post', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: val, isPaper: modalIsPaper.checked }),
    });
    const data = await res.json();
    if (data.ok && data.filename) {
      await refreshPostsList(data.filename);
      modal.hidden = true;
      showToast(`Created ${data.filename}`);
    } else {
      modalConfirm.disabled = false;
    }
  }
});

btnPublish.addEventListener('click', async () => {
  if (saving || (isDirty && !(await saveCurrentPost()))) return;
  btnPublish.disabled = true;
  publishDrawer.hidden = false;
  publishDrawerTitle.textContent = 'Publishing to GitHub...';
  publishDrawerLog.textContent = 'Running Hugo build check, image sync, and git push...\n';

  const res = await fetch('/api/publish', { method: 'POST' });
  const data = await res.json();
  publishDrawerTitle.textContent = data.ok ? 'Published ✓' : 'Publish Failed';
  publishDrawerLog.textContent = data.output || data.error || '';
  btnPublish.disabled = false;
});

publishDrawerClose.addEventListener('click', () => {
  publishDrawer.hidden = true;
});

refreshPostsList();
