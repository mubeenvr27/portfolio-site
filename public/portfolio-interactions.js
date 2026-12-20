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
    document.getElementById('project-grid').classList.toggle('curated', filter === 'all' && !term);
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
    document.querySelectorAll('.reveal').forEach((el,i) => { el.style.setProperty('--delay', ((i % 3)*65)+'ms'); reveal.observe(el); });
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

  // Low-cost animated constellation, respecting reduced motion and page visibility.
  const canvas = document.getElementById('hero-particles');
  if (canvas && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const ctx = canvas.getContext('2d');
    if (ctx) {
      let w=1,h=1,dpr=1,particles=[], raf=0, active=true, pointer=null;
      const hero=canvas.parentElement;
      const resize=()=>{
        const box=canvas.getBoundingClientRect();
        w=box.width;h=box.height;dpr=Math.min(1.6,devicePixelRatio||1);
        canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
        ctx.setTransform(dpr,0,0,dpr,0,0);
        const n=w<760?22:42;
        particles=Array.from({length:n},()=>({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28,r:Math.random()*1.2+.8}));
      };
      const draw=()=>{
        if(!active||document.hidden){raf=0;return;}
        ctx.clearRect(0,0,w,h);
        const light=root.dataset.theme==='light';
        const rgb=light?'137,79,44':'235,185,126';
        for(let i=0;i<particles.length;i++){
          const a=particles[i];a.x+=a.vx;a.y+=a.vy;
          if(a.x<0||a.x>w)a.vx*=-1;if(a.y<0||a.y>h)a.vy*=-1;
          ctx.beginPath();ctx.arc(a.x,a.y,a.r,0,Math.PI*2);ctx.fillStyle='rgba('+rgb+',.35)';ctx.fill();
          for(let j=i+1;j<particles.length;j++){const b=particles[j],dist=Math.hypot(a.x-b.x,a.y-b.y);if(dist<95){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.strokeStyle='rgba('+rgb+','+(.14*(1-dist/95))+')';ctx.stroke();}}
          if(pointer){const dist=Math.hypot(a.x-pointer.x,a.y-pointer.y);if(dist<130){ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(pointer.x,pointer.y);ctx.strokeStyle='rgba('+rgb+','+(.25*(1-dist/130))+')';ctx.stroke();}}
        }
        raf=requestAnimationFrame(draw);
      };
      const resume=()=>{if(!raf&&active&&!document.hidden)raf=requestAnimationFrame(draw)};
      resize();resume();
      window.addEventListener('resize',resize,{passive:true});
      hero.addEventListener('pointermove',e=>{const b=canvas.getBoundingClientRect();pointer={x:e.clientX-b.left,y:e.clientY-b.top}},{passive:true});
      hero.addEventListener('pointerleave',()=>{pointer=null});
      document.addEventListener('visibilitychange',resume);
      if('IntersectionObserver' in window)new IntersectionObserver(([entry])=>{active=entry.isIntersecting;resume()}).observe(hero);
    }
  }

  // Warm spotlight follows the pointer on desktop; no motion on reduced-motion devices.
  if (matchMedia('(hover: hover) and (pointer: fine)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const visual=document.querySelector('.hero-visual');
    const spotlight=(el,xKey,yKey)=>{
      el.addEventListener('pointermove', e=>{const b=el.getBoundingClientRect();el.style.setProperty(xKey, (100*(e.clientX-b.left)/b.width)+'%');el.style.setProperty(yKey,(100*(e.clientY-b.top)/b.height)+'%');},{passive:true});
      el.addEventListener('pointerleave',()=>{el.style.setProperty(xKey,'50%');el.style.setProperty(yKey,'50%');});
    };
    if(visual)spotlight(visual,'--px','--py');
    cards.forEach(card=>spotlight(card,'--mx','--my'));
  }
  const backTop=document.querySelector('.scroll-top');
  if(backTop){
    const updateTop=()=>backTop.classList.toggle('show',window.scrollY>650);
    window.addEventListener('scroll',updateTop,{passive:true});updateTop();
  }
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
