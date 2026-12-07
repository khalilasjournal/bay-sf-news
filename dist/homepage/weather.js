(() => {
    const el = id => document.getElementById('wx-' + id);
    const write = (id, value) => { el(id).textContent = value; };
    const selector = el('neighborhood');
    const dashboard = document.getElementById('weather-dashboard');
    const zone = 'America/Los_Angeles';
    const pacific = new Intl.DateTimeFormat('en-US', { timeZone: zone, hour: 'numeric', minute: '2-digit' });
    const dateLabel = new Intl.DateTimeFormat('en-US', { timeZone: zone, weekday: 'short', month: 'short', day: 'numeric' });
    const clock = t => t ? new Date(t + 'Z').toLocaleTimeString('en-US', { timeZone: 'UTC', hour: 'numeric', minute: '2-digit' }) : '—';
    const number = (v, unit = '') => Number.isFinite(v) ? Math.round(v) + unit : '—';
    const rain = v => Number.isFinite(v) ? v.toFixed(2) + ' in' : '—';
    const direction = v => Number.isFinite(v) ? ['N','NE','E','SE','S','SW','W','NW'][Math.round(v / 45) % 8] : '—';
    const tabs = [...document.querySelectorAll('[data-wx-mode]')];
    const hourlyKeys = 'temperature_2m,precipitation,precipitation_probability,wind_speed_10m,wind_gusts_10m,wind_direction_10m,weather_code,visibility,is_day';
    const currentKeys = 'temperature_2m,apparent_temperature,weather_code,is_day,wind_speed_10m,wind_gusts_10m,wind_direction_10m';
    const dailyKeys = 'temperature_2m_min,temperature_2m_max,sunrise,sunset,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,uv_index_max,weather_code';
    let mode = 'conditions';
    let forecast = null;
    microClimates.forEach((place, i) => selector.add(new Option(place.name, i)));

    // WMO codes from the forecast response, not the device theme or its local clock.
    // Some daytime skies show both the sun and moving cloud banks. At night the
    // same conditions keep their clouds, fog, or precipitation rather than a sun.
    const weatherTypes = new Map([
        [0, ['clear', '☀', 'Clear']], [1, ['mostly-clear', '🌤', 'Mostly clear']],
        [2, ['partly-cloudy', '⛅', 'Partly cloudy']], [3, ['overcast', '☁', 'Overcast']],
        [45, ['fog', '🌫', 'Fog']], [48, ['fog', '🌫', 'Freezing fog']]
    ]);
    for (const [codes, type, symbol, label] of [
        [[51,53,55], 'rain', '🌧', 'Drizzle'], [[56,57], 'rain', '🌧', 'Freezing drizzle'],
        [[61,63,65], 'rain', '🌧', 'Rain'], [[66,67], 'rain', '🌧', 'Freezing rain'],
        [[80,81,82], 'rain', '🌧', 'Rain showers'], [[71,73,75,77], 'snow', '❄', 'Snow'],
        [[85,86], 'snow', '❄', 'Snow showers'], [[95,96,99], 'storm', '⛈', 'Thunderstorms']
    ]) codes.forEach(code => weatherTypes.set(code, [type, symbol, label]));

    function condition(code, isDay) {
        const entry = weatherTypes.get(code);
        if (!entry) return ['', 'Conditions unavailable'];
        const [type, symbol, label] = entry;
        if (['clear','mostly-clear','partly-cloudy'].includes(type) && isDay !== 1) {
            return [type === 'partly-cloudy' ? '☁' : isDay === 0 ? '☾' : '', label];
        }
        return [symbol, label];
    }
    function setSky(code, isDay) {
        const state = weatherTypes.get(code)?.[0];
        if (state) dashboard.dataset.sky = state;
        else dashboard.removeAttribute('data-sky');
        if (state && (isDay === 1 || isDay === 0)) dashboard.dataset.sunlight = isDay ? 'day' : 'night';
        else dashboard.removeAttribute('data-sunlight');
    }
    function card(tag, value, cls) {
        const node = document.createElement(tag);
        if (cls) node.className = cls;
        node.textContent = value;
        return node;
    }
    function renderHourly() {
        if (!forecast) return;
        const { hourly: h, daily: d, current: c } = forecast;
        const start = Math.max(0, h.time.findIndex(time => time >= c.time.slice(0, 13) + ':00'));
        const nodes = [];
        h.time.slice(start, start + 24).forEach((time, j) => {
            const i = start + j;
            const markers = [['Sunrise', d.sunrise], ['Sunset', d.sunset]];
            const tile = card('div', '', 'wx-hour');
            tile.append(card('span', j === 0 ? 'Now' : clock(time)));
            if (mode === 'conditions') {
                const [symbol, label] = condition(h.weather_code[i], h.is_day?.[i]);
                tile.append(card('span', symbol + ' ' + label), card('strong', number(h.temperature_2m[i], '°')));
            } else if (mode === 'precipitation') {
                tile.append(card('strong', number(h.precipitation_probability[i], '%')), card('small', rain(h.precipitation[i]) + ' / hr'));
            } else {
                tile.append(card('strong', number(h.wind_speed_10m[i], ' mph')), card('small', direction(h.wind_direction_10m[i]) + ' · Gusts ' + number(h.wind_gusts_10m[i], ' mph')));
            }
            nodes.push(tile);
            for (const [label, times] of markers) {
                const marker = times.find(t => t?.slice(0, 13) === time.slice(0, 13));
                if (marker) nodes.push(card('div', label + ' · ' + clock(marker), 'wx-hour'));
            }
        });
        el('hourly').replaceChildren(...nodes);
    }
    function renderDaily() {
        const { daily: d, hourly: h } = forecast;
        const lows = d.temperature_2m_min.filter(Number.isFinite);
        const highs = d.temperature_2m_max.filter(Number.isFinite);
        const low = Math.min(...lows);
        const span = Math.max(1, Math.max(...highs) - low);
        const rows = d.time.map((day, i) => {
            const row = card('div', '', 'wx-day');
            const a = d.temperature_2m_min[i], b = d.temperature_2m_max[i];
            const values = card('div', '', 'wx-day-values');
            const range = card('div', '', 'wx-range-bar');
            if (Number.isFinite(a) && Number.isFinite(b)) {
                const fill = document.createElement('i');
                fill.style.left = (a - low) / span * 100 + '%';
                fill.style.width = Math.max(2, (b - a) / span * 100) + '%';
                range.append(fill);
            }
            const winds = h.wind_speed_10m.filter((v, idx) => Number.isFinite(v) && h.time[idx].startsWith(day));
            const windRange = winds.length ? number(Math.min(...winds)) + '–' + number(d.wind_speed_10m_max[i], ' mph') : '—';
            const date = dateLabel.format(new Date(day + 'T20:00:00Z')).split(',')[0];
            values.append(card('span', number(a, '°')), range, card('span', number(b, '°')));
            row.append(card('strong', i ? date : 'Today'), values, card('small',
                condition(d.weather_code[i])[1] + ' · Rain ' + number(d.precipitation_probability_max[i], '%') +
                ' / ' + rain(d.precipitation_sum[i]) + ' · Wind ' + windRange));
            return row;
        });
        el('daily').replaceChildren(...rows);
    }
    function marker(id, ratio) {
        const dot = el(id);
        dot.hidden = !Number.isFinite(ratio);
        if (!dot.hidden) dot.style.left = Math.max(0, Math.min(1, ratio)) * 100 + '%';
    }
    function renderForecast(data) {
        forecast = data;
        const { current: c, daily: d, hourly: h } = data;
        write('current', number(c.temperature_2m, '°F'));
        write('condition', condition(c.weather_code, c.is_day).join(' ').trim());
        write('range', 'H ' + number(d.temperature_2m_max[0], '°') + '  ·  L ' + number(d.temperature_2m_min[0], '°'));
        setSky(c.weather_code, c.is_day);
        write('feels', number(c.apparent_temperature, '°F'));
        const hour = h.time.indexOf(c.time.slice(0, 13) + ':00');
        const visibility = h.visibility[hour];
        write('visibility', 'Visibility ' + (Number.isFinite(visibility) ? (visibility / 1609.344).toFixed(1) + ' mi' : 'unavailable'));
        write('wind', direction(c.wind_direction_10m) + ' · ' + number(c.wind_speed_10m, ' mph') + ' · Gusts ' + number(c.wind_gusts_10m, ' mph'));
        el('wind-needle').style.transform = 'rotate(' + (c.wind_direction_10m || 0) + 'deg)';
        write('sun', 'Sunrise ' + clock(d.sunrise[0]) + ' · Sunset ' + clock(d.sunset[0]));
        const rise = Date.parse(d.sunrise[0] + 'Z');
        const set = Date.parse(d.sunset[0] + 'Z');
        const progress = (Date.parse(c.time + 'Z') - rise) / (set - rise);
        marker('sun-marker', progress >= 0 && progress <= 1 ? progress : NaN);
        el('sun-marker').style.top = (1 - Math.sin(Math.PI * progress)) * 100 + '%';
        const uv = d.uv_index_max[0];
        write('uv', 'Peak ' + number(uv));
        write('uv-daily', 'Tomorrow’s peak ' + number(d.uv_index_max[1]));
        marker('uv-marker', Number.isFinite(uv) ? uv / 11 : NaN);
        renderHourly();
        renderDaily();
    }
    function renderAQI(data) {
        const value = data.current.us_aqi;
        if (!Number.isFinite(value)) throw Error('AQI missing');
        const thresholds = [50, 100, 150, 200, 300, Infinity];
        const labels = ['Good', 'Moderate', 'Unhealthy for sensitive groups', 'Unhealthy', 'Very unhealthy', 'Hazardous'];
        const category = thresholds.findIndex(limit => value <= limit);
        write('aqi', number(value) + ' · ' + labels[category]);
        const yesterday = new Date(data.current.time.slice(0, 13) + ':00Z');
        yesterday.setUTCDate(yesterday.getUTCDate() - 1);
        const index = data.hourly.time.indexOf(yesterday.toISOString().slice(0, 16));
        write('aqi-yesterday', 'Yesterday at this hour · ' + number(data.hourly.us_aqi[index]) + ' AQI');
        const boundaries = [0, 50, 100, 150, 200, 300, 500];
        marker('aqi-marker', (category + (value - boundaries[category]) / (boundaries[category + 1] - boundaries[category])) / 6);
    }
    function renderAlerts(data, checkedAt) {
        const checked = pacific.format(checkedAt) + ' PT';
        if (!data.features.length) {
            write('alerts', 'No active NWS advisories for this location as of ' + checked + '.');
            return;
        }
        const notices = data.features.map(({ properties: p }) => {
            const detail = document.createElement('details');
            detail.append(card('summary', p.event), card('p', p.headline || p.description || 'See NWS for details.'));
            if (p.instruction) detail.append(card('p', p.instruction));
            return detail;
        });
        el('alerts').replaceChildren(...notices, card('small', 'Checked at ' + checked + '.'));
    }
    function renderMoon() {
        const { lat, lon } = microClimates[selector.value];
        const day = Number(el('moon-range').value);
        const today = new Intl.DateTimeFormat('en-CA', { timeZone: zone, year:'numeric', month:'2-digit', day:'2-digit' }).formatToParts(new Date());
        const part = type => today.find(x => x.type === type).value;
        const noon = new Date(part('year') + '-' + part('month') + '-' + part('day') + 'T20:00:00Z');
        noon.setUTCDate(noon.getUTCDate() + day);
        write('moon-date', dateLabel.format(noon));
        if (!window.SunCalc) {
            write('phase', 'Lunar data unavailable');
            return;
        }
        const { phase, fraction } = SunCalc.getMoonIllumination(noon);
        const phaseNames = ['New Moon','Waxing Crescent','First Quarter','Waxing Gibbous','Full Moon','Waning Gibbous','Last Quarter','Waning Crescent'];
        const phaseIcons = ['🌑','🌒','🌓','🌔','🌕','🌖','🌗','🌘'];
        const idx = Math.round(phase * 8) % 8;
        const target = dateLabel.format(noon);
        const eventTimes = {};
        for (let offset = 0; offset <= 1; offset++) {
            const utcDay = new Date(+noon + offset * 86400000);
            const times = SunCalc.getMoonTimes(utcDay, lat, lon, true);
            for (const type of ['rise', 'set']) {
                if (times[type] && dateLabel.format(times[type]) === target) eventTimes[type] = times[type];
            }
        }
        const fullIn = ((.5 - phase + 1) % 1) * 29.53059;
        const dist = SunCalc.getMoonPosition(noon, lat, lon).distance * .621371;
        write('phase', phaseIcons[idx] + ' ' + phaseNames[idx]);
        write('moon-details', number(fraction * 100, '%') + ' illuminated · ' + Math.round(dist).toLocaleString('en-US') +
            ' mi · Moonrise ' + (eventTimes.rise ? pacific.format(eventTimes.rise) : '—') +
            ' · Moonset ' + (eventTimes.set ? pacific.format(eventTimes.set) : '—') +
            ' · Next full moon in about ' + fullIn.toFixed(1) + ' days');
    }
    // Reuse each provider result independently. Keep the provider's observation time
    // separate from the receipt time used to throttle requests.
    const reuseMs = 5 * 60_000;
    const retryMs = 30_000;
    const forecastAge = 45 * 60_000;
    const airAge = 2 * 60 * 60_000;
    const alertsAge = 10 * 60_000;
    const byLocation = new Map();
    const painted = new Map();
    let activeKey;
    let selectionTimer;
    let expirationTimer;
    let refreshTimer;

    const canFetch = () => !document.hidden && navigator.onLine !== false;
    function modelTime(data) {
        const local = data.current?.time;
        const offset = data.utc_offset_seconds;
        if (typeof local !== 'string' || !Number.isFinite(offset)) return NaN;
        const timestamp = Date.parse(local + 'Z') - offset * 1000;
        return timestamp <= Date.now() + 120_000 ? timestamp : NaN;
    }

    function locationCards(key) {
        if (byLocation.has(key)) return byLocation.get(key);
        const { lat, lon } = microClimates[key];
        const where = new URLSearchParams({ latitude: lat, longitude: lon, timezone: zone });
        const main = new URLSearchParams(where);
        const air = new URLSearchParams(where);
        Object.entries({ current: currentKeys, hourly: hourlyKeys, daily: dailyKeys, forecast_days: 10, temperature_unit: 'fahrenheit', wind_speed_unit: 'mph', precipitation_unit: 'inch' }).forEach(([k,v]) => main.set(k,v));
        Object.entries({ current: 'us_aqi', hourly: 'us_aqi', past_days: 1, forecast_days: 1 }).forEach(([k,v]) => air.set(k,v));
        const cards = {
            forecast: { url: 'https://api.open-meteo.com/v1/forecast?' + main, render: renderForecast, age: forecastAge },
            air: { url: 'https://air-quality-api.open-meteo.com/v1/air-quality?' + air, render: renderAQI, age: airAge },
            alerts: { url: 'https://api.weather.gov/alerts/active?point=' + lat + ',' + lon, render: renderAlerts, age: alertsAge }
        };
        byLocation.set(key, cards);
        return cards;
    }

    function resetCard(type, loading) {
        if (type === 'forecast') {
            forecast = null;
            setSky();
            for (const id of ['current','feels','wind','sun','uv']) write(id, '—');
            for (const id of ['range','visibility','uv-daily']) write(id, '');
            for (const id of ['uv-marker','sun-marker']) marker(id, NaN);
            el('wind-needle').style.transform = 'rotate(0deg)';
            for (const id of ['condition','hourly','daily']) write(id, loading ? 'Loading…' : 'Forecast unavailable.');
        } else if (type === 'air') {
            write('aqi', '—');
            marker('aqi-marker', NaN);
            write('aqi-yesterday', loading ? 'Loading…' : 'Air quality data unavailable.');
        } else {
            write('alerts', loading ? 'Checking advisories…' : 'Advisories unavailable here. Check the NWS Bay Area link.');
        }
    }

    function paintWeather() {
        clearTimeout(expirationTimer);
        if (document.hidden || activeKey !== selector.value) return;
        const cards = locationCards(activeKey);
        const now = Date.now();
        let nextExpiry = Infinity;
        for (const [type, card] of Object.entries(cards)) {
            if (card.data && card.expiresAt > now) {
                if (painted.get(type) !== card.data) {
                    try {
                        card.render(card.data, card.checkedAt);
                        painted.set(type, card.data);
                    } catch {
                        card.data = null;
                    }
                }
                if (card.data) {
                    nextExpiry = Math.min(nextExpiry, card.expiresAt);
                    continue;
                }
            }
            const loading = canFetch() && (card.pending || !card.attemptedAt);
            if (painted.get(type) !== (loading ? 'loading' : 'unavailable')) {
                resetCard(type, loading);
                painted.set(type, loading ? 'loading' : 'unavailable');
            }
        }
        const model = forecast ? 'Open-Meteo model estimate · ' + dateLabel.format(cards.forecast.observedAt) +
            ', ' + pacific.format(cards.forecast.observedAt) + ' PT' : '';
        const status = [model, navigator.onLine === false ? 'Offline. Showing only recent data, if available.' : ''].filter(Boolean).join(' · ');
        if (el('status').textContent !== status) write('status', status);
        if (Number.isFinite(nextExpiry)) expirationTimer = setTimeout(paintWeather, Math.max(1, nextExpiry - now));
    }

    function fetchCard(type, card) {
        const now = Date.now();
        if (card.pending || (card.data && card.expiresAt > now && now - card.checkedAt < reuseMs) ||
            (card.attemptedAt && now - card.attemptedAt < retryMs)) return;
        card.attemptedAt = now;
        const request = new AbortController();
        const timeout = setTimeout(() => request.abort(), 8000);
        card.pending = (async () => {
            try {
                const response = await fetch(card.url, { signal: request.signal, cache: 'no-cache' });
                if (!response.ok) return;
                const data = await response.json();
                const checkedAt = Date.now();
                const observedAt = type === 'alerts' ? checkedAt : modelTime(data);
                const valid = type === 'alerts' ? Array.isArray(data.features) :
                    type === 'air' ? Number.isFinite(data.current?.us_aqi) && Array.isArray(data.hourly?.time) :
                    Number.isFinite(data.current?.temperature_2m) && Array.isArray(data.hourly?.time) && Array.isArray(data.daily?.time);
                if (request.signal.aborted || !valid || !(observedAt + card.age > checkedAt) ||
                    (Number.isFinite(card.observedAt) && observedAt < card.observedAt)) return;
                // An alert's own expiration can come sooner than the request freshness window.
                let expiresAt = observedAt + card.age;
                if (type === 'alerts') {
                    const endOf = ({ properties: p }) => Math.min(...[p?.ends, p?.expires].map(v => Date.parse(v)).filter(Number.isFinite));
                    data.features = data.features.filter(feature => endOf(feature) > checkedAt);
                    for (const feature of data.features) expiresAt = Math.min(expiresAt, endOf(feature));
                }
                Object.assign(card, { data, checkedAt, observedAt, expiresAt });
            } catch {
                // If a source is down, retain only readings within its freshness window.
            } finally {
                clearTimeout(timeout);
                card.pending = null;
                paintWeather();
            }
        })();
    }

    function load() {
        clearTimeout(selectionTimer);
        const key = selector.value;
        if (key !== activeKey) {
            activeKey = key;
            painted.clear();
            write('location', microClimates[key].name);
            renderMoon();
        }
        const cards = locationCards(key);
        clearTimeout(refreshTimer);
        if (canFetch()) {
            Object.entries(cards).forEach(([type, card]) => fetchCard(type, card));
            // Same reuse interval as the provider cache; no polling in a hidden or offline tab.
            refreshTimer = setTimeout(load, reuseMs);
        }
        paintWeather();
    }

    function chooseLocation() {
        clearTimeout(selectionTimer);
        if (selector.value !== activeKey) {
            painted.clear();
            activeKey = null;
            for (const type of ['forecast','air','alerts']) resetCard(type, canFetch());
            write('location', microClimates[selector.value].name);
            write('status', '');
            renderMoon();
        }
        selectionTimer = setTimeout(load, 150);
    }
    const tabsRoot = tabs[0]?.parentElement;
    function switchMode(key) {
        if (!tabs.some(tab => tab.dataset.wxMode === key)) return false;
        mode = key;
        tabs.forEach(tab => tab.setAttribute('aria-pressed', String(tab.dataset.wxMode === key)));
        renderHourly();
        return true;
    }
    if (tabsRoot && window.BaySFGlassSwitch) {
        window.BaySFGlassSwitch.mountGlassSwitch(tabsRoot, {
            getSelection: () => mode,
            dragSelect: true,
            onSelect: switchMode
        });
    } else tabs.forEach(button => button.addEventListener('click', () => switchMode(button.dataset.wxMode)));
    const picker = selector.closest('[data-wx-picker]');
    selector.addEventListener('change', () => {
        if (picker) picker.dataset.glassTravel = picker.dataset.glassTravel === 'a' ? 'b' : 'a';
        chooseLocation();
    });
    const scene = document.getElementById('wx-scene');
    let sceneInView = true;
    const syncSkyMotion = () => {
        if (scene) scene.dataset.paused = String(document.hidden || !sceneInView);
    };
    if (scene && window.IntersectionObserver) {
        new window.IntersectionObserver(([entry]) => {
            sceneInView = entry.isIntersecting;
            syncSkyMotion();
        }).observe(scene);
    }
    syncSkyMotion();
    document.addEventListener('visibilitychange', () => {
        syncSkyMotion();
        if (!document.hidden) load();
        else clearTimeout(refreshTimer);
    });
    window.addEventListener('online', load);
    window.addEventListener('offline', () => { clearTimeout(refreshTimer); paintWeather(); });
    window.addEventListener('pageshow', event => { if (event.persisted) load(); });
    el('moon-range').addEventListener('input', renderMoon);
    load();
})();
