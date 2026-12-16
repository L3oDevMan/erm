/* ==========================================================================
   Labi: the SATLAB Foundation coach.
   An original chibi character drawn in SVG (no image files), with moods,
   a talking mouth, and a voice-over. Lines that have a recorded clip
   (foundation/audio/<lang>/<id>.mp3, listed in foundation/audio/clips.js) play
   that clip; anything else falls back to the browser's speech engine.
   Clips are made by tools/labi-voice/generate.js.

   Usage:
     var coach = Labi.coach({ size: 'lg' | 'sm', lang: 'vi' | 'en', labels: {...} });
     container.appendChild(coach.el);
     coach.say(html, { mood: 'happy', speech: 'plain text', actions: [{ label, primary, onClick }] });

   Moods: idle, happy, oops, think, explain, cheer.
   Voice: on by default when the device has a voice for the current language;
   the speaker button turns it off (remembered in localStorage 'sat-foundation-voice').
   Speech only starts after a click, so browsers never block it.
   ========================================================================== */
(function () {
  'use strict';

  var SVG = '' +
    '<svg class="labi" viewBox="0 0 160 184" aria-hidden="true" focusable="false">' +
    '<ellipse class="lb-shadow" cx="80" cy="176" rx="40" ry="6"/>' +
    '<g class="lb-all">' +
    // body (lab coat) and arms
    '<path class="lb-coat" d="M46 122 Q80 108 114 122 L122 164 Q80 174 38 164 Z"/>' +
    '<path class="lb-shirt" d="M68 117 L80 140 L92 117 Z"/>' +
    '<path class="lb-coatline" d="M80 140 L80 170"/>' +
    '<circle class="lb-btn" cx="84" cy="150" r="2"/><circle class="lb-btn" cx="84" cy="160" r="2"/>' +
    '<rect class="lb-badge" x="94" y="134" width="14" height="9" rx="2"/>' +
    '<path class="lb-coat" d="M48 126 Q32 140 38 156 Q45 161 50 154 Q48 142 58 134 Z"/>' +
    '<g class="lb-arm">' +
    '<path class="lb-coat" d="M112 126 Q128 136 124 152 Q118 158 113 152 Q116 141 104 134 Z"/>' +
    '<g class="lb-pencil"><rect x="119" y="118" width="7" height="34" rx="2" transform="rotate(18 122 135)"/>' +
    '<path class="lb-pencil-tip" d="M124.5 110 L119 119 L126 121 Z" transform="rotate(18 122 135)"/></g>' +
    '<circle class="lb-skin" cx="120" cy="150" r="6"/>' +
    '</g>' +
    // head
    '<g class="lb-head">' +
    '<circle class="lb-skin" cx="80" cy="70" r="47"/>' +
    '<path class="lb-hair" d="M33 74 Q26 24 80 20 Q134 24 127 74 Q122 54 108 47 Q100 60 82 55 Q66 62 58 47 Q42 54 33 74 Z"/>' +
    '<path class="lb-hair" d="M33 70 Q30 92 38 104 Q36 86 40 74 Z"/><path class="lb-hair" d="M127 70 Q130 92 122 104 Q124 86 120 74 Z"/>' +
    '<path class="lb-band" d="M36 44 Q80 22 124 44" />' +
    '<circle class="lb-gog" cx="64" cy="36" r="11"/><circle class="lb-gog" cx="96" cy="36" r="11"/>' +
    '<circle class="lb-gog-in" cx="64" cy="36" r="6.5"/><circle class="lb-gog-in" cx="96" cy="36" r="6.5"/>' +
    '<circle class="lb-glint" cx="61" cy="33" r="2"/><circle class="lb-glint" cx="93" cy="33" r="2"/>' +
    '<g class="lb-brows"><path d="M54 66 Q61 61 69 61"/><path d="M106 66 Q99 61 91 61"/></g>' +
    '<g class="lb-eyes lb-eyes-open"><ellipse cx="63" cy="78" rx="6.5" ry="8.5"/><ellipse cx="97" cy="78" rx="6.5" ry="8.5"/>' +
    '<circle class="lb-hl" cx="65.5" cy="74.5" r="2.4"/><circle class="lb-hl" cx="99.5" cy="74.5" r="2.4"/></g>' +
    '<g class="lb-eyes lb-eyes-up"><ellipse cx="65" cy="74" rx="6.5" ry="8.5"/><ellipse cx="99" cy="74" rx="6.5" ry="8.5"/>' +
    '<circle class="lb-hl" cx="67.5" cy="70.5" r="2.4"/><circle class="lb-hl" cx="101.5" cy="70.5" r="2.4"/></g>' +
    '<g class="lb-eyes lb-eyes-happy"><path d="M55 80 Q63 70 71 80"/><path d="M89 80 Q97 70 105 80"/></g>' +
    '<ellipse class="lb-cheek" cx="50" cy="92" rx="7.5" ry="4.5"/><ellipse class="lb-cheek" cx="110" cy="92" rx="7.5" ry="4.5"/>' +
    '<path class="lb-mouth lb-m-smile" d="M72 95 Q80 103 88 95"/>' +
    '<path class="lb-mouth lb-m-wavy" d="M71 99 Q75.5 95 80 99 Q84.5 103 89 99"/>' +
    '<circle class="lb-mouth-fill lb-m-o" cx="80" cy="98" r="3.6"/>' +
    '<g class="lb-m-open"><path class="lb-mouth-fill" d="M71 95 Q80 95 89 95 Q88 107 80 107 Q72 107 71 95 Z"/><path class="lb-tongue" d="M75 103 Q80 99 85 103 Q83 106.5 80 106.5 Q77 106.5 75 103 Z"/></g>' +
    '<g class="lb-m-talk"><ellipse class="lb-mouth-fill" cx="80" cy="99" rx="6" ry="5"/></g>' +
    '<g class="lb-sweat"><path d="M120 58 Q126 66 122 71 Q116 71 116 66 Q116 62 120 58 Z"/></g>' +
    '</g>' +
    '<g class="lb-sparkles"><path d="M22 40 L25 48 L33 51 L25 54 L22 62 L19 54 L11 51 L19 48 Z"/><path d="M140 24 L142 29 L147 31 L142 33 L140 38 L138 33 L133 31 L138 29 Z"/></g>' +
    '</g></svg>';

  // ---------- voice ----------
  var VKEY = 'sat-foundation-voice';
  var synth = window.speechSynthesis || null;
  var voices = [];
  function loadVoices() { try { voices = synth ? synth.getVoices() || [] : []; } catch (e) { voices = []; } }
  if (synth) { loadVoices(); try { synth.addEventListener('voiceschanged', function () { loadVoices(); listeners.forEach(function (f) { f(); }); }); } catch (e) { /* old Safari */ } }
  var listeners = [];

  function pickVoice(lang) {
    var want = lang === 'vi' ? 'vi' : 'en';
    var list = voices.filter(function (v) { return (v.lang || '').toLowerCase().replace('_', '-').indexOf(want) === 0; });
    if (!list.length) return null;
    var score = function (v) {
      var n = (v.name || '').toLowerCase(), s = 0;
      if (/natural|neural|premium|enhanced|online/.test(n)) s += 4;
      if (/google|microsoft|siri|samantha|linh|an\b|hoaimy|namminh/.test(n)) s += 2;
      if (want === 'en' && /en-us/i.test(v.lang)) s += 1;
      if (v.localService === false) s += 1;
      return s;
    };
    return list.sort(function (a, b) { return score(b) - score(a); })[0];
  }
  function voiceOn() { try { return localStorage.getItem(VKEY) !== 'off'; } catch (e) { return true; } }
  function setVoiceOn(v) { try { localStorage.setItem(VKEY, v ? 'on' : 'off'); } catch (e) { /* ignore */ } }

  // ---------- recorded clips ----------
  // id = FNV-1a hash of "lang|speech"; tools/labi-voice/generate.js computes the same id.
  function clipId(lang, s) {
    var h = 0x811c9dc5, t = lang + '|' + s;
    for (var i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return ('0000000' + h.toString(16)).slice(-8);
  }
  function clips(lang) { var c = window.LABI_CLIPS; return (c && c[lang]) || null; }
  function clipFor(lang, s) { var c = clips(lang), id = clipId(lang, s); return c && c[id] ? 'foundation/audio/' + lang + '/' + id + '.mp3?v=' + c[id] : null; }
  var player = null;

  function plain(html) {
    var d = document.createElement('div'); d.innerHTML = html;
    $$('.lb-nospeak', d).forEach(function (x) { x.remove(); });
    return (d.textContent || '').replace(/\s+/g, ' ').replace(/[→←]/g, ', ').replace(/−/g, ' minus ').trim();
  }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }

  var ICON_ON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/></svg>';
  var ICON_OFF = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
  var ICON_REPLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v5h5"/></svg>';

  function coach(opts) {
    opts = opts || {};
    var L = opts.labels || {};
    var el = document.createElement('div');
    el.className = 'lb-coach lb-' + (opts.size || 'lg');
    el.innerHTML = '<div class="lb-avatar" data-mood="idle">' + SVG + '</div>' +
      '<div class="lb-bubble" aria-live="polite"><div class="lb-name"><span>Labi</span>' +
      '<span class="lb-tools"><button type="button" class="lb-tool lb-replay" title="' + (L.replay || 'Replay') + '" aria-label="' + (L.replay || 'Replay') + '">' + ICON_REPLAY + '</button>' +
      '<button type="button" class="lb-tool lb-voice" aria-pressed="true"></button></span></div>' +
      '<div class="lb-text"></div><div class="lb-note" hidden></div><div class="lb-actions"></div></div>';
    var avatar = el.querySelector('.lb-avatar'), text = el.querySelector('.lb-text'), acts = el.querySelector('.lb-actions');
    var vbtn = el.querySelector('.lb-voice'), note = el.querySelector('.lb-note');
    var lang = opts.lang || 'vi', last = null, talkTimer = null, token = 0;

    function hasVoice() { return !!(clips(lang) || (synth && pickVoice(lang))); }
    function paintVoice() {
      var on = voiceOn() && hasVoice();
      vbtn.innerHTML = on ? ICON_ON : ICON_OFF;
      vbtn.setAttribute('aria-pressed', on ? 'true' : 'false');
      var t = !synth || !hasVoice() ? (L.noVoice || 'No voice for this language on this device') : on ? (L.voiceOff || 'Turn voice off') : (L.voiceOn || 'Turn voice on');
      vbtn.title = t; vbtn.setAttribute('aria-label', t);
      vbtn.classList.toggle('is-unavailable', !hasVoice());
    }
    listeners.push(paintVoice); paintVoice();
    vbtn.addEventListener('click', function () {
      if (!hasVoice()) { note.hidden = false; note.textContent = L.noVoiceLong || L.noVoice || ''; return; }
      setVoiceOn(!voiceOn()); paintVoice();
      if (!voiceOn()) stop(); else if (last) speak(last.speech);
    });
    el.querySelector('.lb-replay').addEventListener('click', function () { if (last) { if (voiceOn() && hasVoice()) speak(last.speech); else mouth(last.speech); } });

    function setMood(m) { avatar.setAttribute('data-mood', m || 'idle'); avatar.classList.remove('lb-pop'); void avatar.offsetWidth; avatar.classList.add('lb-pop'); }
    function talking(on) { avatar.classList.toggle('is-talking', !!on); }
    function stop() {
      token++;
      try { if (synth) synth.cancel(); } catch (e) { /* ignore */ }
      if (player) { try { player.pause(); } catch (e) { /* ignore */ } player = null; }
      clearTimeout(talkTimer); talking(false);
    }
    function mouth(s) { // animate without sound, length follows the text
      clearTimeout(talkTimer); talking(true);
      talkTimer = setTimeout(function () { talking(false); }, Math.min(4200, 400 + (s || '').length * 45));
    }
    function speak(s) {
      stop();
      if (!s) return;
      var url = voiceOn() && clipFor(lang, s);
      if (url) {
        var my = ++token, a = new Audio(url);
        player = a;
        a.onplaying = function () { if (my === token) talking(true); };
        a.onended = a.onpause = function () { if (my === token) talking(false); };
        a.onerror = function () { if (my === token) { player = null; speakSynth(s); } };
        var pr = a.play();
        if (pr && pr.catch) pr.catch(function () { if (my === token) { player = null; mouth(s); } });
        return;
      }
      speakSynth(s);
    }
    function speakSynth(s) {
      var vi = lang === 'vi';
      s = s.replace(/ minus /g, vi ? ' trừ ' : ' minus ').replace(/\s?×\s?/g, vi ? ' nhân ' : ' times ').replace(/\s(÷|:)\s(?=\d)/g, vi ? ' chia ' : ' divided by ');
      var v = pickVoice(lang);
      if (!synth || !v || !voiceOn()) { mouth(s); return; }
      try { synth.cancel(); } catch (e) { /* ignore */ }
      var my = ++token;
      try {
        var u = new SpeechSynthesisUtterance(s);
        u.voice = v; u.lang = v.lang; u.rate = lang === 'vi' ? 1.02 : 1.0; u.pitch = 1.25;
        u.onstart = function () { if (my === token) talking(true); };
        u.onend = u.onerror = function () { if (my === token) talking(false); };
        synth.speak(u);
        // some engines never fire onstart; show the mouth anyway
        setTimeout(function () { if (my === token && !synth.speaking) mouth(s); }, 400);
      } catch (e) { mouth(s); }
    }

    function say(html, o) {
      o = o || {};
      setMood(o.mood || 'idle');
      text.innerHTML = html;
      text.classList.remove('lb-in'); void text.offsetWidth; text.classList.add('lb-in');
      note.hidden = true;
      acts.innerHTML = '';
      (o.actions || []).forEach(function (a) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'lb-act' + (a.primary ? ' is-primary' : '');
        b.textContent = a.label;
        b.addEventListener('click', function () { a.onClick && a.onClick(); });
        acts.appendChild(b);
      });
      var speech = o.speech != null ? o.speech : plain(html);
      last = { speech: speech };
      if (o.silent) mouth(speech); else speak(speech);
      if (o.focus && acts.firstChild) acts.firstChild.focus({ preventScroll: true });
    }

    return {
      el: el, say: say, setMood: setMood, stop: stop,
      setLang: function (l) { lang = l; paintVoice(); },
      hasVoice: hasVoice
    };
  }

  window.Labi = { coach: coach, svg: function () { return SVG; }, plain: plain, clipId: clipId };
})();
