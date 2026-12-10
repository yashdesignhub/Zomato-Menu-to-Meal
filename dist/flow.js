const FLOW_NODES = {
    'app-open': {
        id: 'app-open',
        title: 'App Open',
        kind: 'process',
        phase: 'Entry',
        description: 'User launches Zomato and enters the Weekday Menu-to-Meal onboarding or home experience.',
        prototypeTarget: 'onboarding',
        prototypeLabel: 'Open Onboarding Screen',
        nextChoices: [{ label: 'Continue to Set Preferences', tone: 'neutral', nextId: 'set-preferences' }],
    },
    'set-preferences': {
        id: 'set-preferences',
        title: 'Set Preferences',
        kind: 'process',
        phase: 'Onboarding Setup',
        description: 'Starts the Quick Setup wizard to configure weekly schedule days, cuisine preferences, budget, and delivery window.',
        prototypeTarget: 'step1',
        prototypeLabel: 'Open Setup Step 1 (Weekdays)',
        nextChoices: [{ label: 'Select Cuisine & Dietary Preferences', tone: 'neutral', nextId: 'select-cuisine' }],
    },
    'select-cuisine': {
        id: 'select-cuisine',
        title: 'Select Cuisine & Dietary Preferences',
        kind: 'process',
        phase: 'Onboarding Setup',
        description: 'User picks dietary goals (Veg Only, Light & Fresh, High Protein, or No Preference) to filter curated weekday menus.',
        prototypeTarget: 'step3',
        prototypeLabel: 'Open Setup Step 3 (Dietary)',
        nextChoices: [{ label: 'Choose Budget & Delivery Time', tone: 'neutral', nextId: 'choose-budget-time' }],
    },
    'choose-budget-time': {
        id: 'choose-budget-time',
        title: 'Choose Budget & Delivery Time',
        kind: 'process',
        phase: 'Onboarding Setup',
        description: 'User locks in their preferred lunch delivery window (e.g. 12:30 – 1:15 PM) and per-meal price cap (₹150 / ₹250 / ₹300).',
        prototypeTarget: 'step4',
        prototypeLabel: 'Open Setup Step 4 (Budget)',
        nextChoices: [{ label: 'Check Preferences Saved?', tone: 'neutral', nextId: 'preferences-saved' }],
    },
    'preferences-saved': {
        id: 'preferences-saved',
        title: 'Preferences Saved?',
        kind: 'decision',
        phase: 'Validation Gate',
        description: 'Decision check verifying whether the user completed and saved all required schedule, dietary, time, and budget preferences.',
        nextChoices: [
            { label: 'Yes — Proceed to Confirm Order', tone: 'yes', nextId: 'confirm-order' },
            { label: 'No — Loop back to Set Preferences', tone: 'no', nextId: 'set-preferences' },
        ],
    },
    'confirm-order': {
        id: 'confirm-order',
        title: 'Confirm Order',
        kind: 'process',
        phase: 'Checkout',
        description: 'User reviews their weekly lunch plan on This Week’s Lunches and selects Pay-per-order or LunchPass Subscription to lock the order.',
        prototypeTarget: 'pay-lunchpass',
        prototypeLabel: 'Open Checkout (LunchPass)',
        nextChoices: [{ label: 'Complete Order Confirmation', tone: 'neutral', nextId: 'order-confirmation' }],
    },
    'order-confirmation': {
        id: 'order-confirmation',
        title: 'Order Confirmation',
        kind: 'process',
        phase: 'Fulfillment',
        description: 'Order is confirmed with ETA, On-Time Confidence, and live 4-stage kitchen/delivery tracking.',
        prototypeTarget: 'tracking',
        prototypeLabel: 'Open Order Tracking Screen',
        nextChoices: [{ label: 'Trigger Daily Lunch Reminder', tone: 'neutral', nextId: 'daily-reminder' }],
    },
    'daily-reminder': {
        id: 'daily-reminder',
        title: 'Engagement Trigger: Daily Lunch Reminder',
        kind: 'trigger',
        phase: 'Retention Loop',
        description: 'Proactive daily pre-lunch nudge reminding the user of today’s scheduled slot before kitchen cutoff.',
        prototypeTarget: 'home',
        prototypeLabel: 'Open This Week’s Lunches',
        nextChoices: [{ label: 'Show Quick Reorder Option', tone: 'neutral', nextId: 'quick-reorder' }],
    },
    'quick-reorder': {
        id: 'quick-reorder',
        title: 'Quick Reorder Option',
        kind: 'process',
        phase: 'Retention Loop',
        description: '1-Tap Order lets the user reorder or confirm upcoming scheduled meals in a single tap without re-entering preferences.',
        prototypeTarget: 'home',
        prototypeLabel: 'Open 1-Tap Order Dashboard',
        nextChoices: [{ label: 'Proceed to Repeat Order', tone: 'neutral', nextId: 'repeat-order' }],
    },
    'repeat-order': {
        id: 'repeat-order',
        title: 'Repeat Order',
        kind: 'process',
        phase: 'Retention Loop',
        description: 'User repeats their curated lunch plan — either cycling directly back into Order Confirmation or evaluating satisfaction.',
        prototypeTarget: 'pay-per-order',
        prototypeLabel: 'Open Pay-per-order Checkout',
        nextChoices: [
            { label: 'Evaluate: Satisfied with Order?', tone: 'neutral', nextId: 'satisfied' },
            { label: 'Loop: Back to Order Confirmation', tone: 'loop', nextId: 'order-confirmation' },
        ],
    },
    satisfied: {
        id: 'satisfied',
        title: 'Satisfied with Order?',
        kind: 'decision',
        phase: 'Feedback & Growth',
        description: 'Post-delivery satisfaction branch separating recovery feedback loops from habit-formation and exclusive rewards.',
        nextChoices: [
            { label: 'Yes — Order Frequency Doubled', tone: 'yes', nextId: 'frequency-doubled' },
            { label: 'No — Provide Feedback', tone: 'no', nextId: 'provide-feedback' },
        ],
    },
    'provide-feedback': {
        id: 'provide-feedback',
        title: 'Provide Feedback',
        kind: 'process',
        phase: 'Recovery Path',
        description: 'Dissatisfied user shares meal, timing, or dietary feedback so Menu-to-Meal can refine future matches.',
        nextChoices: [{ label: 'Trigger System Response', tone: 'neutral', nextId: 'system-address-feedback' }],
    },
    'system-address-feedback': {
        id: 'system-address-feedback',
        title: 'System Response: Addressing Feedback',
        kind: 'system',
        phase: 'Recovery Path',
        description: 'System acknowledges the issue and routes the user back to Set Preferences to adjust kitchens, slots, or budget.',
        nextChoices: [{ label: 'Loop back to Set Preferences', tone: 'loop', nextId: 'set-preferences' }],
    },
    'frequency-doubled': {
        id: 'frequency-doubled',
        title: 'Order Frequency Doubled',
        kind: 'process',
        phase: 'Habit Formation',
        description: 'Satisfied users convert into recurring LunchPass weekday subscribers, doubling weekly order cadence.',
        prototypeTarget: 'pay-lunchpass',
        prototypeLabel: 'View LunchPass Subscription',
        nextChoices: [{ label: 'Encourage Habit Formation', tone: 'neutral', nextId: 'system-habit' }],
    },
    'system-habit': {
        id: 'system-habit',
        title: 'System Response: Encouraging Habit Formation',
        kind: 'system',
        phase: 'Habit Formation',
        description: 'System reinforces consistent weekday ordering streaks with reliability highlights and prioritized slots.',
        nextChoices: [{ label: 'Unlock Exclusive Offers', tone: 'neutral', nextId: 'exclusive-offers' }],
    },
    'exclusive-offers': {
        id: 'exclusive-offers',
        title: 'Engagement Trigger: Exclusive Offers',
        kind: 'trigger',
        phase: 'Loyalty Loop',
        description: 'Surfaces member-only LunchPass discounts and curated offers, inviting the user back to refine or expand Set Preferences.',
        prototypeTarget: 'home',
        prototypeLabel: 'Open Offers on Home',
        nextChoices: [{ label: 'Loop back to Set Preferences', tone: 'loop', nextId: 'set-preferences' }],
    },
};
function getEl(id) {
    const el = document.getElementById(id);
    if (!el) {
        throw new Error(`Missing required element #${id}`);
    }
    return el;
}
function initUserFlow() {
    if (new URLSearchParams(window.location.search).get('embed') === '1') {
        document.body.classList.add('embed-mode');
    }
    const workspace = getEl('flowWorkspace');
    const toggleLayoutBtn = getEl('toggleFlowLayoutBtn');
    const resetBtn = getEl('resetFlowBtn');
    const phaseEl = getEl('insPhase');
    const titleEl = getEl('insTitle');
    const descEl = getEl('insDesc');
    const protoLinkEl = getEl('insProtoLink');
    const choicesEl = getEl('insChoices');
    const trailEl = getEl('insTrail');
    const svgNodes = document.querySelectorAll('.flow-node');
    let activeId = 'app-open';
    let history = ['app-open'];
    function renderNode(nodeId, appendHistory) {
        activeId = nodeId;
        if (appendHistory && history[history.length - 1] !== nodeId) {
            history = [...history.slice(-7), nodeId];
        }
        const meta = FLOW_NODES[nodeId];
        phaseEl.textContent = meta.phase;
        titleEl.textContent = meta.title;
        descEl.textContent = meta.description;
        if (meta.prototypeTarget && meta.prototypeLabel) {
            protoLinkEl.style.display = 'inline-flex';
            protoLinkEl.href = `prototype.html?screen=${meta.prototypeTarget}&v=17`;
            protoLinkEl.textContent = `${meta.prototypeLabel} →`;
        }
        else {
            protoLinkEl.style.display = 'none';
        }
        choicesEl.innerHTML = '';
        meta.nextChoices.forEach((choice) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `choice-btn ${choice.tone}`;
            const labelSpan = document.createElement('span');
            labelSpan.textContent = choice.label;
            const arrowSpan = document.createElement('span');
            arrowSpan.textContent = '→';
            btn.append(labelSpan, arrowSpan);
            btn.addEventListener('click', () => {
                renderNode(choice.nextId, true);
            });
            choicesEl.appendChild(btn);
        });
        trailEl.innerHTML = '';
        history.forEach((id, idx) => {
            const pill = document.createElement('span');
            pill.className = `trail-pill${idx === history.length - 1 && id === activeId ? ' current' : ''}`;
            pill.textContent = FLOW_NODES[id].title;
            trailEl.appendChild(pill);
        });
        svgNodes.forEach((nodeEl) => {
            nodeEl.classList.toggle('active', nodeEl.dataset.node === nodeId);
        });
    }
    svgNodes.forEach((nodeEl) => {
        nodeEl.addEventListener('click', () => {
            const id = nodeEl.dataset.node;
            if (id)
                renderNode(id, true);
        });
    });
    resetBtn.addEventListener('click', () => {
        history = ['app-open'];
        renderNode('app-open', false);
    });
    toggleLayoutBtn.addEventListener('click', () => {
        const chartOnly = workspace.classList.toggle('chart-only');
        toggleLayoutBtn.classList.toggle('active', chartOnly);
        toggleLayoutBtn.textContent = chartOnly ? 'Show Walkthrough Panel' : 'Chart Only';
    });
    renderNode('app-open', false);
}
initUserFlow();
export {};
