/* Desktop Menu/Home uses the same elastic renderer as the mobile dock. */
((host) => {
    'use strict';

    function mountDesktopGlass(group, api) {
        const menu = group.querySelector(':scope > [data-bay-menu]');
        const home = group.querySelector(':scope > [data-bay-home]');
        if (!api?.mountGlassSwitch || !menu || !home || group.hasAttribute('data-desktop-glass')) return;
        group.dataset.desktopGlass = '';
        group.dataset.glassSwitch = '';
        group.dataset.glassMotion = 'continuous';
        menu.dataset.glassKey = 'menu';
        home.dataset.glassKey = 'home';
        const selection = () => menu.getAttribute('aria-expanded') === 'true' ? 'menu'
            : home.getAttribute('aria-current') === 'page' ? 'home' : null;
        function paintLabel(key) {
            for (const control of [menu, home]) {
                if (control.dataset.glassKey === key) control.dataset.desktopGlassActive = '';
                else delete control.dataset.desktopGlassActive;
            }
        }
        paintLabel(selection());
        const glass = api.mountGlassSwitch(group, {
            getSelection: selection,
            // Existing document navigation and drawer focus handling still own the action.
            onSelect: () => false,
            motionVariant: 'split',
            captureNativeClicks: true,
        });
        const life = new AbortController();
        // The drawer commits first; its local notification retargets from the current spring pose.
        menu.addEventListener('baysf-drawer-state', event => {
            const key = selection();
            paintLabel(key);
            glass.setSelection(key, {stamp:event.timeStamp});
        }, {signal:life.signal});
        group.addEventListener('keydown', event => {
            if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey ||
                (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight')) return;
            const pair = [menu, home];
            const current = pair.indexOf(event.target.closest?.('[data-glass-key]'));
            if (current < 0) return;
            const rtl = group.ownerDocument.defaultView.getComputedStyle(group).direction === 'rtl';
            const delta = (event.key === 'ArrowRight') !== rtl ? 1 : -1;
            const next = pair[current + delta];
            if (!next || next.disabled || next.getAttribute('aria-disabled') === 'true') return;
            // Focus, not selection. Enter/Space and Tab keep their native semantics.
            event.preventDefault();
            next.focus({preventScroll:true});
        }, {signal:life.signal});
        return () => {
            life.abort();
            glass.destroy();
            delete menu.dataset.glassKey;
            delete home.dataset.glassKey;
            delete menu.dataset.desktopGlassActive;
            delete home.dataset.desktopGlassActive;
            delete group.dataset.desktopGlass;
            delete group.dataset.glassSwitch;
            delete group.dataset.glassMotion;
        };
    }

    function install(doc, win) {
        const life = new AbortController();
        const {signal} = life;
        const compact = win.matchMedia?.('(max-width: 767px)');
        let dispose, frame = 0, ready = false, inPage = true;

        function stop() {
            if (frame) win.cancelAnimationFrame(frame);
            frame = 0;
            dispose?.();
            dispose = undefined;
        }
        function syncLayout() {
            frame = 0;
            if (!ready || !inPage) return;
            const device = doc.documentElement?.dataset.device;
            // Match the shared phone shell. Do not create a hidden desktop spring.
            if (device === 'mobile' || compact?.matches && device !== 'desktop') {
                stop();
                return;
            }
            const group = doc.querySelector('.bay-glass-segments');
            if (!dispose && group) dispose = mountDesktopGlass(group, win.BaySFGlassSwitch);
        }
        const start = () => { ready = true; syncLayout(); };
        function queueLayout() {
            if (ready && inPage && !frame) frame = win.requestAnimationFrame(syncLayout);
        }
        // Defer executes with readyState 'interactive' before DOMContentLoaded.
        // The legacy shell is appended by theme.js at that event, not present in HTML.
        if (doc.readyState === 'loading' || !doc.querySelector('.bay-glass-segments')) {
            doc.addEventListener('DOMContentLoaded', start, {once:true,signal});
        } else start();
        win.addEventListener('resize', queueLayout, {passive:true,signal});
        win.addEventListener('orientationchange', queueLayout, {passive:true,signal});
        compact?.addEventListener?.('change', queueLayout, {signal});
        win.addEventListener('pagehide', () => { inPage = false; stop(); }, {signal});
        win.addEventListener('pageshow', () => { inPage = true; syncLayout(); }, {signal});
        return () => { life.abort(); inPage = false; stop(); };
    }

    if (typeof module === 'object' && module.exports) module.exports = {mountDesktopGlass, install};
    else install(host.document, host);
})(globalThis);
