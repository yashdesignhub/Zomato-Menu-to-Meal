"use strict";
function getEl(id) {
    const el = document.getElementById(id);
    if (!el) {
        throw new Error(`Missing required element #${id}`);
    }
    return el;
}
function initCaseStudy() {
    const scrollModeBtn = getEl('scrollModeBtn');
    const deckModeBtn = getEl('deckModeBtn');
    const prevSlideBtn = getEl('prevSlideBtn');
    const nextSlideBtn = getEl('nextSlideBtn');
    const pagerCount = getEl('pagerCount');
    const slides = Array.from(document.querySelectorAll('.cs-slide'));
    const railPills = Array.from(document.querySelectorAll('.cs-rail-pill'));
    const sectionFrames = Array.from(document.querySelectorAll('.cs-embed-frame'));
    let isDeckMode = false;
    let activeIndex = 0;
    function scaleEmbeds() {
        document.querySelectorAll('.mini-embed-wrap').forEach((wrap) => {
            const w = wrap.clientWidth;
            if (w <= 0)
                return;
            const frame = wrap.querySelector('.mini-embed-frame');
            if (frame) {
                frame.style.transform = `scale(${w / 390})`;
            }
            const lofi = wrap.querySelector('.lofi-scale-inner');
            if (lofi) {
                lofi.style.transform = `scale(${w / 330})`;
            }
        });
    }
    function resizeSectionFrame(frame) {
        try {
            const doc = frame.contentDocument;
            if (!doc || !doc.body)
                return;
            const target = doc.querySelector('.fl-workspace, .wf-canvas, .ds-layout') ??
                doc.querySelector('main');
            if (!target)
                return;
            const rect = target.getBoundingClientRect();
            const targetHeight = Math.ceil(rect.bottom + 12);
            const currentHeight = parseInt(frame.style.height || '0', 10);
            if (targetHeight > 120 && Math.abs(targetHeight - currentHeight) > 2) {
                frame.style.height = `${targetHeight}px`;
            }
        }
        catch {
            // Cross-origin fallback not needed on same origin
        }
    }
    function resizeAllSectionFrames() {
        sectionFrames.forEach(resizeSectionFrame);
    }
    sectionFrames.forEach((frame) => {
        frame.addEventListener('load', () => {
            window.requestAnimationFrame(() => resizeSectionFrame(frame));
            try {
                const doc = frame.contentDocument;
                const target = doc?.querySelector('.fl-workspace, .wf-canvas, .ds-layout') ??
                    doc?.querySelector('main');
                if (target && typeof ResizeObserver !== 'undefined') {
                    const ro = new ResizeObserver(() => {
                        window.requestAnimationFrame(() => resizeSectionFrame(frame));
                    });
                    ro.observe(target);
                }
            }
            catch {
                // Ignore if unavailable
            }
        });
    });
    function setActiveSlide(index, shouldScroll) {
        const clamped = (index + slides.length) % slides.length;
        activeIndex = clamped;
        slides.forEach((slide, idx) => {
            slide.classList.toggle('active-slide', idx === clamped);
        });
        railPills.forEach((pill, idx) => {
            pill.classList.toggle('active', idx === clamped);
        });
        pagerCount.textContent = `${String(clamped + 1).padStart(2, '0')} / ${slides.length}`;
        if (shouldScroll && !isDeckMode) {
            slides[clamped]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        else if (isDeckMode) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        window.requestAnimationFrame(() => {
            scaleEmbeds();
            resizeAllSectionFrames();
        });
    }
    function setMode(deck) {
        isDeckMode = deck;
        document.body.classList.toggle('deck-mode', deck);
        scrollModeBtn.classList.toggle('active', !deck);
        deckModeBtn.classList.toggle('active', deck);
        setActiveSlide(activeIndex, false);
    }
    scrollModeBtn.addEventListener('click', () => setMode(false));
    deckModeBtn.addEventListener('click', () => setMode(true));
    prevSlideBtn.addEventListener('click', () => setActiveSlide(activeIndex - 1, true));
    nextSlideBtn.addEventListener('click', () => setActiveSlide(activeIndex + 1, true));
    railPills.forEach((pill, idx) => {
        pill.addEventListener('click', () => setActiveSlide(idx, true));
    });
    document.querySelectorAll('[data-jump-slide]').forEach((el) => {
        el.addEventListener('click', () => {
            const idx = Number(el.dataset.jumpSlide ?? '0');
            if (!Number.isNaN(idx)) {
                setActiveSlide(idx, true);
            }
        });
    });
    window.addEventListener('keydown', (e) => {
        if (!isDeckMode)
            return;
        if (e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            setActiveSlide(activeIndex + 1, false);
        }
        else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            setActiveSlide(activeIndex - 1, false);
        }
    });
    window.addEventListener('resize', () => {
        scaleEmbeds();
        resizeAllSectionFrames();
    });
    setActiveSlide(0, false);
    scaleEmbeds();
}
initCaseStudy();
