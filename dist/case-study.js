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
    let isDeckMode = false;
    let activeIndex = 0;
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
        window.requestAnimationFrame(scaleEmbeds);
    }
    function scaleEmbeds() {
        document.querySelectorAll('.mini-embed-wrap').forEach((wrap) => {
            const frame = wrap.querySelector('.mini-embed-frame');
            if (!frame)
                return;
            const w = wrap.clientWidth;
            if (w > 0) {
                const scale = w / 390;
                frame.style.transform = `scale(${scale})`;
            }
        });
    }
    function setMode(deck) {
        isDeckMode = deck;
        document.body.classList.toggle('deck-mode', deck);
        scrollModeBtn.classList.toggle('active', !deck);
        deckModeBtn.classList.toggle('active', deck);
        setActiveSlide(activeIndex, false);
        window.requestAnimationFrame(scaleEmbeds);
    }
    scrollModeBtn.addEventListener('click', () => setMode(false));
    deckModeBtn.addEventListener('click', () => setMode(true));
    prevSlideBtn.addEventListener('click', () => setActiveSlide(activeIndex - 1, true));
    nextSlideBtn.addEventListener('click', () => setActiveSlide(activeIndex + 1, true));
    railPills.forEach((pill, idx) => {
        pill.addEventListener('click', () => setActiveSlide(idx, true));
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
    window.addEventListener('resize', scaleEmbeds);
    setActiveSlide(0, false);
    scaleEmbeds();
}
initCaseStudy();
