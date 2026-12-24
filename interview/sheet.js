/* The Interview: full-screen bottom sheet on phones and tablets.
   "Step inside" lifts the game out of the page into a sheet that covers the screen and locks page scroll.
   Closing (x, swipe the bar down, Esc or the device's Back button) puts it back exactly where it was. */
(function () {
  if (window.GTSheet) return;
  var QUERY = '(max-width: 991px), (pointer: coarse) and (max-width: 1366px)';
  var CSS = '.gt-sheet-back{position:fixed;inset:0;z-index:2147482000;background:#00101f;opacity:0;transition:opacity .45s ease}' +
    '.gt-sheet{position:fixed;left:0;right:0;top:0;height:100vh;height:100dvh;z-index:2147482001;display:flex;flex-direction:column;overflow:hidden;background:#001D3F;color:#dbebff;border-radius:20px 20px 0 0;transform:translate3d(0,100%,0);transition:transform .55s cubic-bezier(.2,.8,.2,1),border-radius .3s ease;overscroll-behavior:contain;font-family:Geist,Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}' +
    '.gt-sheet.is-open{transform:none}.gt-sheet.is-settled{border-radius:0;transition:none}.gt-sheet.is-dragging{transition:none;border-radius:20px 20px 0 0}.gt-sheet-back.is-open{opacity:.72}' +
    '.gt-sheet-bar{position:relative;flex:none;display:flex;align-items:center;justify-content:space-between;height:calc(56px + env(safe-area-inset-top));padding:env(safe-area-inset-top) 8px 0 20px;touch-action:none;user-select:none;-webkit-user-select:none;border-bottom:1px solid rgba(219,235,255,.12)}' +
    '.gt-sheet-bar::before{content:"";position:absolute;left:50%;top:calc(7px + env(safe-area-inset-top));width:36px;height:4px;margin-left:-18px;border-radius:4px;background:rgba(219,235,255,.35)}' +
    '.gt-sheet-title{font-size:16px;font-weight:500;letter-spacing:-.2px;line-height:1}' +
    '.gt-sheet-close{display:grid;place-items:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:transparent;color:#dbebff;cursor:pointer}.gt-sheet-close:focus-visible{outline:2px solid #62a7e1;outline-offset:-4px}' +
    '.gt-sheet-body{flex:1;min-height:0;position:relative}.gt-sheet-body>*,.gt-sheet-body .gtg{height:100%;margin:0}' +
    '.gt-sheet.gt-sheet .gtg .hero{height:100%!important;min-height:0!important}.gt-sheet.gt-sheet .gtg .experience-title{display:none}' +
    '.gt-sheet.gt-sheet .gtg #question{font-size:16px!important}.gt-sheet.gt-sheet .gtg .avatar-name{font-size:11px}' +
    '.gt-sheet.gt-sheet .gtg .activity-buttons button,.gt-sheet.gt-sheet .gtg .dock-actions #meet,.gt-sheet.gt-sheet .gtg .dock-actions #tour{min-height:44px;font-size:13px}' +
    '.gt-sheet.gt-sheet .gtg .game-dock{bottom:calc(16px + env(safe-area-inset-bottom))}' +
    '.gt-sheet .entry-card,.gt-sheet .entry-poster,.gt-sheet-returned .entry-card,.gt-sheet-returned .entry-poster{animation:none!important}' +
    '.gt-sheet.gt-sheet .gtg .chat-open .character-nav,.gt-sheet.gt-sheet .gtg .chat-open .game-dock{display:none}' +
    /* chat: a "Back to game" button instead of the x; its own row above the name on upright phones */
    '.gt-sheet.gt-sheet .gtg #chat-close{display:inline-flex;align-items:center;justify-content:center;gap:8px;width:auto;height:44px;padding:0 16px 0 12px;border:1px solid rgba(219,235,255,.28);border-radius:999px;background:rgba(219,235,255,.06);color:#dbebff;font-size:14px;font-weight:500;line-height:1;letter-spacing:0;white-space:nowrap}' +
    '@media(max-width:600px){.gt-sheet.gt-sheet .gtg .chat-header{flex-wrap:wrap;padding:12px 16px 16px;row-gap:22px}.gt-sheet.gt-sheet .gtg .chat-header>div:not(.portrait){flex:1;min-width:0}.gt-sheet.gt-sheet .gtg #chat-close{order:-1;margin:0 auto 0 0}.gt-sheet.gt-sheet .gtg .chat-header::after{content:"";order:-1;flex:1 0 40%}}' +
    /* upright tablet: chat is a panel along the bottom, team and buttons are centred */
    '@media(min-width:601px) and (max-width:1100px) and (min-height:501px){.gt-sheet.gt-sheet .gtg .chat{left:16px;right:16px;top:auto;bottom:calc(16px + env(safe-area-inset-bottom));transform:none;width:auto;max-width:none;height:min(600px,56%);max-height:none}.gt-sheet.gt-sheet .gtg .game-dock{left:50%;transform:translateX(-50%);bottom:calc(24px + env(safe-area-inset-bottom))}.gt-sheet.gt-sheet .gtg .character-nav{bottom:calc(120px + env(safe-area-inset-bottom))}.gt-sheet.gt-sheet .gtg .character-choice{left:50%;right:auto;transform:translateX(-50%);bottom:calc(228px + env(safe-area-inset-bottom))}.gt-sheet.gt-sheet .gtg #toast{bottom:calc(232px + env(safe-area-inset-bottom))}}' +
    '@media(max-width:600px){.gt-sheet.gt-sheet .gtg .chat{inset:0;height:100%;max-height:none;border-radius:0;border:0;padding-bottom:env(safe-area-inset-bottom)}.gt-sheet.gt-sheet .gtg .character-nav{left:16px;right:16px;transform:none;width:auto;max-width:none;gap:2px;padding:10px 8px;bottom:calc(98px + env(safe-area-inset-bottom))}.gt-sheet.gt-sheet .gtg .character-nav button{flex:1 1 0;width:auto;min-width:0}.gt-sheet.gt-sheet .gtg .portrait-ring{width:44px;height:46px;max-width:100%;margin-left:auto;margin-right:auto}.gt-sheet.gt-sheet .gtg .character-choice{left:16px;right:16px;width:auto;bottom:calc(204px + env(safe-area-inset-bottom))}.gt-sheet.gt-sheet .gtg .is-playing .character-nav{bottom:calc(16px + env(safe-area-inset-bottom))}}' +
    '@media(max-width:380px){.gt-sheet.gt-sheet .gtg .game-dock{padding:10px}.gt-sheet.gt-sheet .gtg .dock-actions{gap:6px}.gt-sheet.gt-sheet .gtg .dock-actions #meet,.gt-sheet.gt-sheet .gtg .dock-actions #tour{padding:0 10px;font-size:12px}}' +
    /* phone on its side: everything stays along one bottom line, chat takes the right side */
    '@media(max-height:500px){.gt-sheet-bar{height:calc(44px + env(safe-area-inset-top))}.gt-sheet-bar::before{top:calc(5px + env(safe-area-inset-top))}.gt-sheet.gt-sheet .gtg .chat{left:auto;right:0;top:0;bottom:0;transform:none;width:min(480px,62%);max-width:none;height:100%;max-height:none;border-radius:0;border-width:0 0 0 1px}.gt-sheet.gt-sheet .gtg .chat-header{padding-top:8px;padding-bottom:8px}.gt-sheet.gt-sheet .gtg .chat-note{display:none}.gt-sheet.gt-sheet .gtg .game-dock{left:calc(12px + env(safe-area-inset-left));right:auto;transform:none;bottom:12px;padding:8px;width:auto}.gt-sheet.gt-sheet .gtg .explore-progress{display:none!important}.gt-sheet.gt-sheet .gtg .character-nav{left:auto;right:calc(12px + env(safe-area-inset-right));transform:none;bottom:12px;padding:6px 8px;gap:2px}.gt-sheet.gt-sheet .gtg .character-nav button{width:46px}.gt-sheet.gt-sheet .gtg .portrait-ring{width:38px;height:40px}.gt-sheet.gt-sheet .gtg .character-choice{left:auto;right:12px;transform:none;bottom:92px}.gt-sheet.gt-sheet .gtg .play-bar{top:8px;padding:8px 12px}.gt-sheet.gt-sheet .gtg .is-playing .character-nav{display:none}.gt-sheet.gt-sheet .gtg #toast{bottom:16px}}' +
    '@media(prefers-reduced-motion:reduce){.gt-sheet,.gt-sheet-back{transition:none}}';
  var sheet, back, body, node, mark, opener, scrollY = 0, state = 'closed', pushed = false, hid = [], saved = '';
  var still = function () { return matchMedia('(prefers-reduced-motion: reduce)').matches; };

  function build() {
    if (sheet) return;
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    back = document.createElement('div'); back.className = 'gt-sheet-back';
    sheet = document.createElement('div'); sheet.className = 'gt-sheet';
    sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('aria-label', 'The Interview');
    sheet.innerHTML = '<div class="gt-sheet-bar"><span class="gt-sheet-title">The Interview</span><button type="button" class="gt-sheet-close" aria-label="Close the game"><svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" aria-hidden="true"><path d="M5 5l10 10M15 5L5 15"/></svg></button></div><div class="gt-sheet-body"></div>';
    body = sheet.querySelector('.gt-sheet-body');
    sheet.querySelector('.gt-sheet-close').addEventListener('click', function () { close(); });
    drag(sheet.querySelector('.gt-sheet-bar'));
    body.addEventListener('touchstart', pinchStart, { passive: true });
    body.addEventListener('touchmove', pinchMove, { passive: false });
    body.addEventListener('touchend', function () { g0 = null; }, { passive: true });
  }

  /* pinch to zoom and two-finger drag, only inside the sheet. Read from the whole game area, so a finger that
     lands on a marker still counts; the view is kept within the room and is centred again when zoomed out. */
  var home = null, g0 = null;
  function points(e) {
    var a = e.touches[0], b = e.touches[1];
    return { d: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY) || 1, x: (a.clientX + b.clientX) / 2, y: (a.clientY + b.clientY) / 2 };
  }
  function pinchStart(e) {
    var c = window.__gtControls; g0 = null;
    if (!c || state !== 'open' || e.touches.length !== 2 || e.target.closest('.chat,.character-nav,.character-choice,.game-dock,.play-bar,.gt-sheet-bar,.instructions,.perk-card')) return;
    g0 = points(e); g0.z = c.object.zoom;
  }
  function pinchMove(e) {
    var c = window.__gtControls; if (!g0 || e.touches.length !== 2) return;
    e.preventDefault();
    var cam = c.object, p = points(e), m = cam.matrixWorld.elements;
    cam.zoom = Math.max(1, Math.min(2.8, g0.z * p.d / g0.d));
    var u = (cam.right - cam.left) / cam.zoom / c.domElement.clientWidth, dx = (g0.x - p.x) * u, dy = (p.y - g0.y) * u, lim = 11 * (1 - 1 / cam.zoom);
    g0.x = p.x; g0.y = p.y;
    ['x', 'y', 'z'].forEach(function (k, n) {
      var to = c.target[k] + m[n] * dx + m[4 + n] * dy, d = Math.max(home[k] - lim, Math.min(home[k] + lim, to)) - c.target[k];
      c.target[k] += d; cam.position[k] += d;
    });
    cam.updateProjectionMatrix(); c.update(); c.dispatchEvent({ type: 'change' });
  }
  function pinchReady() {
    var c = window.__gtControls; if (c && !home) home = { x: c.target.x, y: c.target.y, z: c.target.z };
    return !!c;
  }

  /* the chat's x reads "Back to game" while the sheet is open */
  var closeHTML = null;
  function backLabel(on) {
    var b = node && node.querySelector('#chat-close'); if (!b) return;
    if (on && closeHTML === null) {
      closeHTML = b.innerHTML; b.setAttribute('aria-label', 'Back to game');
      b.innerHTML = '<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 9h-11M8 4.5L3.5 9 8 13.5"/></svg><span>Back to game</span>';
    } else if (!on && closeHTML !== null) { b.innerHTML = closeHTML; b.setAttribute('aria-label', 'Close chat'); closeHTML = null; }
  }

  function play() { var v = node && node.querySelector('video'); if (v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }

  /* follow the on-screen keyboard so the question field stays visible */
  function fit() {
    var v = window.visualViewport; if (!v || state !== 'open') return;
    var kb = window.innerHeight - v.height > 120;
    sheet.style.height = kb ? v.height + 'px' : ''; sheet.style.top = kb ? v.offsetTop + 'px' : '';
  }

  function open(host) {
    if (state !== 'closed') return;
    build(); state = 'open'; opener = document.activeElement;
    var w = host.closest('.p16'); node = w && w.children.length === 1 && host.parentNode === w ? w : host;
    body.classList.toggle('p16', node === host && !!w);
    var h = node.getBoundingClientRect().height;
    mark = document.createElement('div'); mark.setAttribute('aria-hidden', 'true'); mark.style.cssText = 'height:' + h + 'px;background:#001D3F';
    scrollY = window.scrollY;
    node.parentNode.insertBefore(mark, node);
    body.appendChild(node);
    hid = [].filter.call(document.body.children, function (e) { return !e.inert && !/^(SCRIPT|STYLE|LINK)$/.test(e.tagName); });
    document.body.append(back, sheet);
    hid.forEach(function (e) { e.inert = true; });
    saved = document.body.getAttribute('style') || '';
    document.body.style.cssText += ';position:fixed;top:-' + scrollY + 'px;left:0;right:0;width:100%;overflow:hidden';
    sheet.classList.remove('is-settled'); sheet.style.transform = '';
    void sheet.offsetWidth;
    sheet.classList.add('is-open'); back.classList.add('is-open');
    setTimeout(function () { if (state === 'open') sheet.classList.add('is-settled'); }, still() ? 0 : 560);
    play(); fit(); backLabel(true);
    var tip = node.querySelector('#instructions'), x = tip && tip.querySelector('#help-close');
    if (x && !tip.querySelector('.gt-sheet-tip')) { var sp = document.createElement('span'); sp.className = 'gt-sheet-tip'; sp.textContent = 'Pinch to zoom in. '; tip.insertBefore(sp, x); }
    (function wait(n) { if (state !== 'open') return; if (pinchReady()) return; if (n < 300) setTimeout(function () { wait(n + 1); }, 100); })(0);
    if (window.top === window) { try { history.pushState({ gtSheet: 1 }, ''); pushed = true; } catch (e) {} }
  }

  function close(fromBack) {
    if (state !== 'open') return;
    state = 'closing';
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    if (pushed && !fromBack) { pushed = false; try { history.back(); } catch (e) {} }
    pushed = false;
    g0 = null;
    if (window.__gtInterviewExit) { try { window.__gtInterviewExit(); } catch (e) {} }
    sheet.classList.remove('is-settled', 'is-dragging'); sheet.style.transform = '';
    void sheet.offsetWidth;
    sheet.classList.remove('is-open'); back.classList.remove('is-open');
    setTimeout(function () {
      var g = node.matches('.gtg') ? node : node.querySelector('.gtg'); g.classList.remove('gtg-entering'); g.classList.add('gt-sheet-returned');
      mark.parentNode.insertBefore(node, mark); mark.remove(); mark = null;
      sheet.remove(); back.remove(); sheet.style.height = sheet.style.top = '';
      hid.forEach(function (e) { e.inert = false; }); hid = [];
      document.body.setAttribute('style', saved);
      var r = document.documentElement, b = r.style.scrollBehavior; r.style.scrollBehavior = 'auto'; window.scrollTo(0, scrollY); r.style.scrollBehavior = b;
      state = 'closed'; play(); backLabel(false);
      var btn = node.querySelector('#enter-game') || opener; if (btn && btn.focus) btn.focus({ preventScroll: true });
    }, still() ? 0 : 560);
  }

  function drag(bar) {
    var y0 = null, t0 = 0, dy = 0;
    bar.addEventListener('pointerdown', function (e) { if (e.target.closest('button') || state !== 'open') return; y0 = e.clientY; t0 = e.timeStamp; dy = 0; bar.setPointerCapture(e.pointerId); sheet.classList.remove('is-settled'); sheet.classList.add('is-dragging'); });
    bar.addEventListener('pointermove', function (e) { if (y0 === null) return; dy = Math.max(0, e.clientY - y0); sheet.style.transform = 'translate3d(0,' + dy + 'px,0)'; back.style.opacity = String(.72 * (1 - Math.min(1, dy / window.innerHeight))); });
    var end = function (e) {
      if (y0 === null) return; var fast = dy / Math.max(1, e.timeStamp - t0) > .6; y0 = null; back.style.opacity = '';
      sheet.classList.remove('is-dragging');
      if (e.type === 'pointerup' && (dy > window.innerHeight * .22 || (fast && dy > 40))) close(); else { sheet.style.transform = ''; setTimeout(function () { if (state === 'open' && y0 === null) sheet.classList.add('is-settled'); }, 560); }
    };
    bar.addEventListener('pointerup', end); bar.addEventListener('pointercancel', end);
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.gtg #enter-game');
    if (b && !b.disabled && matchMedia(QUERY).matches) open(b.closest('.gtg'));
  }, true);
  window.addEventListener('popstate', function () { if (state === 'open') close(true); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && state === 'open' && !document.querySelector('.gt-lightbox')) close(); });
  if (window.visualViewport) { visualViewport.addEventListener('resize', fit); visualViewport.addEventListener('scroll', fit); }
  window.GTSheet = { close: close, isOpen: function () { return state === 'open'; } };
})();
