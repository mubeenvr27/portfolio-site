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
  if (!root.dataset.theme) setTheme('light');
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
  // Self-contained demos; no network or user data storage.
  const tokenize = text => text.toLowerCase().match(/[a-z0-9]+/g) || [];
  const corpus = [
    ['DOC-01 · Updating documents','Upload a replacement document to the source folder. The ingestion worker detects new versions, extracts text, and refreshes searchable chunks.'],
    ['DOC-02 · Source citations','Retrieval returns matching passages and document identifiers. Use the source citation to verify any answer against the original document.'],
    ['DOC-03 · Access and authentication','Each workspace requires authorization. Administrators manage user access, roles and document visibility.'],
    ['DOC-04 · Unsupported questions','When no matching passages are available, the assistant should abstain rather than invent an answer.'],
    ['DOC-05 · Monitoring','Track ingestion failures, indexing latency and retrieval quality. Retry transient errors and record failed documents for review.']
  ];
  const stop = new Set(['a','an','the','i','to','how','do','is','what','my','can','of','for','and','in','you']);
  const terms = t => tokenize(t).filter(w=>!stop.has(w)).map(w=>w.replace(/s$/,''));
  const makeResult = (title,body,weight) => {
    const item=document.createElement('div');item.className='demo-result';
    const label=document.createElement('strong');label.textContent=title;item.append(label);
    const p=document.createElement('p');p.textContent=body;item.append(p);
    if(weight!==undefined){const meter=document.createElement('div');meter.className='demo-meter';const fill=document.createElement('span');fill.style.width=weight+'%';meter.append(fill);item.append(meter);}
    return item;
  };
  const retrieve=()=>{
    const query=terms(document.getElementById('retrieval-query').value);
    const results=corpus.map(([title,body])=>({title,body,score:query.reduce((n,t)=>n+(terms(title+' '+body).includes(t)?1:0),0)})).filter(r=>r.score).sort((a,b)=>b.score-a.score).slice(0,3);
    const box=document.getElementById('retrieval-results');box.replaceChildren();
    if(!results.length){box.append(makeResult('No matching sources','Try asking about updating, access, citations or monitoring.'));return;}
    results.forEach(r=>box.append(makeResult(r.title,r.body)));
  };
  const training = {
    'Account access':['reset password login sign in account','cannot access profile authentication verification','forgot password account locked login'],
    'Billing':['invoice charge payment subscription refund','card billing receipt incorrect amount','payment failed duplicate charge'],
    'Technical support':['error app loading crash broken page','bug slow server API upload failed','application timeout technical issue']
  };
  const classify=()=>{
    const words=tokenize(document.getElementById('classifier-text').value);
    const vocab=new Set(Object.values(training).flat().flatMap(tokenize));
    const known=words.filter(w=>vocab.has(w));
    const box=document.getElementById('classifier-results');box.replaceChildren();
    if(!known.length){box.append(makeResult('No recognized terms','Try a message containing password, invoice, error or upload.'));return;}
    const scores=Object.entries(training).map(([name,examples])=>{const corpus=examples.flatMap(tokenize);const score=known.reduce((a,w)=>a+Math.log((corpus.filter(x=>x===w).length+1)/(corpus.length+vocab.size)),Math.log(1/3));return {name,score};});
    const max=Math.max(...scores.map(x=>x.score));const sum=scores.reduce((a,x)=>a+Math.exp(x.score-max),0);
    scores.sort((a,b)=>b.score-a.score).forEach((r,i)=>{const n=Math.round(100*Math.exp(r.score-max)/sum);box.append(makeResult((i===0?'Prediction: ':'')+r.name,n+'% model probability (synthetic training data)',n));});
  };
  document.getElementById('retrieval-demo')?.addEventListener('submit',e=>{e.preventDefault();retrieve();});
  document.getElementById('classifier-demo')?.addEventListener('submit',e=>{e.preventDefault();classify();});
  if(document.getElementById('retrieval-demo'))retrieve();
  if(document.getElementById('classifier-demo'))classify();
  document.querySelectorAll('[data-inquiry]').forEach(a=>a.addEventListener('click',()=>{const purpose=document.getElementById('contact-purpose');if(purpose)purpose.value=a.dataset.inquiry;}));
  const contact = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  const fallback = document.getElementById('email-fallback');
  const copyButton = document.getElementById('copy-inquiry');
  function prepareInquiry() {
    const fields = Object.fromEntries(new FormData(contact));
    const subject = 'Portfolio inquiry: ' + fields.purpose;
    const lines = ['Hello Mubeen,', '', 'Inquiry type: ' + fields.purpose];
    if (fields.budget) lines.push('Project budget: ' + fields.budget);
    lines.push('', fields.message, '', fields.name, fields.email);
    const body = lines.join('\n');
    return { subject, body, href: 'mailto:mubeenvr27@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body) };
  }
  contact?.addEventListener('submit', event => {
    event.preventDefault();
    const draft = prepareInquiry();
    fallback.href = draft.href;
    fallback.textContent = 'Open prepared email draft ↗';
    status.textContent = 'Your email draft is ready. Review and send it from your email app; if it does not open, copy the inquiry text and paste it into your email.';
    window.location.href = draft.href;
  });
  copyButton?.addEventListener('click', async () => {
    if (!contact.reportValidity()) return;
    const draft = prepareInquiry();
    fallback.href = draft.href;
    fallback.textContent = 'Open prepared email draft ↗';
    try {
      await navigator.clipboard.writeText('To: mubeenvr27@gmail.com\nSubject: ' + draft.subject + '\n\n' + draft.body);
      status.textContent = 'Inquiry copied. Paste it into your email and send it to mubeenvr27@gmail.com.';
    } catch {
      status.textContent = 'Copying is unavailable in this browser. Use the prepared email link or contact me directly.';
    }
  });
})();
