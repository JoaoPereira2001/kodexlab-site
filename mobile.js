/* =====================================================================
   KodexLab — interações para celular
   Cria o menu, o botão flutuante do WhatsApp, os pontinhos do carrossel
   e o efeito de surgir ao rolar. No computador esses elementos ficam
   escondidos pelo mobile.css, então nada muda por lá.
   ===================================================================== */
(function () {
  var MOBILE = window.matchMedia('(max-width: 760px)');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var INSTAGRAM_URL = 'https://www.instagram.com/kodexlab_/';
  var ARROW = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var WHATSAPP_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>';
  var INSTAGRAM_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none"/></svg>';

  var header = document.querySelector('.header');
  var headerInner = header && header.querySelector('.container');
  var headerCta = headerInner && headerInner.querySelector(':scope > .btn');
  var whatsappUrl = headerCta ? headerCta.getAttribute('href') : null;

  /* ---------- 1. Menu "hambúrguer" ---------- */
  if (headerInner) {
    var pages = [
      { href: 'index.html', label: 'Início' },
      { href: 'projetos.html', label: 'Projetos' },
      { href: 'sobre.html', label: 'Sobre' },
      { href: 'contato.html', label: 'Contato' }
    ];
    var current = location.pathname.split('/').pop() || 'index.html';

    var toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.className = 'menu-toggle';
    toggle.setAttribute('aria-label', 'Abrir menu');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-controls', 'mobile-menu');
    toggle.innerHTML = '<span></span><span></span><span></span>';
    headerInner.appendChild(toggle);

    var panel = document.createElement('nav');
    panel.className = 'mobile-menu';
    panel.id = 'mobile-menu';
    panel.setAttribute('aria-label', 'Menu');
    panel.setAttribute('inert', '');
    var html = pages.map(function (p) {
      var isCurrent = p.href === current;
      return '<a class="m-link' + (isCurrent ? ' is-current' : '') + '" href="' + p.href + '"' +
        (isCurrent ? ' aria-current="page"' : '') + '>' + p.label + ARROW + '</a>';
    }).join('');
    if (whatsappUrl) {
      html += '<a class="btn btn-primary btn-lg" href="' + whatsappUrl + '" target="_blank" rel="noopener noreferrer">Iniciar Projeto ' + ARROW + '</a>';
    }
    html += '<div class="m-social"><a href="' + INSTAGRAM_URL + '" target="_blank" rel="noopener noreferrer">' + INSTAGRAM_ICON + '@kodexlab_</a></div>';
    panel.innerHTML = html;
    header.appendChild(panel);

    var backdrop = document.createElement('div');
    backdrop.className = 'menu-backdrop';
    document.body.appendChild(backdrop);

    var setOpen = function (open) {
      toggle.setAttribute('aria-expanded', String(open));
      toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
      panel.classList.toggle('open', open);
      backdrop.classList.toggle('open', open);
      document.documentElement.classList.toggle('menu-open', open);
      if (open) panel.removeAttribute('inert'); else panel.setAttribute('inert', '');
    };

    toggle.addEventListener('click', function () {
      setOpen(toggle.getAttribute('aria-expanded') !== 'true');
    });
    backdrop.addEventListener('click', function () { setOpen(false); });
    panel.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('open')) { setOpen(false); toggle.focus(); }
    });
    MOBILE.addEventListener('change', function (e) { if (!e.matches) setOpen(false); });
  }

  /* ---------- 2. Botão flutuante do WhatsApp ---------- */
  if (whatsappUrl) {
    var fab = document.createElement('a');
    fab.className = 'wa-fab';
    fab.href = whatsappUrl;
    fab.target = '_blank';
    fab.rel = 'noopener noreferrer';
    fab.setAttribute('aria-label', 'Conversar no WhatsApp');
    fab.innerHTML = WHATSAPP_ICON;
    document.body.appendChild(fab);
  }

  /* ---------- 3. Carrossel do dashboard (pontinhos + dica "deslize") ---------- */
  var grid = document.querySelector('.dash-grid');
  if (grid) {
    var cards = Array.prototype.slice.call(grid.children);
    var head = document.querySelector('.dash-head');
    if (head) {
      var hint = document.createElement('span');
      hint.className = 'swipe-hint';
      hint.setAttribute('aria-hidden', 'true');
      hint.innerHTML = 'Deslize ' + ARROW;
      head.appendChild(hint);
    }

    var dots = document.createElement('div');
    dots.className = 'dash-dots';
    cards.forEach(function (card, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Ver indicador ' + (i + 1) + ' de ' + cards.length);
      b.addEventListener('click', function () { scrollToCard(i); });
      dots.appendChild(b);
    });
    grid.insertAdjacentElement('afterend', dots);

    var scrollToCard = function (i) {
      var gridRect = grid.getBoundingClientRect();
      var cardRect = cards[i].getBoundingClientRect();
      grid.scrollTo({
        left: grid.scrollLeft + (cardRect.left - gridRect.left) - (grid.clientWidth - cardRect.width) / 2,
        behavior: reduceMotion ? 'auto' : 'smooth'
      });
    };

    var updateDots = function () {
      var gridRect = grid.getBoundingClientRect();
      var center = gridRect.left + gridRect.width / 2;
      var best = 0, bestDist = Infinity;
      cards.forEach(function (card, i) {
        var r = card.getBoundingClientRect();
        var d = Math.abs(r.left + r.width / 2 - center);
        if (d < bestDist) { bestDist = d; best = i; }
      });
      Array.prototype.forEach.call(dots.children, function (b, i) {
        b.classList.toggle('is-active', i === best);
      });
    };

    var ticking = false;
    grid.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () { updateDots(); ticking = false; });
    }, { passive: true });
    updateDots();
  }

  /* ---------- 4. Conteúdo surgindo ao rolar (só no celular) ---------- */
  if (MOBILE.matches && !reduceMotion && 'IntersectionObserver' in window) {
    var items = document.querySelectorAll('.block, .value, .term, .channel, .cta');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    Array.prototype.forEach.call(items, function (el) {
      el.classList.add('reveal');
      io.observe(el);
    });
  }
})();
