(() => {
    'use strict';
    const widgets = [
        ['weather', 'Weather', 'weather.html', '◒', 'Find your microclimate'],
        ['feed', 'The Feed', 'feed.html', '▤', 'Catch up on dispatches'],
        ['radio', 'Live Radio', 'radio.html', '◉', 'Listen to KQED'],
        ['money', 'Follow the Money', 'follow-the-money.html', '$', 'Trace city spending'],
        ['calendar', 'Follow the Calendar', 'follow-the-calendar.html', '▦', 'See local meetings and records'],
        ['resources', 'Community Resources', 'community-resources.html', '✚', 'Find local services'],
        ['lens', 'Bay Lens', 'bay-lens.html', '◎', 'Explore the city in pictures'],
    ];
    const defaults = widgets.slice(0, 4).map(([key]) => key);
    const favoriteKey = 'baysf.city-favorites.v1';
    const visibilityKey = 'baysf.city-visibility.v1';
    const iconArt = {
        feed:['#984F29','M7 4h18v24H7zM11 10h10m-10 5h10m-10 5h7'],
        radio:['#B45C10','M5 13h22v14H5zM8 13 22 5M9 18h7m-7 4h7m7-4v4'],
        money:['#16734F','M5 6v21h23M10 22v-5m6 5V12m6 10V8'],
    };
    function sanitizeVisibility(value) {
        return [0,1].map(i => !Array.isArray(value) || value[i] !== false);
    }
    const sfZone = 'America/Los_Angeles';
    const clockFormat = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: sfZone });
    const clockParts = new Intl.DateTimeFormat('en-US-u-nu-latn', {timeZone:sfZone,hourCycle:'h23',hour:'2-digit',minute:'2-digit'});
    function clockAngles(date) {
        const parts=clockParts.formatToParts(date);
        const h=Number(parts.find(p=>p.type==='hour').value), m=Number(parts.find(p=>p.type==='minute').value);
        return {hour:(h%12)*30+m/2,minute:m*6};
    }
    const dateFormat = new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'short', day: 'numeric', timeZone: sfZone });
    function sanitizeFavorites(candidate) {
        if (!Array.isArray(candidate)) return [...defaults];
        return widgets.filter(([key]) => candidate.includes(key)).map(([key]) => key);
    }
    function clockText(date) {
        return { time: clockFormat.format(date), date: dateFormat.format(date) };
    }
    function targetPage(offset, width) {
        return width > 0 && Math.abs(offset) >= width / 2 ? 1 : 0;
    }
    if (typeof module === 'object' && module.exports) {
        module.exports = { sanitizeFavorites, clockText, clockAngles, targetPage, sanitizeVisibility, iconArt };
        return;
    }
    const root = document.querySelector('[data-city-dashboard]');
    if (!root) return;
    const panes = [...root.querySelectorAll('[data-city-pane]')];
    const controls = [...document.querySelectorAll('[data-city-view]')];
    const viewSwitch=root.querySelector('.city-dashboard-switch');
    const visibility=[...root.querySelectorAll('[data-city-visibility]')];
    let expanded;
    try { expanded=sanitizeVisibility(JSON.parse(localStorage.getItem(visibilityKey))); }
    catch { expanded=sanitizeVisibility(); }
    let current = 0;
    let glass;
    const disclosure = root.querySelector('[data-city-toggle]');
    function syncDisclosure() {
        const active = visibility[current];
        if (!disclosure || !active) return;
        disclosure.setAttribute('aria-controls', active.id);
        disclosure.setAttribute('aria-expanded', String(active.open));
        const label = current === 0 ? 'time and weather' : 'favorites';
        disclosure.setAttribute('aria-label', (active.open ? 'Hide ' : 'Show ') + label);
    }
    if (disclosure) {
        disclosure.hidden = false;
        disclosure.addEventListener('click', () => {
            const active = visibility[current];
            if (!active) return;
            active.open = !active.open;
            expanded[current] = active.open;
            try { localStorage.setItem(visibilityKey, JSON.stringify(expanded)); } catch {}
            syncDisclosure();
        });
    }
    for (const item of visibility) {
        const index = Number(item.dataset.cityVisibility);
        item.open = expanded[index];
        item.addEventListener('toggle', () => {
            syncDisclosure();
        });
    }
    let clockTimer;
    function show(next, {paint=true} = {}) {
        if (![0, 1].includes(next)) return false;
        current = next;
        viewSwitch.dataset.cityPage = String(next);
        panes.forEach((pane, index) => { pane.hidden = index !== next; });
        controls.forEach(control => {
            if (Number(control.dataset.cityView) === next) control.setAttribute('aria-current', 'true');
            else control.removeAttribute('aria-current');
        });
        syncDisclosure();
        if (paint) glass?.setSelection(String(next));
        return true;
    }
    document.addEventListener('click', event => {
        const home = event.target.closest?.('[data-bay-home]');
        if (!home || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        if (location.hash && window.history?.replaceState) window.history.replaceState(window.history.state, '', location.pathname + location.search);
        show(0);
        document.getElementById('top')?.scrollIntoView({ block:'start' });
    });
    controls.filter(control => !window.BaySFGlassSwitch || !viewSwitch.contains(control)).forEach(control => control.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        if (show(Number(control.dataset.cityView))) event.preventDefault();
    }));
    window.addEventListener('hashchange', () => {
        if (location.hash === '#city-favorites') show(1);
        else if (location.hash === '#city-today') show(0);
    });
    function updateClock() {
        clearTimeout(clockTimer);
        if (document.hidden) return;
        const now = new Date();
        const display = clockText(now);
        const clock = document.getElementById('city-clock');
        const date = document.getElementById('city-clock-date');
        clock.textContent = display.time;
        clock.dateTime = now.toISOString();
        const hands=clockAngles(now);
        document.getElementById('city-clock-hour')?.setAttribute('transform', 'rotate('+hands.hour+' 12 12)');
        document.getElementById('city-clock-minute')?.setAttribute('transform', 'rotate('+hands.minute+' 12 12)');
        date.textContent = display.date;
        clockTimer = setTimeout(updateClock, 60_000 - (now.getTime() % 60_000) + 20);
    }
    document.addEventListener('visibilitychange', updateClock);
    window.addEventListener('pageshow', updateClock);
    updateClock();

    const pinned = root.querySelector('[data-city-favorites]');
    const editor = root.querySelector('[data-city-edit]');
    const choices = root.querySelector('[data-city-choices]');
    const empty = root.querySelector('[data-city-empty]');
    const status = root.querySelector('[data-city-status]');
    let saved;
    try { saved = sanitizeFavorites(JSON.parse(localStorage.getItem(favoriteKey))); }
    catch { saved = [...defaults]; }
    function renderGlyph(key, fallback) {
        const glyph=document.createElement('span');
        glyph.setAttribute('aria-hidden','true');
        const art=iconArt[key];
        if (!art) { glyph.textContent=fallback; return glyph; }
        glyph.className='city-tool-icon';
        glyph.style.setProperty('--city-icon-color',art[0]);
        const ns='http://www.w3.org/2000/svg';
        const mark=document.createElementNS(ns,'svg');
        const stroke=document.createElementNS(ns,'path');
        mark.setAttribute('viewBox','0 0 32 32');
        mark.setAttribute('focusable','false');
        stroke.setAttribute('d',art[1]);
        mark.append(stroke);
        glyph.append(mark);
        return glyph;
    }
    function renderFavorites() {
        pinned.replaceChildren(...widgets.filter(([key]) => saved.includes(key)).map(([key, title, href, icon]) => {
            const li = document.createElement('li');
            const anchor = document.createElement('a');
            const glyph = window.BaySFAppIcon?.(key) || renderGlyph(key, icon);
            const name = document.createElement('strong');
            anchor.href = href;
            name.textContent = title;
            anchor.append(glyph, name);
            li.append(anchor);
            return li;
        }));
        empty.hidden = saved.length > 0;
    }
    widgets.forEach(([key, title]) => {
        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = saved.includes(key);
        checkbox.addEventListener('change', () => {
            saved = sanitizeFavorites(checkbox.checked ? [...saved, key] : saved.filter(value => value !== key));
            try {
                localStorage.setItem(favoriteKey, JSON.stringify(saved));
                status.textContent = checkbox.checked ? title + ' pinned.' : title + ' removed.';
            } catch {
                status.textContent = 'Favorites updated for this visit only.';
            }
            renderFavorites();
        });
        label.append(checkbox, document.createTextNode(title));
        choices.append(label);
    });
    editor.hidden = false;
    renderFavorites();

    root.classList.add('city-dashboard-enhanced');
    const favoritesHash = location.hash === '#city-favorites';
    show(favoritesHash ? 1 : 0);
    glass = window.BaySFGlassSwitch?.mountGlassSwitch(viewSwitch, {
        getSelection: () => String(current),
        dragSelect: true,
        onSelect: key => show(Number(key), {paint:false})
    });
})();
