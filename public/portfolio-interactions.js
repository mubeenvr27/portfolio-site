(() => {
  const root = document.documentElement;
  const toggle = document.getElementById('theme-toggle');
  if (!toggle || toggle.dataset.ready) return;
  toggle.dataset.ready = 'true';
  const setTheme = theme => {
    root.dataset.theme = theme;
    toggle.setAttribute('aria-label', theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
    try { localStorage.setItem('mubeen-theme', theme); } catch (_) {}
  };
  if (!root.dataset.theme) setTheme(matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  else toggle.setAttribute('aria-label', root.dataset.theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme');
  toggle.addEventListener('click', () => setTheme(root.dataset.theme === 'light' ? 'dark' : 'light'));

  const menu = document.getElementById('menu-toggle');
  const nav = document.getElementById('site-nav');
  const closeMenu = () => {
    nav.classList.remove('open');
    menu.setAttribute('aria-expanded','false');
    menu.setAttribute('aria-label','Open navigation');
  };
  menu.addEventListener('click', () => {
    if (nav.classList.contains('open')) closeMenu();
    else {
      nav.classList.add('open');
      menu.setAttribute('aria-expanded','true');
      menu.setAttribute('aria-label','Close navigation');
    }
  });
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); } });

  const cards = [...document.querySelectorAll('.project-card')];
  const filters = [...document.querySelectorAll('.filter')];
  const search = document.getElementById('project-search');
  const count = document.getElementById('project-count');
  const empty = document.getElementById('empty-state');
  let filter = 'all';
  const render = () => {
    const term = search.value.trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const matches = (filter === 'all' || card.dataset.type.split(' ').includes(filter)) && (!term || card.dataset.search.includes(term));
      card.hidden = !matches;
      if (matches) { visible++; card.classList.add('visible'); }
    });
    count.textContent = visible + (visible === 1 ? ' project' : ' projects');
    empty.hidden = visible !== 0;
  };
  filters.forEach(button => button.addEventListener('click', () => {
    filter = button.dataset.filter;
    filters.forEach(b => {
      const active = b === button;
      b.classList.toggle('active', active);
      b.setAttribute('aria-pressed', String(active));
    });
    render();
  }));
  search.addEventListener('input',render);

  if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.classList.add('anim-ready');
    const reveal = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); reveal.unobserve(entry.target); }
    }), { threshold: .08 });
    document.querySelectorAll('.reveal').forEach(el => reveal.observe(el));
  }
  const links = [...nav.querySelectorAll('a')];
  if ('IntersectionObserver' in window) {
    const active = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) links.forEach(link => link.classList.toggle('active', link.hash === '#' + entry.target.id));
    }), { rootMargin: '-15% 0px -55% 0px' });
    links.forEach(link => { const section = document.querySelector(link.hash); if (section) active.observe(section); });
  }
  const progress = document.querySelector('.scroll-progress');
  let scheduled = false;
  const updateProgress = () => {
    const max = root.scrollHeight - window.innerHeight;
    progress.style.width = (max > 0 ? Math.min(100, window.scrollY / max * 100) : 0) + '%';
    scheduled = false;
  };
  window.addEventListener('scroll', () => { if (!scheduled) { scheduled = true; requestAnimationFrame(updateProgress); } }, { passive: true });
  window.addEventListener('resize', updateProgress);
  updateProgress();

  const contact = document.getElementById('contact-form');
  contact.addEventListener('submit', async event => {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(contact));
    const status = document.getElementById('form-status');
    const fallback = document.getElementById('email-fallback');
    const button = contact.querySelector('button[type=submit]');
    const subject = 'Portfolio inquiry from ' + fields.name;
    const body = 'Hello Mubeen,\n\n' + fields.message + '\n\n' + fields.name + '\n' + fields.email;
    fallback.href = 'mailto:mubeenvr27@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    button.disabled = true;
    status.textContent = 'Sending your message…';
    try {
      const response = await fetch('/api/contact', {
        method: 'POST', headers: {'Content-Type':'application/json'},
        body: JSON.stringify(fields), signal: AbortSignal.timeout(30000)
      });
      const data = await response.json();
      if (!response.ok || !data.success) throw new Error('Delivery unavailable');
      status.textContent = 'Message sent. Thank you for reaching out!';
      contact.reset();
      fallback.href = 'mailto:mubeenvr27@gmail.com';
    } catch {
      status.textContent = 'Could not send here. Use the email link below to open your prepared message.';
    } finally {
      button.disabled = false;
    }
  });
})();
