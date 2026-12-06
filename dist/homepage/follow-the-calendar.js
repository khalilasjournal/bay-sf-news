(() => {
 const form = document.querySelector('#calendar-filter');
 const query = document.querySelector('#calendar-query');
 const kind = document.querySelector('#calendar-kind');
 const results = document.querySelector('#calendar-count');
 const empty = document.querySelector('#calendar-empty');
 const entries = Array.from(document.querySelectorAll('[data-record-type]'));
 if (!form || !query || !kind || !results || !empty || !entries.length) return;
 const normalize = value => value.normalize('NFKD').toLowerCase().replace(/\s+/g, ' ').trim();
 const text = new Map(entries.map(entry => [entry, normalize(entry.textContent)]));
 const update = () => {
   const terms = normalize(query.value).split(' ').filter(Boolean);
   let count = 0;
   for (const entry of entries) {
     const shown = (!kind.value || entry.dataset.recordType === kind.value)
       && terms.every(term => text.get(entry).includes(term));
     entry.hidden = !shown;
     if (shown) count += 1;
   }
   empty.hidden = count !== 0;
   results.textContent = count + (count === 1 ? ' record shown' : ' records shown');
 };
 form.hidden = false;
 form.addEventListener('submit', event => { event.preventDefault(); update(); });
 query.addEventListener('input', update);
 kind.addEventListener('change', update);
 update();
})();
