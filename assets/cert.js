/* تصميم شهادة الإكمال. اسم الموقِّع ومسمّاه في assets/data.js تحت "signer".
   التصميم بمقاس ثابت (A4 أفقي) يُصغَّر تلقائياً على الشاشات الضيقة ويُطبع بحجمه الكامل. */
(function () {
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function burst(cx, cy, ro, ri, n) {
    var p = [];
    for (var i = 0; i < n * 2; i++) {
      var r = i % 2 ? ri : ro;
      var a = Math.PI * i / n;
      p.push((cx + r * Math.sin(a)).toFixed(1) + "," + (cy - r * Math.cos(a)).toFixed(1));
    }
    return p.join(" ");
  }

  function corner(c) {
    return '<svg class="co ' + c + '" viewBox="0 0 100 100" aria-hidden="true">' +
      '<g fill="none" stroke="#b8892b" stroke-linecap="round">' +
      '<path d="M6 94V34C6 18 18 6 34 6h60" stroke-width="2.4"/>' +
      '<path d="M16 94V38c0-12 10-22 22-22h56" stroke-width="1"/>' +
      '<path d="M6 6l26 26" stroke-width="1.4"/>' +
      '</g>' +
      '<circle cx="34" cy="34" r="6" fill="#b8892b"/>' +
      '<circle cx="34" cy="34" r="2.4" fill="#fffdf7"/>' +
      '</svg>';
  }

  var SHIELD = "M80 40l24 9v21c0 17-11 28-24 35-13-7-24-18-24-35V49z";

  function seal() {
    return '<svg class="cseal" viewBox="0 0 160 200" aria-hidden="true">' +
      '<defs><linearGradient id="gg" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="#ecd07a"/>' +
      '<stop offset=".5" stop-color="#b8892b"/>' +
      '<stop offset="1" stop-color="#8a6420"/>' +
      '</linearGradient></defs>' +
      '<polygon points="56,118 42,192 66,176 80,196 80,118" fill="#14213d"/>' +
      '<polygon points="104,118 118,192 94,176 80,196 80,118" fill="#27407a"/>' +
      '<polygon points="' + burst(80, 80, 76, 68, 30) + '" fill="url(#gg)"/>' +
      '<circle cx="80" cy="80" r="58" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="2"/>' +
      '<circle cx="80" cy="80" r="52" fill="#fffdf7" fill-opacity=".16"/>' +
      '<path d="' + SHIELD + '" fill="#14213d"/>' +
      '<path d="M68 76l9 9 16-18" fill="none" stroke="#ecd07a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>';
  }

  var fl = null;

  function fonts() {
    if (fl) return fl;
    fl = new Promise(function (res) {
      var l = document.createElement("link");
      l.rel = "stylesheet";
      l.href = "https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Great+Vibes&display=swap";
      l.onload = res;
      l.onerror = res;
      document.head.appendChild(l);
      setTimeout(res, 3000);
    }).then(function () {
      return Promise.all([
        document.fonts.load("700 40px Amiri", "ColdSevenLabs شهادة"),
        document.fonts.load('40px "Great Vibes"', "Abdul")
      ]).catch(function () {});
    });
    return fl;
  }

  var sized = false;

  function fitSig() {
    var e = document.querySelector(".sg");
    if (!e) return;
    var fs = 54;
    e.style.fontSize = fs + "px";
    while (e.scrollWidth > e.clientWidth && fs > 24) {
      fs -= 2;
      e.style.fontSize = fs + "px";
    }
  }

  function fit() {
    var w = document.getElementById("certw");
    var c = document.getElementById("cert");
    if (!w || !c) return;
    var s = Math.min(1, w.parentNode.clientWidth / 1123);
    c.style.transform = "scale(" + s + ")";
    w.style.width = (1123 * s) + "px";
    w.style.height = (794 * s) + "px";
  }

  window.drawCert = function (a, c) {
    var S = c.S;
    var D = c.D;
    var ar = c.ar;
    var sg = D.signer || { name: "", title: "" };

    if (!S.certId) {
      var d0 = new Date(S.doneDate || Date.now());
      S.certId = "THG-" + d0.getFullYear() +
        ("0" + (d0.getMonth() + 1)).slice(-2) +
        ("0" + d0.getDate()).slice(-2) + "-" +
        Math.random().toString(16).slice(2, 6).toUpperCase();
      c.persist();
    }

    var dt = new Date(S.doneDate || Date.now()).toLocaleDateString("ar", {
      year: "numeric",
      month: "long",
      day: "numeric"
    });
    var best = S.ex.best || 0;

    a.innerHTML =
      '<label for="cname">اكتب اسمك كما تريده أن يظهر في الشهادة</label>' +
      '<input class="gs" id="cname" maxlength="40" autocomplete="name" placeholder="الاسم الكامل">' +
      '<div class="certw" id="certw">' +
      '<div class="cert" id="cert">' +
      '<div class="cf1"></div><div class="cf2"></div>' +
      corner("tl") + corner("tr") + corner("bl") + corner("br") +
      '<svg class="wm" viewBox="0 0 160 190" aria-hidden="true">' +
      '<path d="M80 14l62 24v54c0 40-26 64-62 84-36-20-62-44-62-84V38z" fill="none" stroke="#b8892b" stroke-width="2.5"/>' +
      '<path d="M80 34l48 18.5v42c0 33-22 54-48 68-26-14-48-35-48-68v-42z" fill="none" stroke="#b8892b" stroke-width="1"/>' +
      '</svg>' +
      '<div class="ci">' +
      '<div class="cbrand"><i></i>ColdSevenLabs<small>أكاديمية أمن الذكاء الاصطناعي</small></div>' +
      '<h2>شهادة إكمال</h2>' +
      '<div class="cen">Certificate of Completion</div>' +
      '<div class="cdiv"><span></span></div>' +
      '<div class="cpre">تشهد أكاديمية «ColdSevenLabs» بأن</div>' +
      '<div class="cname" id="cn"></div>' +
      '<div class="cline"></div>' +
      '<p class="cbody">قد أتمّ بنجاح مسار أمن الذكاء الاصطناعي، ويشمل ' +
      ar(D.lessons.length) + ' دروس و' + ar(D.labs.length) +
      ' معامل عملية، واجتاز الاختبار النهائي بنتيجة ' + ar(best) +
      '٪ (المستوى: ' + c.level(best) + ').</p>' +
      '</div>' +
      '<div class="cfoot">' +
      '<div class="cdate"><b>' + esc(dt) + '</b><span></span><small>تاريخ الإكمال</small></div>' +
      seal() +
      '<div class="csig"><div class="sg">' + esc(sg.name) + '</div><span></span><b>' +
      esc(sg.name) + '</b><small>' + esc(sg.title) + '</small></div>' +
      '</div>' +
      '<div class="cid">رقم الشهادة: ' + esc(S.certId) +
      ' · شهادة إكمال تعليمية صادرة من موقع ColdSevenLabs، وليست شهادة معتمدة من جهة رسمية.</div>' +
      '</div>' +
      '</div>' +
      '<div class="btns noprint"><button class="btn p" id="print" type="button">طباعة / حفظ PDF</button></div>' +
      '<p class="noprint cap" id="pmsg"></p>';

    var inp = document.getElementById("cname");
    var cn = document.getElementById("cn");

    function setName() {
      var n = S.name || "";
      cn.textContent = n || "اسمك هنا";
      cn.style.fontSize = (n.length > 30 ? 42 : n.length > 22 ? 50 : n.length > 16 ? 58 : 64) + "px";
      cn.style.opacity = n ? 1 : .35;
    }

    inp.value = S.name || "";
    setName();

    inp.oninput = function () {
      S.name = inp.value.trim();
      setName();
      c.persist();
    };

    document.getElementById("print").onclick = function () {
      var m = document.getElementById("pmsg");
      if (!S.name) {
        m.textContent = "اكتب اسمك أولاً.";
        inp.focus();
        return;
      }
      m.textContent = "جارٍ تجهيز الشهادة…";
      fonts().then(function () {
        m.textContent = "";
        window.print();
      });
    };

    fit();
    fitSig();
    fonts().then(function () {
      fit();
      fitSig();
    });

    if (!sized) {
      sized = true;
      window.addEventListener("resize", fit);
    }
  };
})();