(function () {
  "use strict";

  var app = document.getElementById("app");
  var progress = document.getElementById("progress");
  var installBtn = document.getElementById("installBtn");
  var sheet = document.getElementById("installSheet");

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }
  var PBUH = '<span class="pbuh">صلى الله عليه وسلم</span>';
  function fmt(s) {
    return esc(s).replace(/\uFDFA/g, PBUH);
  }
  function ar(n) {
    return String(n).replace(/\d/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[d]; });
  }
  function byId(id) {
    for (var i = 0; i < STORIES.length; i++) if (STORIES[i].id === id) return STORIES[i];
    return null;
  }
  function indexOf(id) {
    for (var i = 0; i < STORIES.length; i++) if (STORIES[i].id === id) return i;
    return -1;
  }

  var CHEV = '<svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>';
  var BACK = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
  var BOOK = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 016.5 3H19v15H6.5A2.5 2.5 0 004 20.5z"/><path d="M4 20.5A2.5 2.5 0 016.5 18H19v3H6.5"/></svg>';

  function row(story) {
    return '<a class="row" href="#/story/' + story.id + '">' +
      '<img src="' + story.thumb + '" alt="" loading="lazy" decoding="async" width="84" height="84">' +
      '<div class="txt">' +
        '<h3>' + esc(story.title) + '</h3>' +
        '<p>' + esc(story.teaser) + '</p>' +
        '<div class="meta">' + esc(story.kicker) + ' · ' + ar(story.minutes) + ' دقائق</div>' +
      '</div>' + CHEV + '</a>';
  }

  function homeView() {
    var featured = STORIES[0];
    var seerah = STORIES.filter(function (s) { return s.section === "seerah"; });
    var sahaba = STORIES.filter(function (s) { return s.section === "sahaba"; });

    var html = '<div class="view">';
    html += '<a class="hero" href="#/story/' + featured.id + '">' +
      '<img src="' + featured.image + '" alt="رسم توضيحي: ' + esc(featured.title) + '" fetchpriority="high">' +
      '<div class="hero-body">' +
        '<span class="badge">ابدأ من هنا</span>' +
        '<h1>' + esc(featured.title) + '</h1>' +
        '<p>' + esc(featured.teaser) + '</p>' +
        '<span class="cta">اقرأ القصة ' + CHEV + '</span>' +
      '</div></a>';

    html += '<div class="section-head"><h2>من السيرة النبوية</h2><span>' + ar(seerah.length) + ' قصص</span></div>';
    html += '<div class="list">' + seerah.map(row).join("") + '</div>';

    html += '<div class="section-head"><h2>من أصحاب النبي</h2><span>' + ar(sahaba.length) + ' قصص</span></div>';
    html += '<div class="list">' + sahaba.map(row).join("") + '</div>';

    html += '<div class="foot-note"><strong>عن الرسوم:</strong> كل صورة ترسم المكان أو الموقف نفسه، ولا تصوّر النبي ﷺ ولا أحدًا من الصحابة، ولا تُظهر وجوهًا.<br>' +
      '<strong>المصادر:</strong> صحيح البخاري، صحيح مسلم، سيرة ابن هشام. والمصدر مذكور في آخر كل قصة.</div>';
    html += '</div>';
    return html;
  }

  function storyView(story) {
    var i = indexOf(story.id);
    var prev = i > 0 ? STORIES[i - 1] : null;
    var next = i < STORIES.length - 1 ? STORIES[i + 1] : null;

    var html = '<div class="view">';
    html += '<div class="story-hero">' +
      '<img src="' + story.image + '" alt="رسم توضيحي: ' + esc(story.title) + '" fetchpriority="high">' +
      '<a class="back" href="#/" aria-label="رجوع">' + BACK + '</a></div>';

    html += '<div class="story-head">' +
      '<div class="story-kicker">' + esc(story.kicker) + '</div>' +
      '<h1 class="story-title">' + esc(story.title) + '</h1>' +
      '<div class="story-meta"><span>' + ar(story.minutes) + ' دقائق قراءة</span><span class="dot"></span><span>' +
        (story.section === "seerah" ? "من السيرة النبوية" : "من أصحاب النبي") + '</span></div>' +
      '</div>';

    html += '<div class="prose">' + story.paras.map(function (p) { return "<p>" + fmt(p) + "</p>"; }).join("") + '</div>';

    if (story.quote) {
      html += '<blockquote class="quote"><p>' + fmt(story.quote.text) + '</p><cite>' + esc(story.quote.ref) + '</cite></blockquote>';
    }

    html += '<div class="source">' + BOOK + '<span><strong>المصدر:</strong> ' + esc(story.source) + '</span></div>';

    html += '<nav class="pager">';
    html += prev
      ? '<a href="#/story/' + prev.id + '"><small>السابق</small>' + esc(prev.title) + '</a>'
      : '<a hidden></a>';
    html += next
      ? '<a class="next" href="#/story/' + next.id + '"><small>التالي</small>' + esc(next.title) + '</a>'
      : '<a class="next" href="#/"><small>تمت القصص</small>ارجع إلى الرئيسية</a>';
    html += '</nav></div>';
    return html;
  }

  function render() {
    var hash = location.hash.replace(/^#\/?/, "");
    var parts = hash.split("/");
    var html, title;

    if (parts[0] === "story" && byId(parts[1])) {
      var story = byId(parts[1]);
      html = storyView(story);
      title = story.title + " — سِيرة";
    } else {
      html = homeView();
      title = "سِيرة — قصص النبي ﷺ وأصحابه";
    }

    html = html.replace(/\uFDFA/g, PBUH);
    app.innerHTML = html;
    document.title = title;
    window.scrollTo(0, 0);
    updateProgress();
    app.focus({ preventScroll: true });
  }

  function updateProgress() {
    if (location.hash.indexOf("#/story/") === 0) {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      progress.style.width = (p * 100).toFixed(1) + "%";
    } else {
      progress.style.width = "0%";
    }
  }

  window.addEventListener("hashchange", render);
  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);

  /* ---------- install ---------- */
  var SINGLE = !!window.SINGLE_FILE;
  var deferredPrompt = null;
  var isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var standalone = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;

  window.addEventListener("beforeinstallprompt", function (e) {
    e.preventDefault();
    deferredPrompt = e;
    if (!standalone && !SINGLE) installBtn.hidden = false;
  });

  if (isIOS && !standalone && !SINGLE) installBtn.hidden = false;

  installBtn.addEventListener("click", function () {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then(function () { deferredPrompt = null; installBtn.hidden = true; });
      return;
    }
    sheet.hidden = false;
    document.getElementById("sheetBody").innerHTML = isIOS
      ? 'على الآيفون: اضغط زر المشاركة في سفاري، ثم «إضافة إلى الشاشة الرئيسية».'
      : 'من قائمة المتصفح اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».';
  });

  document.getElementById("sheetClose").addEventListener("click", function () { sheet.hidden = true; });
  sheet.addEventListener("click", function (e) { if (e.target === sheet) sheet.hidden = true; });

  window.addEventListener("appinstalled", function () { installBtn.hidden = true; });

  /* ---------- offline ---------- */
  if ("serviceWorker" in navigator && /^https?:/.test(location.protocol)) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }

  render();
})();
