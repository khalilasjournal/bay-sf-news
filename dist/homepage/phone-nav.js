(() => {
 'use strict';
 const $ = id => document.getElementById(id);
 const root = document.documentElement;
 const tools = $('phone-masthead-tools'), stack = $('phone-nav-stack');
 const radio = $('page-audio-panel'), radioSlot = $('phone-radio-panel-slot');
 const appearance = $('phone-appearance');
 const profile = $('page-profile-panel'), brand = document.querySelector('.masthead-home');
 const search = $('search-input'), drawer = $('stories-drawer');
 const tabs = $('phone-tab-bar');
 const themeSelect = $('theme-select'), firstSong = $('bay-dial-first-song');
 if (!tools || !stack || !tabs || !appearance || !radio || !profile || !brand || !search || !drawer || !firstSong || !window.BaySFTheme) return;
 const themeButtons = [...appearance.querySelectorAll('[data-phone-theme]')];
 const media = matchMedia('(max-width: 767px)');
 const isHome = document.body.classList.contains('bay-city-dashboard');
 const brandAction = isHome ? 'Bay.SF: back to top' : 'Bay.SF home';
 brand.setAttribute('aria-label',brandAction);
 brand.title = brandAction;
 const isRadioPage = /\/radio(?:\.html)?\/?$/.test(location.pathname);
 // Secondary newsroom routes belong to Explore; never start the lens off its track.
 const routeTab = isHome ? 'home' : isRadioPage ? 'radio' : 'explore';
 const tab = name => tabs.querySelector('[data-phone-tab="' + name + '"]');
 const anchor = (el, text) => { const mark = document.createComment(text); el.before(mark); return mark; };
 const original = new Map([[radio,anchor(radio,'Bay.SF desktop audio')],[profile,anchor(profile,'Bay.SF desktop profile')],[brand,anchor(brand,'Bay.SF desktop identity')]]);
 const defaultPlaceholder = search.placeholder;

 let mobile = false, radioOpener;
 let radioIntent = 0;
 let exploreDrawer = false;
 let dockGlass;
 function mountDockGlass() {
   if (!mobile || dockGlass || !window.BaySFGlassSwitch) return;
   const visible = [...tabs.children].filter(item => item.dataset.phoneTab && !item.hidden);
   for (const item of visible) item.dataset.glassKey = item.dataset.phoneTab;
   tabs.style.setProperty('--lens-count', String(visible.length));
   tabs.dataset.glassSwitch = '';
   tabs.dataset.glassMotion = 'continuous';
   dockGlass = window.BaySFGlassSwitch.mountGlassSwitch(tabs, {
     getSelection: () => tabs.dataset.selected || null,
     dragSelect: true,
     onDragSelect: key => tab(key)?.click(),
     onSelect: selectDock
   });
 }
 function unmountDockGlass() {
   if (!dockGlass) return;
   dockGlass.destroy();
   dockGlass = undefined;
   delete tabs.dataset.glassSwitch;
   delete tabs.dataset.glassMotion;
   tabs.style.removeProperty('--lens-count');
   for (const item of tabs.children) delete item.dataset.glassKey;
 }
 function sizeDock() {
   if (!mobile || stack.hidden) return;
   const stackHeight = Math.ceil(stack.getBoundingClientRect().height) + 'px';
   const headSpan = Math.floor(tools.getBoundingClientRect().width) + 'px';
   const dockHeight = Math.ceil(tabs.getBoundingClientRect().height) + 'px';
   if (root.style.getPropertyValue('--phone-dock-height') !== dockHeight) root.style.setProperty('--phone-dock-height', dockHeight);
   if (root.style.getPropertyValue('--phone-stack-height') !== stackHeight) root.style.setProperty('--phone-stack-height', stackHeight);
   if (root.style.getPropertyValue('--phone-head-span') !== headSpan) root.style.setProperty('--phone-head-span', headSpan);
 }
 function syncTabs() {
   const menuOpen = drawer.classList.contains('is-open');
   const flag = (item,attr,value) => { if (item.getAttribute(attr) !== value) item.setAttribute(attr,value); };
   if (!menuOpen) exploreDrawer = false;
   flag(tab('explore'),'aria-expanded',String(menuOpen && exploreDrawer));
   flag(tab('radio'),'aria-expanded',String(radio.open));
   const selected = menuOpen && exploreDrawer ? 'explore' : radio.open ? 'radio' : routeTab;
   tabs.dataset.selected = selected;
   for (const key of ['home','explore','radio']) {
     const item = tab(key);
     if (key === selected) flag(item,'data-dock-active','');
     else item.removeAttribute('data-dock-active');
     if (key === routeTab) flag(item,'aria-current',key === 'home' ? 'page' : 'true');
     else item.removeAttribute('aria-current');
   }
   dockGlass?.setSelection(selected);
 }
 function syncTheme() {
   const mode = root.dataset.themeMode;
   for (const b of themeButtons) b.setAttribute('aria-pressed', String(b.dataset.phoneTheme === mode));
   if (themeSelect && ['light','dark','dynamic'].includes(mode)) themeSelect.value = mode;
 }
 function layout() {
   // A real phone in landscape can be wider than the CSS breakpoint.
   const on = root.dataset.device === 'mobile' || media.matches && root.dataset.device !== 'desktop';
   if (on === mobile && (on ? !stack.hidden : stack.hidden)) return;
   mobile = on;
   if (!on) {
     ++radioIntent;
     if (drawer.getAttribute('data-explore-dock-open') === 'true') window.closeStoriesDrawer?.();
     unmountDockGlass();
   }
   if (!on && (radioSlot.contains(radio) || tools.contains(profile))) {
     radio.open = appearance.open = profile.open = false;
   }
   root.classList.toggle('bay-phone-nav', on); tools.hidden = stack.hidden = !on;
   if (on) {
     $('phone-brand-slot').append(brand);
     $('phone-profile-slot').append(profile);
     radioSlot.append(radio);
     search.placeholder = defaultPlaceholder;
   } else {
     for (const [el, mark] of original) mark.after(el);
     search.placeholder = defaultPlaceholder;
     root.style.removeProperty('--phone-stack-height'); root.style.removeProperty('--phone-dock-height'); root.style.removeProperty('--phone-head-span');
   }
   syncTabs(); sizeDock(); syncTheme(); mountDockGlass();
 }
 function dismissHeader() { appearance.open = profile.open = false; }
 const view = name => drawer.querySelector('[data-bay-menu-view="' + name + '"]');
 function openMenu(origin, which) {
   ++radioIntent;
   exploreDrawer = origin === tab('explore');
   dismissHeader(); radio.open = false;
   view(which)?.click();
   if (typeof window.openStoriesDrawer === 'function') window.openStoriesDrawer(origin);
   if (which === 'apps') view('apps')?.focus({preventScroll:true});
   syncTabs();
 }
 $('phone-menu').addEventListener('click', e => openMenu(e.currentTarget,'home'));
 tab('explore').addEventListener('click', e => {
   if (!dockGlass) openMenu(e.currentTarget,'apps');
 });
 function openRadio(origin = tab('radio')) {
   if (!mobile || radio.open) return false;
   if (drawer.classList.contains('is-open')) {
     // Only the dock's Explore disclosure allows a peer dock destination.
     // Ordinary Menu is still modal; never open Radio behind it.
     if (!exploreDrawer) return false;
     window.closeStoriesDrawer?.();
     if (drawer.classList.contains('is-open')) return false;
   }
   dismissHeader(); radioOpener = origin; radio.open = true; syncTabs(); sizeDock();
   firstSong.focus({preventScroll:true});
   return true;
 }
 function closeRadio(restoreFocus) {
   if (!radio.open) return;
   radio.open = false; syncTabs();
   if (restoreFocus) (radioOpener?.isConnected !== false ? radioOpener || tab('radio') : tab('radio')).focus({preventScroll:true});
 }
 function toggleRadio(origin) {
   const intent = ++radioIntent;
   if (exploreDrawer && drawer.classList.contains('is-open')) return openRadio(origin);
   const wasOpen = radio.open;
   // Wait for the document click-away handlers and preserve the tap's intent.
   setTimeout(() => { if (intent !== radioIntent || !mobile) return; if (wasOpen) closeRadio(false); else openRadio(origin); },0);
 }
 function selectDock(key) {
   if (key === 'home') return activateHome();
   if (key === 'explore') { openMenu(tab('explore'),'apps'); return true; }
   if (key === 'radio') return toggleRadio(tab('radio')) === true;
   // Radio commits after click-away. Ordinary links handle their own navigation.
   return false;
 }
 stack.addEventListener('click', e => {
   const btn = e.target.closest('[data-phone-audio]');
   if (!btn) return;
   if (btn.dataset.phoneAudio === 'open' && (!dockGlass || btn !== tab('radio'))) toggleRadio(btn);
 });
 radio.addEventListener('keydown', e => {
   if (!mobile || e.key !== 'Escape' || !radio.open) return;
   e.preventDefault(); e.stopPropagation(); closeRadio(true);
 });
 function activateHome() {
   ++radioIntent;
   if (!mobile || !isHome) return false;
   dismissHeader(); radio.open = false;
   if (drawer.classList.contains('is-open')) window.closeStoriesDrawer?.();
   window.scrollTo({top:0,behavior:'auto'}); syncTabs();
   return true;
 }
 function goHome(e) {
   if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
   if (activateHome()) e.preventDefault();
   else if (isHome && e.currentTarget === brand) {
     window.scrollTo({top:0,behavior:'auto'});
     e.preventDefault();
   }
 }
 brand.addEventListener('click', goHome);
 tab('home').addEventListener('click', e => { if (!dockGlass) goHome(e); });
 appearance.addEventListener('toggle', () => { if (appearance.open) { profile.open = radio.open = false; } });
 profile.addEventListener('toggle', () => { if (profile.open) appearance.open = false; });
 for (const b of themeButtons) b.addEventListener('click',() => {
   window.BaySFTheme.setMode(b.dataset.phoneTheme); syncTheme();
 });
 document.addEventListener('click',e => { if (mobile && appearance.open && !appearance.contains(e.target)) appearance.open = false; });
 document.addEventListener('keydown',e => {
   if (e.key !== 'Escape' || !mobile) return;
   if (appearance.open) { appearance.open = false; appearance.querySelector('summary').focus(); }
   else if (radio.open) closeRadio(true);
 });
 new MutationObserver(layout).observe(root,{attributes:true,attributeFilter:['data-device']});
 new MutationObserver(syncTheme).observe(root,{attributes:true,attributeFilter:['data-theme-mode']});
 new MutationObserver(syncTabs).observe(drawer,{attributes:true,attributeFilter:['class']});
 radio.addEventListener('toggle',syncTabs);
 media.addEventListener('change',layout);
 // Some secondary pages currently load the shared controller after phone-nav.js.
 document.addEventListener('DOMContentLoaded',mountDockGlass,{once:true});
 if (typeof ResizeObserver === 'function') { const ro = new ResizeObserver(sizeDock); ro.observe(stack); ro.observe(tools); ro.observe(tabs); }
 layout(); syncTheme();
})();
