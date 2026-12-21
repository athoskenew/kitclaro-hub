(function () {
  var input = document.getElementById('busca');
  var clearBtn = document.getElementById('limpar-busca');
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip[data-cat]'));
  var items = Array.prototype.slice.call(document.querySelectorAll('#lista-ferramentas > li'));
  var countEl = document.getElementById('contagem');
  var emptyEl = document.getElementById('estado-vazio');
  var resetBtn = document.getElementById('resetar-filtros');
  var themeBtn = document.getElementById('tema-toggle');

  var activeCat = 'todas';

  function norm(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function applyFilter() {
    var q = norm(input ? input.value : '');
    if (clearBtn) clearBtn.hidden = q.length === 0;

    var visible = 0;
    for (var i = 0; i < items.length; i++) {
      var li = items[i];
      var cat = li.getAttribute('data-cat');
      var hay = norm(li.getAttribute('data-search') + ' ' + li.textContent);
      var matchCat = activeCat === 'todas' || cat === activeCat;
      var matchQ = !q || hay.indexOf(q) !== -1;
      var show = matchCat && matchQ;
      li.hidden = !show;
      if (show) visible++;
    }

    if (countEl) {
      if (q || activeCat !== 'todas') {
        countEl.textContent = visible === 1 ? '1 resultado' : visible + ' resultados';
      } else {
        countEl.textContent = visible + ' ferramentas';
      }
    }
    if (emptyEl) emptyEl.hidden = visible > 0;
  }

  if (input) {
    input.addEventListener('input', applyFilter);
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      input.value = '';
      applyFilter();
      input.focus();
    });
  }

  chips.forEach(function (btn) {
    btn.addEventListener('click', function () {
      activeCat = btn.getAttribute('data-cat') || 'todas';
      chips.forEach(function (c) {
        c.setAttribute('aria-pressed', c === btn ? 'true' : 'false');
      });
      applyFilter();
    });
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      if (input) input.value = '';
      activeCat = 'todas';
      chips.forEach(function (c) {
        c.setAttribute('aria-pressed', c.getAttribute('data-cat') === 'todas' ? 'true' : 'false');
      });
      applyFilter();
      if (input) input.focus();
    });
  }

  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var root = document.documentElement;
      var current = root.getAttribute('data-ct-theme');
      var prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      var isDark = current ? current === 'dark' : prefersDark;
      var next = isDark ? 'light' : 'dark';
      root.setAttribute('data-ct-theme', next);
      themeBtn.setAttribute('aria-pressed', next === 'dark' ? 'true' : 'false');
      themeBtn.textContent = next === 'dark' ? 'Tema claro' : 'Tema escuro';
    });
  }
})();
