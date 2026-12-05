/* Versão 2.1.0 - 2026-12-05 */
/* =====================================================================
   A Mensagem da Meia Noite - site de página única (rotas por #)
   Depende de data.js (SITE, CONFIG, SERMONS, FOLHETOS, DOCS, HYMNS,
   CHURCHES, TESTIMONIALS, DOCUMENTS, VIDEOS).
   As páginas trocam sem recarregar, então o player não para de tocar.
   ===================================================================== */
(function () {
  'use strict';

  /* ---------- utilidades ---------- */
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const abs = (u) => (/^https?:\/\//i.test(u) ? u : SITE + u);
  const norm = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* ignora */ } }
  };
  const fmt = (t) => {
    if (!isFinite(t) || t < 0) return '0:00';
    const m = Math.floor(t / 60), s = Math.floor(t % 60);
    return m + ':' + String(s).padStart(2, '0');
  };

  const view = $('#view');
  const side = $('#side');
  const topSlot = $('#top-slot');
  $('#year').textContent = new Date().getFullYear();

  /* ---------- menu mobile ---------- */
  const toggle = $('.nav__toggle'), menu = $('#menu');
  toggle.addEventListener('click', () => {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  menu.addEventListener('click', (e) => {
    if (e.target.closest('a')) { menu.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
  });

  /* =====================================================================
     COMPONENTES
     ===================================================================== */
  function cardHTML(it) {
    const has = !!it.href;
    const href = has ? esc(abs(it.href)) : '';
    const img = it.img ? '<img src="' + esc(abs(it.img)) + '" alt="" loading="lazy">' : '';
    const imgBox = has
      ? '<a class="card__img" href="' + href + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true">' + img + '</a>'
      : '<span class="card__img" aria-hidden="true">' + img + '</span>';
    const btn = has
      ? '<a class="btn-pill" href="' + href + '" target="_blank" rel="noopener" aria-label="' + esc((it.cta || 'Continue lendo...') + ': ' + it.title) + '">' + esc(it.cta || 'Continue lendo...') + '</a>'
      : '<span class="btn-pill btn-pill--off">Em breve</span>';
    return '<article class="card"><h3>' + esc(it.title) + '</h3>' + imgBox +
      (it.date ? '<time>' + esc(it.date) + '</time>' : '') +
      '<p>' + esc(it.text) + '</p>' + btn + '</article>';
  }

  function sideCardHTML(it) {
    const href = esc(abs(it.href));
    return '<article class="side-card">' +
      '<a class="side-card__img" href="' + href + '" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true"><img src="' + esc(abs(it.img)) + '" alt="" loading="lazy"></a>' +
      '<div class="side-card__body"><h3>' + esc(it.title) + '</h3>' +
      (it.date ? '<time>' + esc(it.date) + '</time>' : '') +
      '<p>' + esc(it.text) + '</p>' +
      '<a class="side-link" href="' + href + '" target="_blank" rel="noopener" aria-label="Continue lendo: ' + esc(it.title) + '">Continue lendo...</a></div></article>';
  }

  function pageHead(title, sub, updated) {
    return '<header class="page-head"><h1 tabindex="-1">' + esc(title) + '</h1>' +
      (sub ? '<p class="page-head__sub">' + esc(sub) + '</p>' : '') +
      (updated ? '<p class="page-head__upd">Última atualização: ' + esc(updated) + '</p>' : '') + '</header>';
  }

  function panel(id, title, body, brown) {
    return '<section class="panel" aria-labelledby="' + id + '"><h2 class="section__title' + (brown ? ' section__title--brown' : '') + '" id="' + id + '">' + esc(title) + '</h2>' + body + '</section>';
  }

  /* lista de hinos agrupada por centena (usada na Home e na página Hinos) */
  const queue = HYMNS.filter((h) => h.f); // hinos que têm áudio
  function hymnsHTML(firstOnly) {
    const groups = new Map();
    HYMNS.forEach((h) => {
      const g = Math.floor((parseInt(h.n, 10) - 1) / 100);
      if (!groups.has(g)) groups.set(g, []);
      groups.get(g).push(h);
    });
    const list = Array.from(groups.entries()).sort((a, b) => a[0] - b[0]);
    let html = '<div class="filterable" id="hymns-box">';
    (firstOnly ? list.slice(0, 1) : list).forEach(([g, items], idx) => {
      html += '<details class="hgroup fgroup"' + (idx === 0 ? ' open data-open' : '') + '><summary>Nº ' + (g * 100 + 1) + ' a ' + (g * 100 + 100) +
        ' <span class="hymns-count">' + items.length + ' hinos</span></summary><ul>';
      items.forEach((h) => {
        html += '<li data-s="' + esc(norm(h.n + ' ' + h.t)) + '"><button class="hymn" type="button" data-n="' + esc(h.n) + '"' + (h.f ? '' : ' disabled') + '>' +
          '<span class="hymn__ico" aria-hidden="true">&#9654;</span><span>' + esc(h.n) + ' - ' + esc(h.t) + '</span>' +
          (h.nota ? '<span class="hymn__note">' + esc(h.nota) + '</span>' : '') + '</button></li>';
      });
      html += '</ul></details>';
    });
    return html + '<p class="empty" data-empty hidden>Nenhum hino encontrado.</p></div>';
  }
  function searchBox(id, box, countId, total, unit, placeholder) {
    return '<div class="tools"><label class="visually-hidden" for="' + id + '">Buscar</label>' +
      '<input id="' + id + '" class="search" type="search" placeholder="' + esc(placeholder) + '" autocomplete="off" data-filter="' + box + '" data-count="#' + countId + '" data-total="' + total + '" data-unit="' + unit + '">' +
      '<span class="hymns-count" id="' + countId + '">' + total + ' ' + unit + '</span></div>';
  }

  /* =====================================================================
     PÁGINAS
     ===================================================================== */
  function homeView() {
    const absolutes =
      '<figure class="doc"><a href="https://www.amensagemdameianoite.com.br/aqui_me_encontro/Aqui_me_enc.pdf" target="_blank" rel="noopener" title="Documento Aqui me encontro - Nada mais posso fazer, Ir. José Branham">' +
      '<img src="' + esc(abs('imagens/home/thumb-TabernacleBranham.jpg')) + '" alt="Documento Aqui me encontro" loading="lazy">' +
      '<figcaption>Com respeito à duplicação, venda, tradução e distribuição geral dos sermões gravados e impressos. (PDF)</figcaption></a></figure>' +
      '<figure class="doc"><a href="https://www.amensagemdameianoite.com.br/se-devemos-crer-e-isso/devemoscrer.pdf" target="_blank" rel="noopener" title="Se devemos crer em toda mensagem, e isso?">' +
      '<img src="' + esc(abs('imagens/home/thumb-VGR.jpg')) + '" alt="Devemos crer que Ir. José Branham é profeta?" loading="lazy">' +
      '<figcaption>O que dizem as fitas sobre o Irmão José Branham...? (PDF)</figcaption></a></figure>';

    return '<h1 class="visually-hidden">A Mensagem da Meia Noite - Início</h1>' +
      panel('h-test', 'Testemunhos',
        '<div class="testemunho"><div class="testemunho__text">' +
        '<p>No ano passado, em 2017, minha mãe foi diagnosticada com estágio IV do linfoma não Hodgkin duplo expressor. É uma das formas mais agressivas de linfoma, e o prognóstico foi devastador.</p>' +
        '<a class="btn-pill" href="https://www.amensagemdameianoite.com.br/galeria-Testemunhos-Branham-org" target="_blank" rel="noopener">Ler testemunho</a> ' +
        '<a class="more-link" href="#/testemunhos">Ver todos os testemunhos &rsaquo;</a></div>' +
        '<figure class="testemunho__img"><img src="' + esc(abs('imagens/home/thumb-maior-milagre.jpg')) + '" alt="Maior Milagre - 12 de Outubro de 2018" loading="lazy">' +
        '<figcaption>Atualizado em <time datetime="2018-10-12">12 de Outubro de 2018</time></figcaption></figure></div>', true) +
      panel('h-hinos', 'Harpa Cristã - Hinos de Adoração',
        '<p class="hint">Toque em um hino para ouvir. O player aparece na parte de baixo da tela.</p>' + hymnsHTML(true) +
        '<p class="more"><a class="more-link" href="#/hinos">Ver todos os ' + HYMNS.length + ' hinos &rsaquo;</a></p>') +
      panel('h-folhetos', 'Folhetos para evangelismo',
        '<p class="hint">O material encontra-se no site themessage.com.</p><div class="grid">' + FOLHETOS.map(cardHTML).join('') + '</div>') +
      panel('h-docs', 'Documentos disponíveis para download',
        '<div class="grid">' + DOCS.map(cardHTML).join('') + '</div><p class="more"><a class="more-link" href="#/documentos">Ver todos os documentos &rsaquo;</a></p>') +
      panel('h-crer', 'Devemos crer tudo, e isso?',
        '<figure class="photo"><img src="' + esc(abs('imagens/home/IrJoseBranhameIrBillyPaulBranham.jpg')) + '" alt="Ir. Billy Paul e Ir. José Branham - Dedicação das gravações A Voz de Deus" loading="lazy"></figure>' +
        '<p class="quote">[72] Amigo, a morte não muda o homem; ela simplesmente muda o lugar da sua morada. Tenho uma esposa, muito agradável esposa, sentada justamente ali. Tenho três criancinhas, du—duas menininhas e uma rapazinho, e Billy Paul. Eu quero viver para eles. Mas meu primeiro propósito é viver para Cristo, para o meu ministério. O Segundo, eu gostaria de viver bastante tempo para que eu pudesse ver meu pequeno José sentado ali tornar-se um ministro; tomar o espírito que eu deixarei para ele. Que o meu espírito venha sobre ele. Quando o dediquei a Deus, estando aí nos braços de sua mãe... Não sei, haviam dez ou quinze bebês. Quando eu o tomei, o espírito apanhou-me e disse: “José, meu filho, tu és um profeta.”</p>', true) +
      panel('h-abs', 'Qual é o seu absoluto?',
        '<h3 class="sub">O propósito</h3><p>O propósito de Captem a Visão é para mostrar unidade e companheirismo. Nós podemos estar em desacordo um com o outro mas eu creio que todos estamos de acordo que Deus enviou um profeta...com o <b>ASSIM DIZ O SENHOR...</b></p>' +
        '<h3 class="sub">Motivo e objetivo</h3><p>E só tenho um motivo e objetivo: e isso é promover o Ir. Branham e sua mensagem</p>' +
        '<h3 class="sub">Não acrescente nada à Mensagem</h3><p>Na Mensagem Tratando de fazer um serviço a Deus fora de sua vontade. Então o profeta disse: Assim digo eU, em Nome do Senhor Jesus não acrescente nada, não tome sua própria ideia dela, você somente diga o que está nestas fitas. Amém? Você acredita nisto? é esta mensagem seu absoluto?</p>' +
        '<h3 class="sub">A Mensagem é seu absoluto?</h3><p>Se esta mensagem é seu absoluto então podemos ter companheirismo um com o outro, <b>se você tem outro absoluto se você toma a ideia de homens,se toma o pensamento de homens, sua interpretação, então não podemos ter companheirismo.</b> O Irmão Branham disse isso, nós devemos ter um absoluto para vir de regresso,e isso julgara a Noiva de Jesus Cristo. Assim é porque eu penso ser importante primeiro, que nós estabeleçamos nosso absoluto</p>' +
        '<div class="docs-row">' + absolutes + '</div>', true);
  }

  function hinosView() {
    return pageHead('Hinos de Adoração - Harpa Cristã', 'Galeria de hinos, hinos de adoração', '01.11.2015') +
      '<section class="panel">' +
      '<p class="hint">Toque em um hino para ouvir. O player aparece na parte de baixo da tela e continua tocando quando você troca de página.</p>' +
      searchBox('hymn-search', '#hymns-box', 'hymn-count', HYMNS.length, 'hinos', 'Buscar por número ou nome...') +
      hymnsHTML(false) + '</section>';
  }

  function videosView() {
    const total = VIDEOS.reduce((n, m) => n + m.items.length, 0);
    let html = '<div class="filterable" id="videos-box">';
    VIDEOS.forEach((m, idx) => {
      html += '<details class="hgroup fgroup"' + (idx < 2 ? ' open data-open' : '') + '><summary>' + esc(m.m) +
        ' <span class="hymns-count">' + m.items.length + (m.items.length === 1 ? ' mensagem' : ' mensagens') + '</span></summary><ul class="vlist">';
      m.items.forEach((it) => {
        html += '<li data-s="' + esc(norm(it.d + ' ' + it.t + ' ' + m.m)) + '"><span class="v-date">' + esc(it.d) + '</span><span class="v-theme">' + esc(it.t) + '</span>' +
          '<a class="btn-pill btn-pill--sm" href="' + esc(abs(it.h)) + '" target="_blank" rel="noopener" aria-label="Assistir ou baixar: ' + esc(it.t) + ' (' + esc(it.d) + ')">Assistir / baixar</a></li>';
      });
      html += '</ul></details>';
    });
    html += '<p class="empty" data-empty hidden>Nenhuma mensagem encontrada.</p></div>';
    return pageHead('Pregações', 'Mensagens disponíveis para baixar ou assistir', '28.01.2020') +
      '<section class="panel"><p class="hint">Acompanhe nossas mensagens também no <a href="https://www.youtube.com/channel/UCnCP-sES-Sy-VxuQe6YhSgw" target="_blank" rel="noopener">canal do YouTube</a>.</p>' +
      searchBox('video-search', '#videos-box', 'video-count', total, 'mensagens', 'Buscar por tema ou data...') + html + '</section>';
  }

  function igrejasView() {
    const items = CHURCHES.map((c) => {
      const addr = [c.rua, c.bairro, c.cidade].join(', ');
      const dl = [];
      dl.push('<dt>Endereço</dt><dd>' + esc(c.rua) + '<br>Bairro: ' + esc(c.bairro) + '<br>' + esc(c.cidade) + '</dd>');
      const contact = c.fones.map((f) => esc(f)).concat(c.email ? ['E-mail: <a href="mailto:' + esc(c.email) + '">' + esc(c.email) + '</a>'] : []);
      dl.push('<dt>Contato</dt><dd>' + (contact.length ? contact.join('<br>') : 'Em breve') + '</dd>');
      if (c.dirigente.length) dl.push('<dt>Dirigente</dt><dd>' + c.dirigente.map(esc).join('<br>') + '</dd>');
      return '<article class="church"><h2>' + esc(c.nome) + '</h2><p class="church__city">' + esc(c.cidade) + '</p><dl>' + dl.join('') + '</dl>' +
        '<p class="church__actions"><a class="btn-pill btn-pill--sm" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(addr) + '" target="_blank" rel="noopener">Ver no mapa</a>' +
        (c.fotos ? ' <a class="btn-pill btn-pill--sm" href="' + esc(abs(c.fotos)) + '" target="_blank" rel="noopener">Fotos</a>' : '') + '</p></article>';
    });
    return pageHead('Igrejas da Mensagem', 'Visite um Tabernáculo perto de você', '23.01.2023') +
      '<div class="churches">' + items.join('') + '</div>';
  }

  function testemunhosView() {
    const items = TESTIMONIALS.map((t) => {
      const has = !!t.href;
      const img = '<img src="' + esc(abs(t.img)) + '" alt="" loading="lazy">';
      return '<article class="tcard"><div class="tcard__img">' + img + '</div><div class="tcard__body"><h2>' + esc(t.titulo) + '</h2>' +
        '<p class="tcard__who">' + esc(t.quem) + '</p><p>' + esc(t.texto) + '</p>' +
        (has ? '<a class="btn-pill btn-pill--sm" href="' + esc(abs(t.href)) + '" target="_blank" rel="noopener">' + esc(t.cta) + '</a>'
             : '<span class="btn-pill btn-pill--sm btn-pill--off">' + esc(t.cta) + '</span>') + '</div></article>';
    });
    return pageHead('Galeria de Testemunhos', 'S. Marcos 16', '02.02.2018') + '<div class="tgrid">' + items.join('') + '</div>';
  }

  function documentosView() {
    return pageHead('Documentos', 'Documentos disponíveis para download', '01.11.2015') +
      '<section class="panel"><div class="grid">' + DOCUMENTS.map(cardHTML).join('') + '</div></section>';
  }

  function contatoView() {
    const field = (name, label, type, extra) => '<label><span>' + label + '</span><input type="' + (type || 'text') + '" name="' + name + '" maxlength="100" ' + (extra || '') + '></label>';
    return pageHead('Contato', 'Fale conosco') +
      '<section class="panel"><h2 class="section__title" id="h-form">Preencha os campos abaixo para falar conosco</h2>' +
      '<form class="form" id="contact-form" novalidate aria-labelledby="h-form">' +
      '<div class="form-row">' + field('nome', 'Seu nome', 'text', 'required autocomplete="name"') + field('email', 'E-mail', 'email', 'autocomplete="email"') + '</div>' +
      '<div class="form-row">' + field('cidade', 'Cidade', 'text', 'autocomplete="address-level2"') + field('estado', 'Estado', 'text') + field('pais', 'País', 'text', 'autocomplete="country-name"') + '</div>' +
      '<label><span>Digite sua mensagem</span><textarea name="mensagem" rows="5" maxlength="1000" required></textarea></label>' +
      '<p class="form-msg" id="form-msg" role="status"></p>' +
      '<button class="btn-big" type="submit">Enviar pelo WhatsApp</button>' +
      '<p class="hint">Ao enviar, o WhatsApp abre com a sua mensagem pronta para você confirmar o envio.</p></form></section>' +
      '<section class="panel"><h2 class="section__title section__title--brown">Outras formas de contato</h2><ul class="contact-links">' +
      '<li><a href="https://wa.me/' + esc(CONFIG.whatsapp) + '" target="_blank" rel="noopener">WhatsApp</a></li>' +
      '<li><a href="https://instagram.com/amensagemdameianoite" target="_blank" rel="noopener">Instagram</a></li>' +
      '<li><a href="https://www.youtube.com/c/EquipeAMensagemdaMeiaNoite" target="_blank" rel="noopener">YouTube</a></li>' +
      '<li><a href="https://www.amensagemdameianoite.com.br/pedido-de-oracao" target="_blank" rel="noopener">Pedido de oração</a></li></ul></section>';
  }

  const ROUTES = {
    '': { title: 'Início', fn: homeView },
    hinos: { title: 'Hinos', fn: hinosView },
    videos: { title: 'Pregações', fn: videosView },
    igrejas: { title: 'Igrejas', fn: igrejasView },
    testemunhos: { title: 'Testemunhos', fn: testemunhosView },
    documentos: { title: 'Documentos', fn: documentosView },
    contato: { title: 'Contato', fn: contatoView }
  };

  /* ---------- coluna lateral (em todas as páginas) ---------- */
  side.innerHTML = '<div class="side__box"><h2 class="side__title">Mensagens em destaque - Pregações</h2>' +
    SERMONS.map(sideCardHTML).join('') + '</div>';

  /* ---------- busca (hinos e pregações) ---------- */
  view.addEventListener('input', (e) => {
    const inp = e.target.closest('[data-filter]');
    if (!inp) return;
    const box = $(inp.dataset.filter, view);
    if (!box) return;
    const q = norm(inp.value.trim());
    let total = 0;
    $$('details.fgroup', box).forEach((d) => {
      let found = 0;
      $$('li[data-s]', d).forEach((li) => {
        const ok = !q || li.dataset.s.includes(q);
        li.hidden = !ok;
        if (ok) found++;
      });
      d.hidden = found === 0;
      d.open = q ? found > 0 : d.hasAttribute('data-open');
      total += found;
    });
    const empty = $('[data-empty]', box);
    if (empty) empty.hidden = total !== 0;
    const count = $(inp.dataset.count, view);
    if (count) count.textContent = q ? total + ' encontrado(s)' : inp.dataset.total + ' ' + inp.dataset.unit;
  });

  /* ---------- formulário de contato (abre o WhatsApp) ---------- */
  view.addEventListener('submit', (e) => {
    const form = e.target.closest('#contact-form');
    if (!form) return;
    e.preventDefault();
    const v = (n) => (form.elements[n].value || '').trim();
    const msg = $('#form-msg', form);
    if (!v('nome') || !v('mensagem')) {
      msg.textContent = 'Preencha pelo menos o seu nome e a mensagem.';
      (v('nome') ? form.elements.mensagem : form.elements.nome).focus();
      return;
    }
    if (v('email') && !/^\S+@\S+\.\S+$/.test(v('email'))) {
      msg.textContent = 'Confira o e-mail digitado.';
      form.elements.email.focus();
      return;
    }
    msg.textContent = '';
    const linhas = ['Olá! Mensagem enviada pelo site A Mensagem da Meia Noite.', '', 'Nome: ' + v('nome')];
    if (v('email')) linhas.push('E-mail: ' + v('email'));
    const local = [v('cidade'), v('estado'), v('pais')].filter(Boolean).join(' / ');
    if (local) linhas.push('Local: ' + local);
    linhas.push('', v('mensagem'));
    window.open('https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(linhas.join('\n')), '_blank', 'noopener');
  });

  /* =====================================================================
     CARROSSEL DE BANNERS (rádio + convites) - aparece só na Home
     ===================================================================== */
  const hero = (function initHero() {
    const root = $('#hero');
    const track = $('#hero-track');
    const slides = $$('.hero__slide', root);
    const dotsBox = $('#hero-dots');
    let cur = 0;
    dotsBox.innerHTML = slides.map((s, i) => '<button type="button" class="hero__dot" aria-label="Ir para o slide ' + (i + 1) + '"></button>').join('');
    const dots = $$('.hero__dot', dotsBox);

    // a altura do carrossel acompanha o slide visível (sem faixas vazias no celular)
    function fit() { const h = slides[cur].offsetHeight; if (h) track.style.height = h + 'px'; }
    function mark(i) {
      cur = i;
      dots.forEach((d, k) => { d.classList.toggle('is-active', k === i); if (k === i) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current'); });
      slides.forEach((s, k) => { s.toggleAttribute('inert', k !== i); }); // só o slide visível recebe foco
      fit();
    }
    function goTo(i) {
      const n = (i + slides.length) % slides.length;
      track.scrollTo({ left: n * track.clientWidth, behavior: 'smooth' });
      mark(n);
    }
    function refit() {
      track.style.scrollBehavior = 'auto';
      track.scrollLeft = cur * track.clientWidth;
      track.style.scrollBehavior = '';
      fit();
    }
    slides.forEach((s) => { const im = s.querySelector('img[loading="lazy"]'); if (im) im.addEventListener('load', fit); });
    let raf = 0;
    track.addEventListener('scroll', () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        if (!track.clientWidth) return;
        const i = Math.round(track.scrollLeft / track.clientWidth);
        if (i !== cur && i >= 0 && i < slides.length) mark(i);
      });
    }, { passive: true });
    window.addEventListener('resize', refit);

    $('.hero__btn--prev', root).addEventListener('click', () => goTo(cur - 1));
    $('.hero__btn--next', root).addEventListener('click', () => goTo(cur + 1));
    dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));
    mark(0);

    if (!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      let paused = false, resumeTimer = null;
      const hold = () => { paused = true; clearTimeout(resumeTimer); };
      const release = () => { clearTimeout(resumeTimer); resumeTimer = setTimeout(() => { paused = false; }, 5000); };
      ['mouseenter', 'focusin', 'touchstart'].forEach((ev) => root.addEventListener(ev, hold, { passive: true }));
      ['mouseleave', 'focusout', 'touchend'].forEach((ev) => root.addEventListener(ev, release, { passive: true }));
      setInterval(() => { if (!paused && !document.hidden && !topSlot.hidden) goTo(cur + 1); }, 8000);
    }
    return { goTo: goTo, refit: refit };
  })();

  /* =====================================================================
     PLAYER (fica fixo embaixo e continua tocando ao trocar de página)
     ===================================================================== */
  const player = $('#player');
  const audio = $('#audio');
  const el = {
    box: $('#p-title-box'), title: $('#p-title'), badge: $('#p-badge'), status: $('#p-status'),
    play: $('#p-play'), prev: $('#p-prev'), next: $('#p-next'),
    cur: $('#p-cur'), dur: $('#p-dur'), seek: $('#p-seek'),
    vol: $('#p-vol'), mute: $('#p-mute'), collapse: $('#p-collapse'), close: $('#p-close'),
    repeat: $('#p-mode-repeat'), shuffle: $('#p-mode-shuffle')
  };
  const S = { mode: null, idx: -1, repeat: false, shuffle: false, radioTry: 0, retryTimer: null, seeking: false };

  /* altura do player -> espaço no fim da página */
  function updateHeight() {
    document.documentElement.style.setProperty('--player-h', player.hidden ? '0px' : player.offsetHeight + 'px');
  }
  if ('ResizeObserver' in window) new ResizeObserver(updateHeight).observe(player);
  window.addEventListener('resize', updateHeight);

  function setStatus(t) { el.status.textContent = t || ''; }

  /* título com letreiro rolando quando é maior que o espaço */
  function setTitle(text) {
    el.box.classList.remove('scroll');
    el.title.textContent = text;
    requestAnimationFrame(() => {
      if (el.title.scrollWidth > el.box.clientWidth + 2) {
        el.title.innerHTML = '<span class="m">' + esc(text) + '</span><span class="m" aria-hidden="true">' + esc(text) + '</span>';
        el.box.style.setProperty('--marq-dur', Math.max(10, text.length * 0.4) + 's');
        el.box.classList.add('scroll');
      }
    });
  }

  function showPlayer() { player.hidden = false; updateHeight(); }

  function startPlay() {
    const p = audio.play();
    if (p && p.catch) {
      p.catch((err) => {
        if (err && err.name === 'AbortError') return; // trocou de faixa antes de começar
        if (err && err.name === 'NotAllowedError') setStatus('Toque em play para ouvir.');
        else if (S.mode === 'hymn') setStatus('Áudio indisponível.');
      });
    }
  }

  /* sincroniza botões da página com o estado do player */
  function sync() {
    const playing = !audio.paused && !audio.ended;
    player.classList.toggle('is-playing', playing);
    el.play.setAttribute('aria-label', playing ? 'Pausar' : 'Tocar');
    const cur = S.mode === 'hymn' && queue[S.idx] ? queue[S.idx].n : null;
    $$('.hymn').forEach((b) => b.classList.toggle('is-playing', cur !== null && b.dataset.n === cur));
    const radioOn = S.mode === 'radio' && playing;
    $$('[data-action="radio"]').forEach((b) => {
      b.setAttribute('aria-pressed', String(radioOn));
      if (b.classList.contains('btn-big')) b.innerHTML = radioOn ? '&#10074;&#10074; Pausar rádio' : '&#9654; Ouvir agora';
    });
  }

  function setMediaSession(title, album) {
    if (!('mediaSession' in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({ title: title, artist: 'A Mensagem da Meia Noite', album: album });
      navigator.mediaSession.setActionHandler('play', () => { if (S.mode === 'radio') playRadio(); else startPlay(); });
      navigator.mediaSession.setActionHandler('pause', () => audio.pause());
      navigator.mediaSession.setActionHandler('previoustrack', S.mode === 'hymn' ? prevHymn : null);
      navigator.mediaSession.setActionHandler('nexttrack', S.mode === 'hymn' ? nextHymn : null);
    } catch (e) { /* navegador sem suporte completo */ }
  }

  /* ----- hinos ----- */
  function playHymn(i) {
    const h = queue[i];
    if (!h) return;
    clearTimeout(S.retryTimer);
    S.mode = 'hymn'; S.idx = i; S.radioTry = 0;
    player.dataset.mode = 'hymn';
    el.badge.textContent = 'HINO · HARPA CRISTÃ';
    el.seek.value = 0; el.cur.textContent = '0:00'; el.dur.textContent = '0:00';
    setTitle(h.n + ' - ' + h.t);
    setStatus('Carregando...');
    audio.src = CONFIG.hymnBase + h.f;
    showPlayer();
    startPlay();
    setMediaSession(h.n + ' - ' + h.t, 'Harpa Cristã');
    sync();
  }
  function randomOther() {
    if (queue.length < 2) return 0;
    let i;
    do { i = Math.floor(Math.random() * queue.length); } while (i === S.idx);
    return i;
  }
  function nextHymn() { playHymn(S.shuffle ? randomOther() : (S.idx + 1) % queue.length); }
  function prevHymn() {
    if (audio.currentTime > 3) { audio.currentTime = 0; return; }
    playHymn(S.idx > 0 ? S.idx - 1 : queue.length - 1);
  }

  /* ----- rádio ----- */
  function playRadio() {
    clearTimeout(S.retryTimer);
    S.mode = 'radio'; S.idx = -1; S.radioTry = 0;
    player.dataset.mode = 'radio';
    el.badge.textContent = 'RÁDIO';
    setTitle(CONFIG.radioName + ' - Ao vivo');
    setStatus('Conectando...');
    audio.src = CONFIG.radioUrl;
    showPlayer();
    startPlay();
    setMediaSession(CONFIG.radioName, 'Ao vivo');
    sync();
  }

  function togglePlay() {
    if (S.mode === 'radio') {
      if (audio.paused) playRadio(); else audio.pause(); // ao voltar, reconecta no "ao vivo"
    } else if (S.mode === 'hymn') {
      if (audio.paused) startPlay(); else audio.pause();
    }
  }

  function closePlayer() {
    clearTimeout(S.retryTimer);
    audio.pause();
    S.mode = null; S.idx = -1;
    audio.removeAttribute('src');
    audio.load();
    player.hidden = true;
    setStatus('');
    sync();
    updateHeight();
  }

  /* ----- eventos do áudio ----- */
  audio.addEventListener('playing', () => { S.radioTry = 0; setStatus(''); sync(); });
  audio.addEventListener('play', sync);
  audio.addEventListener('pause', sync);
  audio.addEventListener('waiting', () => setStatus(S.mode === 'radio' ? 'Conectando...' : 'Carregando...'));
  audio.addEventListener('loadedmetadata', () => {
    if (S.mode === 'hymn' && isFinite(audio.duration)) {
      el.dur.textContent = fmt(audio.duration);
      el.seek.max = audio.duration;
    }
  });
  audio.addEventListener('timeupdate', () => {
    if (S.mode !== 'hymn' || S.seeking) return;
    el.cur.textContent = fmt(audio.currentTime);
    if (isFinite(audio.duration)) { el.seek.max = audio.duration; el.seek.value = audio.currentTime; }
  });
  audio.addEventListener('ended', () => {
    sync();
    if (S.mode !== 'hymn') return;
    if (S.repeat) { audio.currentTime = 0; startPlay(); return; }
    if (S.shuffle) { playHymn(randomOther()); return; }
    if (S.idx < queue.length - 1) playHymn(S.idx + 1);
    else setStatus('Fim da lista de hinos.');
  });
  audio.addEventListener('error', () => {
    if (S.mode === null || !audio.getAttribute('src')) return;
    sync();
    if (S.mode === 'hymn') { setStatus('Áudio indisponível. Tente o próximo hino.'); return; }
    // rádio: 1ª falha tenta o endereço alternativo, depois reconecta algumas vezes
    S.radioTry++;
    if (S.radioTry === 1) {
      setStatus('Reconectando...');
      audio.src = CONFIG.radioFallbackUrl;
      startPlay();
    } else if (S.radioTry <= 4) {
      setStatus('Reconectando...');
      clearTimeout(S.retryTimer);
      S.retryTimer = setTimeout(() => {
        if (S.mode !== 'radio') return;
        audio.src = CONFIG.radioUrl;
        startPlay();
      }, 2500 * S.radioTry);
    } else {
      setStatus('Rádio indisponível no momento. Tente novamente em instantes.');
    }
  });

  /* ----- controles ----- */
  el.play.addEventListener('click', togglePlay);
  el.prev.addEventListener('click', prevHymn);
  el.next.addEventListener('click', nextHymn);
  el.close.addEventListener('click', closePlayer);

  el.seek.addEventListener('input', () => { S.seeking = true; el.cur.textContent = fmt(parseFloat(el.seek.value)); });
  el.seek.addEventListener('change', () => {
    if (isFinite(audio.duration)) audio.currentTime = parseFloat(el.seek.value);
    S.seeking = false;
  });

  el.repeat.addEventListener('click', () => {
    S.repeat = !S.repeat;
    el.repeat.setAttribute('aria-pressed', String(S.repeat));
  });
  el.shuffle.addEventListener('click', () => {
    S.shuffle = !S.shuffle;
    el.shuffle.setAttribute('aria-pressed', String(S.shuffle));
  });

  const savedVol = parseFloat(store.get('vol'));
  audio.volume = isFinite(savedVol) ? Math.min(1, Math.max(0, savedVol)) : 0.8;
  el.vol.value = audio.volume;
  el.vol.addEventListener('input', () => {
    const v = parseFloat(el.vol.value);
    audio.volume = v;
    audio.muted = v === 0;
    store.set('vol', String(v));
  });
  el.mute.addEventListener('click', () => {
    audio.muted = !audio.muted;
    el.mute.setAttribute('aria-pressed', String(audio.muted));
    el.mute.setAttribute('aria-label', audio.muted ? 'Ativar som' : 'Silenciar');
  });

  el.collapse.addEventListener('click', () => {
    const c = player.classList.toggle('is-collapsed');
    el.collapse.setAttribute('aria-expanded', String(!c));
    el.collapse.setAttribute('aria-label', c ? 'Expandir player' : 'Recolher player');
    el.collapse.title = c ? 'Expandir' : 'Recolher';
    updateHeight();
  });

  /* cliques que valem para qualquer página (hinos e botões da rádio) */
  document.addEventListener('click', (e) => {
    const radioBtn = e.target.closest('[data-action="radio"]');
    if (radioBtn) {
      if (S.mode === 'radio' && !audio.paused) audio.pause(); else playRadio();
      return;
    }
    const hb = e.target.closest('.hymn');
    if (hb && !hb.disabled) {
      const i = queue.findIndex((h) => h.n === hb.dataset.n);
      if (i < 0) return;
      if (S.mode === 'hymn' && S.idx === i) togglePlay(); else playHymn(i);
      return;
    }
    // "AO VIVO" / logo: volta ao topo da Home e ao primeiro banner
    const home = e.target.closest('a[data-route=""]');
    if (home) {
      hero.goTo(0);
      if (isHome()) { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
    }
  });


  /* =====================================================================
     COMPARTILHAR (ícone no topo)
     ===================================================================== */
  (function initShare() {
    const btn = $('#share-btn'), box = $('#share-menu');
    const url = () => location.href.split('#')[0];
    const title = 'A Mensagem da Meia Noite';
    const enc = encodeURIComponent;
    const links = [
      ['WhatsApp', () => 'https://wa.me/?text=' + enc(title + ' ' + url())],
      ['Facebook', () => 'https://www.facebook.com/sharer/sharer.php?u=' + enc(url())],
      ['X (Twitter)', () => 'https://twitter.com/intent/tweet?text=' + enc(title) + '&url=' + enc(url())],
      ['Telegram', () => 'https://t.me/share/url?url=' + enc(url()) + '&text=' + enc(title)],
      ['E-mail', () => 'mailto:?subject=' + enc(title) + '&body=' + enc(url())]
    ];
    box.innerHTML = links.map((l, i) => '<a href="#" data-i="' + i + '" target="_blank" rel="noopener">' + l[0] + '</a>').join('') + '<button type="button" data-copy>Copiar link</button>';
    const close = () => { box.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
    btn.addEventListener('click', async () => {
      if (navigator.share && window.matchMedia && window.matchMedia('(pointer: coarse)').matches) {
        try { await navigator.share({ title: title, url: url() }); } catch (e) { /* cancelado */ }
        return;
      }
      box.hidden = !box.hidden;
      btn.setAttribute('aria-expanded', String(!box.hidden));
    });
    box.addEventListener('click', async (e) => {
      const a = e.target.closest('a[data-i]');
      if (a) { a.href = links[+a.dataset.i][1](); setTimeout(close, 0); return; }
      if (e.target.closest('[data-copy]')) {
        const b = e.target.closest('[data-copy]');
        try { await navigator.clipboard.writeText(url()); b.textContent = 'Link copiado!'; }
        catch (err) { b.textContent = url(); }
        setTimeout(() => { b.textContent = 'Copiar link'; close(); }, 1500);
      }
    });
    document.addEventListener('click', (e) => { if (!box.hidden && !e.target.closest('.share')) close(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !box.hidden) { close(); btn.focus(); } });
  })();

  /* =====================================================================
     FORMULÁRIOS DO RODAPÉ (popup, só o formulário; envia pelo WhatsApp)
     ===================================================================== */
  (function initModals() {
    const dlg = $('#modal'), form = $('#modal-form'), ttl = $('#modal-title');
    const f = (n, l, o) => { o = o || {}; return '<label><span>' + l + '</span>' + (o.area
      ? '<textarea name="' + n + '" rows="5" maxlength="1000"' + (o.req ? ' required' : '') + '></textarea>'
      : '<input type="' + (o.type || 'text') + '" name="' + n + '" maxlength="100"' + (o.req ? ' required' : '') + '>') + '</label>'; };
    const FORMS = {
      oracao: { title: 'Pedido de Oração', intro: 'Pedido de oração enviado pelo site.', fields: [['nome', 'Seu nome', { req: 1 }], ['cidade', 'Cidade'], ['pedido', 'Seu pedido de oração', { area: 1, req: 1 }]] },
      comentario: { title: 'Enviar Comentário', intro: 'Comentário enviado pelo site.', fields: [['nome', 'Seu nome', { req: 1 }], ['email', 'E-mail', { type: 'email' }], ['comentario', 'Seu comentário', { area: 1, req: 1 }]] },
      indique: { title: 'Indique nosso site', intro: 'Indicação do site.', fields: [['nome', 'Seu nome', { req: 1 }], ['amigo', 'Nome de quem você indica', { req: 1 }], ['contato', 'WhatsApp ou e-mail de quem você indica'], ['msg', 'Mensagem (opcional)', { area: 1 }]] }
    };
    let cur = null, opener = null;
    document.addEventListener('click', (e) => {
      const b = e.target.closest('[data-modal]');
      if (!b) return;
      cur = FORMS[b.dataset.modal]; opener = b;
      ttl.textContent = cur.title;
      form.innerHTML = cur.fields.map((x) => f(x[0], x[1], x[2])).join('') +
        '<p class="form-msg" id="modal-msg" role="status"></p><button class="btn-big" type="submit">Enviar pelo WhatsApp</button>';
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
      form.elements[0].focus();
    });
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); }); // clique fora fecha
    dlg.addEventListener('close', () => { if (opener) opener.focus(); });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const msg = $('#modal-msg');
      const v = (n) => (form.elements[n].value || '').trim();
      const missing = cur.fields.find((x) => x[2] && x[2].req && !v(x[0]));
      if (missing) { msg.textContent = 'Preencha: ' + missing[1].toLowerCase() + '.'; form.elements[missing[0]].focus(); return; }
      if (form.elements.email && v('email') && !/^\S+@\S+\.\S+$/.test(v('email'))) { msg.textContent = 'Confira o e-mail digitado.'; form.elements.email.focus(); return; }
      const lines = ['*' + cur.title + '* - ' + cur.intro, ''];
      cur.fields.forEach((x) => { if (v(x[0])) lines.push(x[1] + ': ' + v(x[0])); });
      window.open('https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
      dlg.close();
    });
  })();

  /* =====================================================================
     ROTAS
     ===================================================================== */
  const keyFromHash = () => location.hash.replace(/^#\/?/, '').split(/[?&]/)[0];
  const isHome = () => !ROUTES[keyFromHash()] || keyFromHash() === '';
  let first = true;

  function route() {
    let key = keyFromHash();
    if (!ROUTES[key]) key = '';
    const r = ROUTES[key];
    view.innerHTML = r.fn();
    topSlot.hidden = key !== '';
    $('.layout').classList.toggle('layout--full', key === 'contato'); // sem a coluna de pregações onde há formulário
    if (key === '') hero.refit();
    document.title = (key === '' ? 'A Mensagem da Meia Noite - Início' : r.title + ' - A Mensagem da Meia Noite');
    $$('.nav__list a[data-route]').forEach((a) => {
      const on = a.dataset.route === key;
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    sync();
    if (!first) {
      // vai para o começo do conteúdo e leva o foco ao título (leitores de tela)
      const top = key === '' ? 0 : ($('.layout').getBoundingClientRect().top + window.scrollY - 56);
      window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
      const h1 = $('h1', view);
      if (h1) h1.focus({ preventScroll: true });
    }
    first = false;
  }
  window.addEventListener('hashchange', route);
  route();
})();
