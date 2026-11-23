(() => {
  const slideElement = document.querySelector('#slide');
  const previousButton = document.querySelector('#previous');
  const nextButton = document.querySelector('#next');
  const counter = document.querySelector('#counter');
  let deck;
  let index = 0;

  const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;'
  }[char]));

  function diagram(data) {
    if (!data) return '';
    if (data.kind === 'attention') {
      const weights = [84, 23, 35, 46, 12, 96, 28];
      return `<div class="diagram"><div class="attention-map"><p class="attention-query">目前查詢：${escapeHtml(data.query)}</p><div class="attention-bars">${data.tokens.map((token, itemIndex) => `<span class="attention-bar"><i style="height:${weights[itemIndex] || 30}%"></i><b>${escapeHtml(token)}</b></span>`).join('')}</div></div></div>`;
    }
    if (data.kind === 'transformer') {
      return `<div class="diagram"><div class="network">${data.tokens.map((token) => `<div>${escapeHtml(token)}</div>`).join('')}</div></div>`;
    }
    const className = data.kind === 'position' ? 'position-grid' : 'token-row';
    return `<div class="diagram"><div class="${className}">${data.tokens.map((token) => `<span class="token">${escapeHtml(token)}</span>`).join('')}</div></div>`;
  }

  function sources(slide) {
    const claims = slide.claims || [];
    if (!claims.length) return '';
    const entries = claims.flatMap((claim) => claim.sources.map((source) => ({ text: claim.text, source })));
    return `<details class="sources"><summary>Wiki 來源與主張對照</summary><ul>${entries.map((entry) => `<li>${escapeHtml(entry.text)} — <code>${escapeHtml(entry.source)}</code></li>`).join('')}</ul></details>`;
  }

  function render(slide) {
    const title = `<p class="eyebrow">${escapeHtml(slide.eyebrow || '')}</p><h2>${escapeHtml(slide.title)}</h2>`;
    let content = '';
    if (slide.type === 'cover') {
      const fields = deck.meta.cover_fields;
      content = `<p class="subtitle">${escapeHtml(slide.subtitle)}</p><p class="body">${escapeHtml(slide.body)}</p><p class="identity">${escapeHtml(fields.school)} · ${escapeHtml(fields.student_id)}<br>${escapeHtml(fields.department)} · ${escapeHtml(fields.name)}</p>`;
      slideElement.innerHTML = `<p class="eyebrow">${escapeHtml(slide.eyebrow)}</p><h1>${escapeHtml(slide.title)}</h1>${content}`;
      return;
    }
    if (slide.type === 'compare') {
      content = `<p class="lead">${escapeHtml(slide.lead)}</p><div class="comparison">${slide.comparison.map((item) => `<article><h3>${escapeHtml(item.label)}</h3><p>${escapeHtml(item.text)}</p></article>`).join('')}</div>`;
    } else {
      const items = slide.items ? `<ul>${slide.items.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>` : '';
      const text = `<div><p class="lead">${escapeHtml(slide.lead || '')}</p>${items}${slide.question ? `<p class="question">${escapeHtml(slide.question)}</p>` : ''}</div>`;
      content = slide.diagram ? `<div class="content-grid">${text}${diagram(slide.diagram)}</div>` : text;
    }
    slideElement.innerHTML = `${title}${content}${sources(slide)}`;
  }

  function go(nextIndex, updateHash = true) {
    index = Math.max(0, Math.min(nextIndex, deck.slides.length - 1));
    render(deck.slides[index]);
    counter.textContent = `${index + 1} / ${deck.slides.length}`;
    previousButton.disabled = index === 0;
    nextButton.disabled = index === deck.slides.length - 1;
    if (updateHash) history.replaceState(null, '', `#slide-${index + 1}`);
  }

  fetch('deck.json')
    .then((response) => {
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return response.json();
    })
    .then((loadedDeck) => {
      deck = loadedDeck;
      document.title = deck.meta.title;
      const match = location.hash.match(/^#slide-(\d+)$/);
      go(match ? Number(match[1]) - 1 : 0, false);
    })
    .catch((error) => {
      slideElement.innerHTML = `<p class="loading">無法讀取簡報資料：${escapeHtml(error.message)}</p>`;
    });

  previousButton.addEventListener('click', () => deck && go(index - 1));
  nextButton.addEventListener('click', () => deck && go(index + 1));
  window.addEventListener('keydown', (event) => {
    if (!deck || ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (event.key === 'ArrowLeft') { event.preventDefault(); go(index - 1); }
    if (event.key === 'ArrowRight' || event.key === ' ') { event.preventDefault(); go(index + 1); }
  });
  window.addEventListener('hashchange', () => {
    if (!deck) return;
    const match = location.hash.match(/^#slide-(\d+)$/);
    if (match) go(Number(match[1]) - 1, false);
  });
})();
