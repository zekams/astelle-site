// Topo da variante A: sequência de 3 números presa à rolagem e revisão de código animada.
(() => {
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const lim = (v, a, b) => Math.min(b, Math.max(a, v));
  const fmt = (v) => Math.round(v).toLocaleString('pt-BR');

  // Fundo da abertura: o módulo de 617 dígitos repetido, embaralhando devagar
  const fundo = document.querySelector('[data-fundo]');
  if (fundo) {
    const dig = () => Math.floor(Math.random() * 10);
    const t = Array.from({ length: 617 * 5 }, dig);
    fundo.textContent = t.join('');
    if (!reduz) setInterval(() => { for (let k = 0; k < 60; k++) t[Math.floor(Math.random() * t.length)] = dig(); fundo.textContent = t.join(''); }, 160);
  }

  // Três números
  const sec = document.querySelector('[data-numeros]');
  if (sec) {
    sec.classList.add('numeros--vivo');
    const n = 3;
    const nums = sec.querySelectorAll('.num');
    const passos = sec.querySelectorAll('.numeros__passos i');
    const qubits = sec.querySelector('[data-qubits]');
    const carimbo = sec.querySelector('.carimbo');
    let atual = -1;

    const quadro = () => {
      const total = sec.offsetHeight - innerHeight;
      const pos = lim(-sec.getBoundingClientRect().top / total, 0, 0.999) * n;
      const i = Math.floor(pos);
      if (i !== atual) {
        atual = i;
        nums.forEach((el, k) => { el.classList.toggle('on', k === i); el.classList.toggle('saiu', k < i); });
        passos.forEach((p, k) => p.classList.toggle('on', k <= i));
      }
      // Contador de qubits: cai de 20 milhões para menos de 1 milhão durante o 2º número
      const t = lim((pos - 1.08) / 0.5, 0, 1);
      qubits.textContent = t >= 1 ? '< ' + fmt(1000000) : fmt(20000000 - 19100000 * t);
      carimbo.classList.toggle('on', pos >= 1.62);
    };
    addEventListener('scroll', quadro, { passive: true });
    addEventListener('resize', quadro);
    quadro();
  }

  // Revisão de código: anima uma vez quando entra na tela
  const rev = document.querySelector('[data-revisao]');
  if (rev && !reduz && 'IntersectionObserver' in window) {
    rev.classList.add('anim');
    const titulo = rev.querySelector('[data-rev-titulo]');
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const passo = (ms, fn) => setTimeout(fn, ms);
      passo(700, () => rev.classList.add('p1'));
      passo(1400, () => rev.classList.add('p2'));
      passo(2100, () => rev.classList.add('p3'));
      passo(3300, () => { rev.classList.add('v2', 'ok'); titulo.textContent = 'checkout/pagar.ts · v2 corrigida'; });
      passo(4300, () => { titulo.textContent = 'checkout/pagar.ts · v3 aprovada'; });
    }, { threshold: 0.45 });
    io.observe(rev);
  }
})();

// Botões com letras que rolam ao passar o mouse
document.querySelectorAll('[data-rola]').forEach((btn) => {
  const txt = btn.textContent.trim();
  btn.setAttribute('aria-label', txt);
  const caixa = document.createElement('span');
  caixa.className = 'rola';
  caixa.setAttribute('aria-hidden', 'true');
  [...txt].forEach((ch, i) => {
    const s = document.createElement('span');
    s.style.setProperty('--i', i);
    s.innerHTML = '<span></span><span></span>';
    s.firstChild.textContent = ch; s.lastChild.textContent = ch;
    caixa.appendChild(s);
  });
  btn.textContent = '';
  btn.appendChild(caixa);
});
