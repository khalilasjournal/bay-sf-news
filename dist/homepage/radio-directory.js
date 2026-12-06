(() => {
    'use strict';
    const section = document.getElementById('dial-stations');
    const filters = section?.querySelector('.bay-dial-filters');
    const result = section?.querySelector('[data-dial-result]');
    if (!filters || !result) return;
    const choices = [...filters.querySelectorAll('button[data-dial-filter]')];
    const stations = [...section.querySelectorAll('[data-dial-genres]')];
    const clusters = [...section.querySelectorAll('[data-dial-cluster]')];
    function applyGenre(genre) {
        let count = 0;
        for (const station of stations) {
            station.hidden = genre !== 'all' && !station.dataset.dialGenres.split(' ').includes(genre);
            if (!station.hidden) count++;
        }
        for (const cluster of clusters) {
            cluster.hidden = !cluster.querySelector('[data-dial-genres]:not([hidden])');
        }
        for (const button of choices) {
            button.setAttribute('aria-pressed', String(button.dataset.dialFilter === genre));
        }
        result.textContent = count === 1 ? '1 station' : `${count} stations`;
    }
    filters.addEventListener('click', event => {
        const target = event.target.closest('button[data-dial-filter]');
        if (target && filters.contains(target)) applyGenre(target.dataset.dialFilter);
    });
    filters.hidden = result.hidden = false;
    applyGenre('all');
})();
