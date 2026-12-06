(() => {
    'use strict';
    const root = document.querySelector('[data-dial-player]');
    const section = document.getElementById('dial-songs');
    if (!root || !section) return;
    const holder = root.querySelector('[data-dial-embed]');
    const status = root.querySelector('[data-dial-status]');
    const fallback = root.querySelector('[data-dial-fallback]');
    const unload = root.querySelector('[data-dial-unload]');
    const catalog = new Map([
        ['SnOMHRZdhLU','Lights Are On (Instrumental)'],
        ['IpDDFdgMnlE','Passion'],
        ['D7SqPiohNDU','Sweet Child O’ Mine'],
        ['KV_SrXd0fxU','Summer']
    ]);
    const choices = new Map();
    for (const button of section.querySelectorAll('button[data-dial-play]')) {
        const link = button.closest('li')?.querySelector('.bay-dial-song');
        if (!link) continue;
        const url = new URL(link.href);
        const id = url.searchParams.get('v');
        if (url.origin !== 'https://www.youtube.com' || url.pathname !== '/watch' || !catalog.has(id)) continue;
        choices.set(button, id);
        button.setAttribute('aria-label', 'Play here: ' + catalog.get(id));
        button.setAttribute('aria-pressed', 'false');
        button.hidden = false;
        button.addEventListener('click', () => void choose(id, button));
    }
    const apiUrl = 'https://www.youtube.com/iframe_api';
    let api, frame, player, selected, trigger, readyTimer, revision = 0;
    const stateNames = {
        playing: 'Playing', paused: 'Paused', buffering: 'Buffering',
        ready: 'Ready. Press Play in the YouTube player.', ended: 'Playback ended',
        loading: 'Connecting to YouTube…', blocked: 'Playback unavailable here. Open the video on YouTube.'
    };
    function update(state) {
        root.dataset.playback = state;
        const text = state === 'idle' ? 'Nothing playing' : stateNames[state];
        if (status.textContent !== text) status.textContent = text;
    }
    function loadAPI() {
        if (window.YT?.Player) return Promise.resolve(window.YT);
        if (api) return api;
        api = new Promise((resolve, reject) => {
            const script = document.createElement('script');
            script.src = apiUrl;
            script.async = true;
            const previous = window.onYouTubeIframeAPIReady;
            const restore = () => {
                if (window.onYouTubeIframeAPIReady === loaded) window.onYouTubeIframeAPIReady = previous;
            };
            const fail = () => {
                clearTimeout(timeout);
                script.remove();
                restore();
                reject(new Error('YouTube IFrame API unavailable'));
            };
            const loaded = () => {
                clearTimeout(timeout);
                restore();
                if (!window.YT?.Player) { fail(); return; }
                resolve(window.YT);
                if (typeof previous === 'function') previous();
            };
            const timeout = setTimeout(fail, 10000);
            window.onYouTubeIframeAPIReady = loaded;
            script.addEventListener('error', fail, {once:true});
            document.head.append(script);
        }).catch(error => { api = undefined; throw error; });
        return api;
    }
    function detach() {
        clearTimeout(readyTimer);
        if (frame) visibility?.unobserve(frame);
        player?.destroy?.();
        player = undefined;
        frame = undefined;
        holder.replaceChildren();
        holder.hidden = true;
    }
    function clearChoices() {
        for (const button of choices.keys()) button.setAttribute('aria-pressed','false');
    }
    function blocked(run) {
        if (run !== revision) return;
        revision++;
        const restoreFocus = document.activeElement === frame;
        detach();
        clearChoices();
        unload.hidden = true;
        update('blocked');
        if (restoreFocus) fallback.focus();
    }
    // The visible, unmodified YouTube player owns playback. Do not create audio-only or background playback.
    function stopIfUnseen() {
        if (!player || root.dataset.playback !== 'playing') return;
        if (document.fullscreenElement === frame || document.webkitFullscreenElement === frame) return;
        const bounds = frame?.getBoundingClientRect();
        const outOfView = bounds && (bounds.bottom <= 0 || bounds.top >= window.innerHeight);
        if (document.hidden || outOfView) {
            player.pauseVideo?.();
            update('paused');
        }
    }
    const visibility = typeof IntersectionObserver === 'function' ? new IntersectionObserver(stopIfUnseen) : undefined;
    document.addEventListener('visibilitychange', stopIfUnseen);
    window.addEventListener('pagehide', () => {
        if (player) player.pauseVideo?.();
        if (root.dataset.playback === 'playing') update('paused');
    });
    async function choose(id, button) {
        const run = ++revision;
        detach();
        trigger = button;
        selected = id;
        clearChoices();
        button.setAttribute('aria-pressed','true');
        fallback.href = 'https://www.youtube.com/watch?v=' + id;
        fallback.hidden = false;
        unload.hidden = true;
        update('loading');
        try {
            const yt = await loadAPI();
            if (run !== revision) return;
            frame = document.createElement('iframe');
            const source = new URL('https://www.youtube-nocookie.com/embed/' + id);
            source.searchParams.set('enablejsapi', '1');
            source.searchParams.set('origin', location.origin);
            source.searchParams.set('playsinline', '1');
            source.searchParams.set('autoplay', '0');
            frame.src = source.href;
            frame.title = 'YouTube player: ' + catalog.get(id);
            frame.referrerPolicy = 'strict-origin-when-cross-origin';
            frame.allow = 'encrypted-media; fullscreen';
            frame.allowFullscreen = true;
            holder.append(frame);
            holder.hidden = false;
            unload.hidden = false;
            visibility?.observe(frame);
            readyTimer = setTimeout(() => blocked(run), 12000);
            player = new yt.Player(frame, {events: {
                onReady: () => {
                    if (run !== revision) return;
                    clearTimeout(readyTimer);
                    if (root.dataset.playback === 'loading') update('ready');
                    // Only move focus/scroll if the initiating control still has focus.
                    if (document.activeElement === button && frame) {
                        frame.scrollIntoView?.({block:'nearest'});
                        frame.focus();
                    }
                },
                onStateChange: event => {
                    if (run !== revision || selected !== id) return;
                    const state = {0:'ended',1:'playing',2:'paused',3:'buffering',5:'ready','-1':'ready'}[event.data];
                    if (!state) return;
                    update(state);
                    stopIfUnseen();
                },
                onError: () => blocked(run),
                onAutoplayBlocked: () => { if (run === revision) update('ready'); }
            }});
        } catch {
            blocked(run);
        }
    }
    unload.addEventListener('click', () => {
        revision++;
        detach();
        selected = undefined;
        unload.hidden = fallback.hidden = true;
        clearChoices();
        update('idle');
        trigger?.focus();
    });
})();
