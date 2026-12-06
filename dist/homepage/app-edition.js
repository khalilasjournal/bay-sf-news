(() => {
    const status = document.querySelector('[data-edition-status]');
    const list = document.querySelector('[data-edition-stories]');
    if (!status || !list) return;
    let shown = false;
    let pending = false;
    let lastCheck = 0;
    const root = new URL('.', document.currentScript.src);
    const fallback = new URL('data/edition.json', root);
    const clean = data => {
        if (data?.schema !== 1 || !Array.isArray(data.stories)) throw new Error('Invalid edition');
        const items = data.stories.filter(s => typeof s?.url === 'string' &&
            /^[a-z0-9-]+\.html$/.test(s.url) && typeof s.title === 'string');
        if (!items.length) throw new Error('Empty edition');
        return items.slice(0, 4);
    };
    function render(items) {
        const frag = document.createDocumentFragment();
        for (const story of items) {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = new URL(story.url, root);
            a.textContent = story.title;
            li.append(a);
            frag.append(li);
        }
        list.replaceChildren(frag);
        shown = true;
    }
    async function get(url, cache = "default") {
        const abort = new AbortController();
        const timeout = setTimeout(() => abort.abort(), 3500);
        try {
            const response = await fetch(url, {headers: {Accept: 'application/json'}, credentials: "omit", cache, signal: abort.signal});
            if (!response.ok || !response.headers.get('content-type')?.includes('application/json')) throw new Error('Edition unavailable');
            return clean(await response.json());
        } finally { clearTimeout(timeout); }
    }
    async function refresh(force = false) {
        if (pending || (!force && Date.now() - lastCheck < 300000)) return;
        pending = true;
        lastCheck = Date.now();
        try {
            render(await get(fallback, "no-cache"));
            status.textContent = 'Showing the current Bay.SF edition.';
        } catch {
            status.textContent = shown ? 'Showing the last available edition.' : 'Latest stories are unavailable. Try again when you’re online.';
        } finally { pending = false; }
    }
    refresh(true);
    window.addEventListener('online', () => refresh(true));
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') refresh();
    });
})();
