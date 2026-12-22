/* Tudo que o Yuri precisa trocar mora aqui. Vazio = o site mostra "a definir". */
const CASA = {
  whatsapp: '',            // só números, com DDI: '5511999999999'
  instagram: 'https://www.instagram.com/yuridemelo_/',
  email: '',
  checkoutCurso: '',       // link da Hotmart/Kiwify do curso Os 72 Anjos
  // horários livres por dia da semana (0 = domingo). Vazio = sem atendimento.
  horarios: {1:['10:00','14:00','16:00','19:00'],2:['10:00','14:00','16:00'],3:['10:00','14:00','16:00','19:00'],4:['14:00','16:00','19:00'],5:['10:00','14:00'],6:['10:00','11:30']},
  diasAFrente: 21,
};

// O logo é o que ele usa nos destaques: anel preto com ponto, sobre amarelo #FFDE59.
const SOL = '<svg class="sol" viewBox="0 0 150 150" aria-hidden="true"><circle cx="75" cy="75" r="75" fill="#ffde59"/><circle cx="75" cy="75" r="27.5" fill="none" stroke="#121212" stroke-width="5"/><circle cx="75" cy="75" r="4.6" fill="#121212"/></svg>';
// O mesmo sol em escala de cenário, com o anel que se desenha.
const SOL_GRANDE = '<svg class="sol-grande" viewBox="0 0 200 200" aria-hidden="true"><circle class="anel" pathLength="1" cx="100" cy="100" r="92" stroke-width=".45"/><circle cx="100" cy="100" r="60" stroke-width=".25" opacity=".6"/><circle class="ponto" cx="100" cy="100" r="2.2"/></svg>';
document.querySelectorAll('[data-sol]').forEach(el => el.insertAdjacentHTML('afterbegin', SOL_GRANDE));

const PAGINAS = [['index.html', 'Início'], ['atendimentos.html', 'Atendimentos'], ['rituais.html', 'Rituais'], ['cursos.html', 'Cursos'], ['relatos.html', 'Relatos'], ['sobre.html', 'Sobre']];
const aqui = location.pathname.split('/').pop() || 'index.html';

function wa(texto) {
  return CASA.whatsapp ? `https://wa.me/${CASA.whatsapp}?text=${encodeURIComponent(texto)}` : 'atendimentos.html#agenda';
}

document.documentElement.classList.add('js');

// cabeçalho
const topo = document.getElementById('topo');
if (topo) {
  topo.className = 'nav';
  topo.innerHTML = `<div class="w">
    <a class="marca" href="index.html">${SOL}<span><b>Yuri de Melo</b><small>Cura &amp; Consciência</small></span></a>
    <nav id="menu-links">${PAGINAS.map(([h, t]) => `<a href="${h}"${h === aqui ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav>
    <a class="btn peq" href="atendimentos.html#agenda">Agendar <span class="ir" aria-hidden="true">→</span></a>
    <button class="menu" aria-label="Abrir menu" aria-expanded="false" aria-controls="menu-links"><i></i><i></i></button>
  </div>`;
  const b = topo.querySelector('.menu');
  b.onclick = () => { const a = topo.classList.toggle('aberto'); b.setAttribute('aria-expanded', a); };
  topo.querySelectorAll('nav a').forEach(a => a.onclick = () => topo.classList.remove('aberto'));
  const suja = () => topo.classList.toggle('sujo', scrollY > 8);
  addEventListener('scroll', suja, {passive: true}); suja();
}

// rodapé
const pe = document.getElementById('pe');
if (pe) {
  pe.className = 'pe';
  pe.innerHTML = `<div class="w"><div class="grade">
    <div><a class="marca" href="index.html">${SOL}<span><b>Yuri de Melo</b><small>Cura &amp; Consciência</small></span></a>
      <p style="margin-top:20px;max-width:34ch">Astrologia, tarô e prosperidade, com alunos e pacientes em mais de 19 países.</p></div>
    <div><h4>Atender</h4><a href="atendimentos.html">Atendimentos</a><a href="rituais.html">Rituais</a><a href="atendimentos.html#agenda">Agenda</a></div>
    <div><h4>Aprender</h4><a href="../">Descubra seu anjo</a><a href="cursos.html">Os 72 Anjos</a><a href="cursos.html#asteroides">Asteroides e divindades</a></div>
    <div><h4>Falar</h4><a href="${CASA.instagram}" target="_blank" rel="noopener">Instagram</a><a href="${wa('Olá, Yuri!')}">WhatsApp</a><a href="relatos.html">Relatos</a><a href="sobre.html">História</a></div>
  </div><p class="assinatura" aria-hidden="true">${SOL}Yuri de Melo</p><div class="baixo"><span>© ${new Date().getFullYear()} Yuri de Melo</span><span>Atendimento online, de qualquer fuso</span></div></div>`;
}

// aparecer ao rolar
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), {rootMargin: '0px 0px -8% 0px'});
document.querySelectorAll('.rv').forEach((el, i) => { el.style.transitionDelay = (el.dataset.d || 0) + 'ms'; io.observe(el); });

// luz que segue o mouse nos cartões
document.querySelectorAll('.cartao').forEach(c => c.addEventListener('pointermove', e => {
  const r = c.getBoundingClientRect();
  c.style.setProperty('--x', e.clientX - r.left + 'px'); c.style.setProperty('--y', e.clientY - r.top + 'px');
}));

// frase que se escreve
const dig = document.querySelector('.digita');
if (dig) {
  const frases = JSON.parse(dig.dataset.frases);
  let f = 0, n = 0, volta = false;
  const passo = () => {
    const [a, b] = frases[f], tudo = a + b;
    n += volta ? -1 : 1;
    const t = tudo.slice(0, n);
    dig.innerHTML = (t.length <= a.length ? t : a + '<b>' + t.slice(a.length) + '</b>') + '<i></i>';
    if (!volta && n === tudo.length) { volta = true; return setTimeout(passo, 2200); }
    if (volta && n === 0) { volta = false; f = (f + 1) % frases.length; }
    setTimeout(passo, volta ? 28 : 58);
  };
  matchMedia('(prefers-reduced-motion: reduce)').matches ? dig.innerHTML = frases[0].join('') : passo();
}

// fotos soltas do topo andam com o mouse e com a rolagem
const soltas = [...document.querySelectorAll('.foto-solta')];
if (soltas.length && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  let mx = 0, my = 0;
  addEventListener('pointermove', e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; }, {passive: true});
  (function anda() {
    soltas.forEach(s => { const k = +s.dataset.k || 20; s.style.transform = `translate(${mx * k}px, ${my * k - scrollY * k / 80}px) rotate(${s.dataset.r || 0}deg)`; });
    requestAnimationFrame(anda);
  })();
}

// agenda: serviço, dia, hora, nome; fecha no WhatsApp com a mensagem pronta
const ag = document.getElementById('agenda-app');
if (ag) {
  const escolha = {servico: null, dia: null, hora: null};
  const $ = s => ag.querySelector(s);
  const semana = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
  const fmt = d => d.toLocaleDateString('pt-BR', {weekday: 'long', day: 'numeric', month: 'long'});

  // pré-seleciona o serviço vindo de ?s=
  const pedido = new URLSearchParams(location.search).get('s');

  ag.querySelectorAll('.op').forEach(o => {
    o.onclick = () => {
      ag.querySelectorAll('.op').forEach(x => x.setAttribute('aria-pressed', x === o));
      escolha.servico = o.dataset.nome; atualiza();
    };
    if (o.dataset.id === pedido) o.click();
  });

  const dias = $('.dias'), hoje = new Date(); hoje.setHours(0, 0, 0, 0);
  for (let i = 1; i <= CASA.diasAFrente; i++) {
    const d = new Date(hoje); d.setDate(d.getDate() + i);
    const hs = CASA.horarios[d.getDay()] || [];
    if (!hs.length) continue;
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'dia'; b.setAttribute('aria-pressed', 'false');
    b.setAttribute('aria-label', fmt(d));
    b.innerHTML = `<small>${semana[d.getDay()]}</small><b>${d.getDate()}</b><small>${d.toLocaleDateString('pt-BR', {month: 'short'}).replace('.', '')}</small>`;
    b.onclick = () => {
      dias.querySelectorAll('.dia').forEach(x => x.setAttribute('aria-pressed', x === b));
      escolha.dia = d; escolha.hora = null;
      $('.horas').innerHTML = hs.map(h => `<button type="button" class="hora" aria-pressed="false">${h}</button>`).join('');
      $('.horas').querySelectorAll('.hora').forEach(h => h.onclick = () => {
        $('.horas').querySelectorAll('.hora').forEach(x => x.setAttribute('aria-pressed', x === h));
        escolha.hora = h.textContent; atualiza();
      });
      atualiza();
    };
    dias.appendChild(b);
  }

  $('#ag-nome').oninput = atualiza;
  function atualiza() {
    $('#r-servico').textContent = escolha.servico || '—';
    $('#r-dia').textContent = escolha.dia ? fmt(escolha.dia) : '—';
    $('#r-hora').textContent = escolha.hora || '—';
    const nome = $('#ag-nome').value.trim();
    const pronto = escolha.servico && escolha.dia && escolha.hora && nome;
    const btn = $('#ag-enviar');
    btn.toggleAttribute('aria-disabled', !pronto);
    btn.style.opacity = pronto ? 1 : .45;
    $('#ag-falta').textContent = pronto ? '' : 'Falta: ' + [!escolha.servico && 'atendimento', !escolha.dia && 'dia', !escolha.hora && 'horário', !nome && 'seu nome'].filter(Boolean).join(', ') + '.';
  }
  $('#ag-enviar').onclick = e => {
    e.preventDefault();
    if ($('#ag-enviar').hasAttribute('aria-disabled')) return;
    const msg = `Olá, Yuri! Sou ${$('#ag-nome').value.trim()}. Quero agendar ${escolha.servico} em ${fmt(escolha.dia)}, às ${escolha.hora}. Pode confirmar?`;
    if (CASA.whatsapp) open(wa(msg), '_blank', 'noopener');
    else { navigator.clipboard?.writeText(msg); $('#ag-falta').textContent = 'Número do WhatsApp ainda não configurado. A mensagem foi copiada: ' + msg; }
  };
  atualiza();
}

// links de WhatsApp declarados no HTML
document.querySelectorAll('[data-wa]').forEach(a => a.href = wa(a.dataset.wa));
document.querySelectorAll('[data-checkout]').forEach(a => { if (CASA.checkoutCurso) a.href = CASA.checkoutCurso; });

// trilho de relatos: setas
document.querySelectorAll('[data-trilho]').forEach(nav => {
  const t = document.getElementById(nav.dataset.trilho);
  nav.querySelectorAll('button').forEach(b => b.onclick = () => t.scrollBy({left: (+b.dataset.d) * t.clientWidth * .8, behavior: 'smooth'}));
});

// filtro de relatos por tipo
const filtros = document.querySelector('.filtros');
if (filtros) filtros.querySelectorAll('button').forEach(b => b.onclick = () => {
  filtros.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
  document.querySelectorAll('.relatos-colunas .relato').forEach(r => r.hidden = b.dataset.f !== 'todos' && r.dataset.tipo !== b.dataset.f);
});
