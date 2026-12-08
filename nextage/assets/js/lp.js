// LP Delivery Units — comportamento comum às variantes A e B.
(() => {
  const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Revelar seções ao rolar
  const rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window && !reduz) {
    const io = new IntersectionObserver((ents) => ents.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.12 });
    rv.forEach((el) => io.observe(el));
  } else rv.forEach((el) => el.classList.add('in'));

  // Painel do hero: módulo RSA-2048 ilustrativo (617 dígitos aleatórios) e barras animadas
  const num = document.querySelector('[data-modulo]');
  if (num) {
    const gera = () => Array.from({ length: 617 }, (_, i) => (i === 0 ? 1 + Math.floor(Math.random() * 9) : Math.floor(Math.random() * 10))).join('');
    num.textContent = gera();
    if (!reduz) setInterval(() => {
      const t = num.textContent.split('');
      for (let k = 0; k < 24; k++) t[1 + Math.floor(Math.random() * 616)] = Math.floor(Math.random() * 10);
      num.textContent = t.join('');
    }, 140);
  }
  const cofre = document.querySelector('.cofre');
  if (cofre) setTimeout(() => cofre.classList.add('ativo'), reduz ? 0 : 500);

  // Faixa de logos: duplica para o loop contínuo
  const fita = document.querySelector('.logos__fita');
  if (fita) fita.innerHTML += fita.innerHTML.replace(/alt="[^"]*"/g, 'alt="" aria-hidden="true"');

  // Formulário demonstrativo: valida e mostra sucesso, sem enviar nada
  const form = document.querySelector('[data-form-demo]');
  if (form) {
    const livres = /@(gmail|hotmail|outlook|yahoo|icloud|live|bol|uol)\./i;
    const erro = (campo, msg) => {
      const box = campo.closest('.campo');
      box.toggleAttribute('data-erro', !!msg);
      box.querySelector('small').textContent = msg || '';
      return !msg;
    };
    form.addEventListener('submit', (ev) => {
      ev.preventDefault();
      let ok = true;
      form.querySelectorAll('[required]').forEach((c) => {
        ok = erro(c, c.value.trim() ? '' : 'Campo obrigatório.') && ok;
      });
      const email = form.querySelector('[type=email]');
      if (email.value.trim()) {
        if (!email.checkValidity()) ok = erro(email, 'E-mail inválido.') && ok;
        else if (livres.test(email.value)) ok = erro(email, 'Use o e-mail da empresa.') && ok;
      }
      if (!ok) { form.querySelector('[data-erro] input, [data-erro] select, [data-erro] textarea')?.focus(); return; }
      const nome = form.querySelector('[name=nome]').value.trim().split(' ')[0];
      const box = form.parentElement;
      box.innerHTML = `<div class="form__ok" role="status" tabindex="-1">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="m7.5 12.5 3 3 6-6.5"/></svg>
        <h3>Recebido, ${nome.replace(/[<>&"]/g, '')}.</h3>
        <p>Um especialista em segurança da NextAge entra em contato em até 1 dia útil para agendar o diagnóstico.</p>
        <p class="form__demo">Demonstração: nenhum dado foi enviado.</p></div>`;
      box.querySelector('.form__ok').focus();
      window.dataLayer?.push({ event: 'lead_demo', variante: document.documentElement.dataset.variante });
    });
    form.addEventListener('input', (ev) => {
      if (ev.target.closest('[data-erro]')) erro(ev.target, '');
    });
  }


  // Vídeo: som só por clique; painel de achados acompanha o tempo e permite pular
  const video = document.querySelector('[data-video]');
  if (video) {
    const play = document.querySelector('[data-play]');
    const achados = [...document.querySelectorAll('[data-achados] li')];
    const conta = document.querySelector('[data-achados-conta]');
    const abre = (t) => {
      video.hidden = false; play.hidden = true;
      if (t != null) video.currentTime = t;
      video.play().catch(() => {});
    };
    play.addEventListener('click', () => abre());
    achados.forEach((li) => li.addEventListener('click', () => abre(+li.dataset.t)));
    video.addEventListener('timeupdate', () => {
      let k = 0;
      achados.forEach((li, i) => { const on = video.currentTime >= +li.dataset.t; li.classList.toggle('on', on); if (on) k = i + 1; });
      if (conta) conta.textContent = k + ' de ' + achados.length;
    });
  }

  // Guarda a variante vista (para o sorteio em /nextage/ manter a mesma)
  try { localStorage.setItem('du-variante', document.documentElement.dataset.variante); } catch (e) {}
})();
