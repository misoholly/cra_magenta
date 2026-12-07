/* CRA Hub – interactive tools: question wizards and the reporting deadline calculator. */
(function () {
  'use strict';
  var CRA = window.CRA;

  function u() { return CRA.util; }

  // ---------- Question wizard (scope check, role finder) ----------
  function wizard(el, def, lang) {
    var esc = u().esc;
    var t = CRA.content[lang].tools.common;
    var path = [{ node: def.start, answer: null }];
    var interacted = false;

    function depthOf(id, seen) {
      // longest remaining number of questions from this node (for the progress bar)
      var n = def.nodes[id];
      if (!n || n.result) return 0;
      seen = seen || {};
      if (seen[id]) return 0;
      seen[id] = true;
      var max = 0;
      n.options.forEach(function (o) { max = Math.max(max, depthOf(o.next, seen)); });
      seen[id] = false;
      return 1 + max;
    }

    function draw() {
      var cur = path[path.length - 1];
      var node = def.nodes[cur.node];
      var html = '';
      if (!node.result) {
        var step = path.length;
        var total = step - 1 + depthOf(cur.node);
        html += '<div class="tool-progress">' + esc(t.step.replace('{n}', step).replace('{total}', total)) + '</div>' +
          '<div class="tool-progress-bar" aria-hidden="true"><span style="width:' + Math.round((step - 1) / total * 100) + '%"></span></div>' +
          '<h2 class="tool-q" tabindex="-1">' + esc(node.q) + '</h2>' +
          (node.help ? '<p class="help">' + node.help + '</p>' : '') +
          '<div class="options" role="group" aria-label="' + esc(node.q) + '">' + node.options.map(function (o, i) {
            return '<button type="button" class="option" data-i="' + i + '">' + esc(o.label) + (o.hint ? '<small>' + esc(o.hint) + '</small>' : '') + '</button>';
          }).join('') + '</div>';
        if (path.length > 1) html += '<div class="tool-actions"><button type="button" class="link-btn" data-back>← ' + esc(t.back) + '</button></div>';
      } else {
        html += '<div class="result ' + (node.tone || '') + '">' +
          '<p class="tool-progress">' + esc(t.result) + '</p>' +
          (node.badge ? '<p><span class="badge ' + node.badge + '">' + esc(t.badges[node.badge]) + '</span></p>' : '') +
          '<h2 class="tool-q" tabindex="-1">' + esc(node.title) + '</h2>' +
          u().localize(node.text, lang) +
          (node.links && node.links.length ? '<p class="callout-title" style="margin-top:1em">' + esc(t.next) + '</p><ul>' + node.links.map(function (l) {
            return '<li><a href="' + u().href(lang, l.href) + '">' + esc(l.label) + '</a></li>';
          }).join('') + '</ul>' : '') +
          '</div>' +
          '<div class="answers"><strong>' + esc(t.yourAnswers) + '</strong><ol>' + path.slice(0, -1).map(function (p) {
            return '<li>' + esc(def.nodes[p.node].q) + ' – <em>' + esc(p.answer) + '</em></li>';
          }).join('') + '</ol></div>' +
          '<div class="tool-actions"><button type="button" class="btn btn-outline" data-back>← ' + esc(t.back) + '</button>' +
          '<button type="button" class="btn btn-primary" data-restart>' + esc(t.restart) + '</button></div>' +
          '<p class="help" style="margin-top:16px;font-size:.85rem">' + esc(t.disclaimer) + '</p>';
      }
      el.innerHTML = html;
      if (interacted) {
        var h = el.querySelector('.tool-q');
        if (h) h.focus();
      }
    }

    el.classList.add('tool');
    el.addEventListener('click', function (e) {
      var opt = e.target.closest('.option');
      var cur = path[path.length - 1];
      interacted = true;
      if (opt) {
        var o = def.nodes[cur.node].options[+opt.getAttribute('data-i')];
        cur.answer = o.label;
        path.push({ node: o.next, answer: null });
        draw();
      } else if (e.target.closest('[data-back]')) {
        if (path.length > 1) { path.pop(); path[path.length - 1].answer = null; }
        draw();
      } else if (e.target.closest('[data-restart]')) {
        path = [{ node: def.start, answer: null }];
        draw();
      }
    });
    draw();
  }

  // ---------- Reporting deadline calculator ----------
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function toLocalInput(d) {
    return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }
  function addHours(d, h) { return new Date(d.getTime() + h * 3600000); }
  function addDays(d, n) { return new Date(d.getTime() + n * 86400000); }
  function addMonth(d) {
    var r = new Date(d.getTime());
    var day = r.getDate();
    r.setMonth(r.getMonth() + 1);
    if (r.getDate() < day) r.setDate(0); // e.g. 31 Jan -> 28/29 Feb
    return r;
  }

  function deadlineCalc(el, lang) {
    var esc = u().esc;
    var t = CRA.content[lang].tools.deadline;
    var loc = u().locale(lang);
    var dtf = new Intl.DateTimeFormat(loc, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    var rtf = new Intl.RelativeTimeFormat(lang, { numeric: 'auto' });
    var now = new Date(); now.setSeconds(0, 0);

    el.classList.add('tool');
    el.innerHTML =
      '<h2>' + esc(t.title) + '</h2><p class="help">' + esc(t.intro) + '</p>' +
      '<form novalidate>' +
      '<fieldset class="field"><legend>' + esc(t.typeLabel) + '</legend><div class="radio-row">' +
      '<label><input type="radio" name="type" value="vuln" checked> ' + esc(t.typeVuln) + '</label>' +
      '<label><input type="radio" name="type" value="incident"> ' + esc(t.typeIncident) + '</label>' +
      '</div></fieldset>' +
      '<div class="form-grid">' +
      '<div class="field"><label for="dl-aware">' + esc(t.awareLabel) + '</label><input type="datetime-local" id="dl-aware" value="' + toLocalInput(now) + '"><div class="hint">' + esc(t.awareHint) + '</div></div>' +
      '<div class="field" data-for="vuln"><label for="dl-fix">' + esc(t.fixLabel) + '</label><input type="datetime-local" id="dl-fix"><div class="hint">' + esc(t.fixHint) + '</div></div>' +
      '<div class="field" data-for="incident" hidden><label for="dl-notif">' + esc(t.notifLabel) + '</label><input type="datetime-local" id="dl-notif"><div class="hint">' + esc(t.notifHint) + '</div></div>' +
      '</div></form>' +
      '<div aria-live="polite" class="dl-out"></div>' +
      '<div class="tool-actions"><button type="button" class="btn btn-outline" data-copy>' + esc(t.copy) + '</button><span class="help" data-copied hidden>' + esc(t.copied) + '</span></div>' +
      '<p class="help" style="margin-top:16px;font-size:.85rem">' + esc(t.disclaimer) + '</p>';

    var form = el.querySelector('form');
    var out = el.querySelector('.dl-out');
    var lastText = '';

    function parse(id) {
      var v = el.querySelector('#' + id).value;
      if (!v) return null;
      var d = new Date(v);
      return isNaN(d) ? null : d;
    }
    function rel(d) {
      var diff = d.getTime() - Date.now();
      var abs = Math.abs(diff);
      if (abs < 3600000) return rtf.format(Math.round(diff / 60000), 'minute');
      if (abs < 72 * 3600000) return rtf.format(Math.round(diff / 3600000), 'hour');
      return rtf.format(Math.round(diff / 86400000), 'day');
    }

    function compute() {
      var type = form.querySelector('input[name="type"]:checked').value;
      el.querySelector('[data-for="vuln"]').hidden = type !== 'vuln';
      el.querySelector('[data-for="incident"]').hidden = type !== 'incident';
      var aware = parse('dl-aware');
      if (!aware) { out.innerHTML = '<p>' + esc(t.needAware) + '</p>'; lastText = ''; return; }

      var rows = [];
      rows.push({ label: t.rowInternal, note: t.rowInternalNote, due: aware, internal: true });
      rows.push({ label: t.rowEarly, note: type === 'vuln' ? t.rowEarlyNoteVuln : t.rowEarlyNoteInc, due: addHours(aware, 24) });
      var notifDue = addHours(aware, 72);
      rows.push({ label: t.rowNotif, note: type === 'vuln' ? t.rowNotifNoteVuln : t.rowNotifNoteInc, due: notifDue });
      if (type === 'vuln') {
        var fix = parse('dl-fix');
        rows.push({ label: t.rowFinal, note: t.rowFinalNoteVuln, due: fix ? addDays(fix, 14) : null, pendingText: t.rowFinalPendingVuln });
      } else {
        var notif = parse('dl-notif') || notifDue;
        rows.push({ label: t.rowFinal, note: t.rowFinalNoteInc, due: addMonth(notif) });
      }
      rows.push({ label: t.rowUsers, note: t.rowUsersNote, due: null, pendingText: t.rowUsersWhen });

      var nowMs = Date.now();
      out.innerHTML = '<h3>' + esc(type === 'vuln' ? t.resultVuln : t.resultIncident) + '</h3><ul class="deadlines">' + rows.map(function (r) {
        var cls = !r.due ? 'pending' : (r.due.getTime() < nowMs && !r.internal ? 'overdue' : '');
        var when = r.due ? (r.internal ? t.immediately : dtf.format(r.due)) : r.pendingText;
        var relTxt = r.due && !r.internal ? (r.due.getTime() < nowMs ? t.overdue + ' (' + rel(r.due) + ')' : rel(r.due)) : '';
        return '<li class="' + cls + '"><span class="d-label">' + esc(r.label) + '</span><span class="d-when">' + esc(when) + '</span>' +
          '<span class="d-note">' + esc(r.note) + '</span><span class="d-rel">' + esc(relTxt) + '</span></li>';
      }).join('') + '</ul>';

      lastText = (type === 'vuln' ? t.resultVuln : t.resultIncident) + '\n' + t.awareLabel + ': ' + dtf.format(aware) + '\n' +
        rows.map(function (r) { return '- ' + r.label + ': ' + (r.due ? (r.internal ? t.immediately : dtf.format(r.due)) : r.pendingText); }).join('\n');
    }

    form.addEventListener('input', compute);
    form.addEventListener('change', compute);
    el.querySelector('[data-copy]').addEventListener('click', function () {
      if (!lastText || !navigator.clipboard) return;
      navigator.clipboard.writeText(lastText).then(function () {
        var s = el.querySelector('[data-copied]');
        s.hidden = false;
        setTimeout(function () { s.hidden = true; }, 2500);
      });
    });
    compute();
  }

  CRA.tools = {
    'scope-check': function (el, lang) { wizard(el, CRA.content[lang].tools.scope, lang); },
    'role-finder': function (el, lang) { wizard(el, CRA.content[lang].tools.role, lang); },
    'deadline-calculator': function (el, lang) { deadlineCalc(el, lang); }
  };
})();
