(function () {
  var input = document.getElementById('busca');
  var cats = document.getElementById('categorias');
  var items = Array.prototype.slice.call(document.querySelectorAll('#lista-ferramentas > li'));
  var countEl = document.getElementById('contagem');
  var emptyEl = document.getElementById('estado-vazio');
  var resetBtn = document.getElementById('resetar-filtros');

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
    document.body.classList.toggle('filtered', !!q || activeCat !== 'todas');
  }

  if (input) {
    input.addEventListener('input', applyFilter);
  }

  cats.addEventListener('change', function () { activeCat = cats.value; applyFilter(); });

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      if (input) input.value = '';
      activeCat = 'todas';
      cats.value = 'todas';
      applyFilter();
      if (input) input.focus();
    });
  }

  try {
    var sp = new URLSearchParams(window.location.search);
    var initQ = sp.get('q');
    var initCat = sp.get('cat');
    var validCats = { todas: 1, casa: 1, dinheiro: 1, trabalho: 1, reformas: 1 };
    if (initCat && validCats[initCat]) {
      activeCat = initCat;
      if (cats) cats.value = initCat;
    }
    if (initQ && input) {
      input.value = initQ;
    }
    if (initQ || (initCat && validCats[initCat])) {
      applyFilter();
    }
  } catch (e) {}

})();
