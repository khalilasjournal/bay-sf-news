/* Local-only reader profile library; no accounts, discussion, or network calls. */
(() => {
    'use strict';
    const key = 'baysf.readerStoryActions';
    const kinds = new Set(['saved', 'liked']);
    const labels = { saved: ['Save', 'Saved'], liked: ['Like', 'Liked'] };
    const hooks = new WeakMap();
    const titleFor = path => /^[a-z0-9-]+\.html$/.test(path) ? window.readerStoryTitle?.(path) : '';
    const make = (kind, text) => {
        const el = document.createElement(kind);
        if (text) el.textContent = text;
        return el;
    };
    const readerGlyphs = Object.freeze({
        liked: "M12 21s-8.9-5.6-9.6-11.3C2 6.6 4.1 3.9 7.2 3.7c2-.1 3.7.8 4.8 2.3 1.1-1.5 2.8-2.4 4.8-2.3 3.1.2 5.2 2.9 4.8 6C20.9 15.4 12 21 12 21Z",
        saved: "M6.3 2.6h11.4c1.1 0 1.9.9 1.9 1.9v15.8a.9.9 0 0 1-1.4.8L12 17.2l-6.2 3.9a.9.9 0 0 1-1.4-.8V4.5c0-1 .8-1.9 1.9-1.9Z",
        share: "M14.1 3.3a.8.8 0 0 1 1.3-.6l6.1 6.1a1 1 0 0 1 0 1.4l-6.1 6a.8.8 0 0 1-1.3-.6v-3.2c-5.3-.1-8.8 2.6-11 6.6a.5.5 0 0 1-.9-.3c.4-6.7 4.1-11.3 11.9-12.1V3.3Z"
    });
function makeStoryAction(kind, caption, name) {
    const button = make("button");
    button.type = "button";
    button.className = "reader-social-action";
    button.dataset.readerIcon = kind;
    button.setAttribute("aria-label", name);
    button.title = name;
    const ns = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("width", "24");
    svg.setAttribute("height", "24");
    svg.setAttribute("focusable", "false");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", readerGlyphs[kind]);
    path.setAttribute("fill", "currentColor");
    path.setAttribute("fill-rule", "evenodd");
    svg.append(path);
    const label = make("span", caption);
    label.className = "reader-action-caption";
    label.setAttribute("aria-hidden", "true");
    button.append(svg, label);
    return button;
}
    function read() {
        try {
            const rows = JSON.parse(localStorage.getItem(key) || '[]');
            return Array.isArray(rows) ? rows.filter(row =>
                typeof row?.story_path === 'string' && titleFor(row.story_path) && kinds.has(row.kind)) : [];
        } catch { return []; }
    }
    function render() {
        const rows = read();
        for (const kind of kinds) {
            const list = document.getElementById('reader-' + kind);
            if (!list) continue;
            const links = rows.filter(row => row.kind === kind).map(row => {
                const item = make('li');
                const link = make('a', titleFor(row.story_path));
                link.href = row.story_path;
                link.className = 'underline block py-2';
                item.append(link);
                return item;
            });
            list.replaceChildren(...(links.length ? links : [make('li', 'No ' + kind + ' stories yet.')]));
        }
        for (const group of document.querySelectorAll('[data-reader-story]')) {
            for (const button of group.querySelectorAll('[data-reader-kind]')) {
                const kind = button.dataset.readerKind;
                const pressed = rows.some(row => row.kind === kind && row.story_path === group.dataset.readerStory);
                const caption = button.querySelector('.reader-action-caption');
                if (caption) caption.textContent = labels[kind][Number(pressed)];
                button.setAttribute('aria-pressed', String(pressed));
            }
        }
    }
    function save(path, kind, status) {
        const before = read();
        const after = before.filter(row => row.story_path !== path || row.kind !== kind);
        const removed = after.length !== before.length;
        if (!removed) after.push({ story_path: path, kind });
        try {
            localStorage.setItem(key, JSON.stringify(after));
            status.textContent = removed ? 'Removed from this browser.' : labels[kind][1] + ' in this browser.';
        } catch { status.textContent = 'Browser storage is unavailable.'; }
        render();
    }
    function mount() {
        for (const group of document.querySelectorAll('[data-reader-story]')) {
            if (hooks.has(group)) continue;
            const path = group.dataset.readerStory;
            const title = titleFor(path);
            if (!title) continue;
            group.setAttribute('role', 'group');
            group.setAttribute('aria-label', 'Story actions');
            const status = make('span');
            status.setAttribute('role', 'status');
            const field = make('input');
            field.type = 'url';
            field.className = 'reader-manual-link';
            field.readOnly = true;
            field.hidden = true;
            field.setAttribute('aria-label', 'Story link to copy');
            field.value = new URL(path, document.baseURI).href;
            const button = (kind, text, accessibleName, onClick) => {
                const control = makeStoryAction(kind, text, accessibleName);
                control.addEventListener('click', onClick);
                group.append(control);
                return control;
            };
            button('liked', 'Like', 'Like this story on this device', () => save(path, 'liked', status)).dataset.readerKind = 'liked';
            button('saved', 'Save', 'Save this story on this device', () => save(path, 'saved', status)).dataset.readerKind = 'saved';
            const copy = async (attemptShare = true) => {
                field.hidden = true;
                if (attemptShare && navigator.share) {
                    try { await navigator.share({ title, url: field.value }); return; }
                    catch (error) { if (error.name === 'AbortError') return; }
                }
                try {
                    await navigator.clipboard.writeText(field.value);
                    status.textContent = 'Story link copied. Access is unchanged.';
                } catch {
                    field.hidden = false;
                    field.focus();
                    field.select();
                    status.textContent = 'Select and copy this story link.';
                }
            };
            button('share', 'Share', 'Share this story', () => copy());
            const feedback = make('div');
            feedback.className = 'reader-action-feedback';
            if (group.dataset.readerModalActions !== undefined) feedback.dataset.readerModalActions = '';
            (group.closest('figure') || group).after(feedback);
            feedback.append(status, field);
            hooks.set(group, { copy });
        }
        render();
    }
    document.addEventListener('reader-story-open', mount);
    document.addEventListener('reader-story-copy-request', event => {
        const group = [...document.querySelectorAll('#article-modal [data-reader-story]')]
            .find(node => node.dataset.readerStory === event.detail);
        hooks.get(group)?.copy(false);
    });
    window.addEventListener('storage', event => { if (event.key === key || event.key === null) render(); });
    mount();
})();
