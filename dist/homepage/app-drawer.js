/* Shared drawer for the Bay.SF newsroom and private reveal mock. */
(() => {
    const cards = [
        { id:'news', title:'News', color:'#984F29', path:'M5 4h22v23H8a3 3 0 0 1-3-3V4Zm4 6h7v8H9Zm11 0h3m-3 4h3m-3 4h3M9 23h14', description:'Browse local stories by reporting desk.', run: () => typeof openStoriesDrawer === 'function' && openStoriesDrawer(), sample:'A preview of the reporting desks: local government, housing, small business, and community. In the full newsroom this card opens the existing story menu.' },
        { id:'resources', title:'Quick Resources', color:'#A52D63', path:'M6 5h20v22H6zM16 21l-5-5a3 3 0 0 1 5-4 3 3 0 0 1 5 4l-5 5Z', description:'Find food, shelter, and basic supplies.', link:'community-resources.html', sample:'Start with a need instead of a name. These example actions jump directly to provider websites; Bay.SF does not book or guarantee services.' },
        { id:'feed', title:'The Feed', color:'#984F29', path:'M7 4h18v24H7zM11 10h10m-10 5h10m-10 5h7', description:'Read the latest Bay.SF updates and quick takes.', link:'feed.html', sample:'A shorter view for updates and quick reads. An example item: “Riding Muni today? Check the latest service changes.”' },
        { id:'weather', title:'Weather', color:'#176BB6', path:'M10 21a5 5 0 1 1 1-10 6 6 0 0 1 10 4 4 4 0 0 1 0 8H10M5 7l2 2m6-6v3m6-2-2 3', description:'See the forecast for your San Francisco neighborhood.', link:'weather.html', sample:'In the full newsroom, this opens the Bay.SF weather dashboard. This preview does not show live readings.' },
        { id:'money', title:'Follow the Money', color:'#16734F', path:'M5 6v21h23M10 22v-5m6 5V12m6 10V8', description:'Read the public records behind city spending.', link:'follow-the-money.html', sample:'Start with one question: What did the city budget promise, and what did the spending actually deliver? Bay.SF’s upcoming coverage will put budget decisions beside the records readers can inspect. This is a sneak peek, not a live spending tracker.' },
        { id:'calendar', title:'Follow the Calendar', color:'#BB4240', path:'M6 7h20v20H6zM11 4v6m10-6v6M6 13h20M11 17h2m5 0h2m-9 5h2m5 0h2', description:'See documented public events and gaps in the record.', link:'follow-the-calendar.html', sample:'This preview does not show a live schedule or a complete record of the mayor’s time.' },
        { id:'radio', title:'The Bay Dial', color:'#B45C10', path:'M5 13h22v14H5zM8 13 22 5M9 18h7m-7 4h7m7-4v4', description:'Explore live radio stations from around the Bay Area.', link:'radio.html', newsroomOnly:true },
        { id:'lens', title:'Bay Lens', color:'#684699', path:'M4 10h6l2-4h8l2 4h6v16H4zM21 18a5 5 0 1 1-10 0 5 5 0 0 1 10 0Z', description:'Explore the city through photos.', link:'bay-lens.html', newsroomOnly:true },
        { id:'glance', title:'At a Glance', color:'#496476', path:'M6 7h20v15H15l-5 5v-5H6zM10 12h12m-12 5h8', description:'Open a quick guide to Muni service alerts.', sample:'Getting around today? The SFMTA reports Muni delays, detours, and planned service changes.' },
        { id:'appearance', title:'Appearance', color:'#496476', path:'M16 5a11 11 0 1 0 0 22Zm0 0a11 11 0 0 1 0 22', description:'Switch between Light, Dark, and Dynamic.' },
        { id:'text', title:'Reader Text', color:'#496476', path:'m4 25 7-18 7 18M7 19h8m13 6v-8a4 4 0 1 0 0 5', description:'Preview larger type on a sample story.' }
    ];
    const icons = new Map(cards.map(card => [card.id, card]));
    const el = (tag, cls, text) => {
        const node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text) node.textContent = text;
        return node;
    };
    const iconFor = card => {
        const badge = el('span', 'bay-app-drawer-icon');
        badge.setAttribute('aria-hidden', 'true');
        badge.style.setProperty('--app-icon-color', card.color);
        const ns = 'http://www.w3.org/2000/svg';
        const svg = document.createElementNS(ns, 'svg');
        svg.setAttribute('viewBox', '0 0 32 32');
        svg.setAttribute('focusable', 'false');
        const path = document.createElementNS(ns, 'path');
        path.setAttribute('d', card.path);
        svg.append(path);
        badge.append(svg);
        return badge;
    };
    // Decorative nodes are fresh so every caller can append one independently.
    window.BaySFAppIcon = key => {
        const card = icons.get(key);
        return card ? iconFor(card) : null;
    };
    const openers = [...document.querySelectorAll('[data-bay-apps]')];
    const menuShell = document.getElementById('stories-drawer');
    if ((!openers.length && !menuShell) || document.getElementById('bay-app-drawer')) return;
    const demo = document.body.dataset.bayDrawer === 'demo';
    if (!demo && openers.length) window.openBayAppsFromMenu = () => {
        if (typeof closeStoriesDrawer === 'function') closeStoriesDrawer();
        (openers.find(trigger => trigger.getClientRects().length) || openers[0]).click();
    };
    const button = (cls, label) => {
        const node = el('button', cls, label);
        node.type = 'button';
        return node;
    };
    const link = (label, href) => {
        const node = el('a', 'bay-app-drawer-action', label);
        node.href = href;
        return node;
    };
    if (!menuShell && typeof window.HTMLDialogElement?.prototype.showModal !== 'function') {
        for (const trigger of openers) {
            trigger.removeAttribute('aria-haspopup');
            trigger.addEventListener('click', () => {
                if (typeof openStoriesDrawer === 'function') openStoriesDrawer(trigger);
                else window.location.href = 'index.html';
            });
        }
        return;
    }
    const dialog = el('dialog', 'bay-app-drawer');
    dialog.id = 'bay-app-drawer';
    dialog.setAttribute('aria-labelledby','bay-app-drawer-title');
    const header = el('header','bay-app-drawer-header');
    const heading = el('h2','bay-app-drawer-title','Bay.SF Apps');
    heading.id = 'bay-app-drawer-title';
    const close = button('bay-app-drawer-control', 'Close');
    const back = button('bay-app-drawer-control','← All apps');
    back.hidden = true;
    const panelActions = el('div', 'bay-panel-shortcuts');
    if (!demo) {
        panelActions.append(link('Home', 'index.html'));
        const appsLink = button('bay-app-view-current', 'Apps');
        appsLink.setAttribute('aria-pressed', 'true');
        appsLink.addEventListener('click', () => { if (!detail.hidden) goBack(); });
        panelActions.append(appsLink);
        const menuLink = button('', 'Menu');
        menuLink.addEventListener('click', () => {
            skipRestore = true;
            dialog.close();
            if (typeof openStoriesDrawer === 'function') openStoriesDrawer();
        });
        panelActions.append(menuLink);
    }
    panelActions.append(close);
    header.append(heading, panelActions);
    const pane = el('div','bay-app-drawer-pane');
    const intro = el('p','bay-app-drawer-intro', demo ? 'Try the tools coming to Bay.SF. Sample information is labeled.' : 'Open a tool or get a quick answer.');
    const grid = el('ul','bay-app-drawer-grid');
    const index = el('div','bay-app-drawer-index');
    index.append(intro, grid);
    const detail = el('div','bay-app-drawer-detail');
    detail.hidden = true;
    pane.append(back, index, detail);
    dialog.append(header, pane);
    if (openers.length) document.body.append(dialog);
    let lastOpener;
    let current;
    let scroll = 0;
    let skipRestore = false;
    let sampleSize = 'Default';
    let demoMode = document.documentElement.dataset.themeMode || 'dark';
    let tilesBuilt = false;
    const openDialog = () => {
        if (!tilesBuilt) buildTiles();
        if (!dialog.open) dialog.showModal();
        document.documentElement.classList.add('bay-apps-open');
    };
    const goBack = () => {
        detail.hidden = true;
        back.hidden = true;
        index.hidden = false;
        detail.replaceChildren();
        pane.scrollTop = scroll;
        current?.focus({preventScroll:true});
        current = undefined;
    };
    const options = (choices, active, onChange, label) => {
        const field = el('fieldset','bay-app-drawer-options');
        const legend = el('legend','',label);
        field.append(legend);
        for (const value of choices) {
            const row = el('label','bay-app-drawer-option');
            const input = el('input');
            input.type = 'radio';
            input.name = 'bay-app-drawer-' + label.toLowerCase().replaceAll(' ', '-');
            input.value = value;
            input.checked = active === value;
            input.addEventListener('change',() => onChange(input.value));
            row.append(input, document.createTextNode(value));
            field.append(row);
        }
        return field;
    };
    const setDemoTheme = value => {
        demoMode = value;
        document.documentElement.dataset.themeMode = value;
        document.documentElement.dataset.resolvedTheme = value === 'light' ? 'light' : 'dark';
    };
    const renderDetail = (card, target) => {
        const title = el('h3','',card.title);
        title.tabIndex = -1;
        target.replaceChildren(title);
        if (card.sample) target.append(el('p','',card.sample));
        if (card.id === 'appearance') {
            target.append(el('p','',demo ? 'Try an appearance in this preview. It will not change your newsroom settings.' : 'The same appearance setting used by the rest of Bay.SF.'));
            const active = demo ? demoMode : document.documentElement.dataset.themeMode || 'dark';
            target.append(options(['Light','Dark','Dynamic'], active[0].toUpperCase()+active.slice(1), v => {
                if (demo) return setDemoTheme(v.toLowerCase());
                const select = document.getElementById('theme-select');
                if (select) {
                    select.value = v.toLowerCase();
                    select.dispatchEvent(new Event('change', {bubbles:true}));
                }
            }, 'Theme mode'));
        }
        if (card.id === 'text') {
            const sample = el('p','bay-app-drawer-reading','A steep street can move rainwater quickly. A curb cut or driveway is sometimes where that downhill trip ends.');
            const apply = value => { sampleSize = value; sample.dataset.size = value; };
            apply(sampleSize);
            target.append(el('p','','Sample only. This does not change the text size on stories.'), options(['Default','Large','Extra large'],sampleSize,apply,'Sample text size'),sample);
        }
        if (card.id === 'glance' || card.id === 'feed' && demo) target.append(link('Check Muni service alerts','https://www.sfmta.com/travel-updates'));
        if (card.id === 'weather' && demo) target.append(link('Open National Weather Service','https://www.weather.gov/mtr/'));
        if (card.id === 'resources' && demo) target.append(link('Find food at GLIDE','https://www.glide.org/'), link('Find city homelessness services','https://www.sf.gov/departments--department-homelessness-and-supportive-housing'));
        return title;
    };
    const showDetail = (card, trigger) => {
        scroll = pane.scrollTop;
        current = trigger;
        const title = renderDetail(card, detail);
        index.hidden = true;
        back.hidden = false;
        detail.hidden = false;
        pane.scrollTop = 0;
        title.focus();
    };
    function buildTiles(target = grid, onInlineDetail = null) {
        const inline = Boolean(onInlineDetail);
        if (!inline) tilesBuilt = true;
        for (const card of cards.filter(item => !demo || !item.newsroomOnly)) {
            const cell = el('li');
            const action = !demo && card.link ? el('a','bay-app-drawer-card') : button('bay-app-drawer-card');
            if (action.tagName === 'A') action.href = card.link;
            const title = el('strong','',card.title);
            title.id = (inline ? 'bay-inline-app-name-' : 'bay-app-name-') + card.id;
            action.setAttribute('aria-labelledby',title.id);
            action.append(iconFor(card), title);
            if (card.badge) action.append(el('span','bay-app-drawer-badge',card.badge));
            const description = el('span','bay-app-drawer-description',card.description);
            description.id = (inline ? 'bay-inline-app-detail-' : 'bay-app-detail-') + card.id;
            action.setAttribute('aria-describedby',description.id);
            action.append(description);
            if (action.tagName === 'BUTTON') action.addEventListener('click', () => {
                if (inline) onInlineDetail(card, action);
                else if (!demo && card.run) {
                    skipRestore = true;
                    dialog.close();
                    card.run();
                } else showDetail(card, action);
            });
            cell.append(action);
            target.append(cell);
        }
    }
    if (!demo) {
        const menu = menuShell;
        const menuSwitch = menu?.querySelector('[data-bay-menu-switch]');
        const switchHome = menuSwitch?.querySelector('[data-bay-menu-view="home"]');
        const switchApps = menuSwitch?.querySelector('[data-bay-menu-view="apps"]');
        const homeList = menu?.querySelector('#drawer-category-list');
        const footerLinks = menu?.querySelector('[data-bay-menu-footer-links]');
        const drawerScroll = menu?.querySelector('[data-bay-menu-scroll]');
        const catalog = menu?.querySelector('#bay-inline-apps');
        const inlineGrid = catalog?.querySelector('[data-inline-apps-grid]');
        if (menuSwitch && switchHome && switchApps && homeList && footerLinks && drawerScroll && catalog && inlineGrid) {
            const inlineBack = button('bay-app-drawer-control bay-inline-back', '← All apps');
            const inlineDetail = el('div','bay-app-drawer-detail bay-inline-app-detail');
            inlineBack.hidden = true;
            inlineDetail.hidden = true;
            catalog.append(inlineBack, inlineDetail);
            let currentTile;
            let inlineScroll = 0;
            function resetInlineDetail(restoreFocus = true) {
                inlineGrid.hidden = false;
                inlineBack.hidden = true;
                inlineDetail.hidden = true;
                inlineDetail.replaceChildren();
                if (restoreFocus) {
                    drawerScroll.scrollTop = inlineScroll;
                    currentTile?.focus({preventScroll:true});
                }
                currentTile = undefined;
            }
            function showInlineDetail(card, tile) {
                if (card.id === 'news') {
                    selectMenuView(false);
                    const group = Array.from(homeList.querySelectorAll('details.drawer-group > summary')).find(node => node.textContent.trim() === 'Stories & Desks');
                    if (group) { group.parentElement.open = true; group.focus(); }
                    return;
                }
                currentTile = tile;
                inlineScroll = drawerScroll.scrollTop;
                const title = renderDetail(card, inlineDetail);
                inlineGrid.hidden = true;
                inlineBack.hidden = false;
                inlineDetail.hidden = false;
                drawerScroll.scrollTop = 0;
                title.focus({preventScroll:true});
            }
            inlineBack.addEventListener('click', () => resetInlineDetail());
            let menuGlass;
            function selectMenuView(apps, paint = true) {
                if (apps && !inlineGrid.firstElementChild) buildTiles(inlineGrid, showInlineDetail);
                resetInlineDetail(false);
                switchHome.setAttribute('aria-pressed', String(!apps));
                switchApps.setAttribute('aria-pressed', String(apps));
                menuSwitch.dataset.activeView = apps ? 'apps' : 'home';
                menu.classList.toggle('bay-menu-apps-view', apps);
                homeList.hidden = apps;
                footerLinks.hidden = apps;
                catalog.hidden = !apps;
                drawerScroll.scrollTop = 0;
                if (paint) menuGlass?.setSelection(apps ? 'apps' : 'home');
            }
            menuSwitch.dataset.activeView = 'home';
            menuSwitch.hidden = false;
            if (window.BaySFGlassSwitch) {
                menuSwitch.dataset.glassMotion = 'continuous';
                menuGlass = window.BaySFGlassSwitch.mountGlassSwitch(menuSwitch, {
                    getSelection: () => menuSwitch.dataset.activeView,
                    dragSelect: true,
                    onSelect: key => {
                        if (key !== 'home' && key !== 'apps') return false;
                        selectMenuView(key === 'apps', false);
                        return true;
                    }
                });
            } else {
                switchHome.addEventListener('click', () => selectMenuView(false));
                switchApps.addEventListener('click', () => selectMenuView(true));
            }
        }
    }
    for (const trigger of openers) {
        trigger.setAttribute('aria-haspopup','dialog');
        trigger.setAttribute('aria-controls',dialog.id);
        trigger.addEventListener('click', () => {
            lastOpener = trigger;
            skipRestore = false;
            openDialog();
            close.focus({preventScroll:true});
        });
    }
    close.addEventListener('click', () => dialog.close());
    back.addEventListener('click', goBack);
    let backdropDown = false;
    dialog.addEventListener('pointerdown', event => { backdropDown = event.target === dialog; });
    dialog.addEventListener('click', event => {
        if (backdropDown && event.target === dialog) dialog.close();
        backdropDown = false;
    });
    dialog.addEventListener('close',() => {
        document.documentElement.classList.remove('bay-apps-open');
        if (!skipRestore && lastOpener?.isConnected) lastOpener.focus({preventScroll:true});
        if (skipRestore && !detail.hidden) goBack();
    });
})();
