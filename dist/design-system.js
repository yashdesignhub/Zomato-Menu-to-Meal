function getEl(id) {
    const el = document.getElementById(id);
    if (!el) {
        throw new Error(`Missing required element #${id}`);
    }
    return el;
}
function initDesignSystem() {
    if (new URLSearchParams(window.location.search).get('embed') === '1') {
        document.body.classList.add('embed-mode');
    }
    const toast = getEl('dsToast');
    let toastTimer;
    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        if (toastTimer !== undefined) {
            window.clearTimeout(toastTimer);
        }
        toastTimer = window.setTimeout(() => {
            toast.classList.remove('show');
        }, 2000);
    }
    // Click-to-copy color tokens & class pills
    document.querySelectorAll('[data-copy]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const value = btn.dataset.copy ?? '';
            if (!value)
                return;
            if (navigator.clipboard && navigator.clipboard.writeText) {
                void navigator.clipboard.writeText(value).catch(() => undefined);
            }
            showToast(`Copied ${value}`);
        });
    });
    // Interactive Bookmark demo
    document.querySelectorAll('[data-ds-bookmark]').forEach((btn) => {
        btn.addEventListener('click', () => {
            const saved = btn.classList.toggle('saved');
            const svg = btn.querySelector('svg');
            if (svg)
                svg.setAttribute('fill', saved ? 'currentColor' : 'none');
            showToast(saved ? 'Bookmark: saved state' : 'Bookmark: default state');
        });
    });
    // Interactive Weekday Pills demo
    const dsDays = new Set(['Mon', 'Tue', 'Wed', 'Thu', 'Fri']);
    document.querySelectorAll('#dsWeekdayRow .day-pill').forEach((pill) => {
        pill.addEventListener('click', () => {
            const day = pill.dataset.day;
            if (!day)
                return;
            if (dsDays.has(day)) {
                dsDays.delete(day);
            }
            else {
                dsDays.add(day);
            }
            pill.classList.toggle('selected', dsDays.has(day));
        });
    });
    // Interactive Radio Cards demo
    const dsRadioCards = document.querySelectorAll('#dsRadioDemo .radio-card');
    dsRadioCards.forEach((card) => {
        card.addEventListener('click', () => {
            dsRadioCards.forEach((c) => c.classList.remove('selected'));
            card.classList.add('selected');
        });
    });
    // Interactive Dietary Grid demo (with mutual exclusion)
    let dsDiet = ['Veg Only', 'High Protein'];
    const dsDietCards = document.querySelectorAll('#dsDietDemo .diet-card');
    function syncDsDiet() {
        dsDietCards.forEach((card) => {
            const opt = card.dataset.diet;
            if (!opt)
                return;
            const on = dsDiet.includes(opt);
            card.classList.toggle('selected', on);
            const check = card.querySelector('.diet-check');
            if (check)
                check.textContent = on ? '✓' : '';
        });
    }
    dsDietCards.forEach((card) => {
        card.addEventListener('click', () => {
            const choice = card.dataset.diet;
            if (!choice)
                return;
            if (choice === 'No Preference') {
                dsDiet = ['No Preference'];
            }
            else {
                let next = dsDiet.filter((d) => d !== 'No Preference');
                next = next.includes(choice) ? next.filter((d) => d !== choice) : [...next, choice];
                dsDiet = next.length ? next : ['No Preference'];
            }
            syncDsDiet();
        });
    });
    // Interactive Payment Cards demo
    const dsPayCards = document.querySelectorAll('#dsPayDemo .pay-card');
    dsPayCards.forEach((card) => {
        card.addEventListener('click', () => {
            const plan = card.dataset.plan;
            if (!plan)
                return;
            dsPayCards.forEach((c) => {
                const isSel = c.dataset.plan === plan;
                c.classList.toggle('selected', isSel);
                const check = c.querySelector('.pay-check');
                if (check)
                    check.textContent = isSel ? '✓' : '';
            });
        });
    });
    // Interactive Setup Progress Header demo
    const stepBtns = document.querySelectorAll('[data-ds-step]');
    const dsStepLabel = getEl('dsStepLabel');
    const dsSegs = document.querySelectorAll('#dsProgressTrack .progress-seg');
    stepBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const step = Number(btn.dataset.dsStep ?? '1');
            dsStepLabel.textContent = `Step ${step} of 4`;
            dsSegs.forEach((seg, idx) => {
                seg.classList.toggle('filled', idx < step);
            });
            stepBtns.forEach((b) => b.classList.toggle('active', b === btn));
        });
    });
    // Interactive Timeline Stage demo
    const stageBtns = document.querySelectorAll('[data-ds-stage]');
    const dsTimelineSteps = document.querySelectorAll('#dsTimelineDemo .timeline-step');
    stageBtns.forEach((btn) => {
        btn.addEventListener('click', () => {
            const stage = Number(btn.dataset.dsStage ?? '1');
            dsTimelineSteps.forEach((el) => {
                const s = Number(el.dataset.stage ?? '0');
                el.classList.remove('done', 'current', 'upcoming');
                if (s < stage) {
                    el.classList.add('done');
                }
                else if (s === stage) {
                    el.classList.add(stage === 3 ? 'done' : 'current');
                }
                else {
                    el.classList.add('upcoming');
                }
            });
            stageBtns.forEach((b) => b.classList.toggle('active', b === btn));
        });
    });
    // Highlight active sidebar TOC link on click
    const tocLinks = document.querySelectorAll('.ds-toc-link');
    tocLinks.forEach((link) => {
        link.addEventListener('click', () => {
            tocLinks.forEach((l) => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}
initDesignSystem();
export {};
