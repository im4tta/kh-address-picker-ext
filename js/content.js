(function(){
  'use strict';

  let tree = null, searchIndex = null, fabEl, panelEl, bodyEl;

  const STYLE = `
    #kh-addr-fab { position: fixed; bottom: 20px; right: 20px; width: 50px; height: 50px; border-radius: 50%; background: linear-gradient(135deg, #032ea5, #0066cc); color: white; font-size: 28px; cursor: pointer; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(0,0,0,0.15); z-index: 999999; user-select: none; }
    #kh-addr-fab:hover { box-shadow: 0 6px 16px rgba(0,0,0,0.25); transform: scale(1.05); }
    #kh-addr-panel { position: fixed; bottom: 80px; right: 20px; width: 380px; max-height: 600px; background: white; border-radius: 12px; box-shadow: 0 8px 32px rgba(0,0,0,0.15); z-index: 999998; display: none; flex-direction: column; }
    #kh-addr-panel.open { display: flex; }
    .kh-addr-header { padding: 16px; border-bottom: 1px solid #e0e0e0; display: flex; justify-content: space-between; align-items: center; }
    .kh-addr-header h3 { margin: 0; font-size: 16px; font-weight: 600; }
    .kh-addr-close { cursor: pointer; font-size: 20px; color: #666; }
    .kh-addr-body { flex: 1; overflow-y: auto; padding: 12px; }
    .kh-addr-footer { padding: 8px 12px; border-top: 1px solid #e0e0e0; font-size: 11px; color: #999; }
    .kh-addr-search { width: 100%; padding: 8px; margin-bottom: 12px; border: 1px solid #ddd; border-radius: 6px; font-size: 14px; }
    .kh-addr-search-results { border: 1px solid #ddd; border-radius: 6px; max-height: 200px; overflow-y: auto; margin-bottom: 12px; display: none; }
    .kh-addr-search-row { padding: 8px; cursor: pointer; border-bottom: 1px solid #f0f0f0; font-size: 12px; }
    .kh-addr-search-row:hover { background: #f5f5f5; }
    .kh-addr-search-row b { display: block; font-size: 13px; margin-bottom: 2px; }
    .kh-addr-search-row span { color: #666; }
    .kh-addr-select { width: 100%; padding: 8px; margin-bottom: 8px; border: 1px solid #ddd; border-radius: 6px; font-size: 13px; }
    .kh-addr-result { display: none; background: #f9f9f9; padding: 12px; border-radius: 6px; margin-top: 12px; border: 1px solid #e0e0e0; }
    .kh-addr-result.show { display: block; }
    .kh-addr-result-line { padding: 6px 0; font-size: 12px; line-height: 1.4; }
    .kh-addr-result-line b { color: #032ea5; font-weight: 600; min-width: 60px; display: inline-block; }
    .kh-addr-copy-row { display: flex; gap: 8px; margin-top: 10px; }
    .kh-addr-btn { flex: 1; padding: 8px; background: #032ea5; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 12px; font-weight: 500; }
    .kh-addr-btn:hover { background: #0066cc; }
    .kh-addr-btn.secondary { background: #ddd; color: #333; }
    .kh-addr-btn.secondary:hover { background: #ccc; }
  `;

  function loadData() {
    return fetch(chrome.runtime.getURL('data/data.json'))
      .then(r => r.json())
      .catch(err => { console.error('Failed to load data:', err); throw err; });
  }

  function buildSearchIndex(tree) {
    const index = [];
    for (const p of tree) {
      for (const d of p.districts) {
        for (const c of d.communes) {
          for (const v of c.villages) {
            const haystack = `${p.kh} ${p.en} ${d.kh} ${d.en} ${c.kh} ${c.en} ${v.kh} ${v.en}`.toLowerCase();
            index.push({ province: p, district: d, commune: c, village: v, haystack });
          }
        }
      }
    }
    return index;
  }

  function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

  function copyText(text) {
    navigator.clipboard.writeText(text).then(() => {
      const temp = document.createElement('div');
      temp.textContent = '✓ Copied';
      temp.style.cssText = 'position:fixed;bottom:100px;right:30px;background:#032ea5;color:white;padding:8px 12px;border-radius:4px;font-size:12px;z-index:1000000;';
      document.body.appendChild(temp);
      setTimeout(() => temp.remove(), 1500);
    });
  }

  function renderLoading(current, total, status) {
    const pct = total ? Math.round(current / total * 100) : 0;
    bodyEl.innerHTML = `<div style="padding:20px;text-align:center;"><div style="font-size:24px;margin-bottom:10px;">⏳</div><div style="font-size:14px;margin-bottom:20px;">Loading Cambodia address data…</div><div style="background:#f0f0f0;height:6px;border-radius:3px;overflow:hidden;margin-bottom:8px;"><div style="background:#032ea5;height:100%;width:${pct}%;transition:width 0.3s;"></div></div><div style="font-size:12px;color:#666;">${current.toLocaleString()} / ${total.toLocaleString()} ${status ? '(' + status + ')' : ''}</div></div>`;
  }

  function renderError(msg) {
    bodyEl.innerHTML = `<div style="padding:20px;text-align:center;"><div style="font-size:24px;margin-bottom:10px;">❌</div><div style="font-size:13px;color:#d32f2f;">${msg}</div></div>`;
  }

  function renderPicker() {
    const selProvince = document.createElement('select');
    selProvince.className = 'kh-addr-select';
    const selDistrict = document.createElement('select');
    selDistrict.className = 'kh-addr-select';
    const selCommune = document.createElement('select');
    selCommune.className = 'kh-addr-select';
    const selVillage = document.createElement('select');
    selVillage.className = 'kh-addr-select';
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search village, commune, district…';
    searchInput.className = 'kh-addr-search';
    const searchResultsEl = document.createElement('div');
    searchResultsEl.className = 'kh-addr-search-results';
    const resultEl = document.createElement('div');
    resultEl.className = 'kh-addr-result';

    bodyEl.innerHTML = '';
    bodyEl.appendChild(searchInput);
    bodyEl.appendChild(searchResultsEl);
    bodyEl.appendChild(selProvince);
    bodyEl.appendChild(selDistrict);
    bodyEl.appendChild(selCommune);
    bodyEl.appendChild(selVillage);
    bodyEl.appendChild(resultEl);

    selProvince.innerHTML = '<option value="">Select province…</option>';
    tree.forEach(p => {
      const opt = document.createElement('option');
      opt.value = p.code;
      opt.textContent = `${p.kh} / ${p.en}`;
      selProvince.appendChild(opt);
    });

    function resetSelect(sel, placeholder) {
      sel.innerHTML = `<option value="">${placeholder}</option>`;
      sel.disabled = true;
    }

    function fillCurrentResult() {
      const p = tree.find(x => x.code === selProvince.value);
      const d = p?.districts.find(x => x.code === selDistrict.value);
      const c = d?.communes.find(x => x.code === selCommune.value);
      const v = c?.villages.find(x => x.code === selVillage.value);

      if (!p) { resultEl.classList.remove('show'); return; }

      const khParts = [v?.kh, c?.kh, d?.kh, p?.kh].filter(Boolean);
      const enParts = [v?.en, c?.en, d?.en, p?.en].filter(Boolean);
      const codes = [p.code, d?.code, c?.code, v?.code].filter(Boolean).join(' / ');

      resultEl.innerHTML = `
        <div class="kh-addr-result-line"><b>Khmer</b>${khParts.join(', ')}</div>
        <div class="kh-addr-result-line"><b>English</b>${enParts.join(', ')}</div>
        <div class="kh-addr-result-line"><b>Codes</b>${codes}</div>
        <div class="kh-addr-copy-row">
          <button class="kh-addr-btn" id="kh-copy-kh">Copy Khmer</button>
          <button class="kh-addr-btn secondary" id="kh-copy-en">Copy English</button>
          <button class="kh-addr-btn secondary" id="kh-copy-codes">Copy codes</button>
        </div>`;
      resultEl.classList.add('show');

      document.getElementById('kh-copy-kh').onclick = () => copyText(khParts.join(', '));
      document.getElementById('kh-copy-en').onclick = () => copyText(enParts.join(', '));
      document.getElementById('kh-copy-codes').onclick = () => copyText(codes);
    }

    function setProvince(code, { cascade = true } = {}) {
      selProvince.value = code;
      const p = tree.find(x => x.code === code);
      resetSelect(selDistrict, 'Select district…');
      resetSelect(selCommune, 'Select commune…');
      resetSelect(selVillage, 'Select village…');
      if (!p) { fillCurrentResult(); return; }
      selDistrict.disabled = false;
      p.districts.forEach(d => {
        const opt = document.createElement('option');
        opt.value = d.code;
        opt.textContent = `${d.kh} / ${d.en}`;
        selDistrict.appendChild(opt);
      });
      if (cascade) fillCurrentResult();
    }

    function setDistrict(code, { cascade = true } = {}) {
      selDistrict.value = code;
      const p = tree.find(x => x.code === selProvince.value);
      const d = p?.districts.find(x => x.code === code);
      resetSelect(selCommune, 'Select commune…');
      resetSelect(selVillage, 'Select village…');
      if (!d) { fillCurrentResult(); return; }
      selCommune.disabled = false;
      d.communes.forEach(c => {
        const opt = document.createElement('option');
        opt.value = c.code;
        opt.textContent = `${c.kh} / ${c.en}`;
        selCommune.appendChild(opt);
      });
      if (cascade) fillCurrentResult();
    }

    function setCommune(code, { cascade = true } = {}) {
      selCommune.value = code;
      const p = tree.find(x => x.code === selProvince.value);
      const d = p?.districts.find(x => x.code === selDistrict.value);
      const c = d?.communes.find(x => x.code === code);
      resetSelect(selVillage, 'Select village…');
      if (!c) { fillCurrentResult(); return; }
      selVillage.disabled = false;
      c.villages.forEach(v => {
        const opt = document.createElement('option');
        opt.value = v.code;
        opt.textContent = `${v.kh} / ${v.en}`;
        selVillage.appendChild(opt);
      });
      if (cascade) fillCurrentResult();
    }

    selProvince.addEventListener('change', e => setProvince(e.target.value));
    selDistrict.addEventListener('change', e => setDistrict(e.target.value));
    selCommune.addEventListener('change', e => setCommune(e.target.value));
    selVillage.addEventListener('change', fillCurrentResult);

    let searchDebounce;
    searchInput.addEventListener('input', () => {
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(() => {
        const q = searchInput.value.trim().toLowerCase();
        if (!q) { searchResultsEl.style.display = 'none'; searchResultsEl.innerHTML = ''; return; }
        const matches = searchIndex.filter(row => row.haystack.includes(q)).slice(0, 30);
        if (!matches.length) {
          searchResultsEl.style.display = 'block';
          searchResultsEl.innerHTML = '<div class="kh-addr-search-row" style="opacity:.5;">No matches</div>';
          return;
        }
        searchResultsEl.style.display = 'block';
        searchResultsEl.innerHTML = matches.map((m, i) => `
          <div class="kh-addr-search-row" data-i="${i}">
            <b>${m.village.kh} / ${m.village.en}</b>
            <span>${m.commune.kh} ${m.commune.en} · ${m.district.kh} ${m.district.en} · ${m.province.kh} ${m.province.en}</span>
          </div>`).join('');
        searchResultsEl.querySelectorAll('.kh-addr-search-row[data-i]').forEach(rowEl => {
          rowEl.addEventListener('click', () => {
            const m = matches[Number(rowEl.dataset.i)];
            setProvince(m.province.code, { cascade: false });
            setDistrict(m.district.code, { cascade: false });
            setCommune(m.commune.code, { cascade: false });
            selVillage.value = m.village.code;
            fillCurrentResult();
            searchInput.value = '';
            searchResultsEl.style.display = 'none';
          });
        });
      }, 150);
    });
  }

  function buildShell() {
    const style = document.createElement('style');
    style.textContent = STYLE;
    document.head.appendChild(style);

    fabEl = document.createElement('div');
    fabEl.id = 'kh-addr-fab';
    fabEl.title = 'Cambodia Address Picker';
    fabEl.textContent = '🇰🇭';
    document.body.appendChild(fabEl);

    panelEl = document.createElement('div');
    panelEl.id = 'kh-addr-panel';
    panelEl.innerHTML = `<div class="kh-addr-header"><h3>Cambodia Address Picker</h3><div class="kh-addr-close" id="kh-addr-close">✕</div></div><div class="kh-addr-body" id="kh-addr-body"></div><div class="kh-addr-footer">Data: Cambodia Geographical List 2025 · Local</div>`;
    document.body.appendChild(panelEl);
    bodyEl = document.getElementById('kh-addr-body');

    fabEl.addEventListener('click', () => panelEl.classList.toggle('open'));
    document.getElementById('kh-addr-close').addEventListener('click', () => panelEl.classList.remove('open'));
  }

  async function init() {
    buildShell();
    renderLoading(0, 0);
    try {
      tree = await loadData();
      searchIndex = buildSearchIndex(tree);
      renderPicker();
    } catch (err) {
      renderError('Failed to load address data. Make sure the extension is properly installed.');
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
