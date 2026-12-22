/* Kre8ify programme page: sticky nav, revenue simulator, application form. */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* Change these ------------------------------------------------------- */
  const CONFIG = {
    whatsapp: '918377916115',
    // Optional: a form endpoint (Google Apps Script, Zapier, n8n, CRM webhook).
    // When set, every application is also sent there as JSON, with ad UTM tags.
    leadEndpoint: '',
  };

  /* Nav background, and the phone bar: on after the hero, off at the last form */
  const nav = $('.nav'), bar = $('.bar'), hero = $('.hero'), apply = $('#apply-end');
  const onScroll = () => {
    nav.classList.toggle('is-stuck', scrollY > 30);
    const past = hero.getBoundingClientRect().bottom < innerHeight * 0.6;
    bar.classList.toggle('is-on', past && apply.getBoundingClientRect().top > innerHeight * 0.7);
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Sections rise in once */
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); seen.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('[data-rise]').forEach((el) => seen.observe(el));

  /* Revenue simulator */
  const sim = $('#sim');
  const num = (n) => Math.round(n).toLocaleString('en-IN');
  const run = () => {
    const v = Object.fromEntries($$('input', sim).map((i) => [i.name, +i.value]));
    const leads = Math.floor(v.spend / v.cpl);
    const customers = Math.floor(leads * v.close / 100);
    const revenue = customers * v.order;
    const roas = revenue / v.spend;
    const set = (id, text) => { $(id).textContent = text; };
    set('#o-spend', `₹${num(v.spend)}`); set('#o-cpl', `₹${num(v.cpl)}`);
    set('#o-close', `${v.close}%`); set('#o-order', `₹${num(v.order)}`);
    set('#r-spend', `₹${num(v.spend)}`); set('#r-leads', num(leads));
    set('#r-cust', num(customers)); set('#r-rev', `₹${num(revenue)}`);
    set('#r-roas', `${roas.toFixed(1)}x return on ad spend`);
    set('#r-say', roas < 1 ? 'This campaign loses money. Would you fix the offer, the targeting or the follow-up?'
      : roas < 3 ? 'It earns more than it spends. Now try a lower cost per lead, or a better close rate.'
      : 'Strong. This is the number a client pays a performance marketer to find.');
    $('#w-leads').style.setProperty('--w', '84%');
    $('#w-cust').style.setProperty('--w', `${50 + Math.min(v.close, 20) * 1.1}%`);
  };
  sim.addEventListener('input', run);
  run();

  /* Application forms (hero and end of page): validate, notify trackers, open WhatsApp */
  const forms = $$('[data-form]');
  const phoneOk = (v) => /^(?:\+?91|0)?[6-9]\d{9}$/.test(v.replace(/[\s()-]/g, ''));
  forms.forEach((form) => {
    const err = (name) => $(`[id$=-${name}-err]`, form);
    const check = (name, ok) => {
      const el = $(`[name=${name}]`, form);
      el.setAttribute('aria-invalid', String(!ok));
      err(name).hidden = ok;
      return ok ? null : el;
    };
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = Object.fromEntries(new FormData(form));
      const picked = (name) => {
        err(name).hidden = !!d[name];
        return d[name] ? null : $(`[name=${name}]`, form);
      };
      const bad = [
        check('name', d.name.trim() !== ''), check('phone', phoneOk(d.phone)),
        picked('who'), picked('start'), picked('attend'),
      ].find(Boolean);
      if (bad) { bad.focus(); return; }

      const text = [
        'Hi Krish, I want to apply for the 3-month Digital Marketing + AI programme in Faridabad.',
        `Name: ${d.name.trim()}`, `Phone: ${d.phone.trim()}`,
        `I am a: ${d.who}`, `Want to start: ${d.start}`, `Can attend in Faridabad: ${d.attend}`,
      ].join('\n');
      const link = `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;

      if (CONFIG.leadEndpoint) {
        const utm = Object.fromEntries([...new URLSearchParams(location.search)].filter(([k]) => /^(utm_|fbclid|gclid)/.test(k)));
        fetch(CONFIG.leadEndpoint, { method: 'POST', keepalive: true, body: JSON.stringify({ ...d, ...utm }) }).catch(() => {});
      }
      // Fire only when the Meta Pixel or Google tag is installed on the page
      if (typeof window.fbq === 'function') window.fbq('track', 'Lead');
      if (typeof window.gtag === 'function') window.gtag('event', 'generate_lead');

      // One application is enough, so both forms switch to the last step
      forms.forEach((f) => {
        f.hidden = true;
        f.nextElementSibling.hidden = false;
        $('[data-done-link]', f.nextElementSibling).href = link;
      });
      form.nextElementSibling.focus();
      window.open(link, '_blank', 'noopener');
    });
  });
})();
