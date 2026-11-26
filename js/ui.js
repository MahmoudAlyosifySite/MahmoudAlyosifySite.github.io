/* ============================================================
   Mahmoud Alyosify — UI layer
   Rendering, i18n, nav, lightbox, counters, enquiry form.

   Note on innerHTML: every template below is built from js/data.js
   and js/i18n.js, which are first-party files in this repository.
   No user-supplied or model-generated content is ever passed here —
   that path lives in js/security.js and builds DOM nodes only.
   ============================================================ */

(() => {
  'use strict';

  /* ── Enquiry form delivery ─────────────────────────────────
     Pressing Send posts the message straight to FormSubmit, which
     emails it to NOTIFY_EMAIL. The visitor's mail client is never
     opened — they stay on the page.

     FormSubmit needs no account. The FIRST submission after this
     goes live triggers a one-time confirmation email to
     NOTIFY_EMAIL; click the link in it once and every later
     submission is delivered automatically.

     Optional hardening: once activated, FormSubmit gives you a
     hashed endpoint id. Put it in FORMSUBMIT_ID to stop the address
     appearing in the page source.

     Spam: FormSubmit's AJAX endpoint has no captcha step, so the
     page does what a page can — a honeypot field, a pause between
     first touching the form and sending it, and length limits.
     None of that stops someone posting to the endpoint directly;
     only a form service with its own spam filter can.            */
  const NOTIFY_EMAIL  = 'mahmoudalyosify@gmail.com';
  const FORMSUBMIT_ID = '';   // e.g. 'a1b2c3d4e5f6...' — optional

  const FORM_ENDPOINT =
    'https://formsubmit.co/ajax/' + encodeURIComponent(FORMSUBMIT_ID || NOTIFY_EMAIL);

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  let lang = 'en';

  const t = (key) => (window.I18N[lang] && window.I18N[lang][key]) ?? window.I18N.en[key] ?? '';
  const L = (val) => (val && typeof val === 'object' ? (val[lang] ?? val.en) : val);
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ── Icons ─────────────────────────────────────────────── */
  const ICON = {
    github:   '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.2.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3V9zm7 0h3.8v1.65h.05a4.17 4.17 0 0 1 3.75-2.06c4 0 4.75 2.64 4.75 6.07V21h-4v-5.4c0-1.29-.02-2.95-1.8-2.95-1.8 0-2.08 1.4-2.08 2.86V21h-4V9z"/></svg>',
    youtube:  '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.12-2.12C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.53A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.12 2.12c1.88.53 9.38.53 9.38.53s7.5 0 9.38-.53a3 3 0 0 0 2.12-2.12A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.55 15.57V8.43L15.82 12l-6.27 3.57z"/></svg>',
    hf:       '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7"><circle cx="12" cy="12" r="9"/><path d="M8.5 10h.01M15.5 10h.01M8 14.5a5 5 0 0 0 8 0"/></svg>',
    kaggle:   '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M9 3v11.3L14.9 8h3.4l-5.4 5.7 5.6 7.3h-3.5l-4.1-5.6L9 16.9V21H6V3h3z"/></svg>',
    medium:   '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M6.9 7.2a.9.9 0 0 0-.3-.75L4.5 4.2v-.3h6.4l4.95 10.9L20.2 3.9H24v.3l-1.8 1.7a.5.5 0 0 0-.2.5v12.6a.5.5 0 0 0 .2.5l1.75 1.7v.3h-8.8v-.3l1.8-1.75c.18-.18.18-.23.18-.5V8.87l-5.06 12.8h-.68L5.5 8.87v8.58c-.05.36.07.72.32.98l2.36 2.85v.3H1.5v-.3l2.36-2.85c.25-.26.36-.63.3-.98V7.2z"/></svg>',
    x:        '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.82l4.71 6.23 5.46-6.23zm-1.16 17.52h1.83L7.02 4.13H5.05l12.03 15.64z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M13.6 22v-8.2h2.75l.42-3.2H13.6V8.56c0-.93.26-1.56 1.59-1.56h1.7V4.14A22.8 22.8 0 0 0 14.4 4c-2.45 0-4.13 1.5-4.13 4.24v2.36H7.5v3.2h2.77V22h3.33z"/></svg>',
    udemy:    '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 2 1 8l11 6 11-6-11-6zM5 12.5v4c0 2.5 3.1 4.5 7 4.5s7-2 7-4.5v-4l-7 3.8-7-3.8z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.05L2 22l5.1-1.34A10 10 0 1 0 12 2zm5.5 14.2c-.24.66-1.4 1.27-1.93 1.31-.5.05-1.13.07-1.82-.11a15.3 15.3 0 0 1-6.55-5.8c-.5-.84-.82-1.8-.82-2.72 0-.92.48-1.7.87-2.06.19-.18.42-.26.62-.26h.44c.16 0 .35 0 .52.4.2.47.68 1.66.74 1.78.06.12.1.26.02.42-.34.68-.7.65-.52.96.7 1.2 1.4 1.62 2.46 2.15.18.09.29.08.4-.05.11-.13.46-.54.58-.72.12-.19.24-.15.4-.09.17.06 1.06.5 1.24.6.18.09.3.13.35.2.04.09.04.5-.2 1.16z"/></svg>',
    orcid:    '<svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor" aria-hidden="true"><path d="M12 0C5.37 0 0 5.37 0 12s5.37 12 12 12 12-5.37 12-12S18.63 0 12 0zM7.37 18.13H5.62V7.53h1.75v10.6zM6.5 6.42a1.02 1.02 0 1 1 0-2.04 1.02 1.02 0 0 1 0 2.04zm5.03 11.71H9.78V7.53h3.6c3.43 0 4.94 2.45 4.94 5.3 0 3.1-2.42 5.3-4.94 5.3h-1.85zm.34-1.6h1.4c2.5 0 3.7-1.5 3.7-3.7 0-2.02-1.28-3.7-3.7-3.7h-1.4v7.4z"/></svg>',
    credly:   '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M12 2 4 6v6c0 4.7 3.4 8.8 8 10 4.6-1.2 8-5.3 8-10V6l-8-4z"/><path d="M9 12.2l2 2 4-4.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    external: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>'
  };

  /* ══════════════════════════════════════════════════════════
     RENDER
     ══════════════════════════════════════════════════════════ */

  /** "700K+" → the "+" is set a shade lighter than the magnitude. */
  const plus = (text) => {
    const s = esc(text);
    return s.endsWith('+') ? `${s.slice(0, -1)}<span class="ledger__plus">+</span>` : s;
  };

  /** Keep a " · " separator on the line it closes, so a wrapped line never
      opens with one. The characters are unchanged; only the space before
      the dot stops being a break opportunity. */
  const keepSep = (html) => html.replace(/ · /g, '&nbsp;· ');

  /** A figure and its suffix, set apart so only the number is counted. */
  const figure = (s) =>
    `<span data-count="${s.value}" data-suffix="">0</span><span class="ledger__s">${plus(s.suffix)}</span>`;

  function renderHeroStats() {
    $('#hero-stats').innerHTML = SITE.stats.map((s) => `
      <li>
        <span class="ledger__v">${figure(s)}</span>
        <span class="ledger__l">${esc(L(s.label))}</span>
      </li>`).join('');
  }

  function renderAbout() {
    $('#about-lead').textContent = L(SITE.about.lead);
    $('#about-body').textContent = L(SITE.about.body);

    // First-party copy that carries one editorial link.
    const note = $('#about-note');
    if (note) {
      const html = SITE.about.note ? L(SITE.about.note) : '';
      note.innerHTML = html;
      note.hidden = !html;
    }

    $('#about-facts').innerHTML = SITE.about.facts.map((f) => {
      const val = esc(L(f.v));
      const shown = f.url
        ? `<a href="${esc(f.url)}" target="_blank" rel="noopener">${val}</a>`
        : val;
      // A university's mark comes in two versions, one for each theme (see
      // tools/build-logos.mjs); CSS shows the one that suits the page.
      const iconHtml = f.iconImg
        ? `<img src="${esc(f.iconImg)}" alt="" class="facts__icon-img facts__icon-img--for-light" loading="lazy" />`
          + (f.iconImgDark ? `<img src="${esc(f.iconImgDark)}" alt="" class="facts__icon-img facts__icon-img--for-dark" loading="lazy" />` : '')
        : f.icon;
      // A fact that carries a document (f.cert) opens it as a pop-up picture when
      // its title — or its crest — is pressed; js/lightbox.js does the rest.
      const c = f.cert;
      const open = c
        ? ` data-lightbox="${esc(c.img)}" data-lightbox-title="${esc(L(f.k))}" data-lightbox-alt="${esc(L(c.alt))}" data-lightbox-caption="${esc(L(c.caption))}"`
          + (c.pdf ? ` data-lightbox-pdf="${esc(c.pdf)}"` : '')
          + (c.translation ? ` data-lightbox-translation="${esc(JSON.stringify(c.translation))}"` : '')
        : '';
      const title = c
        ? `<button type="button" class="facts__open"${open} aria-haspopup="dialog" title="${esc(L(c.hint))}">${esc(L(f.k))}<svg class="facts__open-ico" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg></button>`
        : esc(L(f.k));
      // More documents for the same line (a GPA letter), each its own button.
      const docs = (f.docs || []).map((d) =>
        `<button type="button" class="facts__doc" data-lightbox="${esc(d.img)}" data-lightbox-title="${esc(L(d.title))}" data-lightbox-alt="${esc(L(d.alt))}" data-lightbox-caption="${esc(L(d.caption))}"`
        + (d.pdf ? ` data-lightbox-pdf="${esc(d.pdf)}"` : '')
        + ` aria-haspopup="dialog"><svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>${esc(L(d.label))}</button>`).join('');
      return `
      <li>
        <span class="facts__icon${f.iconImg ? ' facts__icon--logo' : ''}"${open} aria-hidden="true">${iconHtml}</span>
        <span>
          <span class="facts__k">${title}</span>
          <span class="facts__v">${shown}</span>${docs ? `
          <span class="facts__docs">${docs}</span>` : ''}
        </span>
      </li>`;
    }).join('');
  }

  function renderTimeline() {
    $('#timeline').innerHTML =
      '<span class="timeline__progress" aria-hidden="true"></span>' +
      SITE.experience.map((e) => {
        const org = e.url
          ? `<a href="${esc(e.url)}" target="_blank" rel="noopener">${esc(L(e.org))}</a>`
          : esc(L(e.org));
        return `
        <li class="tl-item" data-reveal>
          <span class="tl-item__dot" aria-hidden="true"></span>
          <p class="tl-item__date">${esc(L(e.date))}</p>
          <div class="tl-item__body">
            <h3 class="tl-item__role">${esc(L(e.role))}</h3>
            <p class="tl-item__org">${org}</p>
            <ul class="tl-item__points">${L(e.points).map((p) => `<li>${p}</li>`).join('')}</ul>
          </div>
        </li>`;
      }).join('');
  }

  /** A project's cover — a plate drawn by tools/build-project-covers.mjs,
      signed — that opens the work itself. */
  function cover(slug, url, label) {
    if (!slug) return '';
    const src = `img/_web/projects/${slug}`;
    const img = `<img src="${src}@800.webp" srcset="${src}@800.webp 800w, ${src}.webp 1600w"
            sizes="(max-width: 820px) calc(100vw - 40px), (max-width: 1180px) 24vw, 380px"
            width="800" height="500" alt="${esc(label)}" loading="lazy" decoding="async" />`;
    return url
      ? `<a class="pcard__cover" href="${esc(url)}" target="_blank" rel="noopener" title="${esc(t('proj.open'))}">${img}</a>`
      : `<span class="pcard__cover">${img}</span>`;
  }

  function renderPubs() {
    const list = $('#pubs-list');
    if (!list || !SITE.publications) return;
    list.innerHTML = SITE.publications.map((p) => {
      const authors = p.authors.map((a, i) =>
        i === p.me ? `<b class="pub__me">${esc(a)}</b>` : esc(a)).join(', ');
      const links = p.links.map((l) =>
        `<a class="out" href="${esc(l.url)}" target="_blank" rel="noopener">${l.icon ? ICON[l.icon] : ''}<span>${esc(L(l.label))}</span></a>`).join('');
      return `
      <article class="pcard pcard--pub pcard--cover" data-reveal>
        <div class="pcard__meta">
          <span class="pcard__kind">${keepSep(esc(L(p.kind)))}</span>
          <span class="pcard__period">${esc(L(p.date))}</span>
          <span class="pcard__note">${keepSep(esc(L(p.field)))}<br>${keepSep(esc(L(p.extent)))}</span>
        </div>
        ${cover(p.cover, p.url, p.title)}
        <div class="pcard__body">
          <h3 class="pcard__title"><a href="${esc(p.url)}" target="_blank" rel="noopener">${esc(p.title)}</a></h3>
          <p class="pub__authors">${authors}</p>
          <p class="pub__venue">${esc(L(p.venue))}</p>
          <p class="pcard__desc">${esc(L(p.summary))}</p>
          <div class="pcard__foot">${links}
            <button class="pub__cite" type="button" data-bibtex="${esc(p.bibtex)}">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>
              <span data-cite-label>${esc(t('pubs.cite'))}</span>
            </button>
          </div>
        </div>
      </article>`;
    }).join('');
  }

  /* Copy BibTeX: the entry goes to the clipboard, the button says so. */
  function initCite() {
    document.addEventListener('click', async (e) => {
      const btn = e.target.closest('.pub__cite');
      if (!btn) return;
      const label = btn.querySelector('[data-cite-label]');
      let ok = false;
      try { await navigator.clipboard.writeText(btn.dataset.bibtex); ok = true; } catch (_) { /* no clipboard */ }
      if (!ok) {
        // older browsers, or a page without clipboard permission
        const ta = Object.assign(document.createElement('textarea'), { value: btn.dataset.bibtex });
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;opacity:0;pointer-events:none';
        document.body.appendChild(ta);
        ta.select();
        try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
        ta.remove();
      }
      label.textContent = t(ok ? 'pubs.copied' : 'pubs.copyFail');
      btn.classList.toggle('is-done', ok);
      clearTimeout(btn._t);
      btn._t = setTimeout(() => { label.textContent = t('pubs.cite'); btn.classList.remove('is-done'); }, 2200);
    });
  }

  function renderProjects() {
    $('#projects-grid').innerHTML = SITE.projects.map((p) => {
      const links = [];
      if (p.repo) links.push(`<a class="out" href="${esc(p.repo)}" target="_blank" rel="noopener">${ICON.github}<span>${esc(t('proj.code'))}</span></a>`);
      if (p.demo) links.push(`<a class="out" href="${esc(p.demo)}" target="_blank" rel="noopener">${esc(t('proj.live'))}</a>`);
      if (Array.isArray(p.links)) {
        p.links.forEach((link) => {
          if (!link?.url) return;
          links.push(`<a class="out" href="${esc(link.url)}" target="_blank" rel="noopener">${esc(L(link.label))}</a>`);
        });
      }
      const note = p.supervisor ? `<span class="pcard__note">${esc(p.supervisor)}</span>` : '';
      // A distinction the work itself earned (a forum it was presented at),
      // with the event and the letter that records it.
      const h = p.honour;
      const honour = h ? `
          <div class="pcard__honour">
            <p class="pcard__honour-k">${keepSep(esc(L(h.kicker)))}</p>
            <p class="pcard__honour-t">${esc(L(h.text))}</p>
            <div class="pcard__honour-links">${h.links.map((l) =>
              `<a class="out" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(L(l.label))}</a>`).join('')}</div>
          </div>` : '';
      return `
      <article class="pcard${p.featured ? ' pcard--featured' : ''}${p.cover ? ' pcard--cover' : ''}" data-reveal>
        <div class="pcard__meta">
          <span class="pcard__no" aria-hidden="true"></span>
          <span class="pcard__kind">${keepSep(esc(L(p.kind)))}</span>
          <span class="pcard__period">${esc(L(p.period))}</span>
          ${note}
        </div>
        ${cover(p.cover, p.coverUrl || p.demo || p.repo, `${p.title} — ${L(p.subtitle)}`)}
        <div class="pcard__body">
          <h3 class="pcard__title">${esc(p.title)}</h3>
          <p class="pcard__sub">${esc(L(p.subtitle))}</p>
          <p class="pcard__desc">${esc(L(p.desc))}</p>${honour}
          <ul class="tags pcard__tags">${p.tags.map((tg) => `<li>${esc(tg)}</li>`).join('')}</ul>
          <div class="pcard__foot">${links.join('')}</div>
        </div>
      </article>`;
    }).join('');
  }

  function renderRail() {
    $('#rail-track').innerHTML = SITE.skills.map((s) => `
      <article class="stage-card" data-reveal>
        <p class="stage-card__n">${esc(s.stage)}</p>
        <h3 class="stage-card__name">${esc(L(s.name))}</h3>
        <p class="stage-card__note">${esc(L(s.note))}</p>
        <ul class="tags stage-card__items">${s.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
      </article>`).join('');
  }

  function renderImpact() {
    $('#impact-stats').innerHTML = SITE.stats.map((s) => `
      <li data-reveal>
        <span class="impact__v">${figure(s)}</span>
        <span class="impact__l">${esc(L(s.label))}</span>
      </li>`).join('');
  }

  function renderTeaching() {
    // Flat children so the grid can seat the figure in the margin and the
    // text on the spine without changing the reading order.
    $('#platforms').innerHTML = SITE.teaching.platforms.map((p) => `
      <article class="plat" data-reveal>
        <span class="plat__icon" aria-hidden="true">${ICON[p.icon] || ''}</span>
        <h3 class="plat__name">${esc(L(p.name))}</h3>
        <p class="plat__desc">${esc(L(p.desc))}</p>
        <p class="plat__stat">${plus(p.stat)}</p>
        <p class="plat__stat-l">${esc(L(p.statLabel))}</p>
        <a class="out plat__cta" href="${esc(p.url)}" target="_blank" rel="noopener">${esc(L(p.cta))}</a>
      </article>`).join('');

    $('#courses').innerHTML = SITE.teaching.courses.map((c) => `
      <article class="course" data-reveal>
        <img class="course__img" src="${esc(c.image)}" alt="${esc(L(c.title))}" loading="lazy" />
        <h4 class="course__title">${esc(L(c.title))}</h4>
        <div class="course__links">
          <a class="out" href="${esc(c.udemy)}" target="_blank" rel="noopener">Udemy</a>
          <a class="out" href="${esc(c.youtube)}" target="_blank" rel="noopener">YouTube</a>
        </div>
      </article>`).join('');
  }

  function renderAwards() {
    $('#awards-grid').innerHTML = SITE.achievements.map((a) => `
      <article class="award" data-reveal>
        <div class="award__side">
          <span class="award__icon" aria-hidden="true">${a.icon}</span>
          <p class="award__meta">${keepSep(esc(L(a.meta)))}</p>
        </div>
        <div class="award__body">
          <h3 class="award__title">${esc(L(a.title))}</h3>
          <p class="award__desc">${esc(L(a.desc))}</p>
          ${a.links.length ? `<div class="award__links">${a.links.map((l) =>
            `<a class="out" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(L(l.label))}</a>`).join('')}</div>` : ''}
          ${a.press && a.press.length ? `<p class="award__press"><span class="award__press-k">${esc(t('awards.press'))}</span>${a.press.map((l) =>
            `<a class="out" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(L(l.label))}</a>`).join('')}</p>` : ''}
        </div>
      </article>`).join('');
  }

  function renderRecs() {
    // A recommendation is kept whole, as its author wrote it — every word is in
    // the page. Each opens on its first three lines; "See more" shows the rest
    // (initRecs). A blank line in the text is a paragraph break.
    $('#recs-grid').innerHTML = SITE.recommendations.map((r, i) => `
      <blockquote class="rec" data-reveal>
        <p class="rec__mark" aria-hidden="true">&ldquo;</p>
        <div class="rec__body">
          <div class="rec__text" id="rec-text-${i}">${esc(L(r.text)).split(/\n{2,}/).map((p) => `<p>${p}</p>`).join('')}</div>
          <button class="rec__more" type="button" aria-expanded="false" aria-controls="rec-text-${i}" hidden>
            <span class="rec__more-label">${esc(t('recs.more'))}</span>
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2"
              stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
          </button>
        </div>
        <footer class="rec__who">
          ${r.linkedin
            ? `<a class="rec__avatar-link" href="${esc(r.linkedin)}" target="_blank" rel="noopener" aria-label="${esc(r.name)} — LinkedIn"><img class="rec__avatar" src="${esc(r.avatar)}" alt="${esc(r.name)}" loading="lazy" width="40" height="40" /></a>`
            : `<img class="rec__avatar" src="${esc(r.avatar)}" alt="${esc(r.name)}" loading="lazy" width="40" height="40" />`}
          <span>
            <span class="rec__name">${esc(r.name)}</span>
            <span class="rec__role">${esc(L(r.role))}</span>
          </span>
        </footer>
      </blockquote>`).join('');
  }

  /* ══════════════════════════════════════════════════════════
     RECOMMENDATIONS — three lines each, "See more" for the rest
     ══════════════════════════════════════════════════════════ */
  function initRecs() {
    const grid = $('#recs-grid');
    if (!grid) return;
    const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Which letters run past three lines depends on the width and the font, so
    // this is measured again whenever either changes. A letter that fits shows
    // whole, with no button.
    const measure = () => {
      $$('.rec', grid).forEach((rec) => {
        if (rec.classList.contains('is-open')) return;
        const text = $('.rec__text', rec);
        const more = text.scrollHeight > text.clientHeight + 2;
        rec.classList.toggle('has-more', more);
        $('.rec__more', rec).hidden = !more;
      });
    };

    const settle = (text) => {
      text.style.maxHeight = '';
      // Everything below has moved: let the scroll-driven effects re-measure.
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    };

    const toggle = (rec) => {
      const text = $('.rec__text', rec);
      const btn = $('.rec__more', rec);
      const open = !rec.classList.contains('is-open');
      const from = text.getBoundingClientRect().height;

      // Closing a long letter from its foot: bring its top back into view first,
      // so the reader is not left further down the page.
      if (!open) {
        const top = rec.getBoundingClientRect().top;
        const bar = ($('#nav') || {}).offsetHeight || 0;
        if (top < bar) window.scrollTo({ top: window.scrollY + top - bar - 16, behavior: 'instant' });
      }

      rec.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
      $('.rec__more-label', btn).textContent = t(open ? 'recs.less' : 'recs.more');

      if (reduced()) { settle(text); return; }
      const to = open
        ? text.scrollHeight
        : parseFloat(getComputedStyle(text).lineHeight) * 3;
      text.style.maxHeight = `${from}px`;
      void text.offsetHeight;                 // start the transition from here
      text.style.maxHeight = `${to}px`;
      let done = false;
      const end = () => { if (!done) { done = true; settle(text); } };
      text.addEventListener('transitionend', end, { once: true });
      setTimeout(end, 700);                   // in case no transition runs
    };

    // One listener for the grid: it survives the re-render a language switch does.
    grid.addEventListener('click', (e) => {
      const btn = e.target.closest('.rec__more');
      if (btn) toggle(btn.closest('.rec'));
    });

    document.addEventListener('site:rendered', () => requestAnimationFrame(measure));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    if ('ResizeObserver' in window) {
      let w = 0;
      new ResizeObserver((entries) => {
        const now = Math.round(entries[0].contentRect.width);
        if (now !== w) { w = now; measure(); }
      }).observe(grid);
    } else {
      window.addEventListener('resize', measure, { passive: true });
    }
  }

  /* Certificates are rendered by js/certificates.js from
     data/certificates.json — see tools/build-certificates.mjs. */

  function renderSocial() {
    const l = SITE.links;
    const items = [
      ['GitHub', l.github, 'github'], ['LinkedIn', l.linkedin, 'linkedin'],
      ['ORCID', l.orcid, 'orcid'], ['Credly', l.credly, 'credly'],
      ['YouTube', l.youtube, 'youtube'], ['Hugging Face', l.huggingface, 'hf'],
      ['Kaggle', l.kaggle, 'kaggle'], ['Udemy', l.udemy, 'udemy'],
      ['Medium', l.medium, 'medium'], ['X', l.x, 'x'], ['Facebook', l.facebook, 'facebook'],
      ['WhatsApp', l.whatsapp, 'whatsapp']
    ];
    $('#social-grid').innerHTML = items.map(([label, url, icon]) =>
      `<a class="soc" href="${esc(url)}" target="_blank" rel="noopener">${ICON[icon]}<span>${esc(label)}</span></a>`).join('');

    $('#foot-links').innerHTML = items.slice(0, 6).map(([label, url, icon]) =>
      `<a class="foot__link" href="${esc(url)}" target="_blank" rel="noopener" aria-label="${esc(label)}">${ICON[icon]}</a>`).join('');
  }

  function renderDots() {
    const sections = $$('[data-section]');
    $('.dots').innerHTML = sections.map((s) => {
      const id = s.id;
      const key = { hero: 'nav.about', about: 'nav.about', work: 'nav.work', projects: 'nav.projects',
        pubs: 'nav.pubs', skills: 'nav.skills', impact: 'impact.eyebrow', teaching: 'nav.teaching', awards: 'nav.awards',
        recs: 'recs.eyebrow', certs: 'nav.certs', gallery: 'gallery.eyebrow', card: 'card.eyebrow',
        contact: 'nav.contact', fatfooter: 'nav.contact' }[id];
      const label = id === 'hero' ? 'Top' : t(key) || id;
      return `<a class="dots__item" href="#${id}" aria-label="${esc(label)}"><span class="dots__label">${esc(label)}</span></a>`;
    }).join('');
  }

  function renderAll() {
    renderHeroStats(); renderAbout(); renderTimeline(); renderProjects(); renderPubs();
    renderRail(); renderImpact(); renderTeaching(); renderAwards();
    renderRecs(); renderSocial(); renderDots();
    document.dispatchEvent(new CustomEvent('site:rendered'));
  }

  /* ══════════════════════════════════════════════════════════
     I18N
     ══════════════════════════════════════════════════════════ */
  function applyI18n() {
    $$('[data-i18n]').forEach((el) => {
      const v = t(el.dataset.i18n);
      if (!v) return;
      // The only strings carrying markup are our own <strong> emphasis.
      if (v.includes('<strong>')) el.innerHTML = v;
      else el.textContent = v;
    });
    $$('[data-i18n-attr]').forEach((el) => {
      el.dataset.i18nAttr.split(',').forEach((pair) => {
        const [attr, key] = pair.split(':').map((s) => s.trim());
        const v = t(key);
        if (attr && v) el.setAttribute(attr, v);
      });
    });
    // Section labels carry their counterpart in the other script — the
    // site is written in both, and says so in every margin.
    const other = lang === 'ar' ? 'en' : 'ar';
    $$('[data-i18n-alt]').forEach((el) => {
      el.textContent = (window.I18N[other] && window.I18N[other][el.dataset.i18nAlt]) || '';
      el.lang = other;
      el.dir = other === 'ar' ? 'rtl' : 'ltr';
    });
  }

  function setLang(next, { persist = true } = {}) {
    lang = next === 'ar' ? 'ar' : 'en';
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    if (persist) { try { localStorage.setItem('ma-lang', lang); } catch (_) { /* private mode */ } }
    applyI18n();
    renderAll();
    startRoleRotator();
    document.dispatchEvent(new CustomEvent('site:lang', { detail: { lang } }));
  }

  function initLang() {
    const url = new URLSearchParams(location.search).get('lang');
    let saved = null;
    try { saved = localStorage.getItem('ma-lang'); } catch (_) { /* ignore */ }
    setLang(url || saved || 'en', { persist: !!url });

    $('#lang-toggle').addEventListener('click', () => setLang(lang === 'en' ? 'ar' : 'en'));
  }

  /* ══════════════════════════════════════════════════════════
     ROLE ROTATOR
     Every role is on screen at once, as an index. The rotation
     is a gold hairline stepping down the list — one current
     role at a time, nothing typed or deleted.
     ══════════════════════════════════════════════════════════ */
  let rotatorTimer = null;
  function startRoleRotator() {
    clearInterval(rotatorTimer);
    const list = $('#role-rotator');
    if (!list) return;
    const roles = L(SITE.person.roles);
    list.innerHTML = roles.map((r) => `<li>${esc(r)}</li>`).join('');

    const items = $$('li', list);
    let i = 0;
    const step = () => items.forEach((li, n) => li.classList.toggle('is-current', n === i));
    step();

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    rotatorTimer = setInterval(() => {
      if (document.hidden) return;
      i = (i + 1) % items.length;
      step();
    }, 2600);
  }

  /* ══════════════════════════════════════════════════════════
     NAV
     ══════════════════════════════════════════════════════════ */
  function initNav() {
    const nav = $('#nav');
    const links = $('#nav-links');
    const burger = $('#nav-burger');

    const onScroll = () => {
      nav.classList.toggle('is-stuck', window.scrollY > 40);
      $('#to-top').classList.toggle('is-on', window.scrollY > 700);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    burger.addEventListener('click', () => {
      const open = links.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
      document.body.style.overflow = open ? 'hidden' : '';
    });
    links.addEventListener('click', (e) => {
      if (e.target.closest('a')) {
        links.classList.remove('is-open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });

    $('#to-top').addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Scroll spy for nav links + dots
    const sections = $$('[data-section]');
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const id = en.target.id;
        $$('.nav__links a').forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + id));
        $$('.dots__item').forEach((d) => d.classList.toggle('is-active', d.getAttribute('href') === '#' + id));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));
  }

  /* ══════════════════════════════════════════════════════════
     COUNTERS
     ══════════════════════════════════════════════════════════ */
  function initCounters() {
    const seen = new WeakSet();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting || seen.has(en.target)) return;
        seen.add(en.target);
        const target = Number(en.target.dataset.count) || 0;
        const suffix = en.target.dataset.suffix || '';
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          en.target.textContent = target.toLocaleString() + suffix;
          return;
        }
        const dur = 1500;
        const t0 = performance.now();
        const step = (now) => {
          const p = Math.min((now - t0) / dur, 1);
          const eased = 1 - Math.pow(1 - p, 3);
          en.target.textContent = Math.round(target * eased).toLocaleString() + suffix;
          if (p < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      });
    }, { threshold: 0.5 });

    document.addEventListener('site:rendered', () => {
      $$('[data-count]').forEach((el) => io.observe(el));
    });
  }

  /* ══════════════════════════════════════════════════════════
     ENQUIRY FORM
     ══════════════════════════════════════════════════════════ */
  function initForm() {
    const form = $('#enquiry-form');
    const status = $('#form-status');
    const submit = $('#enquiry-submit');
    const submitLabel = submit.querySelector('span');

    const setErr = (id, msgKey) => {
      const field = $('#' + id).closest('.field');
      field.classList.add('is-bad');
      if (!field.querySelector('.field__err')) {
        const p = document.createElement('p');
        p.className = 'field__err';
        field.appendChild(p);
      }
      field.querySelector('.field__err').textContent = t(msgKey);
    };
    const clearErrs = () => $$('.field.is-bad', form).forEach((f) => {
      f.classList.remove('is-bad');
      const e = f.querySelector('.field__err');
      if (e) e.remove();
    });

    const say = (msg, kind) => {
      status.textContent = msg;
      status.className = 'form-status' + (kind ? ' is-' + kind : '');
    };

    // A person takes a few seconds between first touching the form and sending
    // it; a script that fills and submits in one go does not. Too fast is never
    // dropped silently — the visitor is asked to press Send again.
    const MIN_FILL_MS = 2500;
    let touchedAt = 0;
    const touch = () => { if (!touchedAt) touchedAt = performance.now(); };
    form.addEventListener('focusin', touch);
    form.addEventListener('input', touch);

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      clearErrs();
      say('', '');

      // Honeypot — a bot filled the hidden field. Pretend success, send nothing.
      if ($('#company').value.trim() !== '') { say(t('contact.ok'), 'ok'); form.reset(); return; }

      const name = $('#f-name').value.trim().slice(0, 120);
      const email = $('#f-email').value.trim().slice(0, 254);
      const topic = $('#f-topic').value;
      const message = $('#f-message').value.trim().slice(0, 5000);

      let bad = false;
      if (!name)                        { setErr('f-name', 'contact.errName');  bad = true; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) { setErr('f-email', 'contact.errEmail'); bad = true; }
      if (message.length < 10)          { setErr('f-message', 'contact.errMsg'); bad = true; }
      if (bad) { $('.field.is-bad input, .field.is-bad textarea', form)?.focus(); return; }

      if (!touchedAt || performance.now() - touchedAt < MIN_FILL_MS) {
        touch();
        say(t('contact.errFast'), 'err');
        return;
      }

      const topicLabel = $('#f-topic').selectedOptions[0].textContent.trim();
      const subject = `Portfolio enquiry — ${topicLabel} — ${name}`;

      submit.disabled = true;
      submitLabel.textContent = t('contact.sending');

      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name,
            email,
            topic: topicLabel,
            message,
            _subject: subject,
            _replyto: email,          // replying to the notification reaches the sender
            _template: 'table',
            _captcha: 'false'
          })
        });

        let json = {};
        try { json = await res.json(); } catch (_) { /* non-JSON error page */ }

        // FormSubmit answers { success: "true" | true, message }
        const ok = res.ok && String(json.success) === 'true';
        if (!ok) throw new Error(json.message || 'send failed');

        say(t('contact.ok'), 'ok');
        form.reset();
      } catch (err) {
        // Delivery failed — don't lose the visitor's message. Offer the
        // pre-filled mail draft as a manual fallback.
        showMailFallback({ name, email, topicLabel, message, subject });
      } finally {
        submit.disabled = false;
        submitLabel.textContent = t('contact.send');
      }
    });

    /** Last resort: a ready-to-send draft, so a failed POST never
        means the visitor has to retype anything. */
    function showMailFallback({ name, email, topicLabel, message, subject }) {
      say(t('contact.err'), 'err');
      const body = `${message}\n\n—\nFrom: ${name} <${email}>\nTopic: ${topicLabel}`;
      const href = `mailto:${NOTIFY_EMAIL}?subject=${encodeURIComponent(subject)}` +
                   `&body=${encodeURIComponent(body)}`;

      let link = $('#form-mail-fallback');
      if (!link) {
        link = document.createElement('a');
        link.id = 'form-mail-fallback';
        link.className = 'btn btn--ghost btn--sm form-fallback';
        status.after(link);
      }
      link.href = href;
      link.textContent = t('contact.errMail');
    }
  }

  /* ══════════════════════════════════════════════════════════
     CHATBOT LOADER — nothing loads until the user asks for it
     ══════════════════════════════════════════════════════════ */
  function initBotLoader() {
    const fab = $('#bot-fab');
    let loading = false;

    const load = async () => {
      if (loading) return;
      loading = true;
      fab.classList.add('is-loading');

      const css = document.createElement('link');
      css.rel = 'stylesheet';
      css.href = 'css/chatbot.css';
      document.head.appendChild(css);

      const load1 = (src) => new Promise((res, rej) => {
        const s = document.createElement('script');
        s.src = src; s.onload = res; s.onerror = rej;
        document.body.appendChild(s);
      });

      try {
        await load1('js/security.js');
        await load1('js/providers.js');
        await load1('js/retriever.js');
        await load1('js/chatbot.js');
        window.MahmoudAI.mount({ lang, t });
        window.MahmoudAI.open();
        fab.removeEventListener('click', load);
        fab.addEventListener('click', () => window.MahmoudAI.toggle());
      } catch (_) {
        loading = false;
        fab.classList.remove('is-loading');
      } finally {
        fab.classList.remove('is-loading');
      }
    };

    fab.addEventListener('click', load);
    document.addEventListener('site:lang', (e) => {
      if (window.MahmoudAI) window.MahmoudAI.setLang(e.detail.lang, t);
    });
  }

  /* ══════════════════════════════════════════════════════════
     BOOT
     ══════════════════════════════════════════════════════════ */
  /* The film: the YouTube player is created only when Play is pressed, so the
     page loads a 50 KB poster instead of YouTube's scripts. Warm the
     connection when the pointer comes near. */
  function initFilm() {
    const btn = $('#film-play');
    if (!btn) return;
    const host = 'https://www.youtube-nocookie.com';
    let warmed = false;
    const warm = () => {
      if (warmed) return; warmed = true;
      for (const href of [host, 'https://www.google.com']) {
        const l = document.createElement('link'); l.rel = 'preconnect'; l.href = href; l.crossOrigin = ''; document.head.appendChild(l);
      }
    };
    btn.addEventListener('pointerenter', warm, { once: true });
    btn.addEventListener('focus', warm, { once: true });
    btn.addEventListener('click', () => {
      const f = document.createElement('iframe');
      f.src = `${host}/embed/${btn.dataset.yt}?autoplay=1&rel=0&modestbranding=1&playsinline=1&hl=${lang === 'ar' ? 'ar' : 'en'}`;
      f.title = btn.getAttribute('aria-label');
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      f.referrerPolicy = 'strict-origin-when-cross-origin';
      btn.replaceWith(f);
      f.focus();
    }, { once: true });
  }

  /* The signature at the close writes itself once, when the artwork comes
     into view. It is watched through the plate, since the artwork crops
     part of it on narrow screens. Without this script it is simply there,
     whole. */
  function initSignature() {
    const mark = $('#sigmark-close');
    if (!mark || !('IntersectionObserver' in window)) return;
    mark.classList.add('is-armed');
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      mark.classList.add('is-signed');
      io.disconnect();
    }, { threshold: 0.6 });
    io.observe(mark.closest('.fatfooter__img') || mark);
  }

  function boot() {
    $('#year').textContent = new Date().getFullYear();
    // Listeners first — initLang() renders and fires site:rendered.
    initNav();
    initCounters();
    initForm();
    initBotLoader();
    initFilm();
    initSignature();
    initCite();
    initRecs();
    initLang();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.MASite = { get lang() { return lang; }, t, L };
})();
