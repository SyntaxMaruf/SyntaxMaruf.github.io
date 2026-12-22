/* ProgressDiary 4.10.1
 * Google authentication gate retired. The diary opens directly.
 * Kept as a no-op so older cached HTML cannot inject the retired login screen.
 */
(() => {
  const removeRetiredGate = () => {
    const gate = document.getElementById('pd-auth-gate');
    if (gate) gate.remove();
    const root = document.getElementById('root');
    if (root) {
      root.inert = false;
      root.removeAttribute('aria-hidden');
    }
    document.body.classList.remove('pd-authenticated');
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', removeRetiredGate, { once: true });
  } else {
    removeRetiredGate();
  }
  const observer = new MutationObserver(() => {
    const gate = document.getElementById('pd-auth-gate');
    if (gate) removeRetiredGate();
  });
  const start = () => observer.observe(document.body, { childList: true, subtree: true });
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start, { once: true });
})();
