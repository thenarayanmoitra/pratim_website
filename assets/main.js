/* pratimnarayan.com, interactions. No dependencies.
   Every page is complete before this runs. This file adds the menu,
   the red pen's moments of motion, the forms' inline states, the two
   step audit form, the A shortcut, the exit intent card, the drag on
   the row of posts, the time in India and tracking. All the scroll
   motion of homepage v2 is CSS. */
(function () {
  "use strict";

  /* ============================================================
     SETTINGS. The only lines you should ever need to change.
     ============================================================ */
  var CONFIG = {
    calLink: "pratimnarayan/discovery-call",
    calOrigin: "https://cal.com",
    formspree: "https://formspree.io/f/mwvzowbe",
    sendFileEndpoint: "/api/send-file",
    email: "pratimxnarayan@gmail.com"
  };

  var root = document.documentElement;
  /* where the assets live, worked out from this script's own address, so the
     pages work from disk, from a subfolder and on the live site alike */
  var ASSET_BASE = (function () {
    try { return new URL("./", document.currentScript.src).href; } catch (e) { return "/assets/"; }
  })();
  var hasIO = "IntersectionObserver" in window;
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function track(name, params) {
    try { if (typeof window.gtag === "function") window.gtag("event", name, params || {}); } catch (e) {}
  }
  function once(el, threshold, fn) {
    if (!el) return;
    if (!hasIO) { fn(); return; }
    var io = new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) { io.disconnect(); fn(); }
    }, { threshold: threshold });
    io.observe(el);
  }
  function pageName() { return location.pathname; }

  var yr = document.getElementById("yr");
  if (yr) yr.textContent = new Date().getFullYear();

  /* ============================================================
     THE MENU. Under 960 pixels the header shows a menu button that
     opens a full screen sheet. Focus stays inside it until it closes.
     ============================================================ */
  var menuBtn = document.getElementById("menuBtn");
  var sheet = document.getElementById("sheet");
  var menuClose = document.getElementById("menuClose");
  var inertable = [document.getElementById("top"), document.getElementById("main"), $(".news"), $(".foot"), document.getElementById("exit")].filter(Boolean);
  function openMenu() {
    if (!sheet || !sheet.hidden) return;
    sheet.hidden = false;
    root.classList.add("menu-open");
    menuBtn.setAttribute("aria-expanded", "true");
    inertable.forEach(function (el) { el.inert = true; });
    (menuClose || sheet).focus();
  }
  function closeMenu(returnFocus) {
    if (!sheet || sheet.hidden) return;
    sheet.hidden = true;
    root.classList.remove("menu-open");
    menuBtn.setAttribute("aria-expanded", "false");
    inertable.forEach(function (el) { el.inert = false; });
    if (returnFocus !== false) menuBtn.focus();
  }
  if (menuBtn && sheet) {
    menuBtn.addEventListener("click", openMenu);
    if (menuClose) menuClose.addEventListener("click", function () { closeMenu(true); });
    sheet.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]");
      if (a) closeMenu(false);
    });
    sheet.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.preventDefault(); closeMenu(true); return; }
      if (e.key !== "Tab") return;
      var focusables = $$("a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex='-1'])", sheet);
      if (!focusables.length) return;
      var first = focusables[0], last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    window.addEventListener("resize", function () { if (window.innerWidth > 960) closeMenu(false); });
  }

  /* ============================================================
     THE FORM ON SCREEN. While the form in the audit band, or the
     closing band of an inner page, is on screen, the exit card
     stays away. Once any form is sent, leadSent stays true.
     ============================================================ */
  var requestForm = $("#request");
  var requestOn = false, leadSent = false;
  if (requestForm && hasIO) {
    new IntersectionObserver(function (entries) {
      requestOn = entries[entries.length - 1].isIntersecting;
      if (requestOn) hideExit();
    }, { threshold: 0.05 }).observe(requestForm);
  }

  /* ============================================================
     THE RED PEN. Three small moments of motion, once each, on first
     view. The hero posts settle into the fan, the underline under
     the headline draws itself and the hero arrow draws itself. The
     stylesheet holds the start states, this adds is-in when the
     part is on screen. With reduced motion nothing is armed.
     ============================================================ */
  $$("[data-pen]").forEach(function (el) {
    if (!hasIO || reduceMotion) { el.classList.add("is-in"); return; }
    once(el, 0.3, function () { el.classList.add("is-in"); });
  });

  /* ============================================================
     HORIZONTAL ROWS. Native scrolling, arrows on desktop, a bar
     that shows how much is left. Never auto advance.
     ============================================================ */
  $$("[data-row]").forEach(function (row) {
    var trk = $(".row__track", row);
    var bar = $(".row__bar i", row);
    var arrows = $$("[data-dir]", row);
    if (!trk) return;
    var sync = function () {
      var max = trk.scrollWidth - trk.clientWidth;
      var x = trk.scrollLeft;
      if (bar) bar.style.setProperty("--s", Math.max(trk.clientWidth / trk.scrollWidth, Math.min((x + trk.clientWidth) / trk.scrollWidth, 1)).toFixed(4));
      arrows.forEach(function (b) {
        var dir = +b.getAttribute("data-dir");
        b.disabled = dir < 0 ? x <= 4 : x >= max - 4;
      });
    };
    trk.addEventListener("scroll", function () { requestAnimationFrame(sync); }, { passive: true });
    window.addEventListener("resize", sync);
    sync();
    arrows.forEach(function (b) {
      b.addEventListener("click", function () {
        var card = trk.querySelector(".row__item");
        var step = card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(trk).columnGap || 20) : 320;
        var n = Math.max(1, Math.floor(trk.clientWidth / step) - 1);
        trk.scrollBy({ left: +b.getAttribute("data-dir") * step * n, behavior: reduceMotion ? "auto" : "smooth" });
      });
    });
  });

  /* ============================================================
     BEFORE AND AFTER. A range input does the dragging, so touch,
     mouse and keyboard all work. The after image is clipped.
     ============================================================ */
  $$("[data-ba]").forEach(function (ba) {
    var range = $(".ba__range", ba);
    if (!range) return;
    var tracked = false;
    var set = function () {
      ba.style.setProperty("--split", range.value + "%");
      if (!tracked) { tracked = true; track("before_after_drag", { episode: ($("[data-episode]") || {}).getAttribute ? $("[data-episode]").getAttribute("data-episode") : "", where: range.id, page: pageName() }); }
    };
    range.addEventListener("input", set);
    range.addEventListener("change", set);
  });

  /* ============================================================
     THE SAMPLE AUDIT. Tabs flip between pages of the report.
     ============================================================ */
  var viewer = document.getElementById("viewer");
  if (viewer) {
    var tabs = $$('[role="tab"]', viewer);
    var sheets = $$(".sheet", viewer);
    var firstSheet = sheets[0];
    if (hasIO && !reduceMotion && firstSheet) {
      firstSheet.classList.remove("is-active");
      once(viewer, 0.2, function () { firstSheet.classList.add("is-active"); });
    }
    var showTab = function (tab, focus) {
      var panel = document.getElementById(tab.getAttribute("aria-controls"));
      if (!panel || tab.getAttribute("aria-selected") === "true") { if (focus) tab.focus(); return; }
      tabs.forEach(function (t) { var on = t === tab; t.setAttribute("aria-selected", on ? "true" : "false"); t.tabIndex = on ? 0 : -1; });
      sheets.forEach(function (s) { if (s === panel) return; s.hidden = true; s.classList.remove("is-active", "is-entering"); });
      panel.hidden = false;
      void panel.offsetWidth;
      panel.classList.add("is-entering");
      requestAnimationFrame(function () { panel.classList.add("is-active"); });
      if (focus) tab.focus();
      var bar = tab.parentNode;
      if (bar.scrollWidth > bar.clientWidth) bar.scrollTo({ left: Math.max(0, tab.offsetLeft - 16), behavior: reduceMotion ? "auto" : "smooth" });
      track("audit_sample_tab", { page: tab.querySelector(".vtab__name").textContent });
    };
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { showTab(tab, false); });
      tab.addEventListener("keydown", function (e) {
        var k = e.key, n = null;
        if (k === "ArrowDown" || k === "ArrowRight") n = tabs[(i + 1) % tabs.length];
        if (k === "ArrowUp" || k === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (k === "Home") n = tabs[0];
        if (k === "End") n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); showTab(n, true); }
      });
    });
  }

  /* ============================================================
     THE MONTHLY REPORT. One page, switched by client type.
     Sample numbers only, labelled as such on the page.
     ============================================================ */
  var REPORTS = {
    assoc: { who: "sample travel association", measure: "New member signups, event registrations, sponsor visibility and newsletter growth.", stats: [["18", "new member signups", "up 7 on August"], ["214", "summit registrations", "up 31%"], ["4,180", "newsletter subscribers", "up 260"]], drove: ["Member spotlight carousels on LinkedIn, reshared by the members themselves", "The early bird reminder email, opened by 46% of the list"], next: ["Sponsor posts move to Tuesdays, when members are most active", "A registration link goes on every speaker post"], weeks: ["Speaker of the week starts, one Reel from the venue", "Member spotlight, two carousels, the sponsor post", "Early bird closes, the reminder email, the countdown", "Behind the summit, the agenda carousel, the report"], ask: "Which three speakers can I announce first?" },
    dmc: { who: "sample DMC", measure: "Enquiries and bookings, traced through tracked links from every post and email.", stats: [["41", "enquiries from social and email", "up 15 on August"], ["7", "bookings traced to a post or email", "up 4"], ["4.2%", "email click rate", "up 1.1 points"]], drove: ["The packing list Reel that ended on comment BASECAMP", "A spring departures email to past guests"], next: ["A second guide for autumn treks, to grow the list", "Static quote posts are retired, they reached almost no one"], weeks: ["Departure of the month, dates and seats, one Reel", "The guide answers the five altitude questions", "The autumn guide goes out by email, carousel on the feed", "Guest photos from the last trek, credited, the report"], ask: "Can I publish the two spring departure dates this week?" },
    hotel: { who: "sample boutique hotel", measure: "Direct booking clicks against the OTAs, plus bookings from email offers.", stats: [["486", "direct booking clicks", "up 18%"], ["34%", "of bookings made direct", "up 5 points on the OTAs"], ["23", "bookings from the email offer", "new this month"]], drove: ["The monsoon offer email to past guests", "Room tour Reels with a link to book direct"], next: ["A weekday offer for remote workers", "A book direct button on every Instagram highlight"], weeks: ["A day here, hour by hour, carousel and one Reel", "The chef's week, two posts, the weekday offer email", "Guest photos reshared with credit, the local tip post", "The monsoon offer closes, the report"], ask: "Which weekday rate can I offer remote workers?" }
  };
  var page = document.getElementById("reportPage");
  var segs = $$("[data-report]");
  if (page && segs.length) {
    var setList = function (id, items) {
      var ul = document.getElementById(id);
      ul.innerHTML = "";
      items.forEach(function (t) { var li = document.createElement("li"); li.textContent = t; ul.appendChild(li); });
    };
    var showReport = function (btn, focus) {
      var r = REPORTS[btn.getAttribute("data-report")];
      if (!r) return;
      segs.forEach(function (s) { var on = s === btn; s.setAttribute("aria-selected", on ? "true" : "false"); s.tabIndex = on ? 0 : -1; });
      if (focus) btn.focus();
      document.getElementById("rpWho").textContent = r.who;
      document.getElementById("reportMeasure").textContent = r.measure;
      r.stats.forEach(function (s, i) {
        document.getElementById("rs" + (i + 1) + "v").textContent = s[0];
        document.getElementById("rs" + (i + 1) + "k").textContent = s[1];
        document.getElementById("rs" + (i + 1) + "d").textContent = s[2];
      });
      setList("rpDrove", r.drove);
      setList("rpNext", r.next);
      var weeks = document.getElementById("rpWeeks");
      if (weeks && r.weeks) {
        weeks.innerHTML = "";
        r.weeks.forEach(function (t, i) { var li = document.createElement("li"); var b = document.createElement("b"); b.textContent = "Week " + (i + 1); li.appendChild(b); li.appendChild(document.createTextNode(t)); weeks.appendChild(li); });
      }
      var ask = document.getElementById("rpAsk");
      if (ask && r.ask) ask.textContent = r.ask;
      page.classList.remove("is-swapping");
      void page.offsetWidth;
      page.classList.add("is-swapping");
      track("report_type", { type: btn.getAttribute("data-report") });
    };
    segs.forEach(function (btn, i) {
      btn.addEventListener("click", function () { showReport(btn, false); });
      btn.addEventListener("keydown", function (e) {
        var n = null;
        if (e.key === "ArrowRight") n = segs[(i + 1) % segs.length];
        if (e.key === "ArrowLeft") n = segs[(i - 1 + segs.length) % segs.length];
        if (n) { e.preventDefault(); showReport(n, true); }
      });
    });
  }

  /* ============================================================
     PLANS. Below 640px the table is three stacked cards, and this
     adds a control to show one tier at a time.
     ============================================================ */
  $$("[data-plans]").forEach(function (plans) {
    var sw = $(".plans__switch", plans);
    var btns = $$("[data-tier-btn]", plans);
    if (!sw || !btns.length) return;
    var mq = window.matchMedia("(max-width: 640px)");
    var apply = function () {
      if (mq.matches) { sw.hidden = false; if (!plans.getAttribute("data-tier")) plans.setAttribute("data-tier", "takeover"); }
      else { sw.hidden = true; plans.removeAttribute("data-tier"); }
    };
    var pick = function (b, focus) {
      btns.forEach(function (x) { var on = x === b; x.setAttribute("aria-selected", on ? "true" : "false"); x.tabIndex = on ? 0 : -1; });
      plans.setAttribute("data-tier", b.getAttribute("data-tier-btn"));
      if (focus) b.focus();
    };
    btns.forEach(function (b, i) {
      b.addEventListener("click", function () { pick(b, false); });
      b.addEventListener("keydown", function (e) {
        var n = null;
        if (e.key === "ArrowRight") n = btns[(i + 1) % btns.length];
        if (e.key === "ArrowLeft") n = btns[(i - 1 + btns.length) % btns.length];
        if (n) { e.preventDefault(); pick(n, true); }
      });
    });
    apply();
    if (mq.addEventListener) mq.addEventListener("change", apply);
  });

  /* ============================================================
     SELF CHECK. Seven questions, a score out of 10.
     ============================================================ */
  var checkQs = document.getElementById("checkQs");
  if (checkQs) {
    var qs = $$(".q", checkQs);
    var stepEl = document.getElementById("checkStep");
    var backBtn = document.getElementById("checkBack");
    var qbar = document.getElementById("checkBar");
    var play = document.getElementById("checkPlay");
    var result = document.getElementById("checkResult");
    var current = 0, advancing = null, started = false;
    var CIRC = 2 * Math.PI * 52;
    var answered = function () { return qs.filter(function (q) { return q.querySelector("input:checked"); }).length; };
    var goTo = function (i, back) {
      qs.forEach(function (q, j) { q.classList.toggle("is-active", j === i); q.classList.toggle("is-back", j === i && !!back); });
      current = i;
      stepEl.textContent = "Question " + (i + 1) + " of " + qs.length;
      backBtn.hidden = i === 0;
      qbar.style.setProperty("--q", (answered() / qs.length).toFixed(3));
    };
    var VERDICTS = [
      [8, "You're in good shape. The audit will find the smaller wins, and there are always a few."],
      [5, "Solid in places and leaking in others. The audit shows exactly where, with the numbers."],
      [0, "There's plenty of easy ground to win back. The audit shows you where to start."]
    ];
    var showResult = function () {
      var sum = 0, gaps = [];
      qs.forEach(function (q) {
        var input = q.querySelector("input:checked");
        var v = input ? parseFloat(input.value) : 0;
        sum += v;
        if (v < 1) gaps.push({ v: v, area: q.getAttribute("data-area"), text: q.getAttribute("data-gap") });
      });
      var score = Math.round(sum / qs.length * 10);
      gaps.sort(function (a, b) { return a.v - b.v; });
      var verdict = VERDICTS.filter(function (v) { return score >= v[0]; })[0][1];
      document.getElementById("checkVerdict").textContent = verdict;
      document.getElementById("checkScoreText").textContent = "You scored " + score + " out of 10.";
      var list = document.getElementById("checkGaps");
      list.innerHTML = "";
      (gaps.length ? gaps.slice(0, 3) : [{ area: "No gaps on these seven", text: "The full audit goes a lot deeper than seven questions." }]).forEach(function (g) {
        var li = document.createElement("li");
        var b = document.createElement("b");
        b.textContent = g.area;
        li.appendChild(b);
        li.appendChild(document.createTextNode(g.text));
        list.appendChild(li);
      });
      play.hidden = true;
      result.hidden = false;
      result.focus({ preventScroll: true });
      var fill = document.getElementById("dialFill");
      document.getElementById("dialNum").textContent = score;
      fill.style.strokeDasharray = CIRC.toFixed(2);
      fill.style.strokeDashoffset = CIRC.toFixed(2);
      requestAnimationFrame(function () { requestAnimationFrame(function () { fill.style.strokeDashoffset = (CIRC * (1 - score / 10)).toFixed(2); }); });
      try { sessionStorage.setItem("selfcheck_score", score + " out of 10"); } catch (e) {}
      track("selfcheck_complete", { score: score });
    };
    checkQs.addEventListener("change", function (e) {
      if (e.target.type !== "radio") return;
      if (!started) { started = true; track("selfcheck_start"); }
      qbar.style.setProperty("--q", (answered() / qs.length).toFixed(3));
      clearTimeout(advancing);
      advancing = setTimeout(function () { if (current < qs.length - 1) goTo(current + 1); else showResult(); }, reduceMotion ? 80 : 280);
    });
    backBtn.addEventListener("click", function () {
      clearTimeout(advancing);
      if (current > 0) goTo(current - 1, true);
      var q = qs[current].querySelector("input:checked") || qs[current].querySelector("input");
      if (q) q.focus();
    });
    document.getElementById("checkAgain").addEventListener("click", function () {
      $$("input", checkQs).forEach(function (i) { i.checked = false; });
      result.hidden = true;
      play.hidden = false;
      goTo(0);
      qs[0].querySelector("input").focus();
    });
    goTo(0);
  }

  /* the campaign tags on the address, remembered for the session and sent with every form */
  function utm() {
    var out = {};
    try {
      var q = new URLSearchParams(location.search);
      ["utm_source", "utm_medium", "utm_campaign", "utm_content"].forEach(function (k) {
        var v = q.get(k);
        if (v) { out[k] = v; sessionStorage.setItem(k, v); }
        else { v = sessionStorage.getItem(k); if (v) out[k] = v; }
      });
    } catch (e) {}
    return out;
  }

  /* ============================================================
     EMAIL CAPTURE. The checklist, the CV and the What If signup.
     Formspree records every request. The Netlify function emails
     the file for the checklist and the CV.
     ============================================================ */
  var COPY = {
    cv: { sent: "Sent. My CV is on its way to your inbox. If you don't see it in a couple of minutes, check your spam or promotions folder.", manual: "Got it. I'll email you my CV personally within one working day.", file: true },
    guide: { sent: "Sent. The checklist is on its way to your inbox. If you don't see it in a couple of minutes, check your spam or promotions folder.", manual: "Got it. I'll email you the checklist personally within one working day.", file: true },
    whatif: { sent: "You're on the list. One email per new episode, nothing else.", manual: "You're on the list. One email per new episode, nothing else.", file: false },
    newsletter: { sent: "You're on the list. Thank you.", manual: "You're on the list. Thank you.", file: false }
  };
  var selectedEngagement = "";
  $$("form.capture").forEach(function (form) {
    var kind = form.getAttribute("data-kind");
    var copy = COPY[kind];
    var input = form.querySelector('input[type="email"]');
    var status = form.querySelector(".capture__status");
    var btn = form.querySelector('button[type="submit"]');
    var honeypot = form.querySelector(".hp");
    if (!copy || !input) return;
    $$("input, select", form).forEach(function (el) {
      el.addEventListener("input", function () { el.removeAttribute("aria-invalid"); if (status && !form.classList.contains("is-done")) status.textContent = ""; });
      el.addEventListener("change", function () { el.removeAttribute("aria-invalid"); });
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var email = input.value.trim();
      if (!EMAIL_RE.test(email)) {
        input.setAttribute("aria-invalid", "true");
        status.textContent = "That email doesn't look quite right. Check it and try again.";
        input.focus();
        return;
      }
      var req = $$("[required]", form).filter(function (el) { return !el.value; });
      if (req.length) { req[0].setAttribute("aria-invalid", "true"); status.textContent = "Fill in the " + (req[0].name === "organisation" ? "organisation type" : req[0].name) + " too."; req[0].focus(); return; }
      if (honeypot && honeypot.value) { form.classList.add("is-done"); status.textContent = copy.sent; return; }
      btn.disabled = true;
      status.textContent = "Sending…";
      var fd = new FormData(form);
      fd.delete("company_website");
      if (selectedEngagement) fd.append("engagement", selectedEngagement);
      fd.set("_replyto", email);
      var recorded = fetch(form.action || CONFIG.formspree, { method: "POST", body: fd, headers: { Accept: "application/json" } }).then(function (r) { return r.ok; }).catch(function () { return false; });
      var delivered = copy.file
        ? fetch(CONFIG.sendFileEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ kind: kind, email: email, engagement: selectedEngagement }) }).then(function (r) { return r.ok; }).catch(function () { return false; })
        : Promise.resolve(false);
      Promise.all([recorded, delivered]).then(function (res) {
        if (res[0] || res[1]) {
          form.classList.add("is-done");
          leadSent = true;
          status.textContent = res[1] ? copy.sent : copy.manual;
          track("form_submit", { offer: kind, page: pageName() });
          track("generate_lead", { lead_type: kind, delivered: res[1] });
        } else {
          btn.disabled = false;
          status.innerHTML = "";
          status.appendChild(document.createTextNode("That didn't go through. Email me at "));
          var link = document.createElement("a");
          link.href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent(kind === "whatif" ? "What If episodes" : kind === "newsletter" ? "Newsletter signup" : kind === "cv" ? "CV request" : "Checklist request");
          link.textContent = CONFIG.email;
          status.appendChild(link);
          status.appendChild(document.createTextNode(" and I'll sort it out."));
        }
      });
    });
  });

  /* ============================================================
     THE TWO FIELD FORM. A website or Instagram handle and a work
     email, with the offer in a hidden field. It posts to Formspree.
     Once it is sent, one line replaces it and five optional
     questions are offered as a second submission. The free audit
     is the one offer. The quiet link under the button books a call.
     ============================================================ */
  function fldErr(input, msg) {
    var fld = input.closest(".fld, .af__step");
    if (!fld) return;
    var err = fld.querySelector(".fld__err");
    if (msg) {
      input.setAttribute("aria-invalid", "true");
      if (!err) {
        err = document.createElement("span");
        err.className = "fld__err";
        err.id = input.id + "-err";
        fld.appendChild(err);
        input.setAttribute("aria-describedby", err.id);
      }
      err.textContent = msg;
    } else {
      input.removeAttribute("aria-invalid");
      if (err) err.textContent = "";
    }
  }
  var quickWraps = $$("[data-quick-wrap]");
  var currentOffer = "audit";
  quickWraps.forEach(function (wrap) {
    var form = $("[data-quick]", wrap);
    var f = form.elements;
    var btn = form.querySelector('button[type="submit"]');
    var status = $(".form__status", form);
    var fine = $("[data-quick-fine]", wrap);
    var done = $(".quick__done", wrap);
    var more = $("[data-quick-more]", wrap);
    var thanks = $("[data-quick-thanks]", wrap);
    var where = form.getAttribute("data-where") || "";
    var u = utm();
    Object.keys(u).forEach(function (k) { if (f[k]) f[k].value = u[k]; });

    var checks = {
      handle: function (v) { return v.trim().length > 1 ? "" : "Add your website or Instagram handle."; },
      email: function (v) { return EMAIL_RE.test(v.trim()) ? "" : "That email doesn't look quite right."; }
    };
    ["handle", "email"].forEach(function (k) {
      f[k].addEventListener("input", function () { fldErr(f[k], ""); });
      f[k].addEventListener("blur", function () { if (f[k].value.trim()) fldErr(f[k], checks[k](f[k].value)); });
    });

    function showDone() {
      form.hidden = true;
      if (fine) fine.hidden = true;
      var privacyLine = $("[data-quick-privacy]", wrap);
      if (privacyLine) privacyLine.hidden = true;
      if (more) { more.elements.handle.value = f.handle.value.trim(); more.elements.email.value = f.email.value.trim(); }
      done.hidden = false;
      done.focus({ preventScroll: true });
      leadSent = true;
      hideExit();
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var bad = null;
      ["handle", "email"].forEach(function (k) {
        var msg = checks[k](f[k].value);
        fldErr(f[k], msg);
        if (msg && !bad) bad = f[k];
      });
      if (bad) { bad.focus(); return; }
      if (f.company_website && f.company_website.value) { showDone(); return; }
      var offer = wrap.getAttribute("data-offer") || "audit";
      var handle = f.handle.value.trim();
      btn.disabled = true;
      status.textContent = "Sending…";
      var fd = new FormData(form);
      fd.set("handle", handle);
      fd.set("_subject", f.offer.value + ", from " + handle.replace(/^https?:\/\//i, ""));
      fd.set("_replyto", f.email.value.trim());
      fd.delete("company_website");
      fetch(form.action, { method: "POST", body: fd, headers: { Accept: "application/json" } })
        .then(function (r) { return r.ok; })
        .catch(function () { return false; })
        .then(function (ok) {
          btn.disabled = false;
          if (ok) {
            status.textContent = "";
            showDone();
            track("form_submit", { offer: offer, page: pageName(), location: where });
            track("generate_lead", { lead_type: offer });
          } else {
            status.innerHTML = "";
            status.appendChild(document.createTextNode("That didn't go through. Email me at "));
            var link = document.createElement("a");
            link.href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent(f.offer.value) + "&body=" + encodeURIComponent(handle);
            link.textContent = CONFIG.email;
            status.appendChild(link);
            status.appendChild(document.createTextNode(" and I'll start on it."));
          }
        });
    });

    wireMore(wrap, where);
  });

  /* the five optional questions, offered once a form is sent. A second,
     optional submission. Shared by the two field form and the two step form. */
  function wireMore(wrap, where) {
    var done = $(".quick__done", wrap);
    var more = $("[data-quick-more]", wrap);
    var thanks = $("[data-quick-thanks]", wrap);
    if (more) {
      more.addEventListener("submit", function (e) {
        e.preventDefault();
        var m = more.elements;
        var mbtn = more.querySelector('button[type="submit"]');
        var mstatus = $(".form__status", more);
        var finish = function () { more.hidden = true; if (thanks) { thanks.hidden = false; } done.focus({ preventScroll: true }); };
        if (!m.decider.value.trim() && !m.goal.value && !m.organisation.value && !m.country.value.trim() && !m.budget.value.trim()) { finish(); return; }
        mbtn.disabled = true;
        mstatus.textContent = "Sending…";
        var fd = new FormData(more);
        fd.set("_subject", "More detail, from " + m.handle.value.replace(/^https?:\/\//i, ""));
        fd.set("_replyto", m.email.value);
        fetch(more.action, { method: "POST", body: fd, headers: { Accept: "application/json" } })
          .then(function (r) { return r.ok; })
          .catch(function () { return false; })
          .then(function (ok) {
            mbtn.disabled = false;
            if (ok) {
              mstatus.textContent = "";
              finish();
              track("form_submit", { offer: wrap.getAttribute("data-offer") || "audit", page: pageName(), location: where, step: "details" });
            } else {
              mstatus.textContent = "That didn't go through. Your request itself is with me, so there is nothing more you need to do.";
            }
          });
      });
    }
  }

  /* ============================================================
     THE TWO STEP AUDIT FORM, homepage v2. Step 1 takes the website
     or handle. Step 2 asks where to send the audit for it. Only
     step 2 sends. Then the same thank you line and optional
     questions as the two field form. Without JavaScript both fields
     show and the form posts to Formspree as it is.
     ============================================================ */
  var HANDLE_MSG = "Add your website or Instagram handle.";
  var EMAIL_MSG = "That email doesn't look quite right.";
  function siteName(v) { return v.trim().replace(/^https?:\/\//i, "").replace(/^www\./i, "").replace(/\/+$/, ""); }
  $$("[data-audit2]").forEach(function (wrap) {
    var form = $(".af__form", wrap);
    var f = form.elements;
    var status = $(".form__status", form);
    var sendBtn = $("[data-send]", form);
    var label = $("[data-email-label]", form);
    var done = $(".quick__done", wrap);
    var more = $("[data-quick-more]", wrap);
    var where = form.getAttribute("data-where") || "audit";
    var u = utm();
    Object.keys(u).forEach(function (k) { if (f[k]) f[k].value = u[k]; });
    f.handle.addEventListener("input", function () { fldErr(f.handle, ""); });
    f.email.addEventListener("input", function () { fldErr(f.email, ""); });

    function toStep2() {
      var name = siteName(f.handle.value);
      label.textContent = "Where should I send the audit for " + name + "?";
      wrap.classList.add("is-step2");
      f.email.focus();
      track("form_step", { form: where, step: 2, page: pageName() });
    }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!wrap.classList.contains("is-step2")) {
        if (f.handle.value.trim().length < 2) { fldErr(f.handle, HANDLE_MSG); f.handle.focus(); return; }
        fldErr(f.handle, "");
        toStep2();
        return;
      }
      if (!EMAIL_RE.test(f.email.value.trim())) { fldErr(f.email, EMAIL_MSG); f.email.focus(); return; }
      fldErr(f.email, "");
      var handle = f.handle.value.trim();
      var showDone = function () {
        form.hidden = true;
        if (more) { more.elements.handle.value = handle; more.elements.email.value = f.email.value.trim(); }
        done.hidden = false;
        done.focus({ preventScroll: true });
        leadSent = true;
        if (where !== "exit") hideExit();
      };
      if (f.company_website && f.company_website.value) { showDone(); return; }
      sendBtn.disabled = true;
      status.textContent = "Sending…";
      var fd = new FormData(form);
      fd.set("handle", handle);
      fd.set("_subject", f.offer.value + ", from " + siteName(handle));
      fd.set("_replyto", f.email.value.trim());
      fd.delete("company_website");
      fetch(form.action, { method: "POST", body: fd, headers: { Accept: "application/json" } })
        .then(function (r) { return r.ok; })
        .catch(function () { return false; })
        .then(function (ok) {
          sendBtn.disabled = false;
          if (ok) {
            status.textContent = "";
            showDone();
            track("form_submit", { offer: "audit", page: pageName(), location: where });
            track("generate_lead", { lead_type: "audit" });
          } else {
            status.innerHTML = "";
            status.appendChild(document.createTextNode("That didn't go through. Email me at "));
            var link = document.createElement("a");
            link.href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent(f.offer.value) + "&body=" + encodeURIComponent(handle);
            link.textContent = CONFIG.email;
            status.appendChild(link);
            status.appendChild(document.createTextNode(" and I'll start on it."));
          }
        });
    });
    wireMore(wrap, where);
  });

  /* ============================================================
     QUESTIONS. On the page they are plain headings with every
     answer open. Under 760 pixels each heading becomes a button
     with aria-expanded and all but the first fold away. Above 760
     they go back to plain headings.
     ============================================================ */
  var qaMq = window.matchMedia ? window.matchMedia("(max-width: 760px)") : null;
  var ICON_QA = '<svg class="qa__icon" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M3 9h12"></path><path d="M9 3v12"></path></svg>';
  function foldQuestions(on) {
    $$("[data-qas]").forEach(function (group) {
      group.classList.toggle("is-acc", on);
      $$(".qa", group).forEach(function (qa, i) {
        var h = $(".qa__q", qa), a = $(".qa__a", qa), btn = $(".qa__btn", qa);
        if (on && !btn) {
          btn = document.createElement("button");
          btn.type = "button";
          btn.className = "qa__btn";
          btn.setAttribute("aria-controls", a.id);
          while (h.firstChild) btn.appendChild(h.firstChild);
          btn.insertAdjacentHTML("beforeend", ICON_QA);
          h.appendChild(btn);
          var open = i === 0;
          btn.setAttribute("aria-expanded", open ? "true" : "false");
          qa.classList.toggle("is-folded", !open);
          btn.addEventListener("click", function () {
            var now = btn.getAttribute("aria-expanded") !== "true";
            btn.setAttribute("aria-expanded", now ? "true" : "false");
            qa.classList.toggle("is-folded", !now);
          });
        } else if (!on && btn) {
          var icon = $(".qa__icon", btn);
          if (icon) icon.remove();
          while (btn.firstChild) h.appendChild(btn.firstChild);
          btn.remove();
          qa.classList.remove("is-folded");
        }
      });
    });
  }
  if (qaMq) {
    foldQuestions(qaMq.matches);
    if (qaMq.addEventListener) qaMq.addEventListener("change", function () { foldQuestions(qaMq.matches); });
  }

  /* the row of posts scrolls sideways on a phone. When it does, the keyboard can reach it. */
  function postsRow() {
    $$(".posts").forEach(function (row) {
      if (row.scrollWidth > row.clientWidth + 2) row.tabIndex = 0; else row.removeAttribute("tabindex");
    });
  }
  postsRow();
  window.addEventListener("resize", postsRow);

  /* form_start, once for each form, on the first focus of a field */
  $$("form").forEach(function (form) {
    var name = form.getAttribute("data-where") || form.getAttribute("data-kind") || form.getAttribute("data-preset") || (form.hasAttribute("data-quick-more") ? "details" : form.id || "form");
    form.addEventListener("focusin", function onStart(e) {
      if (!e.target.matches || !e.target.matches("input:not([type=hidden]), select, textarea")) return;
      form.removeEventListener("focusin", onStart);
      track("form_start", { form: name, page: pageName() });
    });
  });

  /* ============================================================
     PRESS A. On a computer with a mouse or trackpad, A goes to the
     audit form, puts the cursor in its first field and pulses a red
     ring round the form once. Ignored while typing in a field, when
     a modifier key is held, and while the menu is open. On a page
     without the form it goes to the form on the homepage. The hint
     in the header shows under the same conditions. A is the only
     shortcut.
     ============================================================ */
  var keyMq = window.matchMedia ? window.matchMedia("(hover: hover) and (pointer: fine)") : null;
  function auditTarget() {
    return $("#request [data-audit2]") || $("#request .reqbox") || document.getElementById("request");
  }
  function firstField(box) {
    return $$("input, select, textarea", box).filter(function (el) { return el.type !== "hidden" && !el.classList.contains("hp") && el.offsetParent !== null; })[0];
  }
  document.addEventListener("keydown", function (e) {
    if (!keyMq || !keyMq.matches || e.repeat) return;
    if (e.key !== "a" && e.key !== "A") return;
    if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    var t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (sheet && !sheet.hidden) return;
    var box = auditTarget();
    track("audit_shortcut", { page: pageName() });
    track("cta_click", { location: "key_a", offer: "audit", page: pageName() });
    e.preventDefault();
    if (!box) {
      var home = document.querySelector(".wordmark[href]");
      location.href = (home ? home.getAttribute("href") : "/") + "#audit";
      return;
    }
    var field = firstField(box);
    (document.getElementById("audit") || box).scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    if (field) field.focus({ preventScroll: true });
    callForm(0);
  });

  /* ============================================================
     THE CALL TO THE FORM. Whenever something sends the visitor to
     the form (the A key, a button, or an address that ends in
     #audit or #request), a single red ring pulses round it once.
     With reduced motion the ring shows without the pulse.
     ============================================================ */
  var callTimer = null;
  function callForm(delay) {
    var box = auditTarget();
    if (!box || box === document.getElementById("request")) return;
    clearTimeout(callTimer);
    callTimer = setTimeout(function () {
      box.classList.toggle("is-called", false);
      void box.offsetWidth;
      box.classList.add("is-called");
      callTimer = setTimeout(function () { box.classList.toggle("is-called", false); }, 1800);
    }, delay == null ? 450 : delay);
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href]");
    if (a && /^#(request|audit|lead)$/.test(a.getAttribute("href"))) callForm();
  });
  if (/^#(request|audit|lead)$/.test(location.hash)) callForm(700);

  /* ============================================================
     THE TIME IN INDIA, in the footer. 10.57 am, every 30 seconds.
     Without JavaScript the whole phrase stays out.
     ============================================================ */
  var clockWrap = $("[data-clock-wrap]");
  var clocks = $$("[data-clock]");
  function tick() {
    try {
      var t = new Date().toLocaleTimeString("en-GB", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true }).replace(":", ".");
      clocks.forEach(function (el) { el.textContent = t; });
      if (clockWrap) clockWrap.hidden = false;
    } catch (err) {}
  }
  if (clocks.length) { tick(); setInterval(tick, 30000); }

  /* ============================================================
     THE ROW OF POSTS. It scrolls sideways with a swipe, a trackpad
     or the keyboard. With a mouse it can be dragged too.
     ============================================================ */
  $$("[data-drag]").forEach(function (row) {
    var down = false, moved = false, startX = 0, startLeft = 0;
    row.addEventListener("pointerdown", function (e) {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      down = true; moved = false; startX = e.clientX; startLeft = row.scrollLeft;
    });
    row.addEventListener("pointermove", function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 4) { moved = true; row.classList.add("is-dragging"); try { row.setPointerCapture(e.pointerId); } catch (err) {} }
      if (moved) row.scrollLeft = startLeft - dx;
    });
    var end = function (e) {
      if (!down) return;
      down = false;
      if (!moved) return;
      row.classList.toggle("is-dragging", false);
      try { row.releasePointerCapture(e.pointerId); } catch (err) {}
      /* settle on the nearest card, as the snap would */
      var pad = parseFloat(getComputedStyle(row).scrollPaddingLeft) || 0;
      var best = row.scrollLeft, dist = Infinity;
      $$(".flow__c", row).forEach(function (c) { var x = c.offsetLeft - pad; var d = Math.abs(x - row.scrollLeft); if (d < dist) { dist = d; best = x; } });
      row.scrollTo({ left: best, behavior: reduceMotion ? "auto" : "smooth" });
    };
    row.addEventListener("pointerup", end);
    row.addEventListener("pointercancel", end);
    /* a drag is not a click */
    row.addEventListener("click", function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  });

  /* ============================================================
     THE COOKIE NOTICE. Google Analytics may not use cookies for a
     visitor in Europe until they allow it. The page sets that
     before Analytics starts. This shows the notice to visitors in
     Europe who have not chosen, and to anyone who presses Cookies
     in the footer. The choice is kept in the browser.
     ============================================================ */
  var consentBox = document.getElementById("consent");
  var cookieBtn = document.getElementById("cookieBtn");
  function inEurope() {
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      return /^Europe\//.test(tz) || /^(Atlantic\/(Reykjavik|Canary|Madeira|Azores|Faroe)|Arctic\/Longyearbyen)$/.test(tz);
    } catch (e) { return false; }
  }
  function showConsent(focus) {
    consentBox.hidden = false;
    document.body.classList.add("has-consent");
    hideExit();
    if (focus) document.getElementById("consentYes").focus();
  }
  function setConsent(value) {
    try { localStorage.setItem("pn_consent", value); } catch (e) {}
    try { if (typeof window.gtag === "function") window.gtag("consent", "update", { analytics_storage: value }); } catch (e) {}
    consentBox.hidden = true;
    document.body.classList.remove("has-consent");
    if (cookieBtn && document.activeElement === document.body) cookieBtn.focus();
  }
  if (consentBox) {
    var storedConsent = null;
    try { storedConsent = localStorage.getItem("pn_consent"); } catch (e) {}
    if (!storedConsent && inEurope()) showConsent(false);
    document.getElementById("consentYes").addEventListener("click", function () { setConsent("granted"); });
    document.getElementById("consentNo").addEventListener("click", function () { setConsent("denied"); });
    if (cookieBtn) {
      cookieBtn.hidden = false;
      cookieBtn.addEventListener("click", function () { showConsent(true); });
    }
  }

  /* ============================================================
     THE EXIT INTENT CARD. A card at the bottom right, with nothing
     blocked behind it. On a computer it shows when the pointer
     leaves through the top of the window, on a phone at 70% of the
     page. Once a visit, never in the first 8 seconds, never while
     the form is on screen, never after a form is sent and not for
     the set number of days after it is closed. The close button,
     No thanks and Escape close it, and focus goes back where it was.
     ============================================================ */
  var exitCard = document.getElementById("exit");
  var exitDone = false, exitFrom = null;
  var started = Date.now();
  function exitAllowed() {
    if (!exitCard || exitDone || leadSent || requestOn) return false;
    if (Date.now() - started < 8000) return false;
    if (sheet && !sheet.hidden) return false;
    if (consentBox && !consentBox.hidden) return false;
    var el = document.activeElement;
    if (el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return false;
    return true;
  }
  function showExit(why) {
    if (!exitAllowed()) return;
    exitDone = true;
    exitFrom = document.activeElement;
    exitCard.hidden = false;
    exitCard.classList.add("is-in");
    try { sessionStorage.setItem("pn_exit", "1"); } catch (e) {}
    var h = document.getElementById("exit-title");
    if (h) h.focus({ preventScroll: true });
    track("popup_view", { trigger: why, page: pageName() });
  }
  function hideExit(byVisitor) {
    if (!exitCard || exitCard.hidden) return;
    var hadFocus = exitCard.contains(document.activeElement);
    exitCard.hidden = true;
    exitCard.classList.toggle("is-in", false);
    if (byVisitor) {
      try { localStorage.setItem("pn_nudge_closed", String(Date.now())); } catch (e) {}
      track("popup_close", { page: pageName(), sent: leadSent });
    }
    if (hadFocus && exitFrom && exitFrom.focus && exitFrom !== document.body && document.contains(exitFrom)) exitFrom.focus({ preventScroll: true });
  }
  if (exitCard) {
    var exitDays = +exitCard.getAttribute("data-days") || 14;
    try {
      var closedAt = +localStorage.getItem("pn_nudge_closed") || 0;
      if (sessionStorage.getItem("pn_exit") === "1" || (closedAt && Date.now() - closedAt < exitDays * 864e5)) exitDone = true;
    } catch (e) {}
    $$("[data-exit-close]", exitCard).forEach(function (b) { b.addEventListener("click", function () { hideExit(true); }); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !exitCard.hidden) { e.preventDefault(); hideExit(true); } });
    if (!exitDone) {
      if (keyMq && keyMq.matches) {
        document.addEventListener("mouseout", function (e) {
          if (!e.relatedTarget && e.clientY <= 0) showExit("leave");
        });
      } else {
        var exitScroll = function () {
          if (exitDone) { window.removeEventListener("scroll", exitScroll); return; }
          var h = document.documentElement.scrollHeight - window.innerHeight;
          if (h > 0 && (window.scrollY || 0) / h >= 0.7) showExit("scroll");
        };
        window.addEventListener("scroll", exitScroll, { passive: true });
      }
    }
  }

  /* ============================================================
     TRACKING. One listener for the buttons that matter.
     ============================================================ */
  document.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target : null;
    if (!t) return;
    var cta = t.closest("[data-cta]");
    if (cta) track("cta_click", { location: cta.getAttribute("data-cta"), offer: cta.getAttribute("data-offer") || "", page: pageName() });
    var wa = t.closest("[data-whatsapp]");
    if (wa) track("whatsapp_click", { location: wa.getAttribute("data-whatsapp"), page: pageName() });
    var wc = t.closest("[data-whatif-cta]");
    if (wc) track("whatif_cta_click", { offer: wc.getAttribute("data-whatif-cta"), episode: (document.querySelector("[data-episode]") || { getAttribute: function () { return ""; } }).getAttribute("data-episode") });
  });
  var ep = document.querySelector("[data-episode]");
  if (ep) track("whatif_episode_view", { episode: ep.getAttribute("data-episode"), page: pageName() });

  /* ============================================================
     BOOKING. Every "Book a call" link is a plain link to cal.com.
     Once the Cal embed has loaded, clicks open it in a popup.
     ============================================================ */
  var NS = "discovery-call";
  var calReady = false, calRequested = false;
  function loadCal() {
    if (calRequested) return;
    calRequested = true;
    (function (C, A, L) {
      var p = function (a, ar) { a.q.push(ar); };
      var d = C.document;
      C.Cal = C.Cal || function () {
        var cal = C.Cal, ar = arguments;
        if (!cal.loaded) {
          cal.ns = {}; cal.q = cal.q || [];
          var s = d.createElement("script");
          s.src = A; s.async = true;
          s.onload = function () { calReady = true; };
          d.head.appendChild(s);
          cal.loaded = true;
        }
        if (ar[0] === L) {
          var api = function () { p(api, arguments); };
          var namespace = ar[1];
          api.q = api.q || [];
          if (typeof namespace === "string") { cal.ns[namespace] = cal.ns[namespace] || api; p(cal.ns[namespace], ar); p(cal, ["initNamespace", namespace]); }
          else { p(cal, ar); }
          return;
        }
        p(cal, ar);
      };
    })(window, "https://app.cal.com/embed/embed.js", "init");
    window.Cal("init", NS, { origin: CONFIG.calOrigin });
    window.Cal.ns[NS]("ui", { cssVarsPerTheme: { light: { "cal-brand": "#CC0000" }, dark: { "cal-brand": "#EA9999" } }, hideEventTypeDetails: false, layout: "month_view" });
  }
  ["pointerover", "touchstart", "focusin"].forEach(function (type) {
    document.addEventListener(type, function onIntent(e) {
      if (e.target.closest && e.target.closest("[data-book]")) { loadCal(); document.removeEventListener(type, onIntent, true); }
    }, { capture: true, passive: true });
  });
  function bookingNotes() {
    var phrases = { "A monthly engagement": "a monthly engagement", "A fixed project": "a fixed project", "White label": "white label work" };
    return selectedEngagement ? "Interested in " + (phrases[selectedEngagement] || selectedEngagement.toLowerCase()) : "";
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-book]");
    if (!a) return;
    var placement = a.getAttribute("data-book");
    track("book_call_click", { placement: placement, engagement: selectedEngagement || "none", page: pageName() });
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    if (!calReady || !window.Cal || !window.Cal.ns || !window.Cal.ns[NS]) return;
    e.preventDefault();
    var config = { layout: "month_view" };
    var notes = placement === "work-with-me" ? bookingNotes() : "";
    if (notes) config.notes = notes;
    window.Cal.ns[NS]("modal", { calLink: CONFIG.calLink, config: config });
  });
  var hireBook = document.getElementById("hireBook");
  var hireNote = document.getElementById("hireNote");
  $$('input[name="engagement"]').forEach(function (radio) {
    radio.addEventListener("change", function () {
      if (!radio.checked) return;
      selectedEngagement = radio.value;
      track("engagement_select", { engagement: selectedEngagement });
      if (hireBook) hireBook.href = "https://cal.com/" + CONFIG.calLink + "?notes=" + encodeURIComponent(bookingNotes());
      if (hireNote) hireNote.textContent = selectedEngagement + " it is. That goes into your booking, so we start in the right place.";
    });
  });
})();
