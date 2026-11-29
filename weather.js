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
    const hourlyKeys = 'temperature_2m,precipitation,precipitation_probability,wind_speed_10m,wind_gusts_10m,wind_direction_10m,weather_code,visibility';
    const currentKeys = 'temperature_2m,apparent_temperature,weather_code,is_day,wind_speed_10m,wind_gusts_10m,wind_direction_10m';
    const dailyKeys = 'temperature_2m_min,temperature_2m_max,sunrise,sunset,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,uv_index_max,weather_code';
    let mode = 'conditions';
    let forecast = null;
    let pending;
    microClimates.forEach((place, i) => selector.add(new Option(place.name, i)));

    const maps = {
        0: ['☀', 'Clear'], 1: ['🌤', 'Mostly clear'], 2: ['⛅', 'Partly cloudy'], 3: ['☁', 'Overcast'],
        45: ['🌫', 'Fog'], 48: ['🌫', 'Freezing fog'], 95: ['⛈', 'Thunderstorms']
    };
    function condition(code) {
        if (!Number.isFinite(code)) return ['', 'Conditions unavailable'];
        if (maps[code]) return maps[code];
        if (code >= 95) return ['⛈', 'Thunderstorms'];
        if ((code >= 71 && code <= 77) || code >= 85) return ['❄', 'Snow'];
        return ['🌧', code <= 57 ? 'Drizzle' : 'Rain'];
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
                const [symbol, label] = condition(h.weather_code[i]);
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
        write('condition', condition(c.weather_code).join(' ').trim());
        write('range', 'H ' + number(d.temperature_2m_max[0], '°') + '  ·  L ' + number(d.temperature_2m_min[0], '°'));
        dashboard.dataset.sky = !c.is_day ? 'night' : [45,48].includes(c.weather_code) ? 'fog' : c.weather_code >= 51 ? 'rain' : c.weather_code < 3 ? 'clear' : 'cloud';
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
    function renderAlerts(data) {
        if (!data.features.length) {
            write('alerts', 'No active NWS advisories for this location.');
            return;
        }
        const notices = data.features.map(({ properties: p }) => {
            const detail = document.createElement('details');
            detail.append(card('summary', p.event), card('p', p.headline || p.description || 'See NWS for details.'));
            if (p.instruction) detail.append(card('p', p.instruction));
            return detail;
        });
        el('alerts').replaceChildren(...notices);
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
    async function load() {
        pending?.abort();
        const request = pending = new AbortController();
        const { name, lat, lon } = microClimates[selector.value];
        forecast = null;
        dashboard.removeAttribute('data-sky');
        write('location', name);
        for (const id of ['current','feels','wind','sun','uv','aqi']) write(id, '—');
        for (const id of ['range','visibility','uv-daily']) write(id, '');
        for (const id of ['uv-marker','aqi-marker','sun-marker']) marker(id, NaN);
        for (const id of ['condition','hourly','daily','alerts','aqi-yesterday']) write(id, 'Loading…');
        write('status', '');
        renderMoon();
        const where = new URLSearchParams({ latitude: lat, longitude: lon, timezone: zone });
        const main = new URLSearchParams(where);
        const air = new URLSearchParams(where);
        Object.entries({ current: currentKeys, hourly: hourlyKeys, daily: dailyKeys, forecast_days: 10, temperature_unit: 'fahrenheit', wind_speed_unit: 'mph', precipitation_unit: 'inch' }).forEach(([k,v]) => main.set(k,v));
        Object.entries({ current: 'us_aqi', hourly: 'us_aqi', past_days: 1, forecast_days: 1 }).forEach(([k,v]) => air.set(k,v));
        async function fetchCard(url, render, unavailable) {
            try {
                const response = await fetch(url, { signal: request.signal });
                if (!response.ok) throw Error('Provider unavailable');
                const data = await response.json();
                if (!request.signal.aborted) render(data);
            } catch {
                if (!request.signal.aborted) unavailable();
            }
        }
        await Promise.all([
            fetchCard('https://api.open-meteo.com/v1/forecast?' + main, renderForecast, () => {
                forecast = null;
                ['condition','hourly','daily'].forEach(id => write(id,'Forecast unavailable.'));
                write('status', 'Change neighborhoods or reload to try again.');
            }),
            fetchCard('https://air-quality-api.open-meteo.com/v1/air-quality?' + air, renderAQI, () => write('aqi-yesterday','Air quality data unavailable.')),
            fetchCard('https://api.weather.gov/alerts/active?point=' + lat + ',' + lon, renderAlerts, () => write('alerts','Advisories unavailable here. Check the NWS Bay Area link.'))
        ]);
    }
    tabs.forEach(button => button.addEventListener('click', () => {
        mode = button.dataset.wxMode;
        tabs.forEach(tab => tab.setAttribute('aria-pressed', tab === button));
        renderHourly();
    }));
    selector.addEventListener('change', load);
    el('moon-range').addEventListener('input', renderMoon);
    load();
})();
