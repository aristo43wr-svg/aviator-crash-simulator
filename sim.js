/* Учебный crash-симулятор для страницы /aviator/demo/.
   Считает только на клиенте: виртуальный баланс, случайный краш, без сети. */
(function () {
  'use strict';

  var root = document.getElementById('simulador');
  if (!root) return;

  var canvas = document.getElementById('sim-canvas');
  var ctx = canvas.getContext('2d');
  var multOut = document.getElementById('sim-mult');
  var statusOut = document.getElementById('sim-status');
  var balanceOut = document.getElementById('sim-balance');
  var startBtn = document.getElementById('sim-start');
  var cashBtn = document.getElementById('sim-cash');
  var history = document.getElementById('sim-history');
  var betBtns = Array.prototype.slice.call(root.querySelectorAll('.sim-bets button'));

  var balance = 1000;
  var bet = 10;
  var mult = 1;
  var crashAt = 0;
  var running = false;
  var startTs = 0;
  var raf = 0;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function fmt(n) {
    return n.toLocaleString('pt-BR', { maximumFractionDigits: 0 });
  }

  function setStatus(text) {
    statusOut.textContent = text;
  }

  function draw(progress) {
    var w = canvas.width;
    var h = canvas.height;
    var pad = 26;
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255,255,255,.12)';
    ctx.lineWidth = 1;
    for (var g = 0; g <= 4; g++) {
      var gy = pad + ((h - pad * 2) / 4) * g;
      ctx.beginPath();
      ctx.moveTo(pad, gy);
      ctx.lineTo(w - pad, gy);
      ctx.stroke();
    }

    if (progress <= 0) return;

    var ease = Math.min(1, progress);
    var x = pad + (w - pad * 2) * ease;
    var y = h - pad - (h - pad * 2) * Math.pow(ease, 2.4);

    ctx.beginPath();
    ctx.moveTo(pad, h - pad);
    ctx.lineTo(x, y);
    ctx.strokeStyle = crashAt && progress >= 1 ? '#ff8f7f' : '#ffaaa1';
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#fff8ec';
    ctx.fill();
  }

  function crashPoint() {
    var r = Math.random();
    var point = 0.97 / (1 - r);
    if (!isFinite(point) || point < 1) point = 1;
    return Math.min(Math.round(point * 100) / 100, 120);
  }

  function settle(win, at) {
    running = false;
    cancelAnimationFrame(raf);
    startBtn.disabled = false;
    cashBtn.disabled = true;
    betBtns.forEach(function (b) { b.disabled = false; });
    multOut.classList.add('crashed');

    var li = document.createElement('li');
    li.textContent = at.toFixed(2) + '×';
    if (win !== null) {
      li.className = 'win';
      balance += win;
      balanceOut.textContent = fmt(balance);
      setStatus('Você saiu em ' + at.toFixed(2) + '× e recebeu ' + fmt(win) + ' créditos fictícios.');
    } else {
      li.className = 'loss';
      setStatus('Avião subiu a ' + at.toFixed(2) + '× e caiu. Aposta perdida: ' + fmt(bet) + '.');
    }
    history.insertBefore(li, history.firstChild);
    while (history.children.length > 8) history.removeChild(history.lastChild);
  }

  function loop(now) {
    if (!running) return;
    var elapsed = (now - startTs) / 1000;
    var target = Math.exp(elapsed * 0.42);

    if (target >= crashAt) {
      mult = crashAt;
      multOut.textContent = crashAt.toFixed(2) + '×';
      draw(1);
      settle(null, crashAt);
      return;
    }

    mult = target;
    multOut.textContent = target.toFixed(2) + '×';
    draw(Math.min(1, Math.log(target) / Math.log(crashAt)));
    raf = requestAnimationFrame(loop);
  }

  function start() {
    if (running) return;
    if (balance < bet) {
      setStatus('Saldo fictício insuficiente para apostar ' + fmt(bet) + '. Recarregue a página para voltar a 1.000.');
      return;
    }

    balance -= bet;
    balanceOut.textContent = fmt(balance);
    crashAt = crashPoint();
    mult = 1;
    multOut.classList.remove('crashed');
    multOut.textContent = '1.00×';
    setStatus('Decolando… saque antes de o avião subir demais.');
    running = true;
    startTs = performance.now();
    startBtn.disabled = true;
    cashBtn.disabled = false;
    betBtns.forEach(function (b) { b.disabled = true; });

    if (reduce) {
      draw(1);
      var fake = crashAt;
      mult = fake;
      multOut.textContent = fake.toFixed(2) + '×';
      running = false;
      settle(null, fake);
      return;
    }
    raf = requestAnimationFrame(loop);
  }

  function cashout() {
    if (!running) return;
    var at = Math.max(1, mult);
    settle(bet * at, at);
  }

  betBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (running) return;
      bet = Number(btn.dataset.bet) || 10;
      betBtns.forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      setStatus('Aposta de ' + fmt(bet) + ' créditos fictícios selecionada.');
    });
  });

  startBtn.addEventListener('click', start);
  cashBtn.addEventListener('click', cashout);
  betBtns[0].setAttribute('aria-pressed', 'true');
  draw(0);
})();
