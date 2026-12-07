/** Visual controller. The feature, not the glass, owns selection and content. */
(function (host) {
    'use strict';
    // The width/position pair describes the two edges of the rendered lens.
    function travelFrames(from, to, width, startScale = 1, startHeight = 1) {
        const distance = to - from;
        const direction = Math.sign(distance);
        const reach = Math.min(width * .16, Math.abs(distance) * .22);
        const transform = (x, sx=1, sy=1) => 'translateX(' + x + 'px) scale(' + sx + ',' + sy + ')';
        return [
            {transform:transform(from,startScale,startHeight),offset:0},
            // The center advances by half the extension so the trailing edge lags.
            {transform:transform(from+distance*.43+direction*reach*.5,1+reach/width,.93),offset:.34},
            {transform:transform(to+direction*reach*.13,.975,1.025),offset:.74},
            {transform:transform(to),offset:1}
        ];
    }

    // All positions are in segment widths. Resizing the lens does not reset a spring.
    function continuousLens(win, lens, variant, trace) {
        const frequency = 22;
        const damping = .75;
        const decayRate = frequency * damping;
        const angularRate = frequency * Math.sqrt(1 - damping * damping);
        const splitClock = variant === 'split' || variant === 'edges';
        const ownStretch = variant === 'edges';
        const limit = (value, max) => Math.min(max, Math.max(-max, value));
        let target = 0, position = 0, velocity = 0;
        let nudge = 0, compression = 0, reflection = 0;
        let inputX = 0, inputLight = 0, held = 0;
        let frame = 0, lastTime = null;
        let brakeTime = 0, drag = null;
        let material = 0;
        let width = lens.offsetWidth;
        const geometry = new win.ResizeObserver(([entry]) => { width = entry.contentRect.width; });
        geometry.observe(lens);

        const desiredStretch = () => .15 * Math.tanh(velocity / 5.5);
        function projection() {
            const stretch = drag ? drag.stretch : ownStretch ? material : desiredStretch();
            const magnitude = ownStretch ? Math.hypot(stretch, .002) - .002 : Math.abs(stretch);
            return {
                stretch,
                x: (position + nudge + .36 * stretch) * 100,
                scaleX: 1 + magnitude + .02 * compression,
                scaleY: 1 - .11 * compression - .29 * magnitude,
                lightX: limit(reflection + 1.15 * stretch, .22) * 100,
            };
        }
        function record(kind, callbackTime, rawEvent, pose) {
            if (!trace?.recording()) return;
            const {stretch, x, scaleX} = pose ?? projection();
            const renderedX = +x.toFixed(3);
            const renderedScaleX = +scaleX.toFixed(4);
            trace.record(kind, {
                rawEventMs: rawEvent, callbackMs: callbackTime, modelMs: lastTime,
                widthPx: width, target, position, velocity, stretch, nudge, compression,
                translationPercent: renderedX, scaleX: renderedScaleX,
                modelLeftPx: width * (renderedX / 100 - (renderedScaleX - 1) / 2),
                modelRightPx: width * (renderedX / 100 + (1 + renderedScaleX) / 2),
            });
        }
        function paint(callbackTime) {
            const pose = projection();
            const {x, scaleX, scaleY, lightX} = pose;
            // This dedicated lens owns its inline style. Publish one visual snapshot.
            lens.style.cssText = `--elastic-x:${x.toFixed(3)}%;--elastic-sx:${scaleX.toFixed(4)};--elastic-sy:${scaleY.toFixed(4)};--elastic-light-x:${lightX.toFixed(3)}%`;
            record('paint', callbackTime, undefined, pose);
        }

        function stepSpring(dt) {
            if (brakeTime > 0) {
                const used = Math.min(dt, brakeTime);
                const remaining = 1 - used / brakeTime;
                position += velocity * brakeTime * (1 - remaining ** 3) / 3;
                velocity *= remaining ** 2;
                brakeTime -= used;
                dt -= used;
            }
            if (dt <= 0) return;
            // Exact underdamped step from the current position and velocity.
            const offset = position - target;
            const phase = angularRate * dt;
            const cosine = Math.cos(phase);
            const sine = Math.sin(phase);
            const decay = Math.exp(-decayRate * dt);
            const coefficient = (velocity + decayRate * offset) / angularRate;
            const next = decay * (offset * cosine + coefficient * sine);
            position = target + next;
            velocity = decay * angularRate * (coefficient * cosine - offset * sine) - decayRate * next;
        }
        function springAtRest() {
            return brakeTime === 0 && Math.abs(position - target) < .0015 && Math.abs(velocity) < .025 &&
                (!ownStretch || Math.abs(material) < .00015 && Math.abs(desiredStretch() - material) < .0003);
        }
        function advance(dt) {
            if (ownStretch) {
                // Integrate the material's response to a midpoint velocity sample.
                // Once at rest, longer background gaps add no further spring work.
                for (let remaining = dt; remaining > 1e-12 && !springAtRest();) {
                    const step = Math.min(.001, remaining);
                    stepSpring(step / 2);
                    material += (desiredStretch() - material) * -Math.expm1(-step / .012);
                    stepSpring(step / 2);
                    remaining -= step;
                }
            } else if (dt > 0) stepSpring(dt);
            const atRest = springAtRest();
            if (atRest) { position = target; velocity = material = 0; }

            const ease = 1 - Math.exp(-70 * dt);
            nudge += (inputX - nudge) * ease;
            reflection += (inputLight - reflection) * ease;
            compression += (held - compression) * ease;
            const pressAtRest = Math.abs(inputX - nudge) < .001 &&
                Math.abs(inputLight - reflection) < .001 && Math.abs(held - compression) < .005;
            if (pressAtRest) { nudge = inputX; reflection = inputLight; compression = held; }
            return atRest && pressAtRest;
        }
        function advanceTo(time) {
            const previous = lastTime ?? time;
            lastTime = Math.max(previous, time);
            return advance((lastTime - previous) / 1000);
        }
        function eventTime(stamp) {
            const now = win.performance.now();
            // Older WebKit timestamps can be epoch-based. rAF uses the time origin.
            const relative = stamp > 1e12 ? stamp - win.performance.timeOrigin : stamp;
            return relative > 0 && relative <= now ? relative : now;
        }
        function tick(time) {
            frame = 0;
            let atRest;
            if (drag) {
                position = drag.index;
                velocity = 0;
                nudge = 0; reflection = drag.light; compression = .6; material = drag.stretch;
                lastTime = time;
                paint(time);
                return;
            }
            if (splitClock) atRest = advanceTo(time);
            else {
                const dt = lastTime === null ? 1 / 90 : Math.min((time - lastTime) / 1000, .05);
                lastTime = time;
                atRest = advance(dt);
            }
            paint(time);
            if (atRest) lastTime = null;
            else schedule();
        }
        function schedule() {
            if (!frame) frame = win.requestAnimationFrame(tick);
        }
        function stop() {
            if (frame) win.cancelAnimationFrame(frame);
            frame = 0;
            lastTime = null;
        }
        function settle() {
            stop();
            drag = null;
            position = target;
            brakeTime = 0;
            velocity = material = nudge = compression = reflection = 0;
            inputX = inputLight = held = 0;
            paint();
        }
        return {
            select(index, animate, stamp) {
                if (animate) {
                    if (splitClock) advanceTo(eventTime(stamp));
                    record('retarget-before', undefined, stamp);
                }
                if (variant !== 'original' && target !== index) {
                    const movingAway = animate && (index - position) * velocity < 0;
                    // Limit center travel to 4% of the lens width or 4 CSS pixels.
                    const maxTravel = width > 0 ? Math.min(.04, 4 / width) : .04;
                    brakeTime = movingAway ? Math.min(.028, 3 * maxTravel / Math.abs(velocity)) : 0;
                }
                target = index;
                if (animate) {
                    record('retarget-after', undefined, stamp);
                    schedule();
                }
                else settle();
            },
            press(dx, light, stamp) {
                const nextHeld = Number(light !== undefined);
                const nextX = width > 0 ? limit(dx * .22, 7) / width : 0;
                const nextLight = limit((light ?? 0) + nextX * 2, .22);
                if (nextX === inputX && nextLight === inputLight && nextHeld === held) return;
                if (splitClock) advanceTo(eventTime(stamp));
                inputX = nextX;
                inputLight = nextLight;
                held = nextHeld;
                schedule();
            },
            position: () => drag?.index ?? (position + nudge),
            follow(index, speed, light) {
                drag = {index,light,stretch:limit(speed * .014,.045)};
                brakeTime = 0;
                schedule();
            },
            release(speed, stamp) {
                if (!drag) return;
                position = drag.index;
                velocity = limit(speed, 1.4);
                reflection = drag.light;
                material = drag.stretch;
                nudge = 0;
                inputX = inputLight = held = 0;
                drag = null;
                lastTime = eventTime(stamp);
                schedule();
            },
            width: () => width,
            settle,
            destroy() { stop(); geometry.disconnect(); }
        };
    }

    function motionTrace(root, variant) {
        const anchor = root.closest('.city-dashboard-nav');
        if (!anchor) return;
        const doc = root.ownerDocument;
        const win = doc.defaultView;
        const panel = doc.createElement('details');
        const title = doc.createElement('summary');
        const help = doc.createElement('p');
        const toggle = doc.createElement('button');
        const download = doc.createElement('button');
        const status = doc.createElement('p');
        panel.className = 'glass-inner rounded-2xl p-3 mb-2';
        title.textContent = 'Motion diagnostics · ' + variant;
        help.textContent = 'Local browser trace. Film the display separately for touch-to-visible timing.';
        status.setAttribute('role', 'status');
        toggle.type = download.type = 'button';
        toggle.textContent = 'Start trace';
        download.textContent = 'Download JSON';
        for (const button of [toggle, download]) button.className = 'min-h-11 px-3 underline';
        download.disabled = true;
        panel.append(title, help, toggle, download, status);
        anchor.after(panel);
        let active = false;
        let rows = [];
        function finish() {
            active = false;
            toggle.textContent = 'Start trace';
            download.disabled = !rows.length;
            status.textContent = rows.length + ' records ready to download.';
        }
        toggle.addEventListener('click', () => {
            if (active) { finish(); return; }
            rows = [];
            active = true;
            toggle.textContent = 'Stop trace';
            download.disabled = true;
            status.textContent = 'Recording locally.';
        });
        download.addEventListener('click', () => {
            const payload = {
                schemaVersion: 1, build: 'visible-edge-preview-1', variant,
                geometry: 'Model-projected CSS edges before clipping; not presented pixels.',
                rows,
            };
            const url = win.URL.createObjectURL(new win.Blob([JSON.stringify(payload)], {type:'application/json'}));
            const link = doc.createElement('a');
            link.href = url;
            link.download = 'baysf-today-favorites-' + variant + '.json';
            link.click();
            win.setTimeout(() => win.URL.revokeObjectURL(url), 1000);
        });
        return {
            recording: () => active,
            record(kind, fields) {
                if (!active) return;
                rows.push({kind, recordedMs: win.performance.now(), ...fields});
                if (rows.length >= 6000) finish();
            },
            destroy() { panel.remove(); },
        };
    }

    /**
     * @param {HTMLElement} root
     * @param {{getSelection: () => string|null, onSelect: (key: string, meta: {source: 'pointer'|'keyboard'|'program'}) => boolean, motionVariant?: 'original'|'split', captureNativeClicks?: boolean}} options
     * @returns {{setSelection: (key: string|null, options?: {animate?: boolean}) => void, destroy: () => void}}
     */
    function mountGlassSwitch(root, { getSelection, onSelect, motionVariant = 'original', captureNativeClicks = false, dragSelect = false, onDragSelect }) {
        const doc = root.ownerDocument;
        const win = doc.defaultView;
        const motion = win.matchMedia('(prefers-reduced-motion: reduce)');
        const keys = new Map([...root.querySelectorAll(':scope > [data-glass-key]')].map((item,i)=>[item.dataset.glassKey,i]));
        const css = root.style;
        const life = new AbortController();
        const { signal } = life;
        let selected, press, frame = 0, animation, fadeOut, cancelClick = false;
        let lens, ghost;
        if (doc.createElement && win.DOMMatrixReadOnly && win.getComputedStyle) {
            lens = doc.createElement('span');
            if (typeof lens.animate !== 'function') lens = undefined;
            else {
                lens.className='glass-lens';
                lens.setAttribute('aria-hidden','true');
                ghost=doc.createElement('span');
                ghost.className='glass-lens glass-lens--ghost';
                ghost.setAttribute('aria-hidden','true');
                root.append(ghost,lens);
                root.dataset.glassLens='true';
            }
        }
        const query = root.dataset.glassBrakePilot === 'true' ? new URLSearchParams(win.location?.search) : null;
        const requested = query?.get('glass');
        // Keep the familiar spring; only the main homepage opts into timed reversal braking.
        const defaultVariant = (query && root.dataset.glassHomeReversal === 'split') || motionVariant === 'split' ? 'split' : 'original';
        const variant = ['original', 'brake', 'split', 'edges'].includes(requested) ? requested : defaultVariant;
        const canAnimate = lens && root.dataset.glassMotion === 'continuous' && typeof win.ResizeObserver === 'function';
        const trace = canAnimate && query?.get('glassTrace') === '1' ? motionTrace(root, variant) : undefined;
        const elastic = canAnimate ? continuousLens(win, lens, variant, trace) : undefined;
        if (elastic) root.dataset.glassElastic = 'true';
        const anchorDragDefaults = new Map();
        if (dragSelect) {
            root.dataset.glassDragEnabled = 'true';
            for (const anchor of root.querySelectorAll(':scope > a[data-glass-key]')) {
                anchorDragDefaults.set(anchor,anchor.getAttribute('draggable'));
                anchor.setAttribute('draggable','false');
            }
            // These anchors already preserve modified clicks/keyboard navigation;
            // a desktop link drag would otherwise steal the pointer from the pill.
            root.addEventListener('dragstart',event => {
                if (itemAt(event)) event.preventDefault();
            },{signal});
        }
        function stopMotion() {
            animation?.cancel();
            fadeOut?.cancel();
            animation = fadeOut = undefined;
            delete root.dataset.glassMoving;
        }
        function play(frames, duration, timing) {
            const running=lens.animate(frames,{duration,easing:timing});
            animation=running;
            root.dataset.glassMoving='true';
            running.onfinish=() => {
                if (animation !== running) return;
                animation=undefined;
                delete root.dataset.glassMoving;
            };
        }
        function clearPress(stamp) {
            if (elastic) {
                elastic.release(0, stamp);
                press = undefined;
                elastic.press(0, undefined, stamp);
                return;
            }
            if (frame) win.cancelAnimationFrame(frame);
            frame = 0;
            press = undefined;
            delete root.dataset.glassHeld;
            css.removeProperty('--glass-nudge');
            css.removeProperty('--glass-light-x');
        }
        function setSelection(key, {animate = true, stamp} = {}) {
            if (signal.aborted || (key !== null && !keys.has(key)) || key === selected) return;
            const previous = selected;
            const motionChange = animate && previous != null && key != null;
            // Read only on committed selection, before cancellation. Sampling the
            // rendered transform lets a rapid retap pick up exactly where it left off.
            const width = (elastic ? elastic.width() : lens?.offsetWidth) || 0;
            const styleTransform = !elastic && lens && motionChange && !motion.matches && width
                ? win.getComputedStyle(lens).transform : null;
            let matrix;
            if (styleTransform && styleTransform !== 'none') matrix=new win.DOMMatrixReadOnly(styleTransform);
            stopMotion();
            selected = key;
            css.setProperty('--glass-index', String(keys.get(key) ?? 0));
            root.dataset.glassHasSelection = String(key != null);
            if (elastic) elastic.select(keys.get(key) ?? 0, motionChange && !motion.matches && !doc.hidden, stamp);
            if (motionChange && motion.matches && lens && width && (!elastic || !doc.hidden)) {
                ghost.style.setProperty('--glass-ghost-index',String(keys.get(previous)));
                fadeOut=ghost.animate([{opacity:elastic ? .28 : .72},{opacity:0}],{duration:140,easing:'ease-out'});
                play([{opacity:elastic ? .72 : .28},{opacity:1}],140,'ease-out');
            } else if (!elastic && motionChange && !motion.matches && lens && width) {
                const to=width*keys.get(key);
                const from=matrix?.m41 ?? width*keys.get(previous);
                if (Math.abs(to-from)>.25 || matrix && Math.abs(matrix.a-1)>.015) {
                    play(travelFrames(from,to,width,matrix?.a,matrix?.d),320,'cubic-bezier(.22,.8,.23,1)');
                }
            } else if (motionChange && !motion.matches && !lens) {
                root.dataset.glassTravel = root.dataset.glassTravel === 'a' ? 'b' : 'a';
            } else delete root.dataset.glassTravel;
        }
        function itemAt(event) {
            const item = event.target.closest?.('[data-glass-key]');
            return item?.parentElement === root && !item.disabled ? item : null;
        }
        root.addEventListener('click', event => {
            const item = itemAt(event);
            if (event.defaultPrevented || event.button !== 0 ||
                event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
            if (event.detail && cancelClick) {
                event.preventDefault();
                event.stopPropagation?.();
                cancelClick = false;
                return;
            }
            if (!item) return;
            if (onSelect(item.dataset.glassKey, {source:event.detail ? 'pointer' : 'keyboard'})) {
                event.preventDefault();
                if (trace?.recording()) trace.record('selection-committed', {key:item.dataset.glassKey, rawEventMs:event.timeStamp});
                setSelection(getSelection(), {stamp:event.timeStamp});
            }
        }, {signal, capture:captureNativeClicks});
        root.addEventListener('pointerdown', event => {
            const item = itemAt(event);
            if (event.isPrimary === false) {
                // Preserve native pinch; no latent first-finger tap after a second contact.
                if ((captureNativeClicks || dragSelect) && press && event.pointerId !== press.id) {
                    cancelClick = true;
                    clearPress(event.timeStamp);
                }
                return;
            }
            if (event.button !== 0 || !item) return;
            cancelClick=false;
            clearPress(event.timeStamp);
            const controls = dragSelect ? [...root.querySelectorAll(':scope > [data-glass-key]')]
                .filter(node => !node.disabled && !node.hidden && node.getAttribute('aria-disabled') !== 'true')
                .map(node => {
                    const box = node.getBoundingClientRect();
                    return {key:node.dataset.glassKey,x:box.left + box.width / 2,width:box.width};
                }) : [];
            const stride = controls.length > 1 ?
                (controls.at(-1).x-controls[0].x)/(controls.length-1) : 0;
            press = {id:event.pointerId, x:event.clientX, y:event.clientY, dx:0, light:0,
                stride, controls, time:event.timeStamp, lastIndex:null, speed:0, dragging:false};
            if (trace?.recording()) trace.record('pointerdown', {rawEventMs:event.timeStamp});
            if (motion.matches) return;
            if (elastic) {
                const width = elastic.width();
                if (width && event.target === item && Number.isFinite(event.offsetX)) {
                    press.light = (event.offsetX / width - .5) * .28;
                }
                elastic.press(0, press.light, event.timeStamp);
                return;
            }
            root.dataset.glassHeld = 'true';
            const bounds=root.getBoundingClientRect?.();
            if(bounds?.width) {
                const x=Math.max(-24,Math.min(24,(event.clientX-bounds.left-bounds.width/2)*.28));
                css.setProperty('--glass-light-x',x+'px');
            }
        }, {signal,passive:true});
        function trackPointer(event) {
            if (event.pointerId !== press?.id) return;
            const dx = event.clientX - press.x;
            const dy = event.clientY - press.y;
            if (!press.dragging && Math.abs(dy) > 6 && Math.abs(dy) > Math.abs(dx)) {
                cancelClick = true; clearPress(event.timeStamp); return;
            }
            if (Math.abs(dx) > 6) cancelClick = true;
            if (dragSelect && press.stride && (press.dragging || Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy))) {
                if (!press.dragging && event.type !== 'pointermove') return;
                const last = press.controls.length - 1;
                const fingerIndex = Math.min(last, Math.max(0, (event.clientX - press.controls[0].x) / press.stride));
                const dt = event.timeStamp - press.time;
                if (press.lastIndex !== null && dt > 0 && (event.type !== "pointerup" || fingerIndex !== press.lastIndex)) {
                    const instantaneous = (fingerIndex - press.lastIndex) * 1000 / dt;
                    press.speed = dt > 85 ? 0 : Math.max(-6, Math.min(6,instantaneous));
                }
                press.lastIndex = fingerIndex; press.time = event.timeStamp;
                press.dragging = true;
                if (!motion.matches) elastic?.follow(fingerIndex, press.speed, Math.max(-.2, Math.min(.2,dx*.007)));
                return;
            }
            if (motion.matches) return;
            if (elastic) {
                elastic.press(Math.abs(dx) > 4 ? dx : 0, press.light, event.timeStamp);
                return;
            }
            press.dx = Math.abs(dx) > 4 ? Math.max(-7,Math.min(7,dx*.22)) : 0;
            if (!frame) frame = win.requestAnimationFrame(() => {
                frame = 0;
                if (press) {
                    css.setProperty('--glass-nudge', press.dx + 'px');
                    if (press.dx) css.setProperty('--glass-light-x',(press.dx * 3)+'px');
                }
            });
        }
        function finishPointer(event) {
            if (press?.id !== event.pointerId) return;
            const ended = event.type === 'pointerup';
            const dragging = press.dragging;
            if (ended && dragging) {
                const lastMotionAt = press.time;
                if (Number.isFinite(event.clientX)) trackPointer(event);
                const key = press.controls[Math.round(press.lastIndex)]?.key;
                const speed = event.timeStamp - lastMotionAt > 85 ? 0 : press.speed;
                cancelClick = true;
                elastic?.release(speed,event.timeStamp);
                clearPress(event.timeStamp);
                if (key !== undefined && key !== getSelection()) {
                    if (onDragSelect) onDragSelect(key);
                    else onSelect(key,{source:'pointer'});
                    setSelection(getSelection(),{stamp:event.timeStamp});
                }
            } else {
                if (!ended) cancelClick = true;
                clearPress(event.timeStamp);
            }
            if (trace?.recording()) trace.record(event.type, {rawEventMs:event.timeStamp});
        }
        // After entering a horizontal drag, the pointer may leave the pill without
        // locking it. WebKit can keep implicit touch capture on the original label.
        if (dragSelect) {
            win.addEventListener('pointerdown', event => {
                if (press && event.isPrimary === false && event.pointerId !== press.id) {
                    cancelClick = true; clearPress(event.timeStamp);
                }
            }, {signal,passive:true,capture:true});
            win.addEventListener('pointermove', trackPointer, {signal,passive:true,capture:true});
            for (const type of ['pointerup','pointercancel','lostpointercapture']) {
                win.addEventListener(type, finishPointer, {signal,passive:true,capture:true});
            }
        } else {
            root.addEventListener('pointermove', trackPointer, {signal,passive:true});
            for (const type of ['pointerup','pointercancel','pointerout','lostpointercapture']) {
                root.addEventListener(type, event => {
                    if (type !== 'pointerout' || !root.contains(event.relatedTarget)) finishPointer(event);
                }, {signal,passive:true});
            }
        }
        win.addEventListener('blur', () => {
            if (press) cancelClick = true;
            clearPress();
        }, {signal});
        motion.addEventListener?.('change', () => {
            clearPress(); stopMotion(); elastic?.settle(); delete root.dataset.glassTravel;
        }, {signal});
        if (elastic) doc.addEventListener('visibilitychange', () => {
            if (!doc.hidden) return;
            if (press) cancelClick = true;
            clearPress(); stopMotion(); elastic.settle();
        }, {signal});
        else win.addEventListener('resize', stopMotion, {signal,passive:true});
        setSelection(getSelection(), {animate:false});
        root.dataset.glassReady = 'true';
        return {setSelection,destroy() {
            life.abort(); clearPress(); stopMotion();
            elastic?.destroy(); delete root.dataset.glassElastic; delete root.dataset.glassDragEnabled;
            for (const [anchor,original] of anchorDragDefaults) {
                if (original === null) anchor.removeAttribute('draggable');
                else anchor.setAttribute('draggable',original);
            }
            trace?.destroy();
            lens?.remove(); ghost?.remove(); delete root.dataset.glassLens;
            delete root.dataset.glassReady; delete root.dataset.glassTravel; delete root.dataset.glassHasSelection;
            css.removeProperty('--glass-index');
        }};
    }
    if (typeof module === 'object' && module.exports) module.exports = {mountGlassSwitch,travelFrames};
    else host.BaySFGlassSwitch=Object.freeze({mountGlassSwitch});
})(globalThis);
