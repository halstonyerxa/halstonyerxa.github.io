// Views Halston typed from Instagram Insights (made by Instagram data/apply views.rb).
window.VIEWS = {};
(() => {
  const V = window.VIEWS;
  for (const [id, p] of Object.entries(window.POSTS || {})) {
    const v = V[p.code] || V[id];
    if (v && !/ views/.test(p.nums || '')) p.nums = v + ' views' + (p.nums ? ' · ' + p.nums : '');
  }
  for (const tiles of Object.values(window.FEEDS || {}))
    for (const t of tiles) if (!t.v && V[t.c]) t.v = V[t.c];
})();
