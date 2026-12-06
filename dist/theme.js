/* Apply before first paint, independently of the rest of the newsroom. */
(() => {
    const root = document.documentElement;
    const key = 'baysf_theme_mode';
    const modes = new Set(['light', 'dark', 'dynamic']);
    const normalize = mode => modes.has(mode) ? mode : 'dark';
    let active = 'dark';
    let mastheadObserver;
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    try { active = normalize(localStorage.getItem(key)); } catch {}

    function syncBody() {
        document.body?.classList.toggle('bay-oled', active !== 'light');
    }

    function syncMotionVisibility() {
        root.classList.toggle('bay-motion-paused', active === 'dynamic' && document.visibilityState === 'hidden');
    }

    function syncMastheadObserver() {
        if (active !== 'dynamic' || reducedMotion?.matches) {
            mastheadObserver?.disconnect();
            mastheadObserver = undefined;
            root.classList.toggle('bay-masthead-outside-view', false);
            return;
        }
        const masthead = document.getElementById('site-header');
        if (!masthead || mastheadObserver || !window.IntersectionObserver) return;
        const observer = new window.IntersectionObserver(([entry]) => {
            if (mastheadObserver === observer && entry) {
                root.classList.toggle('bay-masthead-outside-view', !entry.isIntersecting);
            }
        });
        mastheadObserver = observer;
        observer.observe(masthead);
    }

    function apply(mode, persist = false) {
        active = normalize(mode);
        const dark = active !== 'light';
        root.dataset.themeMode = active;
        root.dataset.resolvedTheme = dark ? 'dark' : 'light';
        root.classList.toggle('bay-oled', dark);
        syncBody();
        syncMotionVisibility();
        syncMastheadObserver();
        const selector = document.getElementById('theme-select');
        if (selector && selector.value !== active) selector.value = active;
        if (persist) {
            try { localStorage.setItem(key, active); } catch {}
        }
    }

    // Mode changes do not re-render the page or reset drawer, article or audio state.
    window.BaySFTheme = Object.freeze({ syncBody, setMode: mode => apply(mode, true) });
    apply(active);
    document.addEventListener('visibilitychange', syncMotionVisibility);
    if (reducedMotion?.addEventListener) reducedMotion.addEventListener('change', syncMastheadObserver);
    else reducedMotion?.addListener?.(syncMastheadObserver);
    document.addEventListener('DOMContentLoaded', () => {
        apply(active);
        document.getElementById('theme-select')?.addEventListener('change', event => {
            apply(event.currentTarget.value, true);
        });
    }, { once: true });
    window.addEventListener('storage', (event) => {
        if (event.key === key || event.key === null) apply(event.newValue);
    });
})();

        (function () {
            let controlLayout;
            let searchCapQueued = false;
            let lastSearchCap = null;
            function scheduleSearchCap() {
                if (searchCapQueued || !controlLayout) return;
                searchCapQueued = true;
                window.requestAnimationFrame(() => {
                    searchCapQueued = false;
                    const {bar, row, pills, searchRow, segments, audio, appearance} = controlLayout;
                    const frame = row.getBoundingClientRect?.();
                    if (!frame || frame.width <= 0) return;
                    const parts = Array.from(pills.children);
                    if (bar.parentNode === row) {
                        parts.push(segments,audio);
                        if (appearance.parentNode === bar) parts.push(appearance);
                    }
                    let left = Infinity, right = -Infinity;
                    for (const part of parts) {
                        const rect = part.getBoundingClientRect?.();
                        if (!rect || rect.width <= 0 || rect.height <= 0) continue;
                        left = Math.min(left, rect.left);
                        right = Math.max(right, rect.right);
                    }
                    // Ignore the search itself and any absolute popovers. For a wrapped
                    // row this is the occupied horizontal span, not the available slack.
                    const cap = Math.floor(Math.min(frame.width, right - left));
                    if (!Number.isFinite(cap) || cap <= 0 || cap === lastSearchCap) return;
                    lastSearchCap = cap;
                    searchRow.style?.setProperty('--bay-search-row-cap', cap + 'px');
                });
            }
            function syncControlLayout(w, phone) {
                if (!controlLayout) {
                    const bar = document.querySelector?.('nav.masthead-command-bar');
                    const actions = document.querySelector?.('#site-header .masthead-actions');
                    const pills = actions?.querySelector('.masthead-action-group');
                    const searchRow = actions?.querySelector('.bay-search-app-row');
                    const appearance = pills?.querySelector('#theme-controls-slot');
                    const profile = pills?.querySelector('#page-profile-panel');
                    const audio = bar?.querySelector('#page-audio-panel');
                    const menuGroup = bar?.querySelector('.masthead-menu-group');
                    const menu = menuGroup?.querySelector('[data-bay-menu]');
                    const apps = searchRow?.querySelector('[data-bay-apps]');
                    if (!bar || !actions || !pills || !searchRow || !appearance || !audio || !menuGroup || !menu || !apps || !bar.parentNode) return;
                    const segments = document.createElement('div');
                    segments.className = 'bay-glass-segments';
                    segments.setAttribute('role', 'group');
                    segments.setAttribute('aria-label', 'Browse Bay.SF');
                    const home = document.createElement('a');
                    home.className = 'bay-home-segment';
                    home.href = 'index.html';
                    home.textContent = 'Home';
                    home.setAttribute('data-bay-home', '');
                    if (document.body.classList.contains('bay-city-dashboard')) home.setAttribute('aria-current', 'page');
                    menuGroup.prepend(segments);
                    segments.append(menu, home, apps);
                    document.documentElement.classList.add('bay-segment-ready');
                    const dock = document.createComment('Bay.SF compact controls location');
                    bar.parentNode.insertBefore(dock, bar);
                    const row = document.createElement('div');
                    row.className = 'bay-header-pill-row';
                    actions.insertBefore(row, searchRow);
                    row.append(pills);
                    if (profile) pills.prepend(profile);
                    const voiceActions=document.querySelector?.('#city-dashboard [data-city-voice-actions]');
                    if (voiceActions?.matches?.('[data-city-voice-actions]')) {
                        voiceActions.prepend(appearance);
                        const shell=document.documentElement;
                        shell.classList.add('bay-home-appearance-near-ai');
                        if (typeof window.IntersectionObserver==='function') {
                            const visibility=new window.IntersectionObserver(([entry])=>{
                                if(entry) shell.classList.toggle('bay-home-appearance-offscreen',!entry.isIntersecting);
                            });
                            visibility.observe(voiceActions);
                        }
                    } else bar.append(appearance);
                    controlLayout = {bar, row, dock, pills, audio, searchRow, segments, apps, appearance};
                    if (typeof window.ResizeObserver === 'function') {
                        const watch = new window.ResizeObserver(scheduleSearchCap);
                        for (const element of [row, segments, audio, appearance, ...pills.children]) watch.observe(element);
                    }
                    document.fonts?.ready?.then(scheduleSearchCap);
                }
                const {bar, row, dock, pills, audio, searchRow, segments, apps} = controlLayout;
                const wide = w >= 768 && !phone;
                if (wide && bar.parentNode !== row) {
                    row.append(bar);
                    bar.insertBefore(pills, audio);
                } else if (!wide && bar.parentNode === row) {
                    row.append(pills);
                    dock.after(bar);
                }
                bar.classList.toggle('bay-controls-top', wide);
                document.documentElement.classList.toggle('bay-wide-controls', wide);
                const browserWide = wide && !window.matchMedia?.('(display-mode: standalone)')?.matches && navigator.standalone !== true;
                if (browserWide && searchRow.firstElementChild !== apps) searchRow.prepend(apps);
                else if (!browserWide && apps.parentNode !== segments) segments.append(apps);
                document.documentElement.classList.toggle('bay-header-search-apps', browserWide);
                scheduleSearchCap();
            }
            function computeDevice() {
                const params = new URLSearchParams(window.location.search);
                const forced = params.get("view");
                const ua = navigator.userAgent || "";
                const uaMobile = Boolean(navigator.userAgentData && navigator.userAgentData.mobile) || /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
                const isIPad = /iPad/i.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
                const coarse = typeof window.matchMedia === "function" && window.matchMedia("(pointer: coarse)").matches;
                const w = window.innerWidth || 1280;
                syncControlLayout(w, uaMobile && !isIPad);
                let mode = "desktop";
                if (forced === "mobile" || forced === "desktop") {
                    mode = forced;
                } else if (w <= 767 || (uaMobile && !isIPad)) {
                    mode = "mobile";
                } else if (isIPad || (coarse && w <= 1024) || w <= 1024) {
                    mode = "tablet";
                }
                const root = document.documentElement;
                root.setAttribute("data-device", mode);
                root.setAttribute("data-touch", String(coarse || navigator.maxTouchPoints > 0));
                root.setAttribute("data-ios", String(/iPhone|iPad|iPod/i.test(ua) || isIPad));
                window.BaySFDevice = {
                    mode,
                    isMobile: mode === "mobile",
                    isTablet: mode === "tablet",
                    isDesktop: mode === "desktop",
                    isTouch: Boolean(coarse || navigator.maxTouchPoints > 0),
                    isIOS: Boolean(/iPhone|iPad|iPod/i.test(ua) || isIPad),
                    isStandalonePWA: Boolean(window.matchMedia && window.matchMedia("(display-mode: standalone)").matches)
                };
            }
            computeDevice();
            if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", computeDevice, { once: true });
            let pending = false;
            const scheduleDevice = () => {
                if (pending) return;
                pending = true;
                window.requestAnimationFrame(() => { pending = false; computeDevice(); });
            };
            window.addEventListener("resize", scheduleDevice, { passive: true });
            window.addEventListener("orientationchange", scheduleDevice, { passive: true });
        })();
