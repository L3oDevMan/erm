// guard.js: SATLab only runs at its own address.
// If these pages are opened from a copy on another website, or shown inside another
// website's frame, the page is covered with a notice that links to the real site.
// This is a speed bump, not a lock: anyone who edits the files can take it out.
//
// Allowed: satlaboratory.com and its subdomains, a computer's own localhost, files opened
// straight from disk, and Google Translate's copy of the site.
// A private preview on another address must set  window.SATLAB_PREVIEW = true  in a
// script before this one, or leave this file out.
(function () {
  'use strict';
  var HOME = 'https://satlaboratory.com/';

  function allowedHost(protocol, host) {
    host = String(host || '').toLowerCase();
    if (protocol === 'file:' || host === '') return true;
    if (host === 'localhost' || host === '127.0.0.1' || host === '[::1]') return true;
    if (host === 'satlaboratory.com' || /\.satlaboratory\.com$/.test(host)) return true;
    if (/\.translate\.goog$/.test(host)) return true;
    return false;
  }

  // True when another website is showing this page inside a frame.
  function framedByStranger(win) {
    try {
      if (win.top === win.self) return false;
      return !allowedHost(win.top.location.protocol, win.top.location.hostname);
    } catch (e) {
      return true; // reading the outer page was refused, so it belongs to another site
    }
  }

  function cover(doc) {
    if (doc.getElementById('satlab-guard')) return;
    var box = doc.createElement('div');
    box.id = 'satlab-guard';
    box.setAttribute('role', 'alertdialog');
    box.setAttribute('style', 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483647;background:#0B1020;color:#fff;' +
      'display:flex;align-items:center;justify-content:center;padding:24px;text-align:center;' +
      'font:16px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;');
    var inner = doc.createElement('div');
    inner.setAttribute('style', 'max-width:440px;');
    var h = doc.createElement('h1');
    h.setAttribute('style', 'font-size:22px;margin:0 0 12px;');
    h.textContent = 'This is not the real SATLab';
    var p = doc.createElement('p');
    p.setAttribute('style', 'margin:0 0 8px;');
    p.textContent = 'You are looking at a copy. Your account, scores and SATLab Pro only work on the real site.';
    var p2 = doc.createElement('p');
    p2.setAttribute('style', 'margin:0 0 20px;opacity:.8;');
    p2.textContent = 'Đây là bản sao. Tài khoản, điểm số và SATLab Pro chỉ dùng được ở trang chính thức.';
    var a = doc.createElement('a');
    a.href = HOME;
    a.target = '_top';
    a.rel = 'noopener';
    a.setAttribute('style', 'display:inline-block;padding:12px 20px;border-radius:10px;background:#fff;color:#0B1020;font-weight:600;text-decoration:none;');
    a.textContent = 'Go to satlaboratory.com';
    inner.appendChild(h); inner.appendChild(p); inner.appendChild(p2); inner.appendChild(a);
    box.appendChild(inner);
    (doc.body || doc.documentElement).appendChild(box);
    try { doc.documentElement.style.overflow = 'hidden'; } catch (e) {}
  }

  function run(win) {
    var doc = win.document;
    if (win.SATLAB_PREVIEW === true) return 'preview';
    var loc = win.location;
    if (allowedHost(loc.protocol, loc.hostname) && !framedByStranger(win)) return 'ok';
    if (doc.body) cover(doc);
    else doc.addEventListener('DOMContentLoaded', function () { cover(doc); });
    // Put the notice back if a script on the copy removes it.
    try { win.setInterval(function () { cover(doc); }, 1500); } catch (e) {}
    return 'covered';
  }

  var result;
  try { result = run(window); } catch (e) { result = 'error'; }
  // For the checks in tools/guard.test.js.
  if (typeof module !== 'undefined' && module.exports) module.exports = { allowedHost: allowedHost, framedByStranger: framedByStranger, run: run, result: result };
})();
