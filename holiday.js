/* Holiday theme (temporary). Edit HOLIDAY below; outside the dates nothing loads.
   Preview a look with ?holiday=snow,hat,lights,banner (or ?holiday=off). */
(function () {
    'use strict';
    // Site root, taken from this script's own URL (works at any page depth).
    var me = document.currentScript && document.currentScript.src;
    var ROOT = me ? me.replace(/holiday\.js(\?.*)?$/, '') : '/';
    var HOLIDAY = { from: '2026-12-01', until: '2027-01-07', snow: true, hat: true, lights: false, banner: false };

    var q = new URLSearchParams(location.search).get('holiday');
    if (q) {
        var on = q.split(',');
        ['snow', 'hat', 'lights', 'banner'].forEach(function (k) { HOLIDAY[k] = on.indexOf(k) !== -1; });
        HOLIDAY.from = '2000-01-01'; HOLIDAY.until = '2100-01-01';
    }
    var today = new Date().toISOString().slice(0, 10);
    if (today < HOLIDAY.from || today > HOLIDAY.until) return;

    var css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = ROOT + 'holiday.css?v=20261216';
    document.head.appendChild(css);

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var TEXT = {
        en: { msg: 'Happy Holidays from the SGML crew!', cta: 'Book your after-hours holiday deep clean', close: 'Close' },
        es: { msg: '¡Felices fiestas de parte del equipo SGML!', cta: 'Agenda tu limpieza profunda de fin de año', close: 'Cerrar' }
    };
    function t(k) { var l = (document.documentElement.lang || 'en').slice(0, 2); return (TEXT[l] || TEXT.en)[k]; }

    function hat() {
        var img = document.querySelector('header .brand img');
        if (!img || img.parentNode.classList.contains('brand-logo-wrap')) return;
        var wrap = document.createElement('span');
        wrap.className = 'brand-logo-wrap';
        img.parentNode.insertBefore(wrap, img);
        wrap.appendChild(img);
        wrap.insertAdjacentHTML('beforeend',
            '<svg class="santa-hat" viewBox="0 0 64 56" aria-hidden="true">' +
            '<path d="M8 44 C14 22 28 6 46 8 C54 9 58 16 57 24 C54 20 49 18 45 20 C40 24 40 34 42 44 Z" fill="#c8202b"/>' +
            '<path d="M46 8 C54 9 58 16 57 24 C54 20 49 18 45 20 Z" fill="#9e1520"/>' +
            '<rect x="4" y="40" width="42" height="12" rx="6" fill="#fff"/>' +
            '<circle cx="57" cy="27" r="6" fill="#fff"/></svg>');
    }

    function lights() {
        var header = document.querySelector('header');
        if (!header) return;
        var div = header.querySelector('.holiday-lights');
        if (!div) {
            div = document.createElement('div');
            div.className = 'holiday-lights';
            div.setAttribute('aria-hidden', 'true');
            header.appendChild(div);
            var last = 0;
            window.addEventListener('resize', function () { if (Math.abs(window.innerWidth - last) > 40) { last = window.innerWidth; lights(); } });
        }
        var colors = ['#e53935', '#8dc63f', '#ffc107', '#29b6f6'];
        var gap = 34, n = Math.ceil(header.clientWidth / gap), w = n * gap;
        var s = '<path d="M0 4 ', bulbs = '';
        for (var i = 0; i < n; i++) {
            s += 'Q ' + (i * gap + gap / 2) + ' 12 ' + ((i + 1) * gap) + ' 4 ';
            bulbs += '<ellipse class="bulb" cx="' + (i * gap + gap / 2) + '" cy="15" rx="3.6" ry="5.4" fill="' + colors[i % 4] + '"/>';
        }
        s += '" fill="none" stroke="#1d1d1d" stroke-width="1.5"/>';
        div.innerHTML = '<svg viewBox="0 0 ' + w + ' 24" preserveAspectRatio="xMinYMid slice">' + s + '<g>' + bulbs + '</g></svg>';
    }

    function banner() {
        var header = document.querySelector('header');
        if (!header || sessionStorageGet('holidayBannerClosed')) return;
        var quote = ROOT + '#quote';
        var bar = document.createElement('div');
        bar.className = 'holiday-banner';
        function fill() {
            bar.innerHTML = '🎄 <span>' + t('msg') + '</span><a href="' + quote + '">' + t('cta') + '</a>' +
                '<button type="button" aria-label="' + t('close') + '">×</button>';
            bar.querySelector('button').addEventListener('click', function () { bar.remove(); sessionStorageSet('holidayBannerClosed', '1'); });
        }
        fill();
        header.insertBefore(bar, header.firstChild);
        new MutationObserver(fill).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
    }
    function sessionStorageGet(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
    function sessionStorageSet(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* ignore */ } }

    function snow() {
        if (reduce) return;
        var c = document.createElement('canvas');
        c.className = 'holiday-snow';
        c.setAttribute('aria-hidden', 'true');
        document.body.appendChild(c);
        var ctx = c.getContext('2d'), flakes = [], W = 0, H = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
        function size() {
            W = window.innerWidth; H = window.innerHeight;
            c.width = W * dpr; c.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            var target = W < 768 ? 35 : 70;
            while (flakes.length < target) flakes.push(make(true));
            flakes.length = target;
        }
        function make(any) {
            return { x: Math.random() * W, y: any ? Math.random() * H : -10, r: 1 + Math.random() * 2.6,
                     v: .4 + Math.random() * .9, d: Math.random() * Math.PI * 2, a: .45 + Math.random() * .45 };
        }
        var running = true;
        function frame() {
            if (!running) return;
            ctx.clearRect(0, 0, W, H);
            for (var i = 0; i < flakes.length; i++) {
                var f = flakes[i];
                f.y += f.v; f.d += .01; f.x += Math.sin(f.d) * .4;
                if (f.y > H + 10) flakes[i] = f = make(false);
                ctx.beginPath(); ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(255,255,255,' + f.a + ')'; ctx.fill();
            }
            requestAnimationFrame(frame);
        }
        size();
        window.addEventListener('resize', size);
        document.addEventListener('visibilitychange', function () {
            running = !document.hidden;
            if (running) requestAnimationFrame(frame);
        });
        requestAnimationFrame(frame);
    }

    function start() {
        if (HOLIDAY.hat) hat();
        if (HOLIDAY.lights) lights();
        if (HOLIDAY.banner) banner();
        if (HOLIDAY.snow) snow();
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
