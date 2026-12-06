(() => {
    const cameo = document.querySelector('[data-karl-cameo]');
    if (!cameo || !('IntersectionObserver' in window) ||
        !window.matchMedia('(prefers-reduced-motion: no-preference)').matches) return;
    const observer = new IntersectionObserver(([entry]) => {
        if (!entry?.isIntersecting || entry.intersectionRatio < 0.6) return;
        cameo.dataset.karlEntered = '';
        observer.disconnect();
    }, { threshold: 0.6 });
    observer.observe(cameo);
})();
