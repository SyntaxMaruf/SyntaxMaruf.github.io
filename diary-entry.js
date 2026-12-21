/* Google-first entry flow for ProgressDiary. Uses the existing Firebase Google sign-in. */
(() => {
  const boot = () => {
    const landing = document.querySelector('.landing');
    if (!landing || document.querySelector('.landing-auth-backdrop')) return;
    const backdrop = document.createElement('div');
    backdrop.className = 'landing-auth-backdrop';
    backdrop.hidden = true;
    backdrop.innerHTML = `
      <section class="landing-auth-card" role="dialog" aria-modal="true" aria-labelledby="pd-auth-title" aria-describedby="pd-auth-copy">
        <button class="landing-auth-close" type="button" aria-label="Close sign-in dialog">×</button>
        <div class="landing-auth-mark" aria-hidden="true">P↗</div>
        <p class="landing-auth-kicker">YOUR SPACE. YOUR PROGRESS.</p>
        <h2 id="pd-auth-title">Keep your progress with you.</h2>
        <p class="landing-auth-copy" id="pd-auth-copy">Continue with the same Google account on your phone and computer. Your diary records will sync to your account, so you can pick up where you left off on either device.</p>
        <button class="landing-google-button" type="button" disabled>
          <svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.25 5.47-4.72 7.16l7.62 5.91c4.45-4.1 7.14-10.14 7.14-17.54Z"/><path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.76-4.59l-7.98-6.2A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19Z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.9-5.91l-7.62-5.91c-2.12 1.42-4.84 2.27-8.28 2.27-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z"/></svg>
          <span>Continue with Google</span>
        </button>
        <div class="landing-auth-divider">OR</div>
        <button class="landing-local-button" type="button">Use this device only</button>
        <p class="landing-auth-foot"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg><span>Google sign-in lets you access the same diary across devices. If you continue on this device only, records stay in this browser and will not sync automatically.</span></p>
        <p class="landing-auth-error" role="status" aria-live="polite" hidden></p>
      </section>`;
    document.body.append(backdrop);
    const start = landing.querySelector('.landing-hero a.button.primary.large');
    const google = backdrop.querySelector('.landing-google-button');
    const local = backdrop.querySelector('.landing-local-button');
    const close = backdrop.querySelector('.landing-auth-close');
    const error = backdrop.querySelector('.landing-auth-error');
    const accountStatus = document.getElementById('cloud-status');
    if (accountStatus) new MutationObserver(() => {
      const message = accountStatus.textContent || '';
      if (/sign-in failed|sign-in is unavailable|could not load/i.test(message)) {
        error.textContent = message;
        error.hidden = false;
        google.disabled = false;
        google.querySelector('span').textContent = 'Try Google sign-in again';
      }
    }).observe(accountStatus, {subtree:true,childList:true,characterData:true});
    const nativeLogin = () => document.getElementById('cloud-login');
    let allowLocalOnce = false;
    const isSignedIn = () => !!window.ProgressDiaryCloud?.signedIn;
    const show = () => {
      error.hidden = true;
      backdrop.hidden = false;
      document.body.style.overflow = 'hidden';
      google.disabled = !nativeLogin() || nativeLogin().disabled;
      google.querySelector('span').textContent = google.disabled ? 'Connecting to Google…' : 'Continue with Google';
      close.focus();
    };
    const hide = () => {
      backdrop.hidden = true;
      document.body.style.overflow = '';
      if (start) start.focus({preventScroll:true});
    };
    const resume = () => {
      hide();
      if (start) requestAnimationFrame(() => start.click());
    };
    if (start) start.addEventListener('click', event => {
      if (isSignedIn() || allowLocalOnce) { allowLocalOnce = false; return; }
      event.preventDefault();
      event.stopPropagation();
      show();
    }, true);
    google.addEventListener('click', () => {
      const login = nativeLogin();
      if (!login || login.disabled) {
        error.textContent = 'Google sign-in is still connecting. Please try again in a moment.';
        error.hidden = false;
        return;
      }
      google.disabled = true;
      google.querySelector('span').textContent = 'Opening Google sign-in…';
      error.hidden = true;
      login.click();
      const check = () => {
        if (isSignedIn()) { resume(); return true; }
        if (!backdrop.hidden && !login.disabled) {
          google.disabled = false;
          google.querySelector('span').textContent = 'Continue with Google';
        }
        return false;
      };
      const observer = new MutationObserver(() => { if (check()) observer.disconnect(); });
      observer.observe(document.body, {subtree:true,childList:true,attributes:true,attributeFilter:['hidden','disabled']});
      window.addEventListener('progressdiary:refresh', function onRefresh() {
        if (isSignedIn()) { window.removeEventListener('progressdiary:refresh', onRefresh); observer.disconnect(); resume(); }
      });
      window.setTimeout(() => { observer.disconnect(); check(); }, 1200);
    });
    local.addEventListener('click', () => { allowLocalOnce = true; hide(); if (start) start.click(); });
    close.addEventListener('click', hide);
    backdrop.addEventListener('click', event => { if (event.target === backdrop) hide(); });
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && !backdrop.hidden) hide(); });
    const authObserver = new MutationObserver(() => {
      const login = nativeLogin();
      if (!backdrop.hidden && login) {
        google.disabled = login.disabled;
        google.querySelector('span').textContent = login.disabled ? 'Connecting to Google…' : 'Continue with Google';
      }
    });
    authObserver.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['disabled']});
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, {once:true});
  else boot();
})();
