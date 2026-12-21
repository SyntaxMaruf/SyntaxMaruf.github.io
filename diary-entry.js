/* Mandatory Google authentication gate for every ProgressDiary route. */
(() => {
  const boot = () => {
    const root = document.getElementById('root');
    if (!root || document.getElementById('pd-auth-gate')) return;
    root.inert = true;
    root.setAttribute('aria-hidden', 'true');
    const gate = document.createElement('main');
    gate.id = 'pd-auth-gate';
    gate.className = 'pd-auth-gate';
    gate.innerHTML = `
      <div class="pd-gate-glow pd-gate-glow-one"></div><div class="pd-gate-glow pd-gate-glow-two"></div>
      <header class="pd-gate-nav"><a class="pd-gate-brand" href="#" aria-label="ProgressDiary"> <span class="pd-gate-mark">P<span>↗</span></span> ProgressDiary<span class="pd-gate-dot">.</span></a><span class="pd-gate-private">PRIVATE BY DESIGN</span></header>
      <section class="pd-gate-hero">
        <div class="pd-gate-copy"><p class="pd-gate-eyebrow"><span></span> YOUR PERSONAL PROGRESS SPACE</p>
          <h1>Your days.<br><em>Your direction.</em></h1>
          <p class="pd-gate-lead">A thoughtful space to plan your time, record your progress, and build better days—one step at a time.</p>
          <button class="pd-gate-google" type="button" disabled><span class="pd-google-g">G</span><span class="pd-gate-button-label">Connecting to Google…</span><span aria-hidden="true">↗</span></button>
          <p class="pd-gate-note">Sign in with Google to continue. Your private diary stays locked until authentication is complete.</p>
          <p class="pd-gate-status" role="status" aria-live="polite">Securely connecting to Google sign-in…</p>
        </div>
        <div class="pd-gate-art" aria-hidden="true"><div class="pd-art-orbit"></div><div class="pd-art-card pd-art-main"><div class="pd-art-top"><span>YOUR DAILY OVERVIEW</span><i></i></div><div class="pd-art-title">Make today count.</div><div class="pd-art-sub">Small steps add up.</div><div class="pd-art-bars"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="pd-art-line"></div><div class="pd-art-row"><span></span><b>Plan · Focus · Reflect</b></div></div><div class="pd-art-card pd-art-float"><span>✦</span><div><b>Progress, saved.</b><small>Securely in your account</small></div></div><div class="pd-art-ring"></div></div>
      </section>
      <footer class="pd-gate-footer"><span>ProgressDiary <b>4.9.0</b></span><span>Small steps. Honest records.</span><span>Google account required</span></footer>
    `;
    document.body.append(gate);
    const button = gate.querySelector('.pd-gate-google');
    const label = gate.querySelector('.pd-gate-button-label');
    const status = gate.querySelector('.pd-gate-status');
    let busy = false;
    const nativeLogin = () => document.getElementById('cloud-login');
    const unlock = () => { gate.remove(); root.inert = false; root.removeAttribute('aria-hidden'); document.body.classList.add('pd-authenticated'); };
    const signedIn = async () => {
      if (busy) return;
      busy = true;
      button.disabled = true;
      label.textContent = 'Preparing your private diary…';
      status.textContent = 'Checking your saved records…';
      try {
        const cloud = window.ProgressDiaryCloud;
        if (cloud?.hasLocalData && localStorage.getItem('progressdiary-connected-' + cloud.accountId) !== 'yes') {
          status.textContent = 'Safely migrating your existing browser records. Please keep this page open…';
          await cloud.migrate({silent:true});
          if (localStorage.getItem('progressdiary-connected-' + cloud.accountId) !== 'yes') throw new Error('Your existing records could not be migrated. They are still saved in this browser. Please retry or contact support.');
        }
        unlock();
      } catch (err) {
        busy = false;
        button.disabled = false;
        label.textContent = 'Retry secure setup';
        status.textContent = err.message || 'Could not prepare your diary. Please try again.';
      }
    };
    const syncButton = () => {
      const login = nativeLogin();
      button.disabled = !login || login.disabled || busy;
      if (!busy) label.textContent = button.disabled ? 'Connecting to Google…' : 'Start your private diary';
    };
    button.addEventListener('click', () => {
      const login = nativeLogin();
      if (!login || login.disabled) { status.textContent = 'Google sign-in is still connecting. Please wait a moment.'; return; }
      label.textContent = 'Waiting for Google…';
      button.disabled = true;
      const cloud = window.ProgressDiaryCloud;
      if (cloud && cloud.signIn) cloud.signIn().then(ok => {
        if (!ok && !window.ProgressDiaryCloud?.signedIn) {
          button.disabled = false;
          label.textContent = 'Start your private diary';
          status.textContent = 'Google sign-in did not complete. Please try again.';
        }
      }).catch(() => {
        button.disabled = false;
        label.textContent = 'Try Google sign-in again';
        status.textContent = 'Google sign-in did not complete. Please try again.';
      });
    });
    const authChanged = event => {
      if (event.detail?.signedIn) signedIn();
      else { busy = false; status.textContent = 'Sign in with Google to unlock your private diary.'; syncButton(); }
    };
    window.addEventListener('progressdiary:auth', authChanged);
    window.addEventListener('progressdiary:refresh', () => { if (window.ProgressDiaryCloud?.signedIn) signedIn(); });
    const observer = new MutationObserver(syncButton);
    observer.observe(document.body, {subtree:true,childList:true,attributes:true,attributeFilter:['disabled']});
    window.ProgressDiaryCloud?.ready.then(() => {
      if (window.ProgressDiaryCloud.signedIn) signedIn();
      else { status.textContent = 'Sign in with Google to unlock your private diary.'; syncButton(); }
    }).catch(() => { status.textContent = 'Google sign-in could not load. Check your connection and refresh this page.'; });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot, {once:true});
  else boot();
})();
