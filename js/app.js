// HSP Sensory Preferences Check
(async function initApp() {
    const CATEGORIES = ['sound', 'visual', 'touch', 'emotion', 'social'];
    const STORY_CARD_FONT = '"Outfit", "Noto Sans KR", "Noto Sans JP", "Noto Sans SC", "Noto Sans Devanagari", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    const STORY_CARD_I18N = {
        en: { rendering: '\u23F3 Rendering...', shared: '\u2713 Shared!', saved: '\u2713 Saved to Photos!', shareTitle: 'My Sensory Processing Profile', shareText: 'Explore your sensory preferences on DopaBrain: https://dopabrain.com/hsp-test/', subtitle: 'Private Cognitive Reflection \u2022 DOES Framework', domainsHeader: 'SENSORY DOMAINS TOLERANCE', boxTitle: '\u{1F33F} Sensory Processing Insight', boxLine1: 'Sensory sensitivity reflects deep neural processing and subtlety detection.', boxLine2: 'Prioritize quiet decompression zones to preserve autonomic energy.', footerNote: 'Private client-side reflection \u2022 0 tracking of personal answers' },
        ko: { rendering: '\u23F3 생성 중...', shared: '\u2713 공유 완료!', saved: '\u2713 이미지 저장 완료!', shareTitle: '나의 감각 처리 프로필', shareText: 'DopaBrain에서 감각 민감성 프로필을 확인해 보세요: https://dopabrain.com/hsp-test/', subtitle: '로컬 비공개 성찰 \u2022 DOES 감각 모델', domainsHeader: '5대 감각 영역 수용도', boxTitle: '\u{1F33F} 감각 처리 인사이트', boxLine1: '높은 감각 민감성은 세밀한 자극 인식과 깊은 정보 처리를 반영합니다.', boxLine2: '조용한 휴식 공간을 확보해 자율신경 에너지를 보호하세요.', footerNote: '브라우저 로컬 비공개 요약 \u2022 개인 응답 추적 없음' },
        zh: { rendering: '\u23F3 生成中...', shared: '\u2713 已分享!', saved: '\u2713 已保存图片!', shareTitle: '我的高敏感感官档案', shareText: '在 DopaBrain 探索你的感官偏好：https://dopabrain.com/hsp-test/', subtitle: '本地隐私自测 \u2022 DOES 感官框架', domainsHeader: '五大感官维度耐受度', boxTitle: '\u{1F33F} 感官处理洞察', boxLine1: '高度感官敏感反映了更深层的神经加工与细节察觉力。', boxLine2: '为自己保留安静的减压空间，有助于恢复自主神经能量。', footerNote: '纯浏览器本地反思 \u2022 零个人回答追踪' },
        ja: { rendering: '\u23F3 作成中...', shared: '\u2713 共有しました!', saved: '\u2713 画像を保存しました!', shareTitle: '私の感覚処理プロフィール', shareText: 'DopaBrainで感覚特性をチェック: https://dopabrain.com/hsp-test/', subtitle: 'ローカル非公開リフレクション \u2022 DOESモデル', domainsHeader: '5つの感覚ドメイン受容度', boxTitle: '\u{1F33F} 感覚処理インサイト', boxLine1: '感覚の繊細さは深い神経処理と微細な変化への気づきを示します。', boxLine2: '静かな休息スペースを確保し自律神経のエネルギーを守りましょう。', footerNote: 'ブラウザ完結のプライベート集計 \u2022 回答ログ送信なし' },
        es: { rendering: '\u23F3 Generando...', shared: '\u2713 ¡Compartido!', saved: '\u2713 ¡Guardado en fotos!', shareTitle: 'Mi perfil de sensibilidad sensorial', shareText: 'Explora tus preferencias sensoriales en DopaBrain: https://dopabrain.com/hsp-test/', subtitle: 'Reflexión privada \u2022 Modelo DOES', domainsHeader: 'TOLERANCIA POR DOMINIO SENSORIAL', boxTitle: '\u{1F33F} Clave de procesamiento sensorial', boxLine1: 'La alta sensibilidad refleja procesamiento profundo y atención al detalle.', boxLine2: 'Reserva zonas tranquilas para recargar tu energía autonómica.', footerNote: 'Resumen privado en el navegador \u2022 0 rastreo de respuestas' },
        pt: { rendering: '\u23F3 Gerando...', shared: '\u2713 Compartilhado!', saved: '\u2713 Salvo nas fotos!', shareTitle: 'Meu perfil de sensibilidade sensorial', shareText: 'Explore suas preferências sensoriais no DopaBrain: https://dopabrain.com/hsp-test/', subtitle: 'Reflexão privada \u2022 Modelo DOES', domainsHeader: 'TOLERÂNCIA POR DOMÍNIO SENSORIAL', boxTitle: '\u{1F33F} Visão de processamento sensorial', boxLine1: 'A sensibilidade reflete processamento profundo e percepção de sutilezas.', boxLine2: 'Priorize pausas silenciosas para preservar sua energia autonômica.', footerNote: 'Resumo local privado \u2022 0 rastreamento de respostas' },
        de: { rendering: '\u23F3 Wird erstellt...', shared: '\u2713 Geteilt!', saved: '\u2713 Gespeichert!', shareTitle: 'Mein Sensorik-Profil', shareText: 'Entdecke dein Reizprofil auf DopaBrain: https://dopabrain.com/hsp-test/', subtitle: 'Private Selbstreflexion \u2022 DOES-Modell', domainsHeader: 'REIZTOLERANZ NACH BEREICH', boxTitle: '\u{1F33F} Reizverarbeitungshinweis', boxLine1: 'Hohe Sensibilität zeigt tiefe Informationsverarbeitung und Feinwahrnehmung.', boxLine2: 'Plane ruhige Rückzugszonen ein, um autonome Energie zu schonen.', footerNote: 'Lokale Auswertung im Browser \u2022 Kein Antwort-Tracking' },
        fr: { rendering: '\u23F3 Création...', shared: '\u2713 Partagé !', saved: '\u2713 Enregistré !', shareTitle: 'Mon profil sensoriel', shareText: 'Explorez votre profil sensoriel sur DopaBrain : https://dopabrain.com/hsp-test/', subtitle: 'Réflexion privée \u2022 Modèle DOES', domainsHeader: 'TOLÉRANCE DES DOMAINES SENSORIELS', boxTitle: '\u{1F33F} Repère sensoriel', boxLine1: 'La sensibilité sensorielle reflète un traitement fin et profond.', boxLine2: 'Aménagez des pauses calmes pour préserver votre énergie autonome.', footerNote: 'Synthèse locale privée \u2022 Aucun suivi des réponses' },
        ru: { rendering: '\u23F3 Создание...', shared: '\u2713 Поделились!', saved: '\u2713 Сохранено!', shareTitle: 'Мой сенсорный профиль', shareText: 'Изучите свою сенсорную чувствительность на DopaBrain: https://dopabrain.com/hsp-test/', subtitle: 'Личная рефлексия \u2022 Модель DOES', domainsHeader: 'СЕНСОРНАЯ УСТОЙЧИВОСТЬ', boxTitle: '\u{1F33F} Сенсорный инсайт', boxLine1: 'Высокая чувствительность отражает глубокую обработку сигналов и деталей.', boxLine2: 'Выделяйте тихие паузы, чтобы беречь ресурс нервной системы.', footerNote: 'Приватный расчёт в браузере \u2022 Без отслеживания ответов' },
        hi: { rendering: '\u23F3 बन रहा है...', shared: '\u2713 शेयर किया गया!', saved: '\u2713 फ़ोटो में सेव!', shareTitle: 'मेरा सेंसरी प्रोफ़ाइल कार्ड', shareText: 'DopaBrain पर अपनी सेंसरी संवेदनशीलता जानें: https://dopabrain.com/hsp-test/', subtitle: 'निजी संज्ञानात्मक समीक्षा \u2022 DOES मॉडल', domainsHeader: 'सेंसरी डोमेन सहनशीलता', boxTitle: '\u{1F33F} सेंसरी प्रोसेसिंग अंतर्दृष्टि', boxLine1: 'उच्च संवेदनशीलता गहरी प्रोसेसिंग और सूक्ष्म विवरण पहचान को दर्शाती है।', boxLine2: 'अपनी ऊर्जा बचाने के लिए शांत विश्राम समय प्राथमिकता में रखें।', footerNote: 'ब्राउज़र में निजी सारांश \u2022 उत्तरों की कोई ट्रैकिंग नहीं' },
        id: { rendering: '\u23F3 Membuat...', shared: '\u2713 Dibagikan!', saved: '\u2713 Tersimpan!', shareTitle: 'Profil Pemrosesan Sensorik Saya', shareText: 'Jelajahi profil sensorik Anda di DopaBrain: https://dopabrain.com/hsp-test/', subtitle: 'Refleksi Pribadi \u2022 Kerangka DOES', domainsHeader: 'TOLERANSI DOMAIN SENSORIK', boxTitle: '\u{1F33F} Wawasan Pemrosesan Sensorik', boxLine1: 'Kepekaan tinggi mencerminkan pemrosesan mendalam dan kejelian detail.', boxLine2: 'Prioritaskan zona tenang untuk menjaga energi sistem saraf.', footerNote: 'Ringkasan privat di browser \u2022 Tanpa pelacakan jawaban' },
        tr: { rendering: '\u23F3 Hazırlanıyor...', shared: '\u2713 Paylaşıldı!', saved: '\u2713 Kaydedildi!', shareTitle: 'Duyusal İşleme Profilim', shareText: 'DopaBrain üzerinde duyusal profilini keşfet: https://dopabrain.com/hsp-test/', subtitle: 'Özel Bilişsel Yansıma \u2022 DOES Çerçevesi', domainsHeader: 'DUYUSAL ALAN DAYANIKLILIĞI', boxTitle: '\u{1F33F} Duyusal İşleme İçgörüsü', boxLine1: 'Duyusal hassasiyet derin sinirsel işlemeyi ve ince detay farkındalığını yansıtır.', boxLine2: 'Otonom enerjiyi korumak için sessiz dinlenme alanları açın.', footerNote: 'Tarayıcı içi özel özet \u2022 Yanıt takibi yok' }
    };
    function getStoryCopy() {
        const lang = ((typeof i18n !== 'undefined' && i18n.getCurrentLanguage && i18n.getCurrentLanguage()) || document.documentElement.lang || 'en').slice(0, 2).toLowerCase();
        return STORY_CARD_I18N[lang] || STORY_CARD_I18N.en;
    }
    const LEVELS_PER_CAT = 4;
    const RESULT_CONFIG = [
        { min: 0, max: 20, color: '#4a90d9' },
        { min: 21, max: 40, color: '#2ecc71' },
        { min: 41, max: 60, color: '#3498db' },
        { min: 61, max: 80, color: '#9b59b6' },
        { min: 81, max: 100, color: '#e74c3c' }
    ];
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
    let introStickyViewSent = false;
    let introStickyMountTimer = null;
    let introPrimaryObserver = null;
    let autoStartConsumed = false;

    const screens = {
        intro: document.getElementById('screen-intro'),
        test: document.getElementById('screen-test'),
        result: document.getElementById('screen-result')
    };

    const startBtn = document.getElementById('btn-start');
    const introCtaPanel = document.querySelector('.intro-cta-panel');
    const aboutTestSection = document.querySelector('.about-test-section');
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
        if (window.i18n && typeof window.i18n.getSeoHref === 'function') {
            return window.i18n.getSeoHref(window.i18n.getCurrentLanguage());
        }

        const url = new URL(window.location.origin + window.location.pathname);
        const lang = window.i18n ? window.i18n.getCurrentLanguage() : 'en';
        if (lang && lang !== 'ko') url.searchParams.set('lang', lang);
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
        if (name === 'intro') {
            scheduleIntroStickyStart();
        } else {
            removeIntroStickyStart();
        }
    }

    function shouldShowIntroStickyStart() {
        if (getAutoStartSurface()) return false;
        if (!screens.intro?.classList.contains('active')) return false;
        try {
            return window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 720;
        } catch (error) {
            return window.innerWidth < 720;
        }
    }

    function updateIntroStickyLabel() {
        const sticky = document.querySelector('.hsp-intro-sticky-start');
        const label = sticky?.querySelector('.hsp-intro-sticky-label');
        if (label) label.textContent = t('app.start');
    }

    function trackIntroStickyView() {
        if (introStickyViewSent) return;
        introStickyViewSent = true;
        trackEvent('hsp_intro_sticky_view', {
            app_name: 'hsp-test',
            event_category: 'hsp_test',
            cta_surface: 'intro_sticky'
        });
    }

    function removeIntroStickyStart() {
        if (introPrimaryObserver) {
            introPrimaryObserver.disconnect();
            introPrimaryObserver = null;
        }
        if (introStickyMountTimer) {
            clearTimeout(introStickyMountTimer);
            introStickyMountTimer = null;
        }
        document.querySelector('.hsp-intro-sticky-start')?.remove();
        document.body.classList.remove('has-hsp-intro-sticky-start');
    }

    function syncIntroStickyVisibility(button, visible) {
        if (!button) return;
        button.classList.toggle('is-hidden', Boolean(visible));
    }

    function mountIntroStickyStart() {
        if (!shouldShowIntroStickyStart() || document.querySelector('.hsp-intro-sticky-start')) return;
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'hsp-intro-sticky-start';
        button.setAttribute('data-cta-surface', 'intro_sticky');
        button.innerHTML = '<span class="hsp-intro-sticky-label"></span>';
        button.addEventListener('click', () => startTest('intro_sticky'));
        document.body.appendChild(button);
        document.body.classList.add('has-hsp-intro-sticky-start');
        updateIntroStickyLabel();

        const primaryStart = document.getElementById('btn-start');
        if (primaryStart && typeof IntersectionObserver === 'function') {
            const rect = primaryStart.getBoundingClientRect();
            const initiallyVisible = rect.top < window.innerHeight && rect.bottom > 0;
            syncIntroStickyVisibility(button, initiallyVisible);
            introPrimaryObserver = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    syncIntroStickyVisibility(button, entry.isIntersecting);
                });
            }, { threshold: 0.15 });
            introPrimaryObserver.observe(primaryStart);
        } else {
            trackIntroStickyView();
        }
        if (!button.classList.contains('is-hidden')) {
            trackIntroStickyView();
        }
    }

    function scheduleIntroStickyStart() {
        if (introStickyMountTimer) clearTimeout(introStickyMountTimer);
        introStickyMountTimer = setTimeout(() => {
            introStickyMountTimer = null;
            mountIntroStickyStart();
        }, 700);
    }

    function getResultConfig(percent) {
        return RESULT_CONFIG.find((config) => percent >= config.min && percent <= config.max) || RESULT_CONFIG[RESULT_CONFIG.length - 1];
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

    function handleChoice(canHandle) {
        if (isAnimating) return;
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

    function drawRadar() {
        const svg = document.getElementById('radar-chart');
        if (!svg) return;

        const cx = 150;
        const cy = 150;
        const maxR = 110;
        const angleStep = (2 * Math.PI) / CATEGORIES.length;
        const offset = -Math.PI / 2;
        const values = catScores.map((score) => (score / LEVELS_PER_CAT) * 100);

        function getPoint(index, radius) {
            const angle = offset + index * angleStep;
            return {
                x: cx + radius * Math.cos(angle),
                y: cy + radius * Math.sin(angle)
            };
        }

        let html = '';

        for (let ring = 0.25; ring <= 1; ring += 0.25) {
            const points = CATEGORIES.map((_, index) => getPoint(index, maxR * ring));
            html += `<polygon points="${points.map((point) => `${point.x},${point.y}`).join(' ')}" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>`;
        }

        CATEGORIES.forEach((_, index) => {
            const point = getPoint(index, maxR);
            html += `<line x1="${cx}" y1="${cy}" x2="${point.x}" y2="${point.y}" stroke="rgba(255,255,255,0.08)" stroke-width="1"/>`;
        });

        const dataPoints = values.map((value, index) => getPoint(index, maxR * Math.max(value, 5) / 100));
        html += `<polygon points="${dataPoints.map((point) => `${point.x},${point.y}`).join(' ')}" fill="rgba(124,58,237,0.2)" stroke="var(--primary)" stroke-width="2.5" class="radar-data"/>`;

        dataPoints.forEach((point) => {
            html += `<circle cx="${point.x}" cy="${point.y}" r="5" fill="var(--primary)" stroke="var(--bg)" stroke-width="2"/>`;
        });

        CATEGORIES.forEach((category, index) => {
            const point = getPoint(index, maxR + 30);
            const emoji = t(`categories.${category}.emoji`);
            const name = t(`categories.${category}.name`);
            const value = Math.round(values[index]);
            const anchor = point.x < cx - 10 ? 'end' : point.x > cx + 10 ? 'start' : 'middle';
            html += `<text x="${point.x}" y="${point.y - 6}" text-anchor="${anchor}" font-size="12" font-weight="600" dominant-baseline="middle">${emoji}</text>`;
            html += `<text x="${point.x}" y="${point.y + 10}" text-anchor="${anchor}" font-size="10" dominant-baseline="middle">${name} ${value}%</text>`;
        });

        svg.innerHTML = html;
    }

    function showResult(shouldTrack = true) {
        const total = catScores.reduce((sum, score) => sum + score, 0);
        const percent = Math.round((total / (CATEGORIES.length * LEVELS_PER_CAT)) * 100);
        const resultConfig = getResultConfig(percent);

        hasCurrentResult = true;

        const gauge = document.getElementById('result-gauge-fill');
        const gaugeText = document.getElementById('result-percent');
        gauge.style.background = `conic-gradient(${resultConfig.color} 0deg, ${resultConfig.color} 0deg, rgba(255,255,255,0.08) 0deg)`;
        gaugeText.textContent = '0%';

        setTimeout(() => {
            const degrees = (percent / 100) * 360;
            gauge.style.background = `conic-gradient(${resultConfig.color} 0deg, ${resultConfig.color} ${degrees}deg, rgba(255,255,255,0.08) ${degrees}deg)`;
            gaugeText.textContent = `${percent}%`;
        }, 400);

        drawRadar();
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
        try {
            await navigator.clipboard.writeText(shareUrl);
            const original = t('share.copyUrl');
            copyBtn.textContent = t('share.copied');
            setTimeout(() => {
                copyBtn.textContent = original;
            }, 1800);
        } catch (error) {
            window.prompt('Copy this URL', shareUrl);
        }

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

    function generateAndShareCard() {
        const sc = getStoryCopy();
        const btn = storyCardBtn;
        const orig = btn ? btn.textContent : '';
        if (btn) { btn.textContent = sc.rendering; btn.disabled = true; }

        try {
            const canvas = renderStoryCardCanvas();
            if (!canvas) throw new Error('Canvas rendering failed');

            canvas.toBlob(async (blob) => {
                if (!blob) throw new Error('Blob creation failed');
                const file = new File([blob], 'sensory-profile-card.png', { type: 'image/png' });

                if (navigator.canShare && navigator.canShare({ files: [file] })) {
                    try {
                        await navigator.share({
                            files: [file],
                            title: sc.shareTitle,
                            text: sc.shareText
                        });
                        trackEvent('hsp_share_click', {
                            app_name: 'hsp-test',
                            event_category: 'hsp_test',
                            method: 'story_card_native'
                        });
                        if (btn) { btn.textContent = sc.shared; setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 2500); }
                        return;
                    } catch (shareErr) {
                        if (shareErr.name === 'AbortError') {
                            if (btn) { btn.textContent = orig; btn.disabled = false; }
                            return;
                        }
                    }
                }

                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'sensory-profile-card.png';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                setTimeout(() => URL.revokeObjectURL(url), 10000);

                trackEvent('hsp_share_click', {
                    app_name: 'hsp-test',
                    event_category: 'hsp_test',
                    method: 'story_card_download'
                });
                if (btn) { btn.textContent = sc.saved; setTimeout(() => { btn.textContent = orig; btn.disabled = false; }, 2500); }
            }, 'image/png');
        } catch (err) {
            console.warn('Sensory story card failed:', err);
            if (btn) { btn.textContent = orig; btn.disabled = false; }
        }
    }

    function renderStoryCardCanvas() {
        const sc = getStoryCopy();
        const canvas = document.createElement('canvas');
        canvas.width = 1080;
        canvas.height = 1920;
        const ctx = canvas.getContext('2d');
        if (!ctx) return null;

        const total = catScores.reduce((sum, score) => sum + score, 0);
        const percent = Math.round((total / (CATEGORIES.length * LEVELS_PER_CAT)) * 100);
        const resultConfig = getResultConfig(percent);
        const themeColor = resultConfig.color || '#a855f7';

        // Background
        const bgGrad = ctx.createLinearGradient(0, 0, 1080, 1920);
        bgGrad.addColorStop(0, '#0a0618');
        bgGrad.addColorStop(0.4, '#170b33');
        bgGrad.addColorStop(1, '#0b0717');
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, 1080, 1920);

        // Glowing orb
        const glow = ctx.createRadialGradient(540, 560, 50, 540, 560, 460);
        glow.addColorStop(0, themeColor + '55');
        glow.addColorStop(0.6, themeColor + '15');
        glow.addColorStop(1, 'transparent');
        ctx.fillStyle = glow;
        ctx.fillRect(60, 120, 960, 900);

        // Inner frame
        ctx.save();
        ctx.strokeStyle = 'rgba(168, 85, 247, 0.22)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        drawRoundRect(ctx, 60, 60, 960, 1800, 40);
        ctx.stroke();
        ctx.restore();

        // Top Brand Header
        ctx.textAlign = 'center';
        ctx.fillStyle = '#c084fc';
        ctx.font = '800 24px ' + STORY_CARD_FONT;
        ctx.letterSpacing = '6px';
        ctx.fillText('D O P A B R A I N', 540, 140);
        ctx.letterSpacing = '0px';

        ctx.fillStyle = '#ffffff';
        ctx.font = '900 46px ' + STORY_CARD_FONT;
        ctx.fillText(t('result.profileTitle') || 'Sensory Processing Profile', 540, 210);

        ctx.fillStyle = '#94a3b8';
        ctx.font = '500 24px ' + STORY_CARD_FONT;
        ctx.fillText(sc.subtitle, 540, 255);

        // Central Meter Ring
        const cx = 540;
        const cy = 560;
        const radius = 175;

        // Outer ring track
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 26;
        ctx.stroke();

        // Progress arc
        const startAngle = -Math.PI / 2;
        const endAngle = startAngle + (Math.PI * 2 * (percent / 100));
        ctx.beginPath();
        ctx.arc(cx, cy, radius, startAngle, endAngle);
        ctx.strokeStyle = themeColor;
        ctx.lineWidth = 26;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Center Percent Text
        ctx.fillStyle = '#ffffff';
        ctx.font = '900 86px ' + STORY_CARD_FONT;
        ctx.fillText(percent + '%', cx, cy + 18);

        ctx.fillStyle = '#c084fc';
        ctx.font = '700 24px ' + STORY_CARD_FONT;
        ctx.fillText(t('result.overallLevel') || 'Scenes not continued', cx, cy + 62);

        // Section Title: Category Breakdown
        ctx.textAlign = 'left';
        ctx.fillStyle = '#e2e8f0';
        ctx.font = '800 28px ' + STORY_CARD_FONT;
        ctx.fillText(sc.domainsHeader, 130, 850);

        // Categories list
        CATEGORIES.forEach((cat, idx) => {
            const y = 920 + idx * 110;
            const score = catScores[idx] || 0;
            const catPercent = Math.round((score / LEVELS_PER_CAT) * 100);
            const emoji = t(`categories.${cat}.emoji`) || '';
            const name = t(`categories.${cat}.name`) || cat;

            // Emoji & Name
            ctx.fillStyle = '#ffffff';
            ctx.font = '700 28px ' + STORY_CARD_FONT;
            ctx.fillText(`${emoji}  ${name}`, 130, y);

            // Percent Text
            ctx.textAlign = 'right';
            ctx.fillStyle = '#cbd5e1';
            ctx.font = '700 26px ' + STORY_CARD_FONT;
            ctx.fillText(`${catPercent}%`, 950, y);
            ctx.textAlign = 'left';

            // Bar background
            ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
            ctx.beginPath();
            drawRoundRect(ctx, 130, y + 16, 820, 18, 9);
            ctx.fill();

            // Bar fill
            if (catPercent > 0) {
                const fillGrad = ctx.createLinearGradient(130, 0, 950, 0);
                fillGrad.addColorStop(0, '#7c3aed');
                fillGrad.addColorStop(1, '#c084fc');
                ctx.fillStyle = fillGrad;
                ctx.beginPath();
                drawRoundRect(ctx, 130, y + 16, Math.max(20, (catPercent / 100) * 820), 18, 9);
                ctx.fill();
            }
        });

        // Sensory Regulation Box
        ctx.save();
        ctx.fillStyle = 'rgba(23, 11, 51, 0.85)';
        ctx.strokeStyle = 'rgba(168, 85, 247, 0.3)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        drawRoundRect(ctx, 130, 1490, 820, 200, 24);
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#e9d5ff';
        ctx.font = '800 26px ' + STORY_CARD_FONT;
        ctx.fillText(sc.boxTitle, 160, 1545);

        ctx.fillStyle = '#cbd5e1';
        ctx.font = '500 22px ' + STORY_CARD_FONT;
        ctx.fillText(sc.boxLine1, 160, 1595);
        ctx.fillText(sc.boxLine2, 160, 1635);
        ctx.restore();

        // Footer Brand & Privacy
        ctx.textAlign = 'center';
        ctx.fillStyle = '#a855f7';
        ctx.font = '800 28px ' + STORY_CARD_FONT;
        ctx.fillText('dopabrain.com/hsp-test', 540, 1755);

        ctx.fillStyle = '#64748b';
        ctx.font = '500 21px ' + STORY_CARD_FONT;
        ctx.fillText(sc.footerNote, 540, 1795);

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
                } else {
                    updateIntroStickyLabel();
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
            sensitive: '059323524X'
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
        } else {
            scheduleIntroStickyStart();
        }
    }
})();
