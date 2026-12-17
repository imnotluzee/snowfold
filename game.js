function createGame(sides) {
  let side = 0;
  const panel = document.getElementById('panel');
  const heading = document.getElementById('heading');
  const entries = document.getElementById('entries');
  const key = 'snowfold.collections.v1';
  let saved = {};
  function read() {
    try {
      const raw = JSON.parse(localStorage.getItem(key));
      if (raw && typeof raw === 'object') saved = raw;
    } catch { /* Storage may be unavailable inside a private embed. */ }
  }
  read();
  function collection() {
    const id = sides[side].id;
    if (!Array.isArray(saved[id])) saved[id] = [];
    return saved[id];
  }
  function show(title, cards) {
    heading.textContent = title;
    entries.replaceChildren();
    cards.forEach(card => {
      const p = document.createElement('p');
      p.textContent = card.title + ' · ' + card.text;
      entries.append(p);
    });
    panel.showModal();
  }
  return {
    title: () => sides[side].title,
    count: () => collection().length,
    busy: () => panel.open,
    flip() { side = 1 - side; window.ifSync(); },
    pick() {
      const pool = sides[side].cards;
      const card = pool[Math.floor(Math.random() * pool.length)];
      if (!card) { show('卡池为空', []); return; }
      read();
      collection().push({ title: card.title, text: card.text });
      try { localStorage.setItem(key, JSON.stringify(saved)); } catch { /* Keep session state. */ }
      window.ifSync();
      setTimeout(() => show(sides[side].title, [card]), 560);
    },
    list() { show(sides[side].title + ' · 收藏', collection().slice().reverse()); }
  };
}
