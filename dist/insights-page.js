/* Insights & Events page. `items` is the single data source: add an entry and the featured slot, grid, filters,
   search and recent posts all update. Only the three entries below come from articella.com/blog (all dated Feb 9, 2026).
   Photos are Unsplash stock (free licence), not Articella photography. */
(() => {
  const PAGE = 6;          // cards per "Load more" step
  const RECENT_MIN = 6;    // Recent posts only appears once the library is big enough to need it
  const types = { insight: 'Insights', news: 'News', event: 'Events' };
  const items = [
    { type: 'insight', featured: true, slug: 'preventive-screenings-what-you-need-and-when', title: 'Preventive Screenings: What You Need and When',
      excerpt: 'Key checkups and immunizations by age, sex, and health risk.',
      date: '2026-02-09', url: 'https://www.articella.com/preventive-screenings-what-you-need-and-when/',
      img: 'assets/insights-screenings.jpg', alt: 'A stethoscope resting on a clinic bed', cta: 'Read Article',
      keywords: 'prevention checkups immunizations vaccines screening health risks' },
    { type: 'news', slug: 'now-accepting-more-insurance-plans', title: 'Now Accepting More Insurance Plans',
      excerpt: 'The practice has expanded the insurance plans it accepts, adding carriers such as Aetna and Cigna.',
      date: '2026-02-09', url: 'https://www.articella.com/now-accepting-more-insurance-plans/',
      img: 'assets/insights-insurance.jpg', alt: 'Three people laughing together over a laptop at a table', cta: 'Read More',
      keywords: 'insurance coverage aetna cigna plans billing' },
    { type: 'event', slug: 'free-wellness-qa-this-saturday', title: 'Free Wellness Q&A This Saturday',
      excerpt: 'Dr. Singh leads a free community health session at the Frisco Library.',
      date: '2026-02-09', url: 'https://www.articella.com/free-wellness-qa-this-saturday/',
      img: 'assets/insights-event.jpg', alt: 'Friends in conversation around a table', cta: 'View Details',
      keywords: 'community wellness q&a frisco library dr singh free session', note: 'Event announcement' }
  ];

  const fmt = d => new Date(d + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  const ic = {
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    arrow: '<path d="M5 12h14m-5-5 5 5-5 5"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
    back: '<path d="M19 12H5m5-5-5 5 5 5"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    pin: '<path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11Z"/><circle cx="12" cy="10" r="2.2"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>'
  };
  const svg = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ic[n]}</svg>`;
  // Brand-book pattern: concentric arches.
  const pattern = () => `<svg class="ins-pattern" viewBox="0 0 760 900" fill="none" stroke="currentColor" stroke-width="12" aria-hidden="true">${Array.from({ length: 11 }, (_, i) => { const r = 24 * (i + 1); return `<path d="M${300 - r} 900V280A${r} ${r} 0 0 1 ${300 + r} 280V900"/>`; }).join('')}</svg>`;

  const meta = it => `<span class="ins-tag">${types[it.type]}</span><span class="ins-date">${it.note ? it.note + ' · ' : ''}${fmt(it.date)}</span>`;
  // An entry with a `slug` has its own page (#/insights/<slug>); the others still open articella.com.
  const link = it => it.slug ? `href="#/insights/${it.slug}"` : `href="${it.url}" target="_blank" rel="noopener"`;
  const label = it => it.slug ? it.title : `${it.title} (opens articella.com)`;
  const card = it => `<article class="ins-card" data-reveal><a class="ins-card-link" ${link(it)} aria-label="${label(it)}"><div class="ins-img"><img src="${it.img}" alt="${it.alt}" loading="lazy"></div><div class="ins-card-body"><div class="ins-meta">${meta(it)}</div><h3>${it.title}</h3><p>${it.excerpt}</p><span class="ins-more">${it.cta} ${svg('arrow')}</span></div></a></article>`;
  const recent = () => {
    const list = [...items].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 4);
    return `<aside class="ins-recent"><h2>Recent posts</h2>${list.map(it => `<a ${link(it)}><img src="${it.img}" alt="" loading="lazy"><span><b>${it.title}</b><small>${fmt(it.date)}</small></span></a>`).join('')}</aside>`;
  };

  const page = () => {
    const f = items.find(i => i.featured) || items[0];
    return `<div class="ins-page" id="insPage">
<section class="ins-hero"><div class="ins-hero-copy">${pattern()}<span class="ins-kicker">PATIENT RESOURCES</span><h1>Insights, News &amp; Wellness Tips</h1><p>Health information, practice updates, and community events to keep you informed.</p></div><div class="ins-hero-img"><img src="assets/insights-hero.jpg" alt="Friends standing arm in arm looking out over hills at sunset"></div></section>
<section class="ins-featured" data-reveal><div class="ins-featured-card"><div class="ins-featured-img"><img src="${f.img}" alt="${f.alt}"></div><div class="ins-featured-copy"><span class="ins-kicker">FEATURED</span><div class="ins-meta">${meta(f)}</div><h2>${f.title}</h2><p>${f.excerpt}</p><a class="ins-more" ${link(f)} aria-label="${label(f)}">${f.cta} ${svg('arrow')}</a></div></div></section>
<section class="ins-library" id="insLibrary"><div class="ins-toolbar"><div class="ins-filters" role="group" aria-label="Filter by category">${['all', ...Object.keys(types)].map((k, i) => `<button type="button" data-ins-type="${k}" aria-pressed="${i === 0}" class="${i === 0 ? 'active' : ''}">${k === 'all' ? 'All' : types[k]}</button>`).join('')}</div><label class="ins-search">${svg('search')}<input id="insSearch" type="search" placeholder="Search articles and events" aria-label="Search articles and events" autocomplete="off"></label></div>
<p class="ins-count" id="insCount" aria-live="polite"></p>
<div class="ins-layout"><div class="ins-main"><div class="ins-grid" id="insGrid"></div>
<div class="ins-empty" id="insEmpty" hidden><h3>Nothing matches yet.</h3><p>Try a different word or category.</p><button type="button" class="ins-reset" data-ins-reset>${svg('x')} Reset search and filters</button></div>
<div class="ins-loadmore" id="insMoreWrap" hidden><button type="button" id="insMore">Load more</button></div></div>${items.length >= RECENT_MIN ? recent() : ''}</div></section>
<section class="ins-cta" data-reveal><div><h2>Questions about your care?</h2><p>Our Frisco team is happy to help you find the right next step.</p></div><div class="ins-cta-actions"><button type="button" class="button button-dark book-trigger">Explore appointments</button><a class="ins-call call-btn" href="tel:+12148726502">${svg('phone')} Call or text (214) 872-6502</a></div></section>
</div>`;
  };

  function init() {
    const root = document.getElementById('insPage');
    if (!root) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const st = { type: 'all', q: '', shown: PAGE };
    const grid = root.querySelector('#insGrid'), empty = root.querySelector('#insEmpty'), wrap = root.querySelector('#insMoreWrap'), count = root.querySelector('#insCount');
    const featured = items.find(i => i.featured) || items[0];

    const io = !reduce && 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 }) : null;
    const reveal = scope => scope.querySelectorAll('[data-reveal]:not(.in)').forEach(el => io ? io.observe(el) : el.classList.add('in'));

    function draw(animate) {
      const q = st.q.trim().toLowerCase();
      const pool = items.filter(i => (st.type === 'all' || i.type === st.type) && (!q || `${i.title} ${i.excerpt} ${i.keywords} ${types[i.type]}`.toLowerCase().includes(q)));
      // The featured piece already sits above the grid, so hide it there until the reader narrows the view.
      const list = st.type === 'all' && !q ? pool.filter(i => i !== featured) : pool;
      const apply = () => {
        grid.innerHTML = list.slice(0, st.shown).map(card).join('');
        empty.hidden = list.length > 0;
        wrap.hidden = list.length <= st.shown;
        count.textContent = `${list.length} ${list.length === 1 ? 'item' : 'items'}`;
        reveal(grid);
        grid.classList.remove('is-out');
      };
      if (animate && !reduce) { grid.classList.add('is-out'); setTimeout(apply, 160); } else apply();
    }
    const setType = t => { st.type = t; st.shown = PAGE; root.querySelectorAll('[data-ins-type]').forEach(b => { const on = b.dataset.insType === t; b.classList.toggle('active', on); b.setAttribute('aria-pressed', on); }); draw(true); };

    root.addEventListener('click', e => {
      const t = e.target.closest('[data-ins-type]'); if (t) return setType(t.dataset.insType);
      if (e.target.closest('#insMore')) { st.shown += PAGE; return draw(false); }
      if (e.target.closest('[data-ins-reset]')) { st.q = ''; root.querySelector('#insSearch').value = ''; setType('all'); }
    });
    root.querySelector('#insSearch').addEventListener('input', e => { st.q = e.target.value; st.shown = PAGE; draw(false); });
    reveal(root); draw(false);
  }

  // Article pages. Same hero, tag and date pattern, recent list and closing band as the listing, so the two read as one section.
  const plans = [
    ['Aetna', '', 'insurer-aetna.svg'],
    ['Cigna', '', 'insurer-cigna.svg'],
    ['UnitedHealthcare', '', 'insurer-uhc.svg'],
    ['Blue Cross Blue Shield', '', 'insurer-bcbs.svg'],
    ['Ambetter', 'Select plans', 'insurer-ambetter.png'],
    ['Medicare', 'Parts B and Advantage, PPO', 'insurer-medicare.svg']
  ];
  // Shared article shell: hero (arch pattern, back link, tag and date, title, deck), body, "More from Insights" list and closing band.
  const shell = (it, deck, body, band) => `<div class="ins-page ins-article" id="insPage">
<section class="ins-hero"><div class="ins-hero-copy">${pattern()}<a class="ins-back" href="#/insights">${svg('back')} All insights</a><div class="ins-meta">${meta(it)}</div><h1>${it.title}</h1><p>${deck}</p></div><div class="ins-hero-img"><img src="${it.img}" alt="${it.alt}"></div></section>
<section class="ins-art-layout"><article class="ins-art-body">
${body}
</article>
<aside class="ins-recent"><h2>More from Insights</h2>${items.filter(i => i !== it).map(i => `<a ${link(i)}><img src="${i.img}" alt="" loading="lazy"><span><b>${i.title}</b><small>${fmt(i.date)}</small></span></a>`).join('')}<a class="ins-recent-all" href="#/insights">View all insights ${svg('arrow')}</a></aside></section>
<section class="ins-cta" data-reveal><div><h2>${band[0]}</h2><p>${band[1]}</p></div><div class="ins-cta-actions"><button type="button" class="button button-dark book-trigger">Explore appointments</button><a class="ins-call call-btn" href="tel:+12148726502">${svg('phone')} Call or text (214) 872-6502</a></div></section>
</div>`;
  // Preventive screenings by age: [heading, [[screening, when], ...]]
  const ages = [
    ['In Your 20s – 30s', [['Blood Pressure Check', 'Every 2 years if normal, yearly if elevated.'], ['Cholesterol Test', 'Every 4–6 years if low risk.'], ['Pap Smear (Women)', 'Every 3 years starting at age 21.'], ['STI Screenings', 'As recommended based on lifestyle.']]],
    ['In Your 40s–50s', [['Mammogram (Women)', 'Every 1–2 years starting at 40.'], ['Colon Cancer Screening', 'Starting at 45 (earlier if family history).'], ['Diabetes Screening', 'Especially if overweight or with risk factors.'], ['Lung Cancer Screening', 'If you’ve smoked for years, ask your doctor.']]],
    ['In Your 60s and Beyond', [['Bone Density Test (DEXA)', 'Women at 65+, men at 70+.'], ['Vision and Hearing Tests', 'Every 1–2 years.'], ['Shingles and Pneumonia Vaccines', 'As recommended.']]]
  ];
  const articles = {
    'now-accepting-more-insurance-plans': it => shell(it, 'We’re making Articella’s thoughtful, physician led care more accessible than ever.',
`<div data-reveal><h2>We now accept insurance from the following providers:</h2>
<ul class="ins-plans">${plans.map(([n, d, l]) => `<li><span class="ins-plan-logo"><img src="assets/${l}" alt="" loading="lazy"></span><b>${n}</b>${d ? `<small>${d}</small>` : ''}</li>`).join('')}<li class="ins-plan-more"><b>And more to come</b></li></ul>
<div class="ins-art-note"><p>If you’re unsure whether your plan is covered, our team can help you verify benefits and walk you through what’s included.</p><div class="ins-art-links"><a class="ins-more" href="tel:+12148726502">${svg('phone')} Call or text (214) 872-6502</a><a class="ins-more" href="#/insurance">Insurance &amp; billing ${svg('arrow')}</a></div></div></div>
<div data-reveal><h2>Why This Matters</h2>
<p class="ins-art-lead">Insurance shouldn’t be a barrier to great care. But too often, it is.</p>
<p>At Articella, we believe in longer visits, stronger doctor-patient relationships, and a proactive approach to health. By expanding our accepted plans, we’re making that kind of care more affordable for more families.</p>
<p>We also offer transparent self pay and <a href="#/memberships">concierge plans</a> for those without insurance or with high deductible coverage.</p>
<p class="ins-art-close">Let’s make healthcare simpler and more human.</p></div>`,
      ['Questions about your coverage?', 'Our Frisco team can help you check your benefits before your visit.']),
    'preventive-screenings-what-you-need-and-when': it => shell(it, it.excerpt,
`<div data-reveal><h2>Preventive care</h2>
<p class="ins-art-lead">Preventive care isn’t just about catching illness early, it’s about staying ahead of it. By understanding what screenings you need and when, you can take a more active role in your long term health.</p></div>
<div data-reveal><h2>Screenings by Age</h2>
<div class="ins-ages">${ages.map(([h, list]) => `<section class="ins-age"><h3>${h}</h3><ul>${list.map(([n, d]) => `<li><b>${n}</b><span>${d}</span></li>`).join('')}</ul></section>`).join('')}</div></div>
<div data-reveal><h2>Your History Matters</h2>
<p>Screenings aren’t one-size-fits-all. Family history, personal risk factors, lifestyle, and even stress can change your roadmap. At Articella, we personalize your screening timeline based on your full story, not just your age.</p></div>`,
      ['Next Step', 'If you haven’t had a wellness check in over a year, schedule one today. Preventive care is one of the most powerful things you can do for your future self.']),
    'free-wellness-qa-this-saturday': it => shell(it, 'Join us for a relaxed, informative health talk with Dr. Rahul Singh, Articella’s founder and board certified physician.',
`<div data-reveal><span class="ins-soon">Coming Soon!!</span>
<h2>What We’ll Cover</h2>
<p>This community session is designed to help you:</p>
<ul class="ins-checks">${['Understand what preventive care looks like at every stage of life', 'Learn about longevity and precision medicine from gut testing to hormone health', 'Get clarity on concierge care, self pay plans, and how they compare with insurance', 'Ask your own health questions in a safe, open forum'].map(t => `<li>${svg('check')}<span>${t}</span></li>`).join('')}</ul>
<p>Whether you’re managing a chronic condition, curious about aging well, or just want to get to know the doctor behind Articella, this is the perfect space to do it.</p>
<p class="ins-art-lead">Free admission. Limited seating. Bring a friend and join us for an honest conversation about health, aging, and intentional care.</p></div>
<div class="ins-event" data-reveal>
<div><span class="ins-event-icon">${svg('pin')}</span><h3>Location</h3><p>10234 Coit Rd. Suite 100<br>Frisco, TX 75035<br>Ample parking available</p><a class="ins-more" href="https://maps.google.com/?q=10234%20Coit%20Rd%20Suite%20100%20Frisco%20TX%2075035" target="_blank" rel="noopener">Get directions ${svg('arrow')}</a></div>
<div><span class="ins-event-icon">${svg('clock')}</span><h3>Time</h3><p>Saturday<br>8:30 AM to 12:00 PM</p></div></div>`,
      ['Questions about the session?', 'Call or text our Frisco team and we will be happy to help.'])
  };
  const hashParts = () => (location.hash || '').replace(/^#\/?/, '').split(/[?#]/)[0].split('/');
  const articleSlug = () => { const [p, s] = hashParts(); return p === 'insights' && articles[s] ? s : ''; };

  function initArticle() {
    const root = document.getElementById('insPage');
    if (!root) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const io = !reduce && 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 }) : null;
    root.querySelectorAll('[data-reveal]').forEach(el => io ? io.observe(el) : el.classList.add('in'));
  }
  // app.js sets the title and description from the route name only, so an article sets its own once that has run.
  function syncMeta() {
    const s = articleSlug(); if (!s) return;
    const it = items.find(i => i.slug === s), m = document.querySelector('meta[name=description]');
    document.title = `${it.title} | Articella · Frisco, TX`;
    if (m) m.content = it.excerpt;
  }
  window.addEventListener('hashchange', syncMeta);
  window.addEventListener('load', syncMeta); // later scripts (locations.js) call render() on first load, so sync again once every script has run

  renderers.insights = () => {
    const s = articleSlug();
    if (s) { setTimeout(initArticle, 0); return articles[s](items.find(i => i.slug === s)); }
    setTimeout(init, 0); return page();
  };
  if (hashParts()[0] === 'insights') render();
})();
