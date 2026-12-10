const ALL_DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
const DIET_ORDER = [
    'Veg Only',
    'No Preference',
    'Light & Fresh',
    'High Protein',
];
const TRACKING_META = {
    0: {
        badge: 'Confirmed',
        kicker: 'Estimated Arrival',
        eta: '30–35 mins',
        progress: '20%',
        banner: 'Order confirmed • Kitchen is reviewing your preferences',
    },
    1: {
        badge: 'In Kitchen',
        kicker: 'Estimated Arrival',
        eta: '25–32 mins',
        progress: '45%',
        banner: 'Live map tracking unlocks once out for delivery',
    },
    2: {
        badge: 'On The Way',
        kicker: 'Arriving In',
        eta: '12–15 mins',
        progress: '78%',
        banner: 'Rider Arjun is 1.4 km away • Live GPS active',
    },
    3: {
        badge: 'Completed',
        kicker: 'Status',
        eta: 'Delivered!',
        progress: '100%',
        banner: 'Delivered at 10:18 AM • Enjoy your healthy lunch!',
    },
};
function getEl(id) {
    const el = document.getElementById(id);
    if (!el) {
        throw new Error(`Missing required element #${id}`);
    }
    return el;
}
function setText(id, value) {
    getEl(id).textContent = value;
}
function initLunchComposer() {
    const state = {
        currentNav: 'onboarding',
        days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
        time: '12:30 – 1:15 PM',
        diet: ['Veg Only', 'High Protein'],
        budgetLabel: 'Up to ₹250 / meal',
        basePrice: 249,
        paymentPlan: 'pay-per-order',
        trackingStage: 1,
    };
    const workspace = getEl('workspace');
    const statusBar = getEl('statusBar');
    const homeIndicator = getEl('homeIndicator');
    const homeIndicatorWrap = getEl('homeIndicatorWrap');
    const phoneToast = getEl('phoneToast');
    const navItems = document.querySelectorAll('#screenNav .nav-item');
    const screens = document.querySelectorAll('.screen');
    let toastTimer;
    function showToast(message) {
        phoneToast.textContent = message;
        phoneToast.classList.add('show');
        if (toastTimer !== undefined) {
            window.clearTimeout(toastTimer);
        }
        toastTimer = window.setTimeout(() => {
            phoneToast.classList.remove('show');
        }, 2200);
    }
    function formatDaysRange(days) {
        if (days.length === 5)
            return 'Mon – Fri';
        if (days.length === 0)
            return 'None';
        return days.join(', ');
    }
    function updateHomeFromState() {
        const startTime = state.time.split('–')[0]?.trim() ?? '12:30';
        const firstDay = state.days[0] ?? 'Tue';
        const nextDay = state.days.includes('Tue') ? 'Tue' : firstDay;
        const isVegOnly = state.diet.includes('Veg Only');
        const nextTimeEl = document.querySelector('.next-time');
        const nextDishEl = document.querySelector('.next-dish-line');
        const mealCards = document.querySelectorAll('#screen-home .meal-card');
        if (nextTimeEl) {
            nextTimeEl.textContent = `${nextDay}, ${startTime} PM`;
        }
        if (nextDishEl) {
            nextDishEl.textContent = isVegOnly
                ? 'Mediterranean Paneer Bowl • GreenCraft Kitchen'
                : 'Protein Power Bowl • FitBites Kitchen';
        }
        if (mealCards.length === 2) {
            const firstCard = mealCards[0];
            const secondCard = mealCards[1];
            const parent = firstCard?.parentElement;
            if (!firstCard || !secondCard || !parent)
                return;
            const firstTitle = firstCard.querySelector('.meal-name')?.textContent ?? '';
            const powerCard = firstTitle.includes('Protein') ? firstCard : secondCard;
            const vegCard = powerCard === firstCard ? secondCard : firstCard;
            const vegBadge = vegCard.querySelector('.badge-slot, .badge-promoted');
            const powerBadge = powerCard.querySelector('.badge-slot, .badge-promoted');
            if (isVegOnly) {
                parent.insertBefore(vegCard, powerCard);
                if (vegBadge) {
                    vegBadge.className = 'badge-slot tabular';
                    vegBadge.textContent = `${nextDay} • ${startTime} PM`;
                }
                if (powerBadge) {
                    powerBadge.className = 'badge-promoted';
                    powerBadge.textContent = 'High Protein Option';
                }
            }
            else {
                parent.insertBefore(powerCard, vegCard);
                if (powerBadge) {
                    powerBadge.className = 'badge-slot tabular';
                    powerBadge.textContent = `${nextDay} • ${startTime} PM`;
                }
                if (vegBadge) {
                    vegBadge.className = 'badge-promoted';
                    vegBadge.textContent = 'Promoted • Wed Slot';
                }
            }
        }
    }
    function updateCheckoutSummary() {
        const count = Math.max(1, state.days.length);
        const regularUnit = state.basePrice;
        const lunchPassUnit = Math.floor(regularUnit * 0.85);
        const isLunchPass = state.paymentPlan === 'lunchpass';
        const activeUnit = isLunchPass ? lunchPassUnit : regularUnit;
        const total = count * activeUnit;
        const savings = count * (regularUnit - lunchPassUnit);
        const payCardPerOrder = getEl('payCardPerOrder');
        const payCardLunchPass = getEl('payCardLunchPass');
        const perOrderPriceEl = payCardPerOrder.querySelector('.pay-price');
        const perOrderCheckEl = payCardPerOrder.querySelector('.pay-check');
        const lunchPassPriceEl = payCardLunchPass.querySelector('.pay-price');
        const lunchPassStrikeEl = payCardLunchPass.querySelector('.pay-strike');
        const lunchPassCheckEl = payCardLunchPass.querySelector('.pay-check');
        if (perOrderPriceEl)
            perOrderPriceEl.textContent = `₹${regularUnit}`;
        if (lunchPassPriceEl)
            lunchPassPriceEl.textContent = `₹${lunchPassUnit}`;
        if (lunchPassStrikeEl)
            lunchPassStrikeEl.textContent = `₹${regularUnit}`;
        payCardPerOrder.classList.toggle('selected', !isLunchPass);
        if (perOrderCheckEl)
            perOrderCheckEl.textContent = !isLunchPass ? '✓' : '';
        payCardLunchPass.classList.toggle('selected', isLunchPass);
        if (lunchPassCheckEl)
            lunchPassCheckEl.textContent = isLunchPass ? '✓' : '';
        setText('summaryLunches', `${count} ${count === 1 ? 'lunch' : 'lunches'}`);
        setText('summaryUnitPrice', `₹${activeUnit}`);
        setText('summaryTime', state.time);
        setText('summaryDays', formatDaysRange(state.days));
        const savingsRow = getEl('summarySavingsRow');
        savingsRow.style.display = isLunchPass ? 'flex' : 'none';
        setText('summarySavings', `-₹${savings.toLocaleString('en-IN')}`);
        setText('summaryBillingNote', isLunchPass
            ? 'Charged weekly, renews automatically'
            : 'Charged per meal after kitchen confirmation');
        const formattedTotal = `₹${total.toLocaleString('en-IN')}`;
        setText('summaryTotal', formattedTotal);
        setText('ctaTotal', formattedTotal);
    }
    function updateBindings() {
        const daysText = state.days.length ? state.days.join(', ') : 'Select at least 1 day';
        const countText = `${state.days.length} ${state.days.length === 1 ? 'day' : 'days'}/week`;
        const dietText = state.diet.length ? state.diet.join(', ') : 'No Preference';
        document.querySelectorAll('[data-bind="days"]').forEach((el) => {
            el.textContent = daysText;
            el.classList.toggle('empty', state.days.length === 0);
        });
        document.querySelectorAll('[data-bind="daysCount"]').forEach((el) => {
            el.textContent = countText;
        });
        document.querySelectorAll('[data-bind="time"]').forEach((el) => {
            el.textContent = state.time;
        });
        document.querySelectorAll('[data-bind="diet"]').forEach((el) => {
            el.textContent = dietText;
        });
        document.querySelectorAll('[data-bind="budget"]').forEach((el) => {
            el.textContent = state.budgetLabel;
        });
        const step1Continue = getEl('step1Continue');
        step1Continue.disabled = state.days.length === 0;
        const presetAll = getEl('presetAllDays');
        const presetMwf = getEl('presetMwf');
        presetAll.classList.toggle('active', state.days.length === 5);
        presetMwf.classList.toggle('active', state.days.length === 3 &&
            state.days.includes('Mon') &&
            state.days.includes('Wed') &&
            state.days.includes('Fri'));
        updateHomeFromState();
        updateCheckoutSummary();
    }
    function navigateTo(targetKey) {
        state.currentNav = targetKey;
        let screenId = `screen-${targetKey}`;
        if (targetKey === 'pay-per-order') {
            screenId = 'screen-payment';
            state.paymentPlan = 'pay-per-order';
            updateCheckoutSummary();
        }
        else if (targetKey === 'pay-lunchpass') {
            screenId = 'screen-payment';
            state.paymentPlan = 'lunchpass';
            updateCheckoutSummary();
        }
        screens.forEach((sc) => {
            const isActive = sc.id === screenId;
            sc.classList.toggle('active', isActive);
            if (isActive) {
                const scroller = sc.querySelector('.screen-scroll');
                if (scroller)
                    scroller.scrollTop = 0;
            }
        });
        const isRedHero = targetKey === 'onboarding';
        statusBar.classList.toggle('on-red', isRedHero);
        homeIndicator.classList.toggle('on-red', isRedHero);
        homeIndicatorWrap.style.background = isRedHero ? '#BC1826' : '#FFFFFF';
        navItems.forEach((item) => {
            item.classList.toggle('active', item.dataset.target === targetKey);
        });
    }
    function updateTrackingStage(stage) {
        state.trackingStage = stage;
        const meta = TRACKING_META[stage];
        setText('trackingLiveBadge', meta.badge);
        setText('etaKicker', meta.kicker);
        setText('etaValue', meta.eta);
        getEl('etaProgressFill').style.width = meta.progress;
        const banner = getEl('trackingBannerText');
        if (banner.lastChild) {
            banner.lastChild.textContent = ` ${meta.banner}`;
        }
        document.querySelectorAll('#timelineList .timeline-step').forEach((stepEl) => {
            const s = Number(stepEl.dataset.stage);
            stepEl.classList.remove('done', 'current', 'upcoming');
            if (s < stage) {
                stepEl.classList.add('done');
            }
            else if (s === stage) {
                stepEl.classList.add(stage === 3 ? 'done' : 'current');
            }
            else {
                stepEl.classList.add('upcoming');
            }
        });
    }
    // Phone internal navigation
    document.querySelectorAll('[data-go]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.go;
            if (target)
                navigateTo(target);
        });
    });
    // Left panel screen switcher
    navItems.forEach((item) => {
        item.addEventListener('click', () => {
            const target = item.dataset.target;
            if (target)
                navigateTo(target);
        });
    });
    const phoneScaleBox = getEl('phoneScaleBox');
    const phoneBezel = document.querySelector('.phone-bezel');
    const isEmbed = new URLSearchParams(window.location.search).get('embed') === '1';
    function fitPhoneToViewport() {
        if (isEmbed || !phoneBezel)
            return;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const isNarrow = vw <= 820 || workspace.classList.contains('phone-only');
        const availH = Math.max(360, vh - 28);
        const availW = isNarrow ? Math.max(260, vw - 24) : Math.max(260, vw - 444);
        const scale = Math.min(availH / 860, availW / 406, 1.04);
        phoneScaleBox.style.width = `${Math.round(406 * scale)}px`;
        phoneScaleBox.style.height = `${Math.round(860 * scale)}px`;
        phoneBezel.style.transform = `scale(${scale})`;
    }
    // Phone-only mode toggle
    getEl('phoneOnlyBtn').addEventListener('click', () => {
        workspace.classList.add('phone-only');
        fitPhoneToViewport();
    });
    getEl('restorePanelsBtn').addEventListener('click', () => {
        workspace.classList.remove('phone-only');
        fitPhoneToViewport();
    });
    // Step 1: Weekday selection
    const dayPills = document.querySelectorAll('#weekdayRow .day-pill');
    function syncDayPills() {
        dayPills.forEach((pill) => {
            const day = pill.dataset.day;
            if (day) {
                pill.classList.toggle('selected', state.days.includes(day));
            }
        });
        updateBindings();
    }
    dayPills.forEach((pill) => {
        pill.addEventListener('click', () => {
            const day = pill.dataset.day;
            if (!day)
                return;
            if (state.days.includes(day)) {
                state.days = state.days.filter((d) => d !== day);
            }
            else {
                state.days = ALL_DAYS.filter((d) => d === day || state.days.includes(d));
            }
            syncDayPills();
        });
    });
    getEl('presetAllDays').addEventListener('click', () => {
        state.days = [...ALL_DAYS];
        syncDayPills();
    });
    getEl('presetMwf').addEventListener('click', () => {
        state.days = ['Mon', 'Wed', 'Fri'];
        syncDayPills();
    });
    // Step 2: Delivery Time radio cards
    const timeCards = document.querySelectorAll('#timeOptions .radio-card');
    timeCards.forEach((card) => {
        card.addEventListener('click', () => {
            timeCards.forEach((c) => c.classList.remove('selected'));
            card.classList.add('selected');
            if (card.dataset.time) {
                state.time = card.dataset.time;
                updateBindings();
            }
        });
    });
    // Step 3: Dietary Preferences with mutual exclusion
    const dietCards = document.querySelectorAll('#dietGrid .diet-card');
    function syncDietCards() {
        dietCards.forEach((card) => {
            const dietOpt = card.dataset.diet;
            if (!dietOpt)
                return;
            const selected = state.diet.includes(dietOpt);
            card.classList.toggle('selected', selected);
            const checkEl = card.querySelector('.diet-check');
            if (checkEl)
                checkEl.textContent = selected ? '✓' : '';
        });
        updateBindings();
    }
    dietCards.forEach((card) => {
        card.addEventListener('click', () => {
            const choice = card.dataset.diet;
            if (!choice)
                return;
            if (choice === 'No Preference') {
                state.diet = ['No Preference'];
            }
            else {
                let next = state.diet.filter((item) => item !== 'No Preference');
                if (next.includes(choice)) {
                    next = next.filter((item) => item !== choice);
                }
                else {
                    next.push(choice);
                }
                if (next.length === 0) {
                    next = ['No Preference'];
                }
                state.diet = DIET_ORDER.filter((item) => next.includes(item));
            }
            syncDietCards();
        });
    });
    // Step 4: Budget Range radio cards
    const budgetCards = document.querySelectorAll('#budgetOptions .radio-card');
    budgetCards.forEach((card) => {
        card.addEventListener('click', () => {
            budgetCards.forEach((c) => c.classList.remove('selected'));
            card.classList.add('selected');
            if (card.dataset.budget && card.dataset.price) {
                state.budgetLabel = card.dataset.budget;
                state.basePrice = Number(card.dataset.price);
                updateBindings();
            }
        });
    });
    // Home: Bookmark toggles & actions
    document.querySelectorAll('[data-bookmark]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const saved = btn.classList.toggle('saved');
            const svg = btn.querySelector('svg');
            if (svg) {
                svg.setAttribute('fill', saved ? 'currentColor' : 'none');
            }
            showToast(saved ? 'Saved to favorite lunches' : 'Removed from favorites');
        });
    });
    getEl('teamOrdersBtn').addEventListener('click', () => {
        showToast('Team Orders: Invite colleagues to sync slots');
    });
    getEl('profileBtn').addEventListener('click', () => {
        showToast('Signed in • Weekday LunchPass Member');
    });
    // Checkout: Payment Method toggle
    document.querySelectorAll('#payStack .pay-card').forEach((card) => {
        card.addEventListener('click', () => {
            const plan = card.dataset.plan;
            if (!plan)
                return;
            state.paymentPlan = plan;
            updateCheckoutSummary();
            const targetNav = plan === 'lunchpass' ? 'pay-lunchpass' : 'pay-per-order';
            state.currentNav = targetNav;
            navItems.forEach((item) => {
                item.classList.toggle('active', item.dataset.target === targetNav);
            });
        });
    });
    // Order Tracking: Stage simulation
    getEl('simulateStepBtn').addEventListener('click', () => {
        const next = ((state.trackingStage + 1) % 4);
        updateTrackingStage(next);
        showToast(`Order stage: ${TRACKING_META[next].badge}`);
    });
    // Initialize (honor optional ?screen=<target> query parameter from User Flow)
    const validTargets = [
        'onboarding',
        'step1',
        'step2',
        'step3',
        'step4',
        'home',
        'pay-per-order',
        'pay-lunchpass',
        'tracking',
    ];
    const params = new URLSearchParams(window.location.search);
    if (params.get('embed') === '1') {
        document.body.classList.add('embed-mode');
    }
    if (params.get('diet') === 'balanced') {
        state.diet = ['High Protein'];
    }
    const requestedScreen = params.get('screen');
    const initialScreen = requestedScreen && validTargets.includes(requestedScreen) ? requestedScreen : 'onboarding';
    window.addEventListener('resize', fitPhoneToViewport);
    fitPhoneToViewport();
    updateBindings();
    updateTrackingStage(1);
    navigateTo(initialScreen);
}
initLunchComposer();
export {};
