// The second tap of a double tap must not answer the next question or press what appears under the finger.
(function (options) {
  var last = null;
  document.addEventListener('click', function (e) {
    if (!e.isTrusted || !e.detail) return; // keyboard and scripts
    var quick = last && e.timeStamp - last.time < 400 && Math.abs(e.clientX - last.x) < 30 && Math.abs(e.clientY - last.y) < 30;
    if (quick && (e.target !== last.target || e.target.closest(options))) { e.preventDefault(); e.stopImmediatePropagation(); return; }
    last = { time: e.timeStamp, x: e.clientX, y: e.clientY, target: e.target };
  }, true);
})('.choice-btn');
// HSP Test
(async function initApp() {
    const CATEGORIES = ['sound', 'visual', 'touch', 'emotion', 'social'];
    const STORY_CARD_FONT = '"Outfit", "Noto Sans KR", "Noto Sans JP", "Noto Sans SC", "Noto Sans Devanagari", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    const LEVELS_PER_CAT = 4;
    const RESET_CTA_COPY = {
        en: { kicker: 'TRY ONE SMALL STEP', title: 'Build a private 5-minute reset card', desc: 'Choose what feels strongest right now and get a small timed plan. Your selections stay in this browser.', action: 'Open 5-minute reset' },
        ko: { kicker: '작은 행동 하나 시작하기', title: '비공개 5분 감각 리셋 카드 만들기', desc: '지금 가장 강한 자극을 고르고 짧은 시간별 계획을 받으세요. 선택값은 이 브라우저에만 남습니다.', action: '5분 리셋 열기' },
        zh: { kicker: '先尝试一个小步骤', title: '制作私密的5分钟感官重置卡', desc: '选择此刻最强的刺激，获得简短计时计划。你的选择只保留在此浏览器。', action: '打开5分钟重置' },
        hi: { kicker: 'एक छोटा कदम आज़माएँ', title: 'निजी 5-मिनट सेंसरी रीसेट कार्ड बनाएँ', desc: 'अभी सबसे तेज़ इनपुट चुनें और छोटा समयबद्ध प्लान पाएँ। चुनाव इसी ब्राउज़र में रहते हैं।', action: '5-मिनट रीसेट खोलें' },
        ru: { kicker: 'ПОПРОБУЙТЕ ОДИН МАЛЕНЬКИЙ ШАГ', title: 'Создайте личную 5-минутную карточку', desc: 'Выберите самый сильный стимул и получите короткий план. Выбор остаётся в этом браузере.', action: 'Открыть 5-минутный план' },
        ja: { kicker: '小さな一歩を試す', title: '非公開の5分間リセットカードを作る', desc: '今最も強い刺激を選び、短い時間別プランを作ります。選択はこのブラウザだけに残ります。', action: '5分リセットを開く' },
        es: { kicker: 'PRUEBA UN PASO PEQUEÑO', title: 'Crea una tarjeta privada de reinicio de 5 minutos', desc: 'Elige lo más intenso ahora y recibe un plan breve. Tus elecciones quedan en este navegador.', action: 'Abrir reinicio de 5 minutos' },
        pt: { kicker: 'TENTE UM PEQUENO PASSO', title: 'Crie um cartão privado de reset de 5 minutos', desc: 'Escolha o estímulo mais forte agora e receba um plano curto. Suas escolhas ficam neste navegador.', action: 'Abrir reset de 5 minutos' },
        id: { kicker: 'COBA SATU LANGKAH KECIL', title: 'Buat kartu reset privat 5 menit', desc: 'Pilih input terkuat saat ini dan dapatkan rencana singkat. Pilihan tetap di browser ini.', action: 'Buka reset 5 menit' },
        tr: { kicker: 'KÜÇÜK BİR ADIM DENEYİN', title: 'Özel bir 5 dakikalık sıfırlama kartı oluşturun', desc: 'Şu an en güçlü uyaranı seçin ve kısa bir plan alın. Seçimler bu tarayıcıda kalır.', action: '5 dakikalık sıfırlamayı aç' },
        de: { kicker: 'EINEN KLEINEN SCHRITT TESTEN', title: 'Private 5-Minuten-Reset-Karte erstellen', desc: 'Wähle den stärksten Reiz und erhalte einen kurzen Plan. Deine Auswahl bleibt in diesem Browser.', action: '5-Minuten-Reset öffnen' },
        fr: { kicker: 'ESSAYEZ UNE PETITE ÉTAPE', title: 'Créez une carte privée de 5 minutes', desc: 'Choisissez le stimulus le plus fort et obtenez un court plan. Vos choix restent dans ce navigateur.', action: 'Ouvrir le reset de 5 minutes' }
    };
    let currentCat = 0;
    let currentLevel = 0;
    let catScores = [0, 0, 0, 0, 0];
    let isAnimating = false;
    let hasCurrentResult = false;
    let sensoryResetViewSent = false;
    let sensoryResetObserver = null;
    let introCtaViewSent = false;
    let autoStartConsumed = false;

    const screens = {
        intro: document.getElementById('screen-intro'),
        test: document.getElementById('screen-test'),
        result: document.getElementById('screen-result')
    };

    const startBtn = document.getElementById('btn-start');
    const introCtaPanel = document.querySelector('.intro-cta-panel');
    const aboutTestSection = document.querySelector('.about-test-section');
    const endStartBtn = document.getElementById('btn-start-end');
    const handleBtn = document.getElementById('btn-handle');
    const limitBtn = document.getElementById('btn-limit');
    const copyBtn = document.getElementById('btn-copy');
    const storyCardBtn = document.getElementById('btn-story-card');
    const retakeBtn = document.getElementById('btn-retake');
    const relatedGrid = document.getElementById('related-grid');
    const sensoryResetCta = document.getElementById('sensory-reset-cta');
    const sensoryResetLink = document.getElementById('sensory-reset-link');
    const langToggle = document.getElementById('lang-toggle');
    const langMenu = document.getElementById('lang-menu');
    const langOptions = document.querySelectorAll('.lang-option');
    const themeToggle = document.getElementById('theme-toggle');

    function t(key) {
        if (!window.i18n) return key;
        const value = window.i18n.t(key);
        return value !== key ? value : key;
    }

    function trackEvent(name, params = {}) {
        if (typeof gtag !== 'function') return;
        gtag('event', name, params);
    }

    function trackIntroCtaView() {
        if (introCtaViewSent) return;
        introCtaViewSent = true;
        trackEvent('hsp_intro_cta_view', {
            app_name: 'hsp-test',
            event_category: 'hsp_test',
            cta_surface: introCtaPanel?.getAttribute('data-cta-surface') || 'intro_primary'
        });
    }

    function getUrlParam(name) {
        try {
            return new URLSearchParams(window.location.search || '').get(name) || '';
        } catch (error) {
            return '';
        }
    }

    function getAutoStartSurface() {
        if (getUrlParam('start') !== '1') return '';
        return getUrlParam('surface') || getUrlParam('utm_content') || 'url_start';
    }

    function getSeoAwareUrl() {
        const url = new URL(window.location.origin + window.location.pathname);
        const lang = window.i18n ? window.i18n.getCurrentLanguage() : 'en';
        if (lang && lang !== 'en') url.searchParams.set('lang', lang);
        return url.toString();
    }

    function showScreen(name) {
        Object.entries(screens).forEach(([screenName, screen]) => {
            if (!screen) return;
            if (screenName === 'test') {
                screen.className = 'screen' + (screenName === name ? ' active' : '');
            } else {
                screen.classList.toggle('active', screenName === name);
            }
        });
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }

    function renderCategory() {
        const category = CATEGORIES[currentCat];
        document.getElementById('cat-emoji').textContent = t(`categories.${category}.emoji`);
        document.getElementById('cat-name').textContent = t(`categories.${category}.name`);
        document.getElementById('cat-progress').textContent = `${currentCat + 1} / ${CATEGORIES.length}`;

        const testScreen = screens.test;
        testScreen.classList.remove('category-enter');
        void testScreen.offsetHeight;
        testScreen.classList.add('category-enter');

        renderLevel();
    }

    function renderLevel() {
        if (isAnimating) return;
        shownAt = performance.now();

        const category = CATEGORIES[currentCat];
        const levelKey = `l${currentLevel + 1}`;
        const levelLabels = t('test.levels');
        const levelLabel = Array.isArray(levelLabels) ? levelLabels[currentLevel] : `Level ${currentLevel + 1}`;

        document.getElementById('stim-title').textContent = t(`categories.${category}.${levelKey}.title`);
        document.getElementById('stim-desc').textContent = t(`categories.${category}.${levelKey}.desc`);
        document.getElementById('meter-level').textContent = String(currentLevel + 1);
        document.getElementById('meter-label').textContent = levelLabel;

        const fillDeg = ((currentLevel + 1) / LEVELS_PER_CAT) * 360;
        const meterFill = document.getElementById('meter-fill');
        const colors = ['var(--primary)', 'var(--primary)', '#f59e0b', '#ef4444'];
        const fillColor = colors[currentLevel] || 'var(--primary)';
        meterFill.style.background = `conic-gradient(${fillColor} 0deg, ${fillColor} ${fillDeg}deg, rgba(255,255,255,0.08) ${fillDeg}deg)`;

        const dots = document.querySelectorAll('#level-dots .dot');
        dots.forEach((dot, index) => {
            dot.classList.toggle('active', index <= currentLevel);
            dot.classList.toggle('current', index === currentLevel);
        });

        screens.test.className = `screen active intensity-${currentLevel + 1}`;

        const card = document.getElementById('stimulus-card');
        card.style.animation = 'none';
        void card.offsetHeight;
        card.style.animation = 'cardSlideIn 0.4s ease';
    }

    function advanceCategory() {
        currentCat += 1;
        if (currentCat < CATEGORIES.length) {
            currentLevel = 0;
            renderCategory();
            return;
        }
        showResult();
    }

    let shownAt = 0;
    function handleChoice(canHandle) {
        // The second half of a double tap must not answer the next scene.
        if (isAnimating || performance.now() - shownAt < 350) return;
        isAnimating = true;

        const button = canHandle ? handleBtn : limitBtn;
        button.classList.add('pressed');
        setTimeout(() => button.classList.remove('pressed'), 200);

        if (canHandle) {
            if (currentLevel < LEVELS_PER_CAT - 1) {
                currentLevel += 1;
                setTimeout(() => {
                    isAnimating = false;
                    renderLevel();
                }, 350);
                return;
            }

            catScores[currentCat] = 0;
        } else {
            catScores[currentCat] = LEVELS_PER_CAT - currentLevel;
        }

        setTimeout(() => {
            isAnimating = false;
            advanceCategory();
        }, 350);
    }

    function updateSensoryResetCta() {
        if (!sensoryResetCta || !sensoryResetLink) return;
        const lang = window.i18n?.getCurrentLanguage?.() || 'en';
        const copy = RESET_CTA_COPY[lang] || RESET_CTA_COPY.en;
        document.getElementById('sensory-reset-kicker').textContent = copy.kicker;
        document.getElementById('sensory-reset-title').textContent = copy.title;
        document.getElementById('sensory-reset-desc').textContent = copy.desc;
        sensoryResetLink.textContent = copy.action;
        sensoryResetLink.href = `reset.html?lang=${encodeURIComponent(lang)}&source=hsp_result`;
    }

    function trackSensoryResetView() {
        if (sensoryResetViewSent) return;
        sensoryResetViewSent = true;
        trackEvent('sensory_reset_cta_view', {
            app_name: 'hsp-test',
            event_category: 'hsp_test',
            cta_surface: 'hsp_result_reset',
            target_slug: 'sensory-reset',
            destination_path: '/hsp-test/reset.html',
            content_locale: window.i18n?.getCurrentLanguage?.() || 'en',
            experiment_variant: 'reset_primary_v1',
            revenue_goal: 'daily_0_10'
        });
    }

    function observeSensoryResetCta() {
        sensoryResetObserver?.disconnect();
        sensoryResetObserver = null;
        if (!sensoryResetCta || sensoryResetViewSent) return;

        if ('IntersectionObserver' in window) {
            sensoryResetObserver = new IntersectionObserver((entries) => {
                if (!entries.some((entry) => entry.isIntersecting && entry.intersectionRatio >= 0.5)) return;
                trackSensoryResetView();
                sensoryResetObserver?.disconnect();
                sensoryResetObserver = null;
            }, { threshold: [0.5] });
            sensoryResetObserver.observe(sensoryResetCta);
            return;
        }

        const checkVisibility = () => {
            const rect = sensoryResetCta.getBoundingClientRect();
            const visible = Math.min(rect.bottom, window.innerHeight) - Math.max(rect.top, 0);
            if (visible < rect.height * 0.5) return;
            trackSensoryResetView();
            window.removeEventListener('scroll', checkVisibility);
            window.removeEventListener('resize', checkVisibility);
        };
        window.addEventListener('scroll', checkVisibility, { passive: true });
        window.addEventListener('resize', checkVisibility);
        requestAnimationFrame(checkVisibility);
    }

    function focusResultHeading() {
        const heading = document.getElementById('result-heading');
        if (!heading) return;
        requestAnimationFrame(() => {
            heading.focus({ preventScroll: true });
            observeSensoryResetCta();
        });
    }

    function getVerdict() {
        const max = Math.max(...catScores);
        const first = CATEGORIES.filter((_, index) => catScores[index] === max);
        const key = max === 0 ? 'none' : first.length === 1 ? first[0] : first.length === 2 ? 'two' : 'many';
        const name = (category) => t(`categories.${category}.name`);
        const passed = catScores.reduce((sum, score) => sum + LEVELS_PER_CAT - score, 0);
        const tips = (group) => (key === 'two' ? first : [key]).map((item) => t(`verdict.${group}.${item}`)).join(' ');
        return {
            lead: t(`verdict.lead.${key}`).replace('{a}', name(first[0])).replace('{b}', name(first[1] || first[0])),
            count: t('verdict.count').replace('{n}', String(passed)),
            when: tips('when'),
            tryThis: tips('try'),
            rows: CATEGORIES.map((category, index) => {
                const handled = LEVELS_PER_CAT - catScores[index];
                return {
                    emoji: t(`categories.${category}.emoji`),
                    name: name(category),
                    handled,
                    first: max > 0 && catScores[index] === max,
                    note: handled === LEVELS_PER_CAT
                        ? t('verdict.all')
                        : t('verdict.stop').replace('{s}', t(`categories.${category}.l${handled + 1}.title`))
                };
            })
        };
    }

    function renderVerdict() {
        const verdict = getVerdict();
        document.getElementById('result-heading').textContent = verdict.lead;
        document.getElementById('verdict-count').textContent = verdict.count;
        document.getElementById('verdict-when').textContent = verdict.when;
        document.getElementById('verdict-try').textContent = verdict.tryThis;
        const list = document.getElementById('verdict-list');
        list.replaceChildren(...verdict.rows.map((row) => {
            const item = document.createElement('li');
            if (row.first) item.className = 'is-first';
            const name = document.createElement('strong');
            name.textContent = `${row.emoji} ${row.name}`;
            const dots = document.createElement('span');
            dots.className = 'verdict-dots';
            dots.setAttribute('role', 'img');
            dots.setAttribute('aria-label', `${row.handled} / ${LEVELS_PER_CAT}`);
            for (let i = 0; i < LEVELS_PER_CAT; i += 1) {
                const dot = document.createElement('i');
                if (i < row.handled) dot.className = 'on';
                dots.appendChild(dot);
            }
            const note = document.createElement('span');
            note.className = 'verdict-note';
            note.textContent = row.note;
            item.append(name, dots, note);
            return item;
        }));
    }

    function showResult(shouldTrack = true) {
        hasCurrentResult = true;

        renderVerdict();
        updateSensoryResetCta();
        showScreen('result');
        focusResultHeading();

        if (shouldTrack) {
            trackEvent('result_view', {
                app_name: 'hsp-test',
                event_category: 'hsp_test'
            });
            trackEvent('quiz_complete', {
                app_name: 'hsp-test',
                event_category: 'hsp_test'
            });
        }
    }

    async function copyShareUrl() {
        const shareUrl = getSeoAwareUrl();
        if (!await SaveShare.copy(shareUrl)) return;
        copyBtn.textContent = t('share.copied');
        setTimeout(() => { copyBtn.textContent = t('share.copyUrl'); }, 1800);

        trackEvent('hsp_share_click', {
            app_name: 'hsp-test',
            event_category: 'hsp_test',
            method: 'copy'
        });
    }

    function drawRoundRect(ctx, x, y, w, h, r) {
        if (typeof ctx.roundRect === 'function') {
            ctx.roundRect(x, y, w, h, r);
        } else {
            ctx.rect(x, y, w, h);
        }
    }

    async function generateAndShareCard() {
        const btn = storyCardBtn;
        const orig = btn ? btn.textContent : '';
        if (btn) { btn.disabled = true; }

        try {
            const canvas = renderStoryCardCanvas();
            if (!canvas) throw new Error('Canvas rendering failed');

            const blob = SaveShare.png(canvas);
            const file = new File([blob], 'hsp-test-result.png', { type: 'image/png' });

            if (!SaveShare.inApp && navigator.canShare && navigator.canShare({ files: [file] })) {
                try {
                    await navigator.share({
                        files: [file],
                        title: t('app.h1'),
                        text: `${t('verdict.share')} ${getSeoAwareUrl()}`
                    });
                    trackEvent('hsp_share_click', {
                        app_name: 'hsp-test',
                        event_category: 'hsp_test',
                        method: 'story_card_native'
                    });
                    if (btn) { btn.textContent = t('verdict.saved'); setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 2500); }
                    return;
                } catch (shareErr) {
                    if (shareErr.name === 'AbortError') {
                        if (btn) { btn.textContent = orig; btn.disabled = false; }
                        return;
                    }
                }
            }

            if (!SaveShare.download(blob, 'hsp-test-result.png')) { if (btn) { btn.textContent = orig; btn.disabled = false; } return; }

            trackEvent('hsp_share_click', {
                app_name: 'hsp-test',
                event_category: 'hsp_test',
                method: 'story_card_download'
            });
            if (btn) { btn.textContent = t('verdict.saved'); setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 2500); }
        } catch (err) {
            console.warn('Sensory story card failed:', err);
            if (btn) { btn.textContent = orig; btn.disabled = false; }
        }
    }

    function wrapText(ctx, text, maxWidth) {
        const units = /[\u3040-\u30ff\u4e00-\u9fff]/.test(text) ? Array.from(text) : text.split(/(?<= )/);
        const lines = [''];
        units.forEach((unit) => {
            const line = lines[lines.length - 1] + unit;
            if (ctx.measureText(line.trimEnd()).width > maxWidth && lines[lines.length - 1]) lines.push(unit);
            else lines[lines.length - 1] = line;
        });
        return lines.map((line) => line.trim());
    }

    function renderStoryCardCanvas() {
        const canvas = document.createElement('canvas');
        canvas.width = 1080;
        canvas.height = 1350;
        const ctx = canvas.getContext('2d');
        if (!ctx) return null;
        const verdict = getVerdict();
        const lang = window.i18n?.getCurrentLanguage?.() || 'en';
        // Korean fonts lack many Chinese and Japanese glyphs, which would mix two typefaces in one line.
        const cardFont = ({ zh: '"Noto Sans SC", "PingFang SC", "Microsoft YaHei", ', ja: '"Noto Sans JP", "Hiragino Sans", "Yu Gothic", ' }[lang] || '') + STORY_CARD_FONT;
        const font = (weight, size) => { ctx.font = `${weight} ${size}px ${cardFont}`; };
        const box = (x, y, w, h, r, fill) => {
            ctx.fillStyle = fill;
            ctx.beginPath();
            drawRoundRect(ctx, x, y, w, h, r);
            ctx.fill();
        };

        ctx.fillStyle = '#FBFAF5';
        ctx.fillRect(0, 0, 1080, 1350);
        box(0, 0, 1080, 430, 0, '#E7E1F7');

        ctx.textAlign = 'center';
        ctx.fillStyle = '#6242AD';
        font(700, 34);
        ctx.fillText(t('app.h1'), 540, 100);

        ctx.fillStyle = '#242039';
        let size = 68;
        let lines;
        do {
            size -= 4;
            font(800, size);
            lines = wrapText(ctx, verdict.lead, 900);
        } while (size > 40 && lines.length > 3);
        const lineHeight = size * 1.25;
        const top = 262 - ((lines.length - 1) * lineHeight) / 2 + size * 0.35;
        lines.forEach((line, index) => ctx.fillText(line, 540, top + index * lineHeight));

        verdict.rows.forEach((row, index) => {
            const y = 480 + index * 142;
            box(70, y, 940, 122, 28, row.first ? '#FFE1D3' : '#FFFFFF');
            ctx.textAlign = 'left';
            ctx.fillStyle = '#242039';
            font(700, 36);
            ctx.fillText(`${row.emoji} ${row.name}`, 110, y + 52, 560);
            ctx.fillStyle = '#625F70';
            font(500, 27);
            ctx.fillText(row.note, 110, y + 96, 860);
            for (let i = 0; i < LEVELS_PER_CAT; i += 1) {
                ctx.beginPath();
                ctx.arc(808 + i * 50, y + 40, 15, 0, Math.PI * 2);
                ctx.fillStyle = i < row.handled ? '#6242AD' : '#D9D3EA';
                ctx.fill();
            }
        });

        ctx.textAlign = 'center';
        ctx.fillStyle = '#6242AD';
        font(700, 32);
        ctx.fillText('dopabrain.com/hsp-test', 540, 1275);
        return canvas;
    }

    function resetToIntro() {
        sensoryResetObserver?.disconnect();
        sensoryResetObserver = null;
        sensoryResetViewSent = false;
        showScreen('intro');
        currentCat = 0;
        currentLevel = 0;
        catScores = [0, 0, 0, 0, 0];
        hasCurrentResult = false;
        isAnimating = false;

        trackEvent('hsp_retry_click', {
            app_name: 'hsp-test',
            event_category: 'hsp_test'
        });
    }

    function initTheme() {
        if (!themeToggle) return;
        const savedTheme = localStorage.getItem('app-theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        themeToggle.textContent = savedTheme === 'light' ? '🌙' : '☀️';
        themeToggle.addEventListener('click', () => {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'dark';
            const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', nextTheme);
            localStorage.setItem('app-theme', nextTheme);
            themeToggle.textContent = nextTheme === 'light' ? '🌙' : '☀️';
        });
    }

    function initLanguageMenu() {
        document.querySelector(`[data-lang="${window.i18n.getCurrentLanguage()}"]`)?.classList.add('active');

        langToggle?.addEventListener('click', () => {
            langMenu?.classList.toggle('hidden');
            langToggle.setAttribute('aria-expanded', String(!langMenu?.classList.contains('hidden')));
        });

        document.addEventListener('click', (event) => {
            if (!event.target.closest('.language-selector')) {
                langMenu?.classList.add('hidden');
                langToggle?.setAttribute('aria-expanded', 'false');
            }
        });

        document.addEventListener('keydown', (event) => {
            if (event.key !== 'Escape' || langMenu?.classList.contains('hidden')) return;
            langMenu.classList.add('hidden');
            langToggle?.setAttribute('aria-expanded', 'false');
            langToggle?.focus();
        });

        langOptions.forEach((option) => {
            option.addEventListener('click', async () => {
                const nextLang = option.getAttribute('data-lang');
                await window.i18n.setLanguage(nextLang);
                langOptions.forEach((item) => item.classList.remove('active'));
                option.classList.add('active');
                langMenu?.classList.add('hidden');
                langToggle?.setAttribute('aria-expanded', 'false');

                if (screens.test.classList.contains('active')) {
                    renderCategory();
                } else if (screens.result.classList.contains('active') && hasCurrentResult) {
                    showResult(false);
                    updateRelatedLinks(nextLang);
                }
                updateRelatedLinks(nextLang);
            });
        });
    }

    function startTest(ctaSurface = 'intro_primary') {
        sensoryResetObserver?.disconnect();
        sensoryResetObserver = null;
        sensoryResetViewSent = false;
        currentCat = 0;
        currentLevel = 0;
        catScores = [0, 0, 0, 0, 0];
        hasCurrentResult = false;
        isAnimating = false;
        showScreen('test');
        renderCategory();

        trackEvent('hsp_intro_start_click', {
            app_name: 'hsp-test',
            event_category: 'hsp_test',
            cta_surface: ctaSurface
        });
        trackEvent('quiz_start', {
            app_name: 'hsp-test',
            event_category: 'hsp_test',
            content_type: 'overload_simulator',
            cta_surface: ctaSurface
        });
        trackEvent('test_start', {
            app_name: 'hsp-test',
            event_category: 'hsp_test',
            content_type: 'overload_simulator',
            cta_surface: ctaSurface
        });
    }

    startBtn?.addEventListener('click', () => {
        startTest(startBtn.getAttribute('data-cta-surface') || 'intro_primary');
    });

    endStartBtn?.addEventListener('click', () => startTest('intro_end'));
    handleBtn?.addEventListener('click', () => handleChoice(true));
    limitBtn?.addEventListener('click', () => handleChoice(false));
    copyBtn?.addEventListener('click', copyShareUrl);
    storyCardBtn?.addEventListener('click', generateAndShareCard);
    retakeBtn?.addEventListener('click', resetToIntro);

    if (introCtaPanel && 'IntersectionObserver' in window) {
        const introCtaObserver = new IntersectionObserver((entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
                trackIntroCtaView();
                introCtaObserver.disconnect();
            }
        }, { threshold: 0.55 });
        introCtaObserver.observe(introCtaPanel);
    } else {
        setTimeout(trackIntroCtaView, 800);
    }

    aboutTestSection?.addEventListener('toggle', () => {
        trackEvent('hsp_about_toggle', {
            app_name: 'hsp-test',
            event_category: 'hsp_test',
            is_open: aboutTestSection.open
        });
    });

    sensoryResetLink?.addEventListener('click', () => {
        trackEvent('sensory_reset_cta_click', {
            app_name: 'hsp-test',
            event_category: 'hsp_test',
            cta_surface: 'hsp_result_reset',
            target_slug: 'sensory-reset',
            destination_path: '/hsp-test/reset.html',
            content_locale: window.i18n?.getCurrentLanguage?.() || 'en',
            experiment_variant: 'reset_primary_v1',
            revenue_goal: 'daily_0_10'
        });
    });

    function getCuratedHref(key, lang) {
        const asins = {
            hsp: '0553062182',
            sensitive: '0593235010'
        };
        const koQueries = {
            hsp: '타인보다 민감한 사람 일레인 아론',
            sensitive: '센서티브 젠 그란네만'
        };
        const amazonDomains = {
            en: { domain: 'amazon.com', tag: 'dopabrain-20' },
            de: { domain: 'amazon.de', tag: '' },
            fr: { domain: 'amazon.fr', tag: '' },
            es: { domain: 'amazon.es', tag: '' },
            pt: { domain: 'amazon.com', tag: 'dopabrain-20' },
            ja: { domain: 'amazon.co.jp', tag: '' }
        };
        const asin = asins[key];
        if (!asin) return '';
        if (lang === 'ko') {
            return 'https://search.kyobobook.co.kr/search?keyword=' + encodeURIComponent(koQueries[key] || key);
        }
        const market = amazonDomains[lang] || amazonDomains.en;
        return 'https://www.' + market.domain + '/dp/' + asin + (market.tag ? ('?tag=' + market.tag) : '');
    }

    function updateCuratedLinks(lang) {
        const items = document.querySelectorAll('#curated-resources-card .curated-item');
        const keys = ['hsp', 'sensitive'];
        items.forEach((item, index) => {
            const key = item.dataset.curatedKey || keys[index] || ('resource_' + (index + 1));
            item.dataset.curatedKey = key;
            const nextHref = getCuratedHref(key, lang);
            if (nextHref) item.href = nextHref;
        });

        // Dormant high-margin digital workbook slot: set Gumroad/Lemon Squeezy URL to activate
        const workbookCheckoutUrl = '';
        if (!/^https?:\/\//i.test(workbookCheckoutUrl)) return;
        const list = document.querySelector('#curated-resources-card .curated-list');
        if (!list) return;
        let wbLink = list.querySelector('.curated-item[data-curated-key="workbook_pdf"]');
        if (!wbLink) {
            wbLink = document.createElement('a');
            wbLink.className = 'curated-item';
            wbLink.dataset.curatedKey = 'workbook_pdf';
            wbLink.target = '_blank';
            wbLink.rel = 'noopener noreferrer';
            wbLink.addEventListener('click', () => {
                const currentLang = window.i18n?.getCurrentLanguage?.() || 'en';
                trackEvent('curated_resource_click', {
                    app_name: 'hsp-test',
                    event_category: 'hsp_test',
                    resource_key: 'workbook_pdf',
                    content_locale: currentLang,
                    cta_surface: 'curated_resources'
                });
                trackEvent('content_cta_click', {
                    event_category: 'engagement',
                    page_path: location.pathname,
                    target_url: wbLink.href,
                    link_id: 'hsp_curated_workbook_pdf'
                });
            });
            list.appendChild(wbLink);
        }
        wbLink.href = workbookCheckoutUrl;
        wbLink.innerHTML = '';
        const titleSpan = document.createElement('span');
        titleSpan.className = 'curated-item-title';
        titleSpan.textContent = lang === 'ko'
            ? '30일 HSP & 자율신경 리셋 워크북 (PDF)'
            : '30-Day Stress & HSP Reset Workbook (PDF)';
        const metaSpan = document.createElement('span');
        metaSpan.className = 'curated-item-meta';
        metaSpan.textContent = lang === 'ko'
            ? '감각 과부하 체크리스트 & 회복 루틴 · 즉시 다운로드 ($4.90)'
            : 'Sensory overload tracker & worksheets · Instant PDF ($4.90)';
        wbLink.appendChild(titleSpan);
        wbLink.appendChild(metaSpan);
    }

    function updateRelatedLinks(lang) {
        updateCuratedLinks(lang);
        const safeLang = encodeURIComponent(lang || 'en');
        relatedGrid?.querySelectorAll('.related-card').forEach((card) => {
            const baseHref = card.getAttribute('data-base-href') || card.getAttribute('href').split('?')[0];
            card.href = `${baseHref}?lang=${safeLang}&start=1&source=hsp_related`;
        });
    }

    document.querySelectorAll('#curated-resources-card .curated-item').forEach((item, index) => {
        const keys = ['hsp', 'sensitive'];
        const key = item.dataset.curatedKey || keys[index] || ('resource_' + (index + 1));
        item.dataset.curatedKey = key;
        item.addEventListener('click', () => {
            const currentLang = window.i18n?.getCurrentLanguage?.() || 'en';
            trackEvent('curated_resource_click', {
                app_name: 'hsp-test',
                event_category: 'hsp_test',
                resource_key: key,
                content_locale: currentLang,
                cta_surface: 'curated_resources'
            });
            trackEvent('content_cta_click', {
                event_category: 'engagement',
                page_path: location.pathname,
                target_url: item.href,
                link_id: 'hsp_curated_' + key
            });
        });
    });

    relatedGrid?.querySelectorAll('.related-card').forEach((card) => {
        card.addEventListener('click', (e) => {
            const relatedKey = card.getAttribute('data-related-key') || '';
            trackEvent('hsp_related_click', {
                app_name: 'hsp-test',
                event_category: 'hsp_test',
                related_key: relatedKey
            });
            trackEvent('content_cta_click', {
                event_category: 'engagement',
                page_path: location.pathname,
                target_url: card.href,
                link_id: 'hsp_related_' + relatedKey
            });
            const href = card.getAttribute('href');
            if (href && !href.startsWith('http')) {
                const currentLang = window.i18n?.getCurrentLanguage?.() || 'en';
                const baseHref = card.getAttribute('data-base-href') || href.split('?')[0];
                e.preventDefault();
                location.href = `${baseHref}?lang=${encodeURIComponent(currentLang)}&start=1&source=hsp_related`;
            }
        });
    });

    try {
        await window.i18n.loadTranslations(window.i18n.getCurrentLanguage());
        window.i18n.updateUI();
        updateRelatedLinks(window.i18n.getCurrentLanguage());
        initTheme();
        initLanguageMenu();
    } catch (error) {
        console.warn('i18n init failed:', error);
        initTheme();
        initLanguageMenu();
    } finally {
        const loader = document.getElementById('app-loader');
        if (loader) {
            loader.classList.add('hidden');
            setTimeout(() => loader.remove(), 300);
        }
        const autoStartSurface = getAutoStartSurface();
        if (autoStartSurface && !autoStartConsumed && screens.intro?.classList.contains('active')) {
            autoStartConsumed = true;
            setTimeout(() => startTest(autoStartSurface), 80);
        }
    }
})();
