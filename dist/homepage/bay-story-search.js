/* Search the local edition immediately. No network request or saved query per keystroke. */
(() => {
    'use strict';
    const MAX_RESULTS = 6;
    const plain = str => String(str ?? '').replace(/<[^>]*>/g, ' ')
        .replace(/&(?:nbsp|amp|quot|apos|rsquo|lsquo|mdash|ndash|#\d+|#x[\da-f]+);/gi, ' ');
    const normalize = str => plain(str).normalize('NFKD').replace(/\p{M}/gu, '')
        .toLowerCase().replace(/['’]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
    const catalog = new WeakMap();

    function searchable(article) {
        if (article?.publicSearch === false || article?.visibility === 'private' || article?.visibility === 'draft') return false;
        const path = String(article?.slug ?? '').replace(/^\//, '');
        return /^[a-z\d-]+$/.test(path);
    }

    function index(articles) {
        if (catalog.has(articles)) return catalog.get(articles);
        const indexed = articles.filter(searchable).map(article => {
            const tags = Array.isArray(article.tags) ? article.tags.join(' ') : '';
            const title = normalize(article.title);
            const identity = normalize([article.seoTitle, article.neighborhood, article.category, tags].join(' '));
            const summary = normalize([article.summary, article.metaDescription, article.caption].join(' '));
            const extras = [...(article.takeaways || []), ...(article.actionBoxItems || [])]
                .map(item => [item.label, item.text].join(' ')).join(' ');
            const body = normalize([article.bodyHtml, article.actionBoxTitle, extras].join(' '));
            return { article, title, identity, summary, body };
        });
        catalog.set(articles, indexed);
        return indexed;
    }

    function match(articles, query) {
        const phrase = normalize(query);
        if (!phrase) return [];
        const tokens = [...new Set(phrase.split(' '))];
        // A word-prefix match gives useful results from the first keystroke, including
        // names with apostrophes and accent variants. Multiple terms can span fields.
        return index(articles).map(row => {
            if (!tokens.every(token => [row.title, row.identity, row.summary, row.body]
                .some(value => value.startsWith(token) || value.includes(' ' + token)))) return null;
            const score = (row.title.includes(phrase) ? 12 : 0)
                + tokens.reduce((sum, token) => sum
                    + (row.title.includes(token) ? 6 : row.identity.includes(token) ? 4 : row.summary.includes(token) ? 2 : 0), 0);
            return { article: row.article, score };
        }).filter(Boolean).sort((a, b) => b.score - a.score).map(row => row.article);
    }

    const destinations = [
        { title: 'Weather', category: 'Local tool', href: 'weather.html', keys: 'weather forecast neighborhood micro climate microclimate' },
        { title: 'The Bay Dial', category: 'Local tool', href: 'radio.html', keys: 'the bay dial radio music live stations' },
        { title: 'Bay Lens', category: 'Local tool', href: 'bay-lens.html', keys: 'bay lens photo photos photography' },
        { title: 'The Feed', category: 'Newsroom', href: 'feed.html', keys: 'the feed stories updates newsroom' },
        { title: 'Community Resources', category: 'Directory', href: 'community-resources.html', keys: 'community resources local tools services directory' },
        { title: 'GLIDE Daily Free Meals', category: 'Community Resources', href: 'community-resources.html#help-food', keys: 'glide meal meals food free breakfast lunch dinner hours' },
        { title: 'Follow the Record', category: 'Public sources', href: 'follow-the-record.html', keys: 'follow the record source documents reports' },
        { title: 'Follow the Ledger', category: 'Public records comparison', href: 'follow-the-ledger.html', keys: 'follow the ledger compare records' },
        { title: 'Follow the Money', category: 'City spending', href: 'follow-the-money.html', keys: 'follow the money city spending payroll overtime' },
        { title: 'Follow the Calendar', category: 'City Hall agendas', href: 'follow-the-calendar.html', keys: 'follow the calendar city hall board agendas meetings' }
    ];
    function matchDestinations(query) {
        const phrase = normalize(query);
        if (phrase.length < 3) return [];
        const terms = phrase.split(' ');
        return destinations.filter(page => terms.every(term => page.keys.split(' ').some(word => word.startsWith(term))))
            .sort((a, b) => Number(normalize(b.title).startsWith(phrase)) - Number(normalize(a.title).startsWith(phrase)));
    }

    function bind(form, input, articles, drawer = false) {
        if (input.dataset.liveStorySearch) return;
        input.dataset.liveStorySearch = '1';
        // Older copies wired only their homepage with an inline handler. The listener
        // here is the single source of search actions on both home and interior pages.
        input.removeAttribute('oninput');
        const panelId = drawer ? 'bay-drawer-search-results' : 'bay-live-search-results';
        input.setAttribute('aria-controls', panelId);
        input.autocomplete = 'off';
        input.enterKeyHint = 'search';

        const panel = document.createElement('section');
        panel.id = panelId;
        panel.className = 'bay-live-search-results' + (drawer ? ' bay-drawer-search-results' : '');
        panel.hidden = true;
        panel.setAttribute('aria-label', 'Matching stories and pages');
        const status = document.createElement('p');
        status.className = 'bay-search-status';
        status.setAttribute('role', 'status');
        status.setAttribute('aria-atomic', 'true');
        const list = document.createElement('ul');
        panel.append(status, list);
        (drawer ? form : document.body).append(panel);

        function position() {
            if (drawer || panel.hidden) return;
            const field = input.getBoundingClientRect();
            const view = window.visualViewport;
            const width = view?.width || document.documentElement.clientWidth;
            const height = view?.height || window.innerHeight;
            const x = view?.offsetLeft || 0;
            const y = view?.offsetTop || 0;
            const gutter = 12;
            if (field.bottom < y || field.top > y + height) {
                panel.hidden = true;
                return;
            }
            const panelWidth = Math.min(510, width - 2 * gutter, Math.max(300, field.width));
            const below = Math.max(0, y + height - field.bottom - 12);
            const above = Math.max(0, field.top - y - 12);
            const openAbove = below < 185 && above > below;
            Object.assign(panel.style, {
                width: Math.max(0, panelWidth) + 'px',
                left: Math.max(x + gutter, Math.min(field.left, x + width - gutter - panelWidth)) + 'px',
                top: openAbove ? 'auto' : Math.max(y + gutter, field.bottom + 6) + 'px',
                bottom: openAbove ? (window.innerHeight - field.top + 6) + 'px' : 'auto',
                maxHeight: Math.min(430, openAbove ? above : below) + 'px'
            });
        }

        function close() {
            panel.hidden = true;
        }

        function show() {
            const query = input.value.trim();
            if (!query) return close();
            const pages = matchDestinations(query);
            const stories = match(articles, query);
            const results = [...pages, ...stories];
            list.replaceChildren();
            panel.hidden = false;
            status.textContent = results.length
                ? `${results.length} ${results.length === 1 ? 'result' : 'results'} found`
                : normalize(query) ? 'No matching results. Try a name, topic, or neighborhood.' : 'Type a letter or number to search.';
            for (const article of results.slice(0, MAX_RESULTS)) {
                const item = document.createElement('li');
                const link = document.createElement('a');
                link.href = article.href || article.slug.replace(/^\//, '') + '.html';
                const title = document.createElement('strong');
                title.textContent = article.title;
                const category = document.createElement('span');
                category.textContent = article.category;
                link.append(title, category);
                item.append(link);
                list.append(item);
            }
            if (!drawer && stories.length > MAX_RESULTS && !pages.length) {
                const item = document.createElement('li');
                const all = document.createElement('button');
                all.type = 'button';
                all.textContent = 'See all results';
                all.addEventListener('click', () => form.requestSubmit());
                item.append(all);
                list.append(item);
            }
            position();
        }

        input.addEventListener('input', event => {
            if (event.isComposing) return;
            if (!drawer && document.getElementById('featured-container')) window.handleSearch?.(input.value);
            show();
        });
        input.addEventListener('compositionend', () => {
            if (!drawer && document.getElementById('featured-container')) window.handleSearch?.(input.value);
            show();
        });
        input.addEventListener('search', () => {
            if (!drawer && document.getElementById('featured-container')) window.handleSearch?.(input.value);
            show();
        });
        input.addEventListener('focus', show);
        form.addEventListener('submit', event => {
            if (!normalize(input.value)) {
                event.preventDefault();
                show();
                return;
            }
            const phrase = normalize(input.value);
            const exactPage = matchDestinations(phrase).find(page => normalize(page.title) === phrase || (page.title === 'GLIDE Daily Free Meals' && phrase === 'glide'));
            if (exactPage) {
                event.preventDefault();
                window.location.assign(exactPage.href);
                return;
            }
            if (drawer) {
                event.preventDefault();
                const first = list.querySelectorAll('a')[0];
                if (first) window.location.assign(first.href);
                else show();
                return;
            }
            const heading = document.getElementById('feed-heading');
            if (heading && document.getElementById('featured-container')) {
                event.preventDefault();
                window.handleSearch?.(input.value);
                const url = new URL(window.location.href);
                url.searchParams.set('q', input.value.trim());
                url.searchParams.delete('desk');
                url.hash = '';
                window.history.replaceState(null, '', url);
                const target = list.children.length ? document.getElementById('featured-container') : heading;
                target.setAttribute('tabindex', '-1');
                target.focus({ preventScroll: true });
                target.scrollIntoView({ block: 'start' });
            }
            close();
        });

        let keyboardRefocus = false;
        let panelPointer = false;
        panel.addEventListener('pointerdown', () => { panelPointer = true; });
        for (const type of ['pointerup', 'pointercancel']) {
            document.addEventListener(type, () => { panelPointer = false; });
        }
        input.addEventListener('blur', event => {
            // Touch browsers can report a null relatedTarget while following a link.
            if (!panelPointer && !panel.contains(event.relatedTarget)) close();
        });
        panel.addEventListener('focusout', event => {
            if (!keyboardRefocus && event.relatedTarget !== input && !panel.contains(event.relatedTarget)) close();
        });
        document.addEventListener('pointerdown', event => {
            if (!form.contains(event.target) && !panel.contains(event.target)) close();
        });
        function onKey(event) {
            if (event.key === 'Escape' && !panel.hidden) {
                event.preventDefault();
                event.stopPropagation();
                if (event.target !== input) {
                    input.focus({ preventScroll: true });
                }
                close();
                return;
            }
            if (!['ArrowDown', 'ArrowUp', 'Tab'].includes(event.key) || panel.hidden) return;
            const controls = [...panel.querySelectorAll('a, button')];
            const selected = controls.indexOf(event.target);
            if (event.key === 'Tab') {
                if (drawer) return;
                // The floating panel lives near <body> to avoid the header's stacking
                // context; explicitly place it next in the input's keyboard flow.
                if (event.target === input && !event.shiftKey && controls.length) {
                    event.preventDefault();
                    controls[0].focus();
                } else if (selected === 0 && event.shiftKey) {
                    event.preventDefault();
                    input.focus();
                } else if (selected >= 0 && selected === controls.length - 1 && !event.shiftKey) {
                    const next = [...document.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), summary')]
                        .find(node => !panel.contains(node) && node !== input && !!(input.compareDocumentPosition(node) & Node.DOCUMENT_POSITION_FOLLOWING) && node.getClientRects().length);
                    if (next) { event.preventDefault(); next.focus(); }
                }
                return;
            }
            event.preventDefault();
            const next = selected + (event.key === 'ArrowDown' ? 1 : -1);
            if (next >= 0 && next < controls.length) controls[next].focus();
            else if (event.key === 'ArrowUp' && selected === 0) {
                keyboardRefocus = true;
                input.focus();
                keyboardRefocus = false;
            }
        }
        input.addEventListener('keydown', onKey);
        panel.addEventListener('keydown', onKey);
        window.addEventListener('resize', position, { passive: true });
        window.addEventListener('scroll', position, { passive: true });
        window.visualViewport?.addEventListener('resize', position, { passive: true });
        window.visualViewport?.addEventListener('scroll', position, { passive: true });
        document.addEventListener('bay-story-search-reset', close);
        if (document.activeElement === input) show();
    }

    window.BaySFStorySearch = Object.freeze({ match, matchDestinations });
    document.addEventListener('DOMContentLoaded', () => {
        const input = document.getElementById('search-input');
        if (typeof newsArticles === 'undefined') return;
        if (input?.form) bind(input.form, input, newsArticles);
        const drawerInput = document.getElementById('bay-drawer-search-input');
        if (drawerInput?.form) bind(drawerInput.form, drawerInput, newsArticles, true);
    });
})();
