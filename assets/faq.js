(() => {
  'use strict';

  const search = document.querySelector('.faq-search');
  const input = document.querySelector('#faq-term');
  const status = document.querySelector('#faq-status');
  const entries = Array.from(document.querySelectorAll('.faq-entry'));
  if (!search || !input || !status || !entries.length) return;

  function normalize(text) {
    return text.normalize('NFKC').toLowerCase()
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/[\u0610-\u061a\u0640\u064b-\u065f\u0670\u06d6-\u06ed]/g, '')
      .replace(/[^\p{L}\p{N}]+/gu, ' ')
      .trim();
  }

  const prepared = entries.map(entry => [entry, normalize(entry.textContent)]);
  const format = new Intl.NumberFormat('ar');

  function filter() {
    const query = normalize(input.value);
    const words = query ? query.split(' ') : [];
    let visible = 0;
    for (const [entry, text] of prepared) {
      const matches = words.every(word => text.includes(word));
      entry.hidden = !matches;
      visible += Number(matches);
    }

    const announcement = query
      ? (visible ? `عدد الأسئلة المطابقة: ${format.format(visible)}` : 'لا توجد أسئلة مطابقة.')
      : '';
    if (status.textContent !== announcement) status.textContent = announcement;
  }

  input.addEventListener('input', filter);
  search.addEventListener('submit', event => {
    event.preventDefault();
    filter();
  });
  filter();
  search.hidden = false;
})();
