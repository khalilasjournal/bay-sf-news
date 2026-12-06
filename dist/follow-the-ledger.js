(() => {
  const section = document.querySelector('#follow-the-ledger');
  if (!section) return;
  const controls = section.querySelector('[data-ledger-controls]');
  const input = section.querySelector('#ledger-search');
  const count = section.querySelector('[data-ledger-count]');
  const clear = section.querySelector('[data-ledger-clear]');
  const records = Array.from(section.querySelectorAll('[data-ledger-record]'));
  const normalize = value => value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const haystacks = records.map(record => normalize(record.textContent));
  function filter() {
    const query = normalize(input.value).split(' ').filter(Boolean);
    let visible = 0;
    records.forEach((record, index) => {
      record.hidden = !query.every(term => haystacks[index].includes(term));
      if (!record.hidden) visible++;
    });
    count.textContent = visible ? `${visible} of ${records.length} records` : 'No matching records. Try a different term or clear the search.';
  }
  input.addEventListener('input', filter);
  clear.addEventListener('click', () => { input.value = ''; filter(); input.focus(); });
  controls.hidden = false;
  filter();
})();
