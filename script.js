document.addEventListener('DOMContentLoaded', () => {
  const progressBar = document.getElementById('readingProgress');
  const printBtn = document.getElementById('printBtn');

  if (printBtn) {
    printBtn.addEventListener('click', () => {
      window.print();
    });
  }

  const updateScrollUI = () => {
    const scrollY = window.scrollY || window.pageYOffset;

    if (printBtn) {
      printBtn.classList.toggle('scrolled', scrollY > 420);
    }

    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
      progressBar.style.width = `${progress}%`;
    }
  };

  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();
});
