/* THE AECNOVA — site behavior. Content comes from config.js; this file
   just renders it and wires up interactions. You shouldn't need to edit
   this file for normal content updates. */
(function(){
  const CFG = window.AECNOVA_CONFIG;
  const ICONS = window.AECNOVA_ICONS;
  const waLink = () => `https://wa.me/${CFG.contact.whatsappNumber}?text=${encodeURIComponent(CFG.contact.whatsappMessage)}`;


  /* ---------------- NAV ---------------- */
  function renderNav(active){
    const links = [
      ["index.html","Home"],["services.html","Services"],["about.html","About"],
      ["projects.html","Projects"],["process.html","Process"],["why-us.html","Why Us"],["contact.html","Contact"]
    ];
    const linkHtml = (cls) => links.map(([href,label]) =>
      `<a href="${href}" class="${active===href?'active':''}" ${active===href?'aria-current="page"':''}>${label}</a>`).join("");

    const nav = document.getElementById('site-nav');
    if(!nav) return;
    nav.innerHTML = `
    <nav class="nav" aria-label="Primary">
      <div class="nav-inner">
        <a href="index.html" class="brand" aria-label="${CFG.company.name} home">
          <span class="brand-mark">A</span>
          <span class="brand-word">${CFG.company.name}<span>MEPF BIM &amp; CAD Solutions</span></span>
        </a>
        <div class="nav-links">${linkHtml()}</div>
        <div class="nav-cta">
          <a href="contact.html" class="btn btn-outline">Request a Quote</a>
          <button class="nav-toggle" id="navToggle" aria-label="Open menu" aria-expanded="false">${ICONS.menu}</button>
        </div>
      </div>
    </nav>
    <div class="mobile-menu" id="mobileMenu">
      <div class="mobile-menu-head">
        <span class="brand-word" style="color:#fff">${CFG.company.name}</span>
        <button class="mobile-menu-close" id="mobileMenuClose" aria-label="Close menu">${ICONS.close}</button>
      </div>
      ${links.map(([href,label]) => `<a href="${href}">${label}</a>`).join("")}
      <a href="contact.html" class="btn btn-outline-light btn-block">Request a Quote</a>
    </div>`;

    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('mobileMenu');
    const closeBtn = document.getElementById('mobileMenuClose');
    toggle.addEventListener('click', ()=>{ menu.classList.add('open'); toggle.setAttribute('aria-expanded','true'); document.body.style.overflow='hidden'; });
    closeBtn.addEventListener('click', ()=>{ menu.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); document.body.style.overflow=''; });
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', ()=>{ menu.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); document.body.style.overflow=''; }));
    document.addEventListener('keydown', e => { if(e.key === 'Escape' && menu.classList.contains('open')) { menu.classList.remove('open'); toggle.setAttribute('aria-expanded','false'); document.body.style.overflow=''; toggle.focus(); } });
  }

  /* ---------------- FOOTER ---------------- */
  function renderFooter(){
    const el = document.getElementById('site-footer');
    if(!el) return;
    el.innerHTML = `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <span class="brand-word">${CFG.company.name}</span>
            <p>${CFG.company.tagline}</p>
            <p>Professional MEPF BIM, CAD, coordination, documentation and quantity takeoff support for AEC and construction teams.</p>
            <div class="footer-social">
              ${CFG.contact.linkedinCompany ? `<a href="${CFG.contact.linkedinCompany}" target="_blank" rel="noopener" aria-label="LinkedIn">${ICONS.linkedin}</a>` : ''}
              <a href="${waLink()}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICONS.whatsapp}</a>
            </div>
          </div>
          <div>
            <h4>Navigate</h4>
            <ul>
              <li><a href="index.html">Home</a></li>
              <li><a href="services.html">Services</a></li>
              <li><a href="about.html">About</a></li>
              <li><a href="projects.html">Projects</a></li>
              <li><a href="process.html">Process</a></li>
              <li><a href="contact.html">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Services</h4>
            <ul>
              ${CFG.services.slice(0,6).map(s=>`<li><a href="services.html#${s.id}">${s.title}</a></li>`).join("")}
            </ul>
          </div>
          <div>
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:${CFG.contact.email}">${CFG.contact.email}</a></li>
              <li><a href="tel:${CFG.contact.whatsappNumber}">${CFG.contact.phoneDisplay}</a></li>
              <li><a href="${waLink()}" target="_blank" rel="noopener">WhatsApp Us</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${CFG.company.year} ${CFG.company.name}. All rights reserved.</span>
          <ul>
            <li><a href="privacy.html">Privacy Policy</a></li>
            <li><a href="terms.html">Terms &amp; Conditions</a></li>
          </ul>
        </div>
      </div>
    </footer>`;
  }

  /* ---------------- WHATSAPP FLOAT ---------------- */
  function renderWaFloat(){
    const el = document.getElementById('wa-float');
    if(!el) return;
    el.innerHTML = `<a class="wa-float" href="${waLink()}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${ICONS.whatsapp}</a>`;
  }

  /* wire up any static elements with data-wa-link */
  function wireWaLinks(){
    document.querySelectorAll('[data-wa-link]').forEach(a => a.href = waLink());
    document.querySelectorAll('[data-phone-display]').forEach(el => el.textContent = CFG.contact.phoneDisplay);
    document.querySelectorAll('[data-email]').forEach(el => { el.textContent = CFG.contact.email; el.href = `mailto:${CFG.contact.email}`; });
  }

  /* ---------------- SERVICES ---------------- */
  function renderServiceCards(targetSel, opts={}){
    const el = document.querySelector(targetSel);
    if(!el) return;
    const list = opts.limit ? CFG.services.slice(0, opts.limit) : CFG.services;
    if(opts.full){
      el.innerHTML = list.map(s => `
        <section class="service-group" id="${s.id}">
          <div class="service-group-head">
            <span class="eyebrow">${s.group || "MEPF Services"}</span>
            <h2>${s.title}</h2>
            <p>${s.short}</p>
          </div>
          <div class="service-points">
            ${s.points.map(point => `<div class="service-point"><span>${point}</span></div>`).join("")}
          </div>
        </section>`).join("");
      return;
    }
    el.innerHTML = list.map(s => `
      <article class="card tick-frame service-card" id="${s.id}">
        <div class="card-icon">${ICONS[s.icon] || ICONS.cube}</div>
        <p class="service-kicker">${s.group || "MEPF Services"}</p>
        <h3>${s.title}</h3>
        <p>${s.short}</p>
      </article>
    `).join("");
  }

  /* ---------------- SOFTWARE / STANDARDS BADGES ---------------- */
  function renderBadges(targetSel, items){
    const el = document.querySelector(targetSel);
    if(!el) return;
    el.innerHTML = items.map(i => `<span class="tag" style="font-size:12px;padding:8px 14px;">${i}</span>`).join("");
  }

  /* ---------------- PROJECTS ---------------- */
  function renderProjects(targetSel){
    const el = document.querySelector(targetSel);
    if(!el) return;
    const filters = document.getElementById('projectFilters');
    const categories = [...new Set(CFG.projects.map(p => p.category).filter(Boolean))];
    if(filters){
      filters.innerHTML = `<button type="button" class="project-filter active" data-filter="all" aria-pressed="true">All Projects</button>` +
        categories.map(cat => `<button type="button" class="project-filter" data-filter="${cat}" aria-pressed="false">${cat}</button>`).join("");
    }
    const renderCards = (category="all") => {
      const projects = CFG.projects.filter(p => category === "all" || p.category === category);
      el.innerHTML = projects.map(p => {
        const i = CFG.projects.indexOf(p);
        return `
        <article class="proj-card tick-frame" data-category="${p.category || ""}">
          <button class="proj-image" type="button" data-lightbox="${i}" aria-label="View project: ${p.name}">
            ${p.image ? `<img src="${p.image}" alt="${p.name} — ${p.discipline || "MEPF project"}" loading="lazy" decoding="async">` : `<span class="project-placeholder" aria-hidden="true">${ICONS.upload}</span>`}
          </button>
          <div class="proj-body">
            <div class="proj-loc">${p.category || p.discipline || ""} · ${p.location}${p.lod ? ' · '+p.lod : ''}</div>
            <h3>${p.name}</h3>
            ${(p.role || p.software) ? `<p class="project-meta">${[p.role, p.software].filter(Boolean).join(' · ')}</p>` : ''}
            <p>${p.description}</p>
            <div class="tag-row">${p.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</div>
          </div>
        </article>`;
      }).join("");
      el.querySelectorAll('[data-lightbox]').forEach(btn => btn.addEventListener('click', () => {
        const p = CFG.projects[Number(btn.dataset.lightbox)];
        openLightbox(p);
      }));
    };
    renderCards();
    if(filters){
      filters.querySelectorAll('[data-filter]').forEach(btn => btn.addEventListener('click', () => {
        filters.querySelectorAll('[data-filter]').forEach(b => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        renderCards(btn.dataset.filter);
      }));
    }
  }

  function openLightbox(p){
    const lb = document.getElementById('lightbox');
    if(!lb) return;
    lb.innerHTML = `
      <button class="lightbox-close" id="lightboxClose" aria-label="Close">${ICONS.close}</button>
      <div class="lightbox-inner">
        <div class="lightbox-img">${p.image ? `<img src="${p.image}" alt="${p.name} — ${p.discipline || "MEPF project"}">` : ICONS.upload}</div>
        <div class="lightbox-body">
          <div class="proj-loc">${p.location}${p.lod ? ' · '+p.lod : ''}</div>
          <h3 style="margin:6px 0 10px;">${p.name}</h3>
          ${(p.role || p.software) ? `<p style="font-family:var(--f-mono);font-size:11.5px;letter-spacing:.03em;color:var(--muted);margin-bottom:10px;">${[p.role, p.software].filter(Boolean).join(' · ')}</p>` : ''}
          <p style="color:var(--muted);font-size:14.5px;">${p.description}</p>
          <div class="tag-row" style="margin-top:14px;">${p.tags.map(t=>`<span class="tag">${t}</span>`).join("")}</div>
        </div>
      </div>`;
    lb.classList.add('open');
    const close = () => { lb.classList.remove('open'); document.removeEventListener('keydown', onKey); };
    const onKey = (e) => { if(e.key === 'Escape') close(); };
    document.getElementById('lightboxClose').addEventListener('click', close, {once:true});
    lb.addEventListener('click', (e)=>{ if(e.target === lb) close(); }, {once:true});
    document.addEventListener('keydown', onKey);
  }

  /* ---------------- FAQ ---------------- */
  function renderFAQ(targetSel){
    const el = document.querySelector(targetSel);
    if(!el) return;
    el.innerHTML = CFG.faqs.map((f,i) => `
      <div class="faq-item" id="faq-${i}">
        <button class="faq-q" aria-expanded="false">
          <span>${f.q}</span>
          <span class="icon-plus">${ICONS.plus}</span>
          <span class="icon-minus">${ICONS.minus}</span>
        </button>
        <div class="faq-a"><div class="faq-a-inner">${f.a}</div></div>
      </div>
    `).join("");

    el.querySelectorAll('.faq-item').forEach(item => {
      const btn = item.querySelector('.faq-q');
      btn.addEventListener('click', () => {
        const wasOpen = item.classList.contains('open');
        item.classList.toggle('open', !wasOpen);
        btn.setAttribute('aria-expanded', String(!wasOpen));
      });
    });
  }

  /* ---------------- PROCESS ---------------- */
  function renderProcess(targetSel){
    const el = document.querySelector(targetSel);
    if(!el) return;
    el.innerHTML = CFG.process.map((s,i) => `
      <div class="process-item">
        <div class="num">${s.step}</div>
        <h3>${s.title}</h3>
        <p>${s.description}</p>
        ${i < CFG.process.length-1 ? '<div class="process-line"></div>' : ''}
      </div>
    `).join("");
  }

  /* Contact inquiries use Netlify Forms (configured in contact.html).
     Do not intercept submission: the static-host form handler must receive it. */

  /* ---------------- INIT ---------------- */
  document.addEventListener('DOMContentLoaded', () => {
    const page = document.body.dataset.page || 'index.html';
    renderNav(page);
    renderFooter();
    renderWaFloat();
    wireWaLinks();

    if(document.querySelector('#servicesPreview')) renderServiceCards('#servicesPreview', {limit:8});
    if(document.querySelector('#servicesFull')) renderServiceCards('#servicesFull', {full:true});
    if(document.querySelector('#softwareBadges')) renderBadges('#softwareBadges', CFG.software);
    if(document.querySelector('#projectsGrid')) renderProjects('#projectsGrid');
    if(document.querySelector('#faqList')) renderFAQ('#faqList');
    if(document.querySelector('#processList')) renderProcess('#processList');
  });
})();
