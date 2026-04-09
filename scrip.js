// Custom cursor
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursor-ring');
  let mx = 0, my = 0, rx = 0, ry = 0;
  document.addEventListener('mousemove', e => {
    mx = e.clientX; my = e.clientY;
    cursor.style.left = mx - 6 + 'px';
    cursor.style.top = my - 6 + 'px';
  });
  function animRing() {
    rx += (mx - rx - 18) * 0.12;
    ry += (my - ry - 18) * 0.12;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(animRing);
  }
  animRing();
  document.querySelectorAll('button, a, .feat-card, .stat-item').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'scale(2.5)';
      ring.style.width = '60px'; ring.style.height = '60px';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'scale(1)';
      ring.style.width = '36px'; ring.style.height = '36px';
    });
  });
 
  // Particles
  function spawnParticle() {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + 'vw';
    p.style.animationDuration = (8 + Math.random() * 12) + 's';
    p.style.animationDelay = Math.random() * 5 + 's';
    p.style.opacity = Math.random() * 0.6;
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 20000);
  }
  setInterval(spawnParticle, 600);
 
  // Intersection observer for animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Trigger counters if stats band
        if (entry.target.id === 'stats') startCounters();
        // Trigger bars
        if (entry.target.closest('.charging')) startBars();
      }
    });
  }, { threshold: 0.2 });
 
  document.querySelectorAll('.stats-band, .feat-card, .specs-table tr').forEach(el => observer.observe(el));
  document.querySelector('.charging').addEventListener('scrollIntoView', startBars);
 
  // Charging section observer
  const chargingObs = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) startBars(); });
  }, { threshold: 0.3 });
  chargingObs.observe(document.querySelector('.charging'));
 
  // Counters
  let countersStarted = false;
  function startCounters() {
    if (countersStarted) return;
    countersStarted = true;
    document.querySelectorAll('.counter').forEach(el => {
      const target = parseFloat(el.dataset.target);
      const dec = parseInt(el.dataset.decimal) || 0;
      const duration = 2200;
      const start = performance.now();
      function tick(now) {
        const t = Math.min((now - start) / duration, 1);
        const ease = t < 0.5 ? 2*t*t : -1+(4-2*t)*t;
        el.textContent = (target * ease).toFixed(dec);
        if (t < 1) requestAnimationFrame(tick);
        else el.textContent = target.toFixed(dec);
      }
      requestAnimationFrame(tick);
    });
  }
 
  // Charge bars
  let barsStarted = false;
  function startBars() {
    if (barsStarted) return;
    barsStarted = true;
    setTimeout(() => {
      document.querySelectorAll('.charge-bar-fill').forEach(bar => {
        bar.style.width = bar.dataset.width + '%';
      });
    }, 300);
  }
 
  // Battery percentage animation
  function updateBattPct() {
    const pct = document.getElementById('battPct');
    const dur = 4000;
    const start = performance.now();
    function tick(now) {
      const t = ((now - start) % dur) / dur;
      const v = Math.round(t * 100);
      pct.textContent = v + '%';
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  updateBattPct();
 
  // Navbar scroll effect
  const nav = document.querySelector('nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      nav.style.background = 'rgba(5,8,16,0.97)';
    } else {
      nav.style.background = 'linear-gradient(to bottom, rgba(5,8,16,0.95) 0%, transparent 100%)';
    }
  });