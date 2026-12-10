import type { WireframeFilter } from './types.js';

function initWireframesBoard(): void {
  if (new URLSearchParams(window.location.search).get('embed') === '1') {
    document.body.classList.add('embed-mode');
  }

  const grid = document.getElementById('wfGrid');
  const layoutToggleBtn = document.getElementById('layoutToggleBtn');
  const filterTabs = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
  const artboards = document.querySelectorAll<HTMLElement>('.wf-artboard');

  if (!grid || !layoutToggleBtn) {
    throw new Error('Missing required wireframe board elements');
  }

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      filterTabs.forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = (tab.dataset.filter ?? 'all') as WireframeFilter;
      artboards.forEach((board) => {
        const show = filter === 'all' || board.dataset.group === filter;
        board.classList.toggle('hidden', !show);
      });
    });
  });

  layoutToggleBtn.addEventListener('click', () => {
    const strip = grid.classList.toggle('strip-mode');
    layoutToggleBtn.classList.toggle('active', strip);
    layoutToggleBtn.textContent = strip ? '3-Column Grid' : 'Horizontal Flow Strip';
  });
}

initWireframesBoard();
