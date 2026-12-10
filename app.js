(() => {
  // Scroll progress bar
  const scrollBar = document.getElementById('scrollProgress');
  window.addEventListener('scroll', () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const pct = max > 0 ? (window.scrollY / max) * 100 : 0;
    scrollBar.style.width = `${pct}%`;
  }, { passive: true });

  // Theme toggle
  const themeBtn = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  themeBtn.addEventListener('click', () => {
    const html = document.documentElement;
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    themeIcon.textContent = next === 'dark' ? '☀️' : '🌙';
  });

  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.12 });
  reveals.forEach((el) => io.observe(el));

  // iOS Segmented Control
  const segBtns = document.querySelectorAll('.seg-btn');
  const segThumb = document.getElementById('segThumb');
  const panels = document.querySelectorAll('.tab-panel');

  function positionThumb(activeBtn) {
    segThumb.style.width = `${activeBtn.offsetWidth}px`;
    segThumb.style.transform = `translateX(${activeBtn.offsetLeft - 4}px)`;
  }

  segBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      segBtns.forEach((b) => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      positionThumb(btn);

      const target = btn.getAttribute('data-tab');
      panels.forEach((p) => p.classList.remove('active'));
      document.getElementById(`panel-${target}`).classList.add('active');
    });
  });

  window.addEventListener('load', () => {
    const active = document.querySelector('.seg-btn.active');
    if (active) positionThumb(active);
  });
  window.addEventListener('resize', () => {
    const active = document.querySelector('.seg-btn.active');
    if (active) positionThumb(active);
  });

  // Stack Filter
  const filterBtns = document.querySelectorAll('.filter-pill');
  const chips = document.querySelectorAll('.stack-chip');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.getAttribute('data-filter');
      chips.forEach((chip) => {
        const show = cat === 'all' || chip.getAttribute('data-cat') === cat;
        chip.classList.toggle('hidden', !show);
      });
    });
  });

  // Copy Email Toast
  const toast = document.getElementById('toast');
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2400);
  }

  const copyBtn = document.getElementById('copyEmailHero');
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.getAttribute('data-email');
    try {
      await navigator.clipboard.writeText(email);
      showToast(`Copied ${email}`);
    } catch {
      showToast(email);
    }
  });

  // Project Detail Modal Sheet
  const PROJECTS = {
    amortix: {
      title: 'Amortix Prime',
      status: 'In Progress',
      subtitle: 'Cooperative Credit & Core Ledger Architecture',
      url: 'https://github.com/Sureendhar-J/Amortix-Prime',
      highlights: [
        'Layered Spring Boot 3 monolith organized into Controller, Service, Repository, and DTO layers.',
        'Role-based endpoint security powered by Spring Security.',
        'Relational ledger persistence using Spring Data JPA (@Query) and MySQL.',
        'Automated EMI amortization schedule and loan ledger tracking.'
      ]
    },
    timetable: {
      title: 'Automated Timetable Generator',
      status: 'Completed · 2022',
      subtitle: 'College Academic Scheduling Web Application',
      url: 'https://github.com/Sureendhar-J/automated-timetable-generator',
      highlights: [
        'Core Java 8 & JDK HttpServer app (no database, local file persistence) supporting 4 years × 2 classes across Odd & Even semesters.',
        'Staff CSV automation: shortlists Senior/Mid/Junior faculty by experience tier, matches expertise, and skips HOD/Asst HOD & notice-period staff.',
        'Genetic Algorithm solver with B.Tech IT/CSE curriculum catalog and shareable Telecast links for Staff & Students.'
      ]
    }
  };

  const backdrop = document.getElementById('sheetBackdrop');
  const sheetBody = document.getElementById('sheetBody');
  const sheetClose = document.getElementById('sheetClose');

  function openSheet(key) {
    const p = PROJECTS[key];
    if (!p) return;
    sheetBody.innerHTML = `
      <span class="mini-tag">${p.status}</span>
      <h2 id="sheetTitle" style="margin: 4px 0 4px;">${p.title}</h2>
      <p style="margin: 0 0 16px; color: var(--accent); font-weight: 600;">${p.subtitle}</p>
      <ul style="margin: 0 0 22px; padding-left: 18px; color: var(--muted);">
        ${p.highlights.map((h) => `<li style="margin-bottom: 8px;">${h}</li>`).join('')}
      </ul>
      <a class="btn btn-primary" href="${p.url}" target="_blank" rel="noopener">Open Repository on GitHub ↗</a>
    `;
    backdrop.classList.add('open');
    backdrop.setAttribute('aria-hidden', 'false');
  }

  function closeSheet() {
    backdrop.classList.remove('open');
    backdrop.setAttribute('aria-hidden', 'true');
  }

  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => openSheet(card.getAttribute('data-project')));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openSheet(card.getAttribute('data-project'));
      }
    });
  });

  sheetClose.addEventListener('click', closeSheet);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) closeSheet();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeSheet();
  });
})();
