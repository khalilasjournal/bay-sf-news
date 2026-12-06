(() => {
    const triggers = [...document.querySelectorAll('[data-install-bay-app]')];
    const statuses = [...document.querySelectorAll('[data-install-bay-status]')];
    const guide = document.querySelector('#install-bay-guide');
    const installedMode = matchMedia('(display-mode: standalone)');
    let installPrompt = null;
    const isStandalone = () => installedMode.matches || navigator.standalone === true;
    function announce(message) {
        statuses.forEach(status => { status.textContent = message; });
    }
    function sync() {
        for (const el of triggers) {
            if (el.tagName === 'BUTTON') el.hidden = !installPrompt || isStandalone();
        }
        if (guide) guide.hidden = Boolean(installPrompt) || isStandalone();
    }
    function installed() {
        installPrompt = null;
        sync();
        announce('Bay.SF is installed.');
    }
    if (isStandalone()) installed();
    window.addEventListener('beforeinstallprompt', event => {
        if (isStandalone() || !triggers.length) return;
        event.preventDefault();
        installPrompt = event;
        announce('');
        sync();
    });
    for (const trigger of triggers) {
        trigger.addEventListener('click', async event => {
            if (!installPrompt || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey || event.button > 0) return;
            event.preventDefault();
            const prompt = installPrompt;
            installPrompt = null;
            try {
                await prompt.prompt();
                const {outcome} = await prompt.userChoice;
                if (outcome === 'accepted') announce('Bay.SF is being added to your device.');
                else announce('You can still use your browser’s install option.');
            } catch {
                announce('Use your browser’s install option.');
            } finally { sync(); }
        });
    }
    window.addEventListener('appinstalled', installed);
    installedMode.addEventListener?.('change', () => { if (isStandalone()) installed(); else sync(); });
    sync();

    if (!("serviceWorker" in navigator) || !window.isSecureContext) return;

    const workerUrl = new URL("service-worker.js", document.currentScript.src);
    navigator.serviceWorker.register(workerUrl, { updateViaCache: "none" }).then(registration => {
        function offerUpdate() {
            if (!(installedMode.matches || navigator.standalone === true) || !registration.waiting || !navigator.serviceWorker.controller || document.querySelector(".app-update")) return;
            const button = document.createElement("button");
            button.className = "app-update touch-action touch-primary";
            button.type = "button";
            button.textContent = "Update Bay.SF";
            button.addEventListener("click", () => {
                const waiting = registration.waiting;
                if (!waiting) {
                    location.reload();
                    return;
                }
                navigator.serviceWorker.addEventListener("controllerchange", () => location.reload(), { once: true });
                waiting.postMessage("activate-update");
            });
            document.body.append(button);
        }

        offerUpdate();
        registration.addEventListener("updatefound", () => {
            registration.installing?.addEventListener("statechange", offerUpdate);
        });
        let lastUpdateCheck = Date.now();
        const checkForUpdate = (force = false) => {
            if (!force && Date.now() - lastUpdateCheck < 300000) return;
            lastUpdateCheck = Date.now();
            registration.update().then(offerUpdate).catch(() => {});
        };
        window.addEventListener("online", () => checkForUpdate(true));
        document.addEventListener("visibilitychange", () => {
            if (document.visibilityState === "visible") checkForUpdate();
        });
    }).catch(() => {});
})();
