(() => {
    const sanFranciscoDate = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit', day: '2-digit'
    });

    function civilDateInSF(date) {
        const parts = sanFranciscoDate.formatToParts(date);
        const part = type => parts.find(entry => entry.type === type).value;
        return [part('year'), part('month'), part('day')].join('-');
    }

    function shelterDateStatus(row, day) {
        if (day < row.start) return 'upcoming';
        if (day > row.end) return 'past';
        return 'current';
    }

    function selectShelter(rows, date) {
        const day = civilDateInSF(date);
        const current = rows.find(row => shelterDateStatus(row, day) === 'current');
        if (current) return {status: 'Scheduled site for tonight', row: current};
        if (rows.length && day < rows[0].start) return {status: 'First site when the season opens', row: rows[0]};
        return null;
    }

    if (typeof module !== 'undefined') module.exports = {civilDateInSF, selectShelter, shelterDateStatus};
    if (typeof document === 'undefined') return;
    const section = document.getElementById('winter-shelter');
    if (!section) return;
    const rows = Array.from(section.querySelectorAll('[data-start][data-end]'), node => ({
        start: node.dataset.start, end: node.dataset.end, node
    }));
    const panel = section.querySelector('[data-shelter-current]');
    const labels = {current: 'Current scheduled site', upcoming: 'Upcoming', past: 'Dates passed'};
    let lastDay;
    let nextCheck;

    function update() {
        window.clearTimeout(nextCheck);
        if (document.hidden) return;
        nextCheck = window.setTimeout(update, 60_000);
        const now = new Date();
        const day = civilDateInSF(now);
        if (day === lastDay) return;
        lastDay = day;

        for (const row of rows) {
            const status = shelterDateStatus(row, day);
            row.node.dataset.shelterDateStatus = status;
            const badge = row.node.querySelector('[data-shelter-badge]');
            badge.textContent = labels[status];
            badge.hidden = false;
        }

        const selected = selectShelter(rows, now);
        panel.hidden = !selected;
        if (!selected) return;
        const node = selected.row.node;
        const name = node.querySelector('[data-shelter-name]').textContent;
        panel.querySelector('[data-shelter-status]').textContent = selected.status;
        panel.querySelector('[data-shelter-current-name]').textContent = name;
        panel.querySelector('[data-shelter-current-address]').textContent = node.querySelector('[data-shelter-address]').textContent;
        const link = panel.querySelector('[data-shelter-current-link]');
        link.href = node.querySelector('[data-shelter-directions]').href;
        link.setAttribute('aria-label', 'Get directions to ' + name);
    }

    for (const disclosure of section.querySelectorAll('details.shelter-action-menu')) {
        const summary = disclosure.querySelector(':scope > summary');
        disclosure.addEventListener('keydown', event => {
            if (event.key !== 'Escape' || event.defaultPrevented || !disclosure.open || !summary) return;
            event.preventDefault();
            event.stopPropagation();
            disclosure.open = false;
            summary.focus({preventScroll: true});
        });
    }

    if (navigator.clipboard?.writeText) {
        const feedback = section.querySelector('[data-shelter-copy-status]');
        for (const {node} of rows) {
            const name = node.querySelector('[data-shelter-name]').textContent;
            const address = node.querySelector('[data-shelter-address]').textContent;
            const button = document.createElement('button');
            button.type = 'button';
            button.textContent = 'Copy address';
            button.setAttribute('aria-label', 'Copy address for ' + name);
            button.addEventListener('click', async () => {
                try {
                    await navigator.clipboard.writeText(address + ', San Francisco, CA');
                    button.textContent = 'Copied';
                    feedback.textContent = 'Copied ' + address;
                } catch {
                    button.textContent = 'Copy failed';
                    feedback.textContent = 'Could not copy ' + address;
                }
            });
            node.querySelector('.shelter-card-actions').append(button);
        }
    }

    update();
    window.addEventListener('pageshow', update);
    window.addEventListener('pagehide', () => window.clearTimeout(nextCheck));
    document.addEventListener('visibilitychange', update);
})();
