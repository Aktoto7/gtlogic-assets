/* gtlogic careers — "The Interview" loader.
   Hosted with the game files; the Webflow page only needs:
     <div class="p16"><div class="gtg" id="hero" aria-label="The Interview: meet the GT team in a playable 3D office"></div></div>
     <script src=".../interview/loader.js" defer></script>
   The intro card (poster, video, "Step inside") shows at once. The 3D engine downloads only when the
   section comes near the screen, and the office builds when the visitor reaches for the button. */
(function () {
  var me = document.currentScript;
  var BASE = (me && me.src ? me.src.replace(/[^\/]*$/, '') : '');
  var MARKUP = "<section class=\"hero intro-active\" id=\"office\" aria-label=\"Explore the GT office\">\n <section class=\"entry-screen\" id=\"entry-screen\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"entry-title\">\n  <video class=\"entry-poster\" poster=\"{{BASE}}assets/poster.webp\" autoplay muted loop playsinline preload=\"auto\" aria-hidden=\"true\"><source media=\"(max-width: 767px)\" src=\"{{BASE}}assets/intro.mp4\" type=\"video/mp4\"><source src=\"{{BASE}}assets/intro-2880.mp4\" type=\"video/mp4\"></video>\n  <div class=\"entry-card\">\n   <div class=\"entry-copy\"><h2 id=\"entry-title\">The Interview<span>This time, you ask the questions.</span></h2><button id=\"enter-game\" data-figma-style=\"I160:2245;86:3228\" disabled><span id=\"entry-button-label\">Getting ready\u2026</span><span class=\"entry-arrow\" aria-hidden=\"true\">\u2197</span></button></div>\n  </div>\n </section>\n <div class=\"experience-title\"><span class=\"title-kicker\">A little look inside GT</span><h2>The Interview<span>This time, you ask the questions.</span></h2></div>\n <div id=\"view\" tabindex=\"0\" role=\"application\" aria-label=\"Interactive GT office. Select a teammate to ask questions or play. Drag to look around.\"></div>\n <div id=\"labels\"><span class=\"character-label\" id=\"paola-label\" hidden><b>Paola</b></span></div>\n <section class=\"play-bar\" id=\"play-bar\" aria-label=\"Character activities\" hidden><div class=\"play-status\"><span id=\"playing-name\">Playing as Paola</span><span id=\"activity-status\">Exploring</span><button id=\"return-visitor\">Finish playing</button></div><div class=\"activity-buttons\"><button data-activity=\"walk\">Walk</button><button data-activity=\"sit\">Sit</button><button data-activity=\"work\">Work</button><button data-activity=\"eat\">Eat</button><button data-activity=\"rest\">Rest</button><button data-activity=\"arcade\">Arcade</button><button data-activity=\"pets\">Pet the dog</button></div></section>\n <nav class=\"character-nav\" id=\"character-nav\" aria-label=\"Meet the GT team\"></nav>\n <section class=\"character-choice\" id=\"character-choice\" aria-label=\"Choose how to meet this teammate\" hidden><img id=\"choice-portrait\" alt=\"\"><div class=\"choice-identity\"><b id=\"selected-name\">Paola</b><span id=\"selected-role\">Senior Administrative Manager</span></div><button id=\"ask-person\">Ask Paola \u2197</button><button id=\"play-person\">Play as Paola \u2192</button><button id=\"choice-close\" aria-label=\"Close character selection\">\u00d7</button></section>\n <div class=\"game-dock\"><div class=\"explore-progress\"><span class=\"compass\">\u2733</span><div><b>Let Paola show you around</b><span id=\"progress\">Meet the people behind the work.</span></div></div><div class=\"dock-actions\"><button id=\"meet\">Meet your guide \u2197</button><button id=\"tour\">Take a tour <span>\u2192</span></button><button id=\"help\" aria-label=\"How to play\">?</button></div></div>\n <div class=\"instructions\" id=\"instructions\" hidden>Select a portrait or click a teammate to ask them about GT, or play as them and choose an activity. Open the glowing markers to find the eight perks. While playing, click the floor or use arrow keys to move. Drag to look around. <button id=\"help-close\" aria-label=\"Close instructions\">\u00d7</button></div>\n <aside class=\"chat\" id=\"chat\" role=\"dialog\" aria-modal=\"false\" aria-label=\"Chat with Paola\" hidden>\n  <div class=\"chat-header\"><div class=\"portrait\" id=\"chat-portrait\" aria-hidden=\"true\"><div class=\"portrait-hair\"></div><div class=\"portrait-face\"><i></i><i></i><span>\u2323</span></div><div class=\"portrait-body\"></div></div><div><h2 id=\"chat-name\">Paola</h2><p><span class=\"online\"></span> <span id=\"chat-role\">Senior Administrative Manager</span></p></div><button id=\"chat-close\" aria-label=\"Close chat\">\u00d7</button></div>\n  <div class=\"messages\" id=\"messages\" role=\"log\" aria-live=\"polite\" aria-relevant=\"additions\"></div>\n  <div class=\"suggestions\" id=\"suggestions\"></div>\n  <form id=\"chat-form\"><label class=\"sr-only\" for=\"question\">Ask Paola about GT</label><input id=\"question\" autocomplete=\"off\" maxlength=\"350\" placeholder=\"Ask me about life at GT\u2026\"><button type=\"submit\" aria-label=\"Send question\">\u2191</button></form>\n  <p class=\"chat-note\">Guided conversation \u00b7 Based on GT\u2019s information</p>\n </aside>\n <div id=\"toast\" role=\"status\"></div><div id=\"loading\"><span class=\"loading-ring\"></span><p>Making room for you<span>\u2026</span></p></div><div id=\"error\" role=\"alert\" hidden></div>\n</section>";
  var PACKS = { room: BASE + 'room-pack.js', models: [BASE + 'models-pack.js'] };

  function css() {
    if (document.getElementById('gtg-css')) return;
    var l = document.createElement('link'); l.id = 'gtg-css'; l.rel = 'stylesheet'; l.href = BASE + 'interview.css';
    document.head.appendChild(l);
  }
  function script(src) {
    return new Promise(function (ok, fail) {
      var s = document.createElement('script'); s.src = src; s.async = true;
      s.onload = ok; s.onerror = function () { fail(new Error('could not load ' + src)); };
      document.head.appendChild(s);
    });
  }
  function webglOK() {
    try { var c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; }
  }

  function mount(host) {
    if (host.dataset.mounted) return; host.dataset.mounted = '1';
    css();
    host.innerHTML = MARKUP.split('{{BASE}}').join(BASE);
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var pv = host.querySelector('video.entry-poster');
    if (pv) { pv.muted = true; if (reduce) pv.removeAttribute('autoplay'); else { var p = pv.play && pv.play(); if (p && p.catch) p.catch(function () {}); } }
    var q = function (s) { return host.querySelector(s); };
    var btn = q('#enter-game'), lbl = q('#entry-button-label'), note = q('.entry-invitation'), ld = q('#loading');
    if (ld) ld.hidden = true;
    var noteText = note ? note.innerHTML : '';
    var fail = function (msg) { if (lbl) lbl.textContent = 'Could not load'; if (note) note.textContent = msg; };
    if (!webglOK()) { fail('This device can’t run the 3D office. Try a recent desktop browser.'); if (btn) btn.disabled = true; return; }

    var started = false;
    var boot = function () {
      if (started) return; started = true;
      // office photos aren't hosted here yet; set window.__gtOfficePhotos = [{src, alt}] to show them
      window.__gtOfficePhotos = window.__gtOfficePhotos || [];
      script(BASE + 'sheet.js').catch(function () {}); // full-screen sheet on phones and tablets
      (window.GTGame ? Promise.resolve() : script(BASE + 'gtgame.js')).then(function () {
        var G = window.GTGame;
        // GT people built from their GLB models; any that can't load in time keep the procedural character
        var people = G.loadCharacter ? Promise.race([
          Promise.all(['paola', 'teddy', 'maroun', 'khaled', 'joey', 'carla'].map(function (id) {
            return G.loadCharacter(id, BASE + 'characters/' + id + '.glb').catch(function (e) {
              if (window.console) console.error(id + ' GLB not used, procedural fallback:', e);
            });
          })),
          new Promise(function (ok) { setTimeout(ok, 30000); })
        ]) : Promise.resolve();
        return Promise.all([G.load([PACKS.room]), people]).then(function () {
          (window.__GTG = window.__GTG || {})['assets/view.jpg'] = BASE + 'assets/view.jpg';
          var models = G.load(PACKS.models, true);
          if (!btn || !lbl) return;
          btn.disabled = false; lbl.textContent = 'Step inside';
          btn.addEventListener('click', function () { host.classList.add('gtg-entering'); });
          var pre = function () { if (G.started()) return; try { G.start(models); } catch (e) {} };
          host.addEventListener('pointerenter', pre, { once: true }); btn.addEventListener('focus', pre, { once: true });
          btn.onclick = function () {
            btn.disabled = true;
            setTimeout(function () {
              try { if (!G.started()) G.start(models); }
              catch (e) {
                btn.disabled = false; lbl.textContent = 'Try again';
                if (note) note.textContent = /webgl/i.test(String((e && e.message) || e)) ? 'Your browser has no free 3D slot right now. Close other 3D tabs, then try again.' : 'The office could not open: ' + ((e && e.message) || e);
                return;
              }
              if (note) note.innerHTML = noteText;
              var go = function (n) { var b = q('#enter-game'); if (b && !b.disabled && b.onclick !== null) b.click(); else if (n < 200) setTimeout(function () { go(n + 1); }, 30); };
              go(0);
            }, 0);
          };
        });
      }).catch(function (e) { fail('The office could not load: ' + ((e && e.message) || e)); });
    };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { if (es.some(function (e) { return e.isIntersecting; })) { io.disconnect(); boot(); } }, { rootMargin: '1200px 0px' });
      io.observe(host);
    } else boot();
    if (btn) btn.addEventListener('pointerenter', boot, { once: true });
  }

  function init() { var host = document.querySelector('.gtg#hero'); if (host) mount(host); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
