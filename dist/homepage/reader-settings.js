(() => {
    'use strict';
    const settings = document.querySelector('.bay-settings');
    const mode = settings?.querySelector('#reader-appearance');
    const status = settings?.querySelector('#settings-status');
    const theme = window.BaySFTheme;
    if (!mode || !status || typeof theme?.setMode !== 'function') return;
    const sync = () => { mode.value = document.documentElement.dataset.themeMode; };
    sync();
    mode.disabled = false;
    mode.addEventListener('change', () => {
        const choice = mode.value;
        theme.setMode(choice);
        sync();
        let saved = false;
        try { saved = localStorage.getItem('baysf_theme_mode') === choice; } catch {}
        status.textContent = saved ? 'Appearance saved on this browser.' : 'Appearance changed for this visit only.';
    });
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, { attributeFilter: ['data-theme-mode'] });
})();
