(function (window, document) {
"use strict";
/* ==========================================================================
0. STATE, CONFIGURATION & DATA NORMALIZATION
========================================================================== */
var ROOT = document.documentElement;
var DESIGN_WIDTH = 1440;
var state = {
s: 1,
vw: 1440,
vh: 900,
isMobile: false,
preloaderDone: false,
scrollY: 0,
lastScrollY: 0,
scrollVelocity: 0,
notesActive: false,
sketchActive: false,
pinnedFanIndex: -1,
pinnedClockIndex: -1,
activeClockIndex: -1,
activeGaugeTermIndex: -1,
activeGaugeStageIndex: -1,
lastGaugeProgress: -1,
lastPctString: "",
posterDropped: false,
reelOffset: 0,
reelHalfWidth: 1200,
clockGeometry: { cx: 720, cy: 450 },
sevenGeometry: { dx: 0, dy: 0, scaleX: 0.0548, scaleY: 0.0585 },
splinePoints: []
};
var DEFAULT_CLOCK_MILESTONES = [
{ index: 1, angle: 0, year: "350 TCN", title: "ARISTOTLE & TRIẾT HỌC TỰ NHIÊN", desc: "Hệ thống hóa quan sát tự nhiên bằng suy luận định tính về bốn yếu tố và chuyển động tự nhiên.", formula: "v ∝ F / R" },
{ index: 2, angle: 30, year: "250 TCN", title: "ARCHIMEDES & TĨNH HỌC CHẤT LỎNG", desc: "Đặt nền móng cơ học lý thuyết với quy tắc đòn bẩy, tâm trọng lực và lực đẩy thủy tĩnh.", formula: "F_A = ρ·g·V" },
{ index: 3, angle: 60, year: "1600", title: "GALILEO & PHƯƠNG PHÁP THỰC NGHIỆM", desc: "Đưa phép đo thời gian, mặt phẳng nghiêng tại Pisa và kiểm chứng định lượng vào trọng tâm vật lí.", formula: "s = ½·g·t²" },
{ index: 4, angle: 90, year: "1687", title: "NEWTON & PRINCIPIA MATHEMATICA", desc: "Hợp nhất cơ học mặt đất và cơ học thiên thể bằng ba định luật chuyển động và vạn vật hấp dẫn.", formula: "F = G·(m₁m₂)/r²" },
{ index: 5, angle: 120, year: "1781", title: "JAMES WATT & CÁCH MẠNG NHIỆT ĐỘNG", desc: "Cải tiến máy hơi nước với bình ngưng tách rời, thúc đẩy sự ra đời của nhiệt động lực học.", formula: "η = 1 - T_C / T_H" },
{ index: 6, angle: 150, year: "1831", title: "FARADAY & CẢM ỨNG ĐIỆN TỪ", desc: "Khám phá dòng điện cảm ứng sinh ra từ từ thông biến thiên và khái niệm đường sức trường.", formula: "e = -dΦ_B / dt" },
{ index: 7, angle: 180, year: "1865", title: "MAXWELL & TRƯỜNG ĐIỆN TỪ THỐNG NHẤT", desc: "Tổng hợp điện học, từ học và quang học thành hệ bốn phương trình trường lan truyền với tốc độ c.", formula: "∇ × E = -∂B/∂t" },
{ index: 8, angle: 210, year: "1900", title: "MAX PLANCK & LƯỢNG TỬ NĂNG LƯỢNG", desc: "Giải quyết sự cố cực tím bằng giả thuyết năng lượng bức xạ phát ra theo từng lượng tử rời rạc.", formula: "E = h·f" },
{ index: 9, angle: 240, year: "1905", title: "EINSTEIN & THUYẾT TƯƠNG ĐỐI HẸP", desc: "Tái định nghĩa không-thời gian, hiệu ứng quang điện và sự tương đương khối lượng - năng lượng.", formula: "E = m·c²" },
{ index: 10, angle: 270, year: "1926", title: "CƠ HỌC LƯỢNG TỬ & HÀM SÓNG", desc: "Bohr, Heisenberg và Schrödinger xây dựng cơ học vi mô dựa trên lưỡng tính sóng-hạt và xác suất.", formula: "iℏ·∂Ψ/∂t = ĤΨ" },
{ index: 11, angle: 300, year: "1964", title: "MÔ HÌNH CHUẨN & VẬT LÍ HẠT CƠ BẢN", desc: "Phân loại các hạt quark, lepton và boson truyền tương tác cùng cơ chế phá vỡ đối xứng Higgs.", formula: "L_SM = -¼F_μνF^μν" },
{ index: 12, angle: 330, year: "2019", title: "CHÂN TRỜI SỰ KIỆN M87* & VŨ TRỤ HỌC", desc: "Kính thiên văn Chân trời Sự kiện ghi hình bóng hố đen siêu khối lượng, kiểm chứng tương đối rộng.", formula: "R_s = 2G·M / c²" }
];
var DEFAULT_FAN_CARDS = [
{ index: 1, years: "1564 — 1642", name: "GALILEO GALILEI", role: "Khai sinh phương pháp thực nghiệm", desc: "Bác bỏ quan niệm Aristotle bằng thực nghiệm mặt phẳng nghiêng và quan sát thiên văn qua kính viễn vọng, đặt nền tảng cho động học hiện đại." },
{ index: 2, years: "1643 — 1727", name: "ISAAC NEWTON", role: "Hệ thống hóa cơ học cổ điển", desc: "Thiết lập ba định luật cơ học, định luật vạn vật hấp dẫn, phép tính vi tích phân và bản chất tán sắc của ánh sáng trắng." },
{ index: 3, years: "1791 — 1867", name: "MICHAEL FARADAY", role: "Kiến tạo khái niệm trường vật lí", desc: "Thực hiện hàng nghìn thí nghiệm điện từ, phát hiện cảm ứng điện từ (1831), định luật điện phân và hiệu ứng quay phân cực từ." },
{ index: 4, years: "1831 — 1879", name: "JAMES CLERK MAXWELL", role: "Thống nhất điện - từ - quang học", desc: "Đưa khái niệm đường sức của Faraday vào hệ phương trình vi phân chuẩn xác, tiên đoán sóng điện từ và thiết lập phân bố tốc độ phân tử." },
{ index: 5, years: "1858 — 1947", name: "MAX PLANCK", role: "Mở đường cho vật lí lượng tử", desc: "Đưa hằng số h vào công thức bức xạ vật đen năm 1900, chấm dứt bế tắc của vật lí cổ điển ở vùng tần số cực tím." },
{ index: 6, years: "1879 — 1955", name: "ALBERT EINSTEIN", role: "Cách mạng hóa không-thời gian & lượng tử", desc: "Giải thích hiệu ứng quang điện bằng hạt photon, xây dựng thuyết tương đối hẹp (1905) và thuyết tương đối rộng về hấp dẫn hình học (1915)." }
];
var DEFAULT_GAUGE_TERMS = [
{ code: "01", title: "CƠ HỌC CỔ ĐIỂN", sub: "Chuyển động vĩ mô & định luật bảo toàn" },
{ code: "02", title: "ĐỘNG HỌC PISA", sub: "Gia tốc rơi tự do & mặt phẳng nghiêng" },
{ code: "03", title: "TĨNH HỌC ARCHIMEDES", sub: "Cân bằng mômen lực & thủy tĩnh học" },
{ code: "04", title: "VẠN VẬT HẤP DẪN", sub: "Tương tác khối lượng & quỹ đạo Kepler" },
{ code: "05", title: "NHIỆT ĐỘNG LỰC HỌC", sub: "Nội năng, entropy & chu trình Carnot" },
{ code: "06", title: "THuyết ĐỘNG HỌC PHÂN TỬ", sub: "Chuyển động nhiệt hỗn loạn & áp suất khí" },
{ code: "07", title: "QUANG HỌC HÌNH HỌC", sub: "Phản xạ, khúc xạ & lăng kính tán sắc" },
{ code: "08", title: "QUANG HỌC SÓNG", sub: "Giao thoa, nhiễu xạ & phân cực ánh sáng" },
{ code: "09", title: "CẢM ỨNG ĐIỆN TỪ", sub: "Biến thiên từ thông & dòng điện Faraday" },
{ code: "10", title: "TRƯỜNG MAXWELL", sub: "Sự lan truyền sóng điện từ trong chân không" },
{ code: "11", title: "BỨC XẠ VẬT ĐEN", sub: "Sự cố cực tím & giả thuyết lượng tử Planck" },
{ code: "12", title: "HIỆU ỨNG QUANG ĐIỆN", sub: "Lượng tử ánh sáng photon & công thoát" },
{ code: "13", title: "TƯƠNG ĐỐI HẸP", sub: "Bất biến tốc độ ánh sáng & giãn nở thời gian" },
{ code: "14", title: "TƯƠNG ĐỐI RỘNG", sub: "Độ cong không-thời gian & sóng hấp dẫn" },
{ code: "15", title: "LƯỠNG TÍNH SÓNG - HẠT", sub: "Bước sóng De Broglie của vi hạt vật chất" },
{ code: "16", title: "NGUYÊN LÍ BẤT ĐỊNH", sub: "Giới hạn đo đồng thời tọa độ và động lượng" },
{ code: "17", title: "VẬT LÍ HẠT NHÂN", sub: "Độ hụt khối, năng lượng liên kết & phân hạch" },
{ code: "18", title: "VẬT LÍ HẠT CƠ BẢN", sub: "Quark, lepton & mô hình chuẩn tương tác" },
{ code: "19", title: "VẬT LÍ CHẤT RẮN", sub: "Cấu trúc mạng tinh thể & vùng năng lượng" },
{ code: "20", title: "VẬT LÍ BÁN DẪN", sub: "Lớp chuyển tiếp p-n & linh kiện vi mạch" },
{ code: "21", title: "VẬT LÍ LASER", sub: "Phát xạ cảm ứng & chùm sáng kết hợp cao" },
{ code: "22", title: "VẬT LÍ NANO", sub: "Hiệu ứng giam cầm lượng tử kích thước nanomet" },
{ code: "23", title: "VẬT LÍ PLASMA", sub: "Trạng thái ion hóa cao & nhiệt hạch điều khiển" },
{ code: "24", title: "VẬT LÍ Y SINH", sub: "Chẩn đoán hình ảnh MRI, CT & xạ trị chuẩn xác" },
{ code: "25", title: "VẬT LÍ KHÍ QUYỂN", sub: "Mô hình hóa khí hậu & cân bằng bức xạ Trái Đất" },
{ code: "26", title: "VŨ TRỤ HỌC HIỆN ĐẠI", sub: "Bức xạ nền vi sóng, hố đen & vật chất tối" }
];
var DEFAULT_GAUGE_MODELS = [
{ stage: "HÌNH THÁI 01 / 06 — THIÊN CẦU CỔ ĐẠI (350 TCN)" },
{ stage: "HÌNH THÁI 02 / 06 — TAM GIÁC NGHIÊNG PISA (1600)" },
{ stage: "HÌNH THÁI 03 / 06 — LĂNG KÍNH TÁN SẮC NEWTON (1687)" },
{ stage: "HÌNH THÁI 04 / 06 — HOA GIÓ ĐIỆN TỪ FARADAY–MAXWELL (1865)" },
{ stage: "HÌNH THÁI 05 / 06 — PHỔ LƯỢNG TỬ PLANCK (1900)" },
{ stage: "HÌNH THÁI 06 / 06 — CHÂN TRỜI SỰ KIỆN HỐ ĐEN M87* (2019)" }
];
function resolvePhysicsData() {
var raw = window.PHYSICS_DATA || {};
return {
clockMilestones: raw.clockMilestones || raw.milestones || raw.eras || DEFAULT_CLOCK_MILESTONES,
fanCards: raw.fanCards || raw.physicists || DEFAULT_FAN_CARDS,
gaugeTerms: raw.gaugeTerms || raw.terms || DEFAULT_GAUGE_TERMS,
gaugeModels: raw.gaugeModels || raw.models || DEFAULT_GAUGE_MODELS,
notes: raw.notes || []
};
}
var DATA = resolvePhysicsData();
/* ==========================================================================
1. SWISS PROPORTIONAL SCALE ENGINE & DYNAMIC LAYOUT OFFSETS
========================================================================== */
function clamp(val, min, max) {
return val < min ? min : (val > max ? max : val);
}
function lerp(a, b, t) {
return a + (b - a) * t;
}
function padZero(num, size) {
var s = String(Math.max(0, Math.round(num)));
while (s.length < size) {
s = "0" + s;
}
return s;
}
function syncUnitScale() {
var vw = ROOT.clientWidth || window.innerWidth || DESIGN_WIDTH;
var vh = window.innerHeight || 900;
var s = vw / DESIGN_WIDTH;
state.vw = vw;
state.vh = vh;
state.s = s;
state.isMobile = vw <= 820;
ROOT.style.setProperty("--s", s.toFixed(6));
ROOT.style.setProperty("--vw", vw + "px");
ROOT.style.setProperty("--vh", vh + "px");
return s;
}
function positionMarginNotes() {
var noteEls = document.querySelectorAll("aside.note[data-note-id]");
if (!noteEls || !noteEls.length) {
return;
}
var notesMap = {};
if (DATA.notes && DATA.notes.length) {
  for (var i = 0; i < DATA.notes.length; i++) {
    var item = DATA.notes[i];
    if (item && item.id) {
      notesMap[String(item.id)] = item;
    }
  }
}

var scrollTop = window.pageYOffset || ROOT.scrollTop || 0;
var s = state.s;

for (var n = 0; n < noteEls.length; n++) {
  var noteEl = noteEls[n];
  var noteId = noteEl.getAttribute("data-note-id") || String(n + 1);
  var anchorSel = noteEl.getAttribute("data-anchor");
  var side = noteEl.getAttribute("data-side") || "right";
  var cfg = notesMap[noteId] || {};

  if (cfg.anchor && !anchorSel) {
    anchorSel = cfg.anchor;
  }
  var anchorEl = null;
  if (anchorSel) {
    try {
      anchorEl = document.querySelector(anchorSel) || document.getElementById(anchorSel.replace(/^#/, ""));
    } catch (err) {
      anchorEl = null;
    }
  }

  var w = (cfg.w || parseFloat(noteEl.getAttribute("data-w")) || 240) * s;
  var h = (cfg.h || parseFloat(noteEl.getAttribute("data-h")) || 136) * s;
  var dx = (cfg.dx !== undefined ? cfg.dx : (parseFloat(noteEl.getAttribute("data-dx")) || 0)) * s;
  var dy = (cfg.dy !== undefined ? cfg.dy : (parseFloat(noteEl.getAttribute("data-dy")) || 0)) * s;

  var x = 48 * s;
  var y = (320 + n * 420) * s;

  if (anchorEl) {
    var rect = anchorEl.getBoundingClientRect();
    var anchorTop = rect.top + scrollTop;
    var anchorLeft = rect.left;

    if (side === "left") {
      x = Math.max(20 * s, anchorLeft - w - 24 * s + dx);
    } else {
      x = Math.min(state.vw - w - 20 * s, anchorLeft + rect.width + 24 * s + dx);
    }
    if (x < 16 * s || x + w > state.vw - 16 * s) {
      x = side === "left" ? 28 * s : Math.max(28 * s, state.vw - w - 28 * s);
    }
    y = Math.max(80 * s, anchorTop + dy);
  }

  noteEl.style.setProperty("--note-x", x.toFixed(1) + "px");
  noteEl.style.setProperty("--note-y", y.toFixed(1) + "px");
  noteEl.style.setProperty("--note-w", w.toFixed(1) + "px");
  noteEl.style.setProperty("--note-h", h.toFixed(1) + "px");
  noteEl.style.transitionDelay = (n * 50) + "ms";
}
}
function cacheSpatialGeometries() {
var s = state.s;
// 1. Wide reel track width
var reelTrack = document.getElementById("wide-reel-track");
if (reelTrack) {
  var totalW = reelTrack.scrollWidth;
  state.reelHalfWidth = totalW > 100 ? totalW / 2 : 1200 * s;
}

// 2. Clock center in viewport coordinates when centered
var clockEl = document.getElementById("historical-clock");
if (clockEl) {
  var cRect = clockEl.getBoundingClientRect();
  state.clockGeometry.cx = cRect.left + cRect.width * 0.5;
  state.clockGeometry.cy = cRect.top + cRect.height * 0.5;
}

// 3. Mechanism 06: #seven-ground -> #deck-slot-3
var sevenGround = document.getElementById("seven-ground");
var deckSlot3 = document.getElementById("deck-slot-3");
if (sevenGround && deckSlot3) {
  var gRect = sevenGround.getBoundingClientRect();
  var sRect = deckSlot3.getBoundingClientRect();
  var gW = gRect.width || (1440 * s);
  var gH = gRect.height || (1701 * s);
  var targetW = 78.91 * s;
  var targetH = 99.59 * s;

  var gCenterX = gRect.left + gW * 0.5;
  var gCenterY = gRect.top + gH * 0.5;
  var sCenterX = sRect.left + (sRect.width || targetW) * 0.5;
  var sCenterY = sRect.top + (sRect.height || targetH) * 0.5;

  state.sevenGeometry.dx = sCenterX - gCenterX;
  state.sevenGeometry.dy = sCenterY - gCenterY;
  state.sevenGeometry.scaleX = targetW / gW;
  state.sevenGeometry.scaleY = targetH / gH;
}

// 4. Mechanism 08: 20-point Catmull-Rom Spline for #quantum-pip
buildPipSplineControlPoints();
}
function computeLayoutOffsets() {
syncUnitScale();
var sectionMap = [
  { id: "sec-origins", varName: "--offset-origins" },
  { id: "sec-clock", varName: "--offset-clock" },
  { id: "sec-experiment", varName: "--offset-experiment" },
  { id: "sec-classical", varName: "--offset-classical" },
  { id: "sec-modern", varName: "--offset-modern" },
  { id: "sec-domains", varName: "--offset-domains" },
  { id: "sec-field", varName: "--offset-field" },
  { id: "footer", varName: "--offset-footer" }
];

var scrollTop = window.pageYOffset || ROOT.scrollTop || 0;
for (var i = 0; i < sectionMap.length; i++) {
  var el = document.getElementById(sectionMap[i].id);
  if (el) {
    var rect = el.getBoundingClientRect();
    var topPx = rect.top + scrollTop;
    ROOT.style.setProperty(sectionMap[i].varName, topPx.toFixed(1) + "px");
    ROOT.style.setProperty(sectionMap[i].varName + "-h", rect.height.toFixed(1) + "px");
  }
}

var pageH = Math.max(
  document.body ? document.body.scrollHeight : 0,
  ROOT.scrollHeight || 0
);
ROOT.style.setProperty("--page-height", pageH + "px");

positionMarginNotes();
cacheSpatialGeometries();
}
/* ==========================================================================
2. LENIS SMOOTH SCROLL + GSAP SCROLLTRIGGER SYNC
========================================================================== */
var lenis = null;
var hasGSAP = typeof window.gsap !== "undefined";
var hasST = typeof window.ScrollTrigger !== "undefined";
if (hasGSAP && hasST) {
window.gsap.registerPlugin(window.ScrollTrigger);
}
function initSmoothScroll() {
if (typeof window.Lenis !== "undefined") {
lenis = new window.Lenis({
duration: 1.05,
easing: function (t) {
return Math.min(1, 1.001 - Math.pow(2, -10 * t));
},
smoothWheel: true
});
// Lock scroll initially for Mechanism 01 Preloader
  lenis.stop();

  lenis.on("scroll", function (e) {
    if (hasST) {
      window.ScrollTrigger.update();
    }
    var vel = e && typeof e.velocity === "number" ? e.velocity : 0;
    state.scrollVelocity = vel;
    if (window.PHYSICS_ENGINE && typeof window.PHYSICS_ENGINE.setScrollVelocity === "function") {
      window.PHYSICS_ENGINE.setScrollVelocity(vel);
    }
    updateScrollIndicators(e);
  });

  if (hasGSAP) {
    window.gsap.ticker.add(function (time) {
      lenis.raf(time * 1000);
      tickInfiniteReel(window.gsap.ticker.deltaRatio(60));
    });
    window.gsap.ticker.lagSmoothing(0);
  } else {
    var rafLoop = function (now) {
      lenis.raf(now);
      tickInfiniteReel(1);
      window.requestAnimationFrame(rafLoop);
    };
    window.requestAnimationFrame(rafLoop);
  }
} else {
  window.addEventListener("scroll", function () {
    var currentY = window.pageYOffset || ROOT.scrollTop || 0;
    var dy = currentY - state.lastScrollY;
    state.scrollVelocity = dy * 0.15;
    if (window.PHYSICS_ENGINE && typeof window.PHYSICS_ENGINE.setScrollVelocity === "function") {
      window.PHYSICS_ENGINE.setScrollVelocity(state.scrollVelocity);
    }
    updateScrollIndicators({ scroll: currentY, velocity: state.scrollVelocity });
  }, { passive: true });

  if (hasGSAP) {
    window.gsap.ticker.add(function () {
      tickInfiniteReel(window.gsap.ticker.deltaRatio(60));
    });
  }
}

// Bind [data-jump] smooth anchor navigation
var jumpButtons = document.querySelectorAll("[data-jump]");
for (var i = 0; i < jumpButtons.length; i++) {
  jumpButtons[i].addEventListener("click", function (ev) {
    ev.preventDefault();
    var targetSel = this.getAttribute("data-jump") || this.getAttribute("href");
    if (!targetSel) {
      return;
    }
    var targetEl = null;
    try {
      targetEl = document.querySelector(targetSel) || document.getElementById(targetSel.replace(/^#/, ""));
    } catch (err) {
      targetEl = null;
    }
    if (!targetEl) {
      return;
    }
    if (lenis) {
      lenis.scrollTo(targetEl, { offset: -36 });
    } else {
      var top = targetEl.getBoundingClientRect().top + (window.pageYOffset || 0) - 36;
      window.scrollTo({ top: top, behavior: "smooth" });
    }
  });
}
}
/* ==========================================================================
3. MECHANISM 01: PRELOADER (~3.4s CHOREOGRAPHY + #preloader-skip)
========================================================================== */
var preloaderTl = null;
function finishPreloader() {
if (state.preloaderDone) {
return;
}
state.preloaderDone = true;
ROOT.classList.remove("is-loading");

var curtain = document.getElementById("curtain");
var stripView = document.getElementById("strip-view");
var skipBtn = document.getElementById("preloader-skip");
var strip = document.getElementById("strip");

if (curtain) {
  curtain.classList.add("is-done");
}
if (stripView) {
  stripView.classList.add("is-done");
}
if (skipBtn) {
  skipBtn.classList.add("is-done");
}
if (strip) {
  strip.style.transform = "";
}

if (lenis) {
  lenis.start();
}

computeLayoutOffsets();
if (hasST) {
  window.ScrollTrigger.refresh(true);
}
}
function initMechanism01Preloader() {
ROOT.classList.add("is-loading");
var curtain = document.getElementById("curtain");
var skipBtn = document.getElementById("preloader-skip");
var stripView = document.getElementById("strip-view");
var strip = document.getElementById("strip");
var logoFixed = document.getElementById("logo-fixed");
var logoChars = logoFixed ? logoFixed.querySelectorAll(".logo-char") : [];
var nav = document.getElementById("nav");
var navBars = nav ? nav.querySelectorAll(".nav__bar, .nav__box") : [];
var navLines = nav ? nav.querySelectorAll(".line__in") : [];

if (skipBtn) {
  skipBtn.addEventListener("click", function (ev) {
    ev.preventDefault();
    if (preloaderTl) {
      preloaderTl.progress(1, false);
    }
    finishPreloader();
  });
}

if (!hasGSAP) {
  finishPreloader();
  return;
}

var gsap = window.gsap;
var s = state.s;
var stripInitialScale = 191 / 1400;
var stripInitialY = -7760 * 0.1364 * s;
var stripTargetY = 436 * s;

preloaderTl = gsap.timeline({
  onComplete: function () {
    finishPreloader();
  }
});

if (strip && stripView) {
  gsap.set(strip, {
    scale: stripInitialScale,
    y: stripInitialY,
    transformOrigin: "50% 0%"
  });
}

if (logoFixed) {
  gsap.set(logoFixed, { y: 120 * s });
}
if (nav) {
  gsap.set(nav, { y: 120 * s });
}

// 0.00s: Retract #curtain scaleY: 1 -> 0
if (curtain) {
  gsap.set(curtain, { scaleY: 1, transformOrigin: "50% 0%" });
  preloaderTl.to(curtain, {
    scaleY: 0,
    duration: 0.9,
    ease: "power3.inOut"
  }, 0.0);
}

// 0.34s: Slide each .logo-char in #logo-fixed from y: 232 -> 0
if (logoChars && logoChars.length) {
  gsap.set(logoChars, { y: 232 * s });
  preloaderTl.to(logoChars, {
    y: 0,
    duration: 0.95,
    ease: "power3.out",
    stagger: 0.085
  }, 0.34);
}

// 0.75s: Expand .nav__bar & .nav__box scaleY: 0 -> 1 + slide .nav .line__in
if (navBars && navBars.length) {
  gsap.set(navBars, { scaleY: 0, transformOrigin: "50% 0%" });
  preloaderTl.to(navBars, {
    scaleY: 1,
    duration: 0.5,
    ease: "power2.out",
    stagger: 0.04
  }, 0.75);
}

if (navLines && navLines.length) {
  gsap.set(navLines, { yPercent: 110 });
  preloaderTl.to(navLines, {
    yPercent: 0,
    duration: 0.7,
    ease: "power3.out",
    stagger: 0.06
  }, 0.75);
}

// 1.65s: Move #logo-fixed & #nav to top while zooming #strip into #block-one
if (logoFixed) {
  preloaderTl.to(logoFixed, {
    y: 0,
    duration: 1.55,
    ease: "power2.inOut"
  }, 1.65);
}
if (nav) {
  preloaderTl.to(nav, {
    y: 0,
    duration: 1.55,
    ease: "power2.inOut"
  }, 1.65);
}
if (strip && stripView) {
  preloaderTl.to(strip, {
    scale: 1,
    y: stripTargetY,
    duration: 2.05,
    ease: "power2.inOut"
  }, 1.65);
}

// 3.20s: Fade out strip-view overlay and unlock
if (stripView) {
  preloaderTl.to(stripView, {
    autoAlpha: 0,
    duration: 0.35,
    ease: "power2.out"
  }, 3.20);
}

preloaderTl.call(finishPreloader, null, 3.40);
}
/* ==========================================================================
4. MECHANISM 02: HEADER PASS-OVER & SMART SCROLL-UP .back-nav
========================================================================== */
var backNavEl = null;
var scrollPctEl = null;
var trackedSections = [];
function initMechanism02HeaderAndBackNav() {
backNavEl = document.getElementById("back-nav");
scrollPctEl = document.getElementById("scroll-pct");
var sectionIds = [
  "sec-origins",
  "sec-clock",
  "sec-experiment",
  "sec-classical",
  "sec-modern",
  "sec-domains",
  "sec-field"
];
trackedSections = [];
for (var i = 0; i < sectionIds.length; i++) {
  var el = document.getElementById(sectionIds[i]);
  if (el) {
    trackedSections.push({ id: sectionIds[i], el: el });
  }
}

if (!hasGSAP || !hasST) {
  return;
}

var logoFixed = document.getElementById("logo-fixed");
var nav = document.getElementById("nav");
var ground = document.getElementById("ground") || document.getElementById("block-one");

if (ground && (logoFixed || nav)) {
  var targets = [];
  if (logoFixed) {
    targets.push(logoFixed);
  }
  if (nav) {
    targets.push(nav);
  }

  window.gsap.to(targets, {
    opacity: 0.08,
    ease: "none",
    scrollTrigger: {
      trigger: ground,
      start: "top 35%",
      end: "top 4%",
      scrub: true
    }
  });
}
}
function updateScrollIndicators(e) {
var currentY = (e && typeof e.scroll === "number")
? e.scroll
: (window.pageYOffset || ROOT.scrollTop || 0);
var deltaY = currentY - state.lastScrollY;
var velocity = (e && typeof e.velocity === "number") ? e.velocity : state.scrollVelocity;
state.scrollY = currentY;
state.lastScrollY = currentY;

// 1. Update #scroll-pct in format 000% .. 100%
if (scrollPctEl) {
  var maxScroll = Math.max(1, (ROOT.scrollHeight || document.body.scrollHeight) - state.vh);
  var pct = clamp(Math.round((currentY / maxScroll) * 100), 0, 100);
  var pctStr = padZero(pct, 3) + "%";
  if (pctStr !== state.lastPctString) {
    state.lastPctString = pctStr;
    scrollPctEl.textContent = pctStr;
  }
}

// 2. Smart .back-nav reveal when scrolled past 2 * vh and pulling up
if (backNavEl) {
  var threshold = 2 * state.vh;
  if (currentY > threshold) {
    if (deltaY < -2 || velocity < -0.15) {
      backNavEl.classList.add("is-visible");
    } else if (deltaY > 2.5 || velocity > 0.2) {
      backNavEl.classList.remove("is-visible");
    }
  } else {
    backNavEl.classList.remove("is-visible");
  }
}

// 3. Highlight active section link in #nav and #back-nav
var activeId = "";
var probeY = state.vh * 0.36;
for (var i = 0; i < trackedSections.length; i++) {
  var rect = trackedSections[i].el.getBoundingClientRect();
  if (rect.top <= probeY && rect.bottom >= probeY * 0.5) {
    activeId = trackedSections[i].id;
  }
}

if (activeId) {
  var links = document.querySelectorAll("[data-jump]");
  for (var j = 0; j < links.length; j++) {
    var target = (links[j].getAttribute("data-jump") || "").replace(/^#/, "");
    if (target === activeId) {
      links[j].classList.add("is-current");
    } else {
      links[j].classList.remove("is-current");
    }
  }
}
}
/* ==========================================================================
5. MECHANISM 03: .block-one, .ground PARALLAX & INFINITE .wide__reel
========================================================================== */
var reelTrackEl = null;
function initMechanism03OriginsParallaxAndReel() {
reelTrackEl = document.getElementById("wide-reel-track");
if (reelTrackEl) {
var totalW = reelTrackEl.scrollWidth;
state.reelHalfWidth = totalW > 100 ? totalW / 2 : 1200 * state.s;
}
if (!hasGSAP || !hasST) {
  return;
}

var gsap = window.gsap;
var secOrigins = document.getElementById("sec-origins");
var ground = document.getElementById("ground");
var heroTag = document.getElementById("hero-tag");
var heroSide = document.getElementById("hero-side");
var driftImgs = document.querySelectorAll(".drift-img");

if (ground) {
  var rawParallax = parseFloat(window.getComputedStyle(ground).getPropertyValue("--parallax")) || 70;
  gsap.to(ground, {
    y: function () {
      return -rawParallax * 2.2 * state.s;
    },
    ease: "none",
    scrollTrigger: {
      trigger: secOrigins || ground,
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });
}

if (heroTag) {
  gsap.to(heroTag, {
    y: function () {
      return -48 * state.s;
    },
    ease: "none",
    scrollTrigger: {
      trigger: secOrigins || heroTag,
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });
}

if (heroSide) {
  gsap.to(heroSide, {
    y: function () {
      return -64 * state.s;
    },
    ease: "none",
    scrollTrigger: {
      trigger: secOrigins || heroSide,
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });
}

for (var i = 0; i < driftImgs.length; i++) {
  (function (imgEl, idx) {
    var styleDrift = parseFloat(window.getComputedStyle(imgEl).getPropertyValue("--drift"));
    var attrDrift = parseFloat(imgEl.getAttribute("data-drift"));
    var driftVal = !isNaN(styleDrift) ? styleDrift : (!isNaN(attrDrift) ? attrDrift : (idx % 2 === 0 ? 55 : -45));

    gsap.to(imgEl, {
      y: function () {
        return -driftVal * 1.8 * state.s;
      },
      ease: "none",
      scrollTrigger: {
        trigger: imgEl,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });
  })(driftImgs[i], i);
}
}
function tickInfiniteReel(deltaRatio) {
if (!reelTrackEl) {
return;
}
var dt = (deltaRatio || 1) / 60;
var s = state.s;
var speed = (14 * s) + (Math.abs(state.scrollVelocity) * 26 * s);
state.reelOffset -= speed * dt;
var halfW = state.reelHalfWidth || (1200 * s);
if (halfW > 0 && Math.abs(state.reelOffset) >= halfW) {
  state.reelOffset = state.reelOffset % halfW;
}

reelTrackEl.style.transform = "translate3d(" + state.reelOffset.toFixed(2) + "px, 0px, 0px)";
}
/* ==========================================================================
6. MECHANISM 04: 12-MILESTONE .clock & 3-RING CONCENTRIC .clock__burst
========================================================================== */
function initMechanism04ClockAndBurst() {
var secClock = document.getElementById("sec-clock");
var clockEl = document.getElementById("historical-clock");
var clockTicksWrap = document.getElementById("clock-ticks");
var clockHand = document.getElementById("clock-hand");
var angleReadout = document.getElementById("clock-angle-readout");
var activeIdxEl = document.getElementById("clock-active-idx");
var activeYearEl = document.getElementById("clock-active-year");
var activeTitleEl = document.getElementById("clock-active-title");
var activeDescEl = document.getElementById("clock-active-desc");
var activeFormulaEl = document.getElementById("clock-active-formula");
var burstWrap = document.getElementById("clock-burst");
var ring1 = document.getElementById("burst-ring-1");
var ring2 = document.getElementById("burst-ring-2");
var ring3 = document.getElementById("burst-ring-3");
if (!secClock || !clockEl) {
  return;
}

var milestones = DATA.clockMilestones;
var tickNodes = clockEl.querySelectorAll(".clock__tick[data-index]");

// Hydrate ticks if container is empty
if ((!tickNodes || tickNodes.length === 0) && clockTicksWrap) {
  for (var m = 0; m < 12; m++) {
    var ms = milestones[m] || DEFAULT_CLOCK_MILESTONES[m];
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "clock__tick";
    btn.setAttribute("data-index", String(m));
    btn.style.setProperty("--tick-angle", (m * 30) + "deg");
    btn.innerHTML = "<span class=\"clock__tick-num\">" + padZero(m + 1, 2) + "</span>" +
      "<span class=\"clock__tick-year\">" + (ms.year || "") + "</span>";
    clockTicksWrap.appendChild(btn);
  }
  tickNodes = clockEl.querySelectorAll(".clock__tick[data-index]");
}

function updateClockReadout(idx) {
  var safeIdx = clamp(idx, 0, milestones.length - 1);
  if (safeIdx === state.activeClockIndex) {
    return;
  }
  state.activeClockIndex = safeIdx;

  var item = milestones[safeIdx] || DEFAULT_CLOCK_MILESTONES[safeIdx];
  if (activeIdxEl) {
    activeIdxEl.textContent = padZero(safeIdx + 1, 2) + " / 12";
  }
  if (activeYearEl) {
    activeYearEl.textContent = item.year || "";
  }
  if (activeTitleEl) {
    activeTitleEl.textContent = item.title || "";
  }
  if (activeDescEl) {
    activeDescEl.textContent = item.desc || item.body || "";
  }
  if (activeFormulaEl) {
    activeFormulaEl.textContent = item.formula || "";
  }

  for (var t = 0; t < tickNodes.length; t++) {
    var nodeIdx = parseInt(tickNodes[t].getAttribute("data-index"), 10);
    if (isNaN(nodeIdx)) {
      nodeIdx = t;
    }
    // Handle 1-based vs 0-based data-index gracefully
    var normalizedIdx = nodeIdx >= 1 && tickNodes[0].getAttribute("data-index") === "1" ? nodeIdx - 1 : nodeIdx;
    if (normalizedIdx === safeIdx) {
      tickNodes[t].classList.add("is-active");
    } else {
      tickNodes[t].classList.remove("is-active");
    }
    if (normalizedIdx <= safeIdx) {
      tickNodes[t].classList.add("is-passed");
    } else {
      tickNodes[t].classList.remove("is-passed");
    }
  }
}

// Interactive click on individual .clock__tick
for (var i = 0; i < tickNodes.length; i++) {
  (function (tickEl, fallbackIdx) {
    tickEl.addEventListener("click", function (ev) {
      ev.preventDefault();
      var rawIdx = parseInt(tickEl.getAttribute("data-index"), 10);
      var firstIsOne = tickNodes[0] && tickNodes[0].getAttribute("data-index") === "1";
      var targetIdx = !isNaN(rawIdx) ? (firstIsOne ? rawIdx - 1 : rawIdx) : fallbackIdx;
      targetIdx = clamp(targetIdx, 0, 11);
      state.pinnedClockIndex = targetIdx;
      updateClockReadout(targetIdx);

      var angleDeg = targetIdx * 30;
      if (clockHand) {
        clockHand.style.transform = "rotate(" + angleDeg.toFixed(1) + "deg)";
      }
      if (angleReadout) {
        angleReadout.textContent = padZero(angleDeg, 3) + "°";
      }
    });
  })(tickNodes[i], i);
}

// Initialize at index 0
updateClockReadout(0);

if (!hasGSAP || !hasST) {
  return;
}

window.ScrollTrigger.create({
  trigger: secClock,
  start: "top top",
  end: "bottom bottom",
  scrub: true,
  onUpdate: function (self) {
    var p = self.progress;
    // Total angular sweep: 0deg -> 390deg (0..330deg = 12 milestones, 330..390deg = 3-ring concentric burst)
    var totalAngle = p * 390;
    var dialAngle = clamp(totalAngle, 0, 330);

    if (clockHand) {
      clockHand.style.transform = "rotate(" + dialAngle.toFixed(2) + "deg)";
    }
    if (angleReadout) {
      angleReadout.textContent = padZero(Math.round(dialAngle), 3) + "°";
    }

    var milestoneIdx = clamp(Math.round(dialAngle / 30), 0, 11);
    updateClockReadout(milestoneIdx);

    // Burst Phase: 330deg -> 390deg
    if (burstWrap) {
      if (totalAngle > 330) {
        var burstP = clamp((totalAngle - 330) / 60, 0, 1);
        burstWrap.classList.add("is-active");
        burstWrap.style.opacity = "1";

        var cRect = clockEl.getBoundingClientRect();
        var startCx = cRect.left + cRect.width * 0.5;
        var startCy = cRect.top + cRect.height * 0.5;
        var endCx = state.vw * 0.5;
        var endCy = state.vh * 0.5;

        var curCx = lerp(startCx, endCx, burstP);
        var curCy = lerp(startCy, endCy, burstP);
        var maxDiam = Math.hypot(state.vw, state.vh) * 1.18;

        burstWrap.style.setProperty("--burst-cx", curCx.toFixed(1) + "px");
        burstWrap.style.setProperty("--burst-cy", curCy.toFixed(1) + "px");

        var p1 = clamp(burstP / 0.78, 0, 1);
        var p2 = clamp((burstP - 0.22) / 0.78, 0, 1);
        var p3 = clamp((burstP - 0.44) / 0.56, 0, 1);

        if (ring1) {
          var d1 = p1 * maxDiam;
          ring1.style.width = d1.toFixed(1) + "px";
          ring1.style.height = d1.toFixed(1) + "px";
          ring1.style.left = curCx.toFixed(1) + "px";
          ring1.style.top = curCy.toFixed(1) + "px";
          ring1.style.transform = "translate3d(-50%, -50%, 0)";
        }
        if (ring2) {
          var d2 = p2 * maxDiam;
          ring2.style.width = d2.toFixed(1) + "px";
          ring2.style.height = d2.toFixed(1) + "px";
          ring2.style.left = curCx.toFixed(1) + "px";
          ring2.style.top = curCy.toFixed(1) + "px";
          ring2.style.transform = "translate3d(-50%, -50%, 0)";
        }
        if (ring3) {
          var d3 = p3 * maxDiam;
          ring3.style.width = d3.toFixed(1) + "px";
          ring3.style.height = d3.toFixed(1) + "px";
          ring3.style.left = curCx.toFixed(1) + "px";
          ring3.style.top = curCy.toFixed(1) + "px";
          ring3.style.transform = "translate3d(-50%, -50%, 0)";
        }
      } else {
        burstWrap.classList.remove("is-active");
        burstWrap.style.opacity = "0";
        if (ring1) {
          ring1.style.width = "0px";
          ring1.style.height = "0px";
        }
        if (ring2) {
          ring2.style.width = "0px";
          ring2.style.height = "0px";
        }
        if (ring3) {
          ring3.style.width = "0px";
          ring3.style.height = "0px";
        }
      }
    }
  }
});
}
/* ==========================================================================
7. MECHANISM 05: .bar <-> .pill MORPH, FARADAY .dial / #side-a, PISA .tri
========================================================================== */
function initMechanism05ExperimentMorphs() {
if (!hasGSAP || !hasST) {
return;
}
var secExperiment = document.getElementById("sec-experiment");
var morphRow = document.getElementById("morph-row");
var wattTile = document.getElementById("watt-tile");
var morphBar = document.getElementById("morph-bar");
var morphPill = document.getElementById("morph-pill");
var pillCircles = morphPill ? morphPill.querySelectorAll(".pill__circle") : [];
var faradayDial = document.getElementById("faraday-dial");
var sideA = document.getElementById("side-a");
var pisaStage = document.getElementById("pisa-stage");
var pisaTri = document.getElementById("pisa-tri");

// 1. .bar <-> .pill reciprocal border-radius & circle drift
if (morphRow || morphBar || morphPill) {
  window.ScrollTrigger.create({
    trigger: morphRow || secExperiment,
    start: "top 85%",
    end: "bottom 15%",
    scrub: true,
    onUpdate: function (self) {
      var p = self.progress;
      var maxR = 79 * state.s;
      var barRadius = (1 - p) * maxR;
      var pillRadius = p * maxR;

      if (morphBar) {
        morphBar.style.borderRadius = barRadius.toFixed(2) + "px";
      }
      if (morphPill) {
        morphPill.style.borderRadius = pillRadius.toFixed(2) + "px";
      }

      for (var c = 0; c < pillCircles.length; c++) {
        var dir = c % 2 === 0 ? 1 : -1;
        var shiftX = Math.sin(p * Math.PI) * 18 * state.s * dir;
        var scaleC = 0.88 + 0.24 * Math.sin((p + c * 0.25) * Math.PI);
        pillCircles[c].style.transform = "translate3d(" + shiftX.toFixed(2) + "px, 0, 0) scale(" + scaleC.toFixed(3) + ")";
      }

      if (wattTile) {
        var pistonY = Math.sin(p * Math.PI * 2) * 10 * state.s;
        wattTile.style.setProperty("--watt-shift", pistonY.toFixed(2) + "px");
      }
    }
  });
}

// 2. Faraday #faraday-dial & #side-a scroll-coupled angular boost
if (faradayDial || sideA) {
  window.ScrollTrigger.create({
    trigger: faradayDial || secExperiment,
    start: "top bottom",
    end: "bottom top",
    scrub: true,
    onUpdate: function (self) {
      var p = self.progress;
      var extraDeg = p * 180 + state.scrollVelocity * 1.4;
      if (sideA) {
        sideA.style.setProperty("--scroll-boost-deg", extraDeg.toFixed(2) + "deg");
      }
      if (faradayDial) {
        faradayDial.style.setProperty("--dial-progress", p.toFixed(4));
      }
    }
  });
}

// 3. Pisa #pisa-stage & #pisa-tri geometric clip-path inclination scrub
if (pisaTri) {
  window.ScrollTrigger.create({
    trigger: pisaStage || pisaTri,
    start: "top 85%",
    end: "bottom 15%",
    scrub: true,
    onUpdate: function (self) {
      var p = self.progress;
      // Morph right-angled incline triangle clip-path as ball rolls down incline
      var apexX = lerp(12, 4, p);
      var apexY = lerp(38, 10, p);
      var rightX = lerp(88, 96, p);
      var baseBottom = lerp(92, 96, p);
      var clipStr = "polygon(" +
        apexX.toFixed(2) + "% " + apexY.toFixed(2) + "%, " +
        rightX.toFixed(2) + "% " + baseBottom.toFixed(2) + "%, " +
        apexX.toFixed(2) + "% " + baseBottom.toFixed(2) + "%)";
      pisaTri.style.clipPath = clipStr;
      pisaTri.style.webkitClipPath = clipStr;
    }
  });
}
}
/* ==========================================================================
8. MECHANISM 06: .seven__ground -> .deck DIRECT SPATIAL REDUCTION
========================================================================== */
function initMechanism06SevenToDeck() {
if (!hasGSAP || !hasST) {
return;
}
var secClassical = document.getElementById("sec-classical");
var sevenSection = document.getElementById("seven-section");
var sevenGround = document.getElementById("seven-ground");
var newtonDeck = document.getElementById("newton-deck");
var deckReel = document.getElementById("deck-reel");
var deckSlot3 = document.getElementById("deck-slot-3");

if (!sevenSection || !sevenGround) {
  return;
}

window.ScrollTrigger.create({
  trigger: sevenSection,
  start: "top top",
  end: "bottom bottom",
  scrub: true,
  onRefresh: function () {
    cacheSpatialGeometries();
  },
  onUpdate: function (self) {
    var p = self.progress;
    var easeP = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;

    // Interpolate --grey from 0 -> 1
    sevenSection.style.setProperty("--grey", easeP.toFixed(4));
    if (secClassical) {
      secClassical.style.setProperty("--grey", easeP.toFixed(4));
    }

    // Compute live target coordinates if deckSlot3 is in DOM
    var dx = state.sevenGeometry.dx;
    var dy = state.sevenGeometry.dy;
    var targetScaleX = state.sevenGeometry.scaleX;
    var targetScaleY = state.sevenGeometry.scaleY;

    if (deckSlot3) {
      var sRect = deckSlot3.getBoundingClientRect();
      var gW = 1440 * state.s;
      var gH = 1701 * state.s;
      var targetW = 78.91 * state.s;
      var targetH = 99.59 * state.s;
      targetScaleX = targetW / gW;
      targetScaleY = targetH / gH;

      var sCenterX = sRect.left + (sRect.width || targetW) * 0.5;
      var sCenterY = sRect.top + (sRect.height || targetH) * 0.5;
      dx = sCenterX - state.vw * 0.5;
      dy = sCenterY - state.vh * 0.5;
    }

    var curX = lerp(0, dx, easeP);
    var curY = lerp(0, dy, easeP);
    var curScaleX = lerp(1, targetScaleX, easeP);
    var curScaleY = lerp(1, targetScaleY, easeP);

    var insetPct = lerp(0, 4, Math.sin(easeP * Math.PI));
    var radiusPx = lerp(0, 6 * state.s, easeP);

    sevenGround.style.transformOrigin = "50% 50%";
    sevenGround.style.transform = "translate3d(" + curX.toFixed(2) + "px, " + curY.toFixed(2) + "px, 0) " +
      "scale(" + curScaleX.toFixed(5) + ", " + curScaleY.toFixed(5) + ")";
    sevenGround.style.clipPath = "inset(" + insetPct.toFixed(2) + "% round " + radiusPx.toFixed(1) + "px)";

    if (deckReel) {
      var reelShift = (1 - easeP) * 42 * state.s;
      deckReel.style.transform = "translate3d(" + reelShift.toFixed(2) + "px, 0, 0)";
    }

    if (newtonDeck) {
      if (easeP > 0.92) {
        newtonDeck.classList.add("is-locked");
      } else {
        newtonDeck.classList.remove("is-locked");
      }
    }
  }
});
}
/* ==========================================================================
9. MECHANISM 07: .fan 6 PHYSICIST CARDS & .win UV BLACK DISK
========================================================================== */
function initMechanism07FanAndWindow() {
var fanEl = document.getElementById("physicist-fan");
var fanCards = fanEl ? fanEl.querySelectorAll(".fan__card[data-fan-index]") : [];
var detailIdx = document.getElementById("fan-detail-idx");
var detailYears = document.getElementById("fan-detail-years");
var detailName = document.getElementById("fan-detail-name");
var detailDesc = document.getElementById("fan-detail-desc");
var uvWin = document.getElementById("uv-win");
var blackDisk = document.getElementById("win-black-disk");
var colPlanck = document.getElementById("win-col-planck");
var colEinstein = document.getElementById("win-col-einstein");

var cardsData = DATA.fanCards;

function selectFanCard(idx) {
  var safeIdx = clamp(idx, 0, cardsData.length - 1);
  var info = cardsData[safeIdx] || DEFAULT_FAN_CARDS[safeIdx];

  if (detailIdx) {
    detailIdx.textContent = padZero(safeIdx + 1, 2) + " / 06";
  }
  if (detailYears) {
    detailYears.textContent = info.years || "";
  }
  if (detailName) {
    detailName.textContent = info.name || "";
  }
  if (detailDesc) {
    detailDesc.textContent = info.desc || info.body || "";
  }

  for (var i = 0; i < fanCards.length; i++) {
    var rawAttr = parseInt(fanCards[i].getAttribute("data-fan-index"), 10);
    var firstIsOne = fanCards[0] && fanCards[0].getAttribute("data-fan-index") === "1";
    var cardIdx = !isNaN(rawAttr) ? (firstIsOne ? rawAttr - 1 : rawAttr) : i;
    if (cardIdx === safeIdx) {
      fanCards[i].classList.add("is-selected");
    } else {
      fanCards[i].classList.remove("is-selected");
    }
  }
}

for (var c = 0; c < fanCards.length; c++) {
  (function (cardEl, fallbackIdx) {
    cardEl.addEventListener("click", function (ev) {
      ev.preventDefault();
      var rawAttr = parseInt(cardEl.getAttribute("data-fan-index"), 10);
      var firstIsOne = fanCards[0] && fanCards[0].getAttribute("data-fan-index") === "1";
      var idx = !isNaN(rawAttr) ? (firstIsOne ? rawAttr - 1 : rawAttr) : fallbackIdx;
      idx = clamp(idx, 0, 5);
      state.pinnedFanIndex = idx;
      selectFanCard(idx);
    });
  })(fanCards[c], c);
}

if (fanCards.length) {
  selectFanCard(0);
}

if (!hasGSAP || !hasST) {
  return;
}

// 1. Scrub fan spread around .fan__glass
if (fanEl && fanCards.length) {
  var targetAngles = [-37.5, -22.5, -7.5, 7.5, 22.5, 37.5];
  var targetX = [-215, -130, -44, 44, 130, 215];
  var targetY = [46, 18, 4, 4, 18, 46];

  window.ScrollTrigger.create({
    trigger: fanEl,
    start: "top 80%",
    end: "bottom 20%",
    scrub: true,
    onUpdate: function (self) {
      var p = self.progress;
      var spreadP = clamp(p * 1.35, 0, 1);
      var s = state.s;

      for (var i = 0; i < fanCards.length; i++) {
        var deg = (targetAngles[i] || 0) * spreadP;
        var tx = (targetX[i] || 0) * s * spreadP;
        var ty = (targetY[i] || 0) * s * spreadP;
        var isSel = fanCards[i].classList.contains("is-selected");
        var liftY = isSel ? -18 * s : 0;

        fanCards[i].style.transform = "translate3d(" + tx.toFixed(2) + "px, " + (ty + liftY).toFixed(2) + "px, 0) rotate(" + deg.toFixed(2) + "deg)";
      }

      if (state.pinnedFanIndex === -1) {
        var autoIdx = clamp(Math.floor(p * 6), 0, 5);
        selectFanCard(autoIdx);
      }
    }
  });
}

// 2. Scrub #uv-win black disk rotation (0 -> 270deg) & counter-sliding columns + brightness(1 -> 0.55)
if (uvWin) {
  window.ScrollTrigger.create({
    trigger: uvWin,
    start: "top 85%",
    end: "bottom 15%",
    scrub: true,
    onUpdate: function (self) {
      var p = self.progress;
      var rotDeg = p * 270;
      var slidePx = p * 145 * state.s;
      var bright = lerp(1, 0.55, p);

      if (blackDisk) {
        blackDisk.style.transform = "rotate(" + rotDeg.toFixed(2) + "deg)";
      }
      if (colPlanck) {
        colPlanck.style.transform = "translate3d(0, " + slidePx.toFixed(2) + "px, 0)";
        colPlanck.style.filter = "brightness(" + bright.toFixed(3) + ")";
      }
      if (colEinstein) {
        colEinstein.style.transform = "translate3d(0, " + (-slidePx).toFixed(2) + "px, 0)";
        colEinstein.style.filter = "brightness(" + bright.toFixed(3) + ")";
      }
    }
  });
}
}
/* ==========================================================================
10. MECHANISM 08: .vee -> .pip 20-POINT SPLINE -> .gauge 72-VERTEX MORPH -> .poster
========================================================================== */
var opticalCache = {};
var opticalCanvas = null;
var opticalCtx = null;
function measureOpticalBounds(text, font) {
var key = (font || "600 12px sans-serif") + "::" + text;
if (opticalCache[key]) {
return opticalCache[key];
}
if (!opticalCanvas) {
  opticalCanvas = document.createElement("canvas");
  opticalCanvas.width = 320;
  opticalCanvas.height = 64;
  opticalCtx = opticalCanvas.getContext("2d", { willReadFrequently: true });
}

var ctx = opticalCtx;
if (!ctx) {
  var fallback = { dx: 0, dy: 0, width: text.length * 7, height: 12 };
  opticalCache[key] = fallback;
  return fallback;
}

var w = opticalCanvas.width;
var h = opticalCanvas.height;
ctx.clearRect(0, 0, w, h);
ctx.font = font || "600 12px sans-serif";
ctx.textBaseline = "middle";
ctx.textAlign = "center";
ctx.fillStyle = "#ffffff";
var anchorX = w * 0.5;
var anchorY = h * 0.5;
ctx.fillText(text, anchorX, anchorY);

var imgData = ctx.getImageData(0, 0, w, h).data;
var minX = w;
var maxX = 0;
var minY = h;
var maxY = 0;
var found = false;

for (var y = 0; y < h; y += 2) {
  for (var x = 0; x < w; x += 2) {
    var alpha = imgData[(y * w + x) * 4 + 3];
    if (alpha > 24) {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
      found = true;
    }
  }
}

var res;
if (!found) {
  res = { dx: 0, dy: 0, width: text.length * 7, height: 12 };
} else {
  var inkCenterX = (minX + maxX) * 0.5;
  var inkCenterY = (minY + maxY) * 0.5;
  res = {
    dx: anchorX - inkCenterX,
    dy: anchorY - inkCenterY,
    width: maxX - minX,
    height: maxY - minY
  };
}

opticalCache[key] = res;
return res;
}
// Pre-sampled 6 models x 72 vertices = Float32Array(144) each (Zero GC Stutter)
var GAUGE_VERTEX_COUNT = 72;
var gaugeModelsFloat32 = [];
var gaugeScratchStrings = new Array(GAUGE_VERTEX_COUNT);
function samplePolygonPerimeter(vertices, count, cx, cy) {
var out = new Float32Array(count * 2);
var n = vertices.length;
var segLengths = new Float32Array(n);
var totalLen = 0;
for (var i = 0; i < n; i++) {
  var p1 = vertices[i];
  var p2 = vertices[(i + 1) % n];
  var len = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]);
  segLengths[i] = len;
  totalLen += len;
}

for (var k = 0; k < count; k++) {
  var targetDist = (k / count) * totalLen;
  var acc = 0;
  var px = cx;
  var py = cy;

  for (var s = 0; s < n; s++) {
    var sLen = segLengths[s];
    if (acc + sLen >= targetDist || s === n - 1) {
      var localT = sLen > 0 ? (targetDist - acc) / sLen : 0;
      var a = vertices[s];
      var b = vertices[(s + 1) % n];
      px = lerp(a[0], b[0], localT);
      py = lerp(a[1], b[1], localT);
      break;
    }
    acc += sLen;
  }

  out[k * 2] = px;
  out[k * 2 + 1] = py;
}
return out;
}
function buildGaugePolygons(cx, cy, baseR) {
gaugeModelsFloat32 = [];
// Model 0: Celestial Armillary Sphere (72-vertex harmonic celestial circle)
var m0 = new Float32Array(GAUGE_VERTEX_COUNT * 2);
for (var i0 = 0; i0 < GAUGE_VERTEX_COUNT; i0++) {
  var theta0 = (i0 / GAUGE_VERTEX_COUNT) * Math.PI * 2 - Math.PI * 0.5;
  var r0 = baseR * (0.94 + 0.06 * Math.cos(theta0 * 4));
  m0[i0 * 2] = cx + Math.cos(theta0) * r0;
  m0[i0 * 2 + 1] = cy + Math.sin(theta0) * r0;
}
gaugeModelsFloat32.push(m0);

// Model 1: Galileo Pisa Incline Right Triangle (72 vertices sampled along perimeter)
var triVerts = [
  [cx - baseR * 0.86, cy - baseR * 0.78],
  [cx + baseR * 0.92, cy + baseR * 0.78],
  [cx - baseR * 0.86, cy + baseR * 0.78]
];
gaugeModelsFloat32.push(samplePolygonPerimeter(triVerts, GAUGE_VERTEX_COUNT, cx, cy));

// Model 2: Newton Dispersion Prism (Equilateral prism with refracted dispersion notch)
var prismVerts = [
  [cx, cy - baseR * 0.96],
  [cx + baseR * 0.52, cy - baseR * 0.05],
  [cx + baseR * 0.98, cy + baseR * 0.12],
  [cx + baseR * 0.86, cy + baseR * 0.82],
  [cx - baseR * 0.86, cy + baseR * 0.82]
];
gaugeModelsFloat32.push(samplePolygonPerimeter(prismVerts, GAUGE_VERTEX_COUNT, cx, cy));

// Model 3: Faraday-Maxwell Electromagnetic Field Rose (4-lobe dipolar flux rose)
var m3 = new Float32Array(GAUGE_VERTEX_COUNT * 2);
for (var i3 = 0; i3 < GAUGE_VERTEX_COUNT; i3++) {
  var theta3 = (i3 / GAUGE_VERTEX_COUNT) * Math.PI * 2 - Math.PI * 0.5;
  var r3 = baseR * (0.44 + 0.56 * Math.abs(Math.cos(theta3 * 2)));
  m3[i3 * 2] = cx + Math.cos(theta3) * r3;
  m3[i3 * 2 + 1] = cy + Math.sin(theta3) * r3;
}
gaugeModelsFloat32.push(m3);

// Model 4: Planck Quantum Action Spectrum (Quantized discrete harmonic wave packet)
var m4 = new Float32Array(GAUGE_VERTEX_COUNT * 2);
for (var i4 = 0; i4 < GAUGE_VERTEX_COUNT; i4++) {
  var theta4 = (i4 / GAUGE_VERTEX_COUNT) * Math.PI * 2 - Math.PI * 0.5;
  var stepBand = Math.floor(((i4 % 6) / 6) * 3) / 3;
  var r4 = baseR * (0.58 + 0.38 * stepBand + 0.08 * Math.cos(theta4 * 12));
  m4[i4 * 2] = cx + Math.cos(theta4) * r4;
  m4[i4 * 2 + 1] = cy + Math.sin(theta4) * r4;
}
gaugeModelsFloat32.push(m4);

// Model 5: M87* Black Hole Event Horizon Photon Ring (Relativistic Doppler-asymmetric ring)
var m5 = new Float32Array(GAUGE_VERTEX_COUNT * 2);
for (var i5 = 0; i5 < GAUGE_VERTEX_COUNT; i5++) {
  var theta5 = (i5 / GAUGE_VERTEX_COUNT) * Math.PI * 2 - Math.PI * 0.5;
  var dopplerBoost = 1 + 0.24 * Math.sin(theta5 - 0.45);
  var shadowDip = 0.82 * baseR * dopplerBoost;
  var offsetX = Math.cos(theta5) * shadowDip + baseR * 0.08;
  var offsetY = Math.sin(theta5) * shadowDip * 0.92;
  m5[i5 * 2] = cx + offsetX;
  m5[i5 * 2 + 1] = cy + offsetY;
}
gaugeModelsFloat32.push(m5);
}
function renderInterpolatedGaugePolygon(polygonEl, progress) {
if (!polygonEl || !gaugeModelsFloat32.length) {
return;
}
var p = clamp(progress, 0, 1);
var maxStage = gaugeModelsFloat32.length - 1;
var scaled = p * maxStage;
var idxA = Math.min(maxStage - 1, Math.floor(scaled));
var idxB = idxA + 1;
var t = scaled - idxA;
var arrA = gaugeModelsFloat32[idxA];
var arrB = gaugeModelsFloat32[idxB];

for (var i = 0; i < GAUGE_VERTEX_COUNT; i++) {
  var ix = i * 2;
  var iy = ix + 1;
  var x = arrA[ix] + (arrB[ix] - arrA[ix]) * t;
  var y = arrA[iy] + (arrB[iy] - arrA[iy]) * t;
  gaugeScratchStrings[i] = x.toFixed(1) + "," + y.toFixed(1);
}

polygonEl.setAttribute("points", gaugeScratchStrings.join(" "));
}
// 20-Point Catmull-Rom Spline for #quantum-pip
function buildPipSplineControlPoints() {
var secDomains = document.getElementById("sec-domains");
var veeSection = document.getElementById("vee-section");
var gaugeEl = document.getElementById("physics-gauge");
var posterSeat = document.getElementById("poster-seat") || document.getElementById("monumental-poster");
if (!secDomains) {
  return;
}

var domRect = secDomains.getBoundingClientRect();
var s = state.s;
var domainW = domRect.width || (1440 * s);
var domainH = domRect.height || (3200 * s);

var startX = domainW * 0.5;
var startY = 120 * s;
if (veeSection) {
  var vRect = veeSection.getBoundingClientRect();
  startX = (vRect.left - domRect.left) + vRect.width * 0.5;
  startY = (vRect.top - domRect.top) + vRect.height * 0.65;
}

var midX = domainW * 0.5;
var midY = domainH * 0.48;
if (gaugeEl) {
  var gRect = gaugeEl.getBoundingClientRect();
  midX = (gRect.left - domRect.left) + gRect.width * 0.5;
  midY = (gRect.top - domRect.top) + gRect.height * 0.52;
}

var endX = domainW * 0.5;
var endY = domainH * 0.86;
if (posterSeat) {
  var pRect = posterSeat.getBoundingClientRect();
  endX = (pRect.left - domRect.left) + pRect.width * 0.5;
  endY = (pRect.top - domRect.top) + pRect.height * 0.5;
}

// Generate 20 Catmull-Rom control points weaving smoothly from vee -> gauge center -> poster-seat
var pts = [];
for (var i = 0; i < 20; i++) {
  var u = i / 19;
  var bx;
  var by;
  var dSize;

  if (u <= 0.5) {
    var u1 = u / 0.5;
    var wave1 = Math.sin(u1 * Math.PI * 2) * (110 * s) * (1 - u1 * 0.6);
    bx = lerp(startX, midX, u1) + wave1;
    by = lerp(startY, midY, u1);
    dSize = lerp(20 * s, 210 * s, u1);
  } else {
    var u2 = (u - 0.5) / 0.5;
    var wave2 = Math.sin(u2 * Math.PI * 2) * (85 * s) * (1 - u2);
    bx = lerp(midX, endX, u2) - wave2;
    by = lerp(midY, endY, u2);
    dSize = lerp(210 * s, 335 * s, u2);
  }

  pts.push({ x: bx, y: by, size: dSize });
}

state.splinePoints = pts;
}
function evaluateCatmullRom20(t) {
var pts = state.splinePoints;
if (!pts || pts.length < 4) {
return { x: 0, y: 0, size: 20 * state.s };
}
var n = pts.length - 1;
var scaled = clamp(t, 0, 1) * n;
var idx = Math.min(n - 1, Math.floor(scaled));
var localT = scaled - idx;

var p0 = pts[Math.max(0, idx - 1)];
var p1 = pts[idx];
var p2 = pts[Math.min(n, idx + 1)];
var p3 = pts[Math.min(n, idx + 2)];

var t2 = localT * localT;
var t3 = t2 * localT;

var x = 0.5 * (
  (2 * p1.x) +
  (-p0.x + p2.x) * localT +
  (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 +
  (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3
);

var y = 0.5 * (
  (2 * p1.y) +
  (-p0.y + p2.y) * localT +
  (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 +
  (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3
);

var size = lerp(p1.size, p2.size, localT);
return { x: x, y: y, size: size };
}
function initMechanism08DomainsGaugeAndPip() {
var secDomains = document.getElementById("sec-domains");
var quantumPip = document.getElementById("quantum-pip");
var gaugeEl = document.getElementById("physics-gauge");
var gaugeStageLabel = document.getElementById("gauge-stage-label");
var gaugeTermsWrap = document.getElementById("gauge-terms");
var gaugePolygon = document.getElementById("gauge-polygon");
var gaugeTermCode = document.getElementById("gauge-term-code");
var gaugeTermTitle = document.getElementById("gauge-term-title");
var gaugeTermSub = document.getElementById("gauge-term-sub");
var posterLiveSec = document.getElementById("poster-live-sec");
// 1. Live second counter on #poster-live-sec
if (posterLiveSec) {
  var updateSecCounter = function () {
    var now = new Date();
    posterLiveSec.textContent = padZero(now.getSeconds(), 2) + "s";
  };
  updateSecCounter();
  window.setInterval(updateSecCounter, 1000);
}

// 2. Build 26 terms in #gauge-terms with optical ink bounding box alignment
var termsData = DATA.gaugeTerms;
var termEls = [];

if (gaugeTermsWrap) {
  var existingTerms = gaugeTermsWrap.querySelectorAll("[data-term-index], .gauge__term");
  if (!existingTerms || existingTerms.length === 0) {
    var frag = document.createDocumentFragment();
    for (var i = 0; i < 26; i++) {
      var tItem = termsData[i] || DEFAULT_GAUGE_TERMS[i];
      var el = document.createElement("div");
      el.className = "gauge__term";
      el.setAttribute("data-term-index", String(i));

      var angleDeg = -180 + (i / 25) * 180;
      var labelText = (tItem.code || padZero(i + 1, 2)) + " " + (tItem.title || "");
      var opt = measureOpticalBounds(labelText, "600 11px sans-serif");

      el.style.setProperty("--term-angle", angleDeg.toFixed(2) + "deg");
      el.style.setProperty("--opt-dx", opt.dx.toFixed(2) + "px");
      el.style.setProperty("--opt-dy", opt.dy.toFixed(2) + "px");
      el.innerHTML = "<span class=\"gauge__term-code\">" + (tItem.code || padZero(i + 1, 2)) + "</span> " +
        "<span class=\"gauge__term-name\">" + (tItem.title || "") + "</span>";
      frag.appendChild(el);
      termEls.push(el);
    }
    gaugeTermsWrap.appendChild(frag);
  } else {
    for (var j = 0; j < existingTerms.length; j++) {
      var exEl = existingTerms[j];
      var angle = -180 + (j / Math.max(1, existingTerms.length - 1)) * 180;
      var optEx = measureOpticalBounds(exEl.textContent || "", "600 11px sans-serif");
      exEl.style.setProperty("--term-angle", angle.toFixed(2) + "deg");
      exEl.style.setProperty("--opt-dx", optEx.dx.toFixed(2) + "px");
      exEl.style.setProperty("--opt-dy", optEx.dy.toFixed(2) + "px");
      termEls.push(exEl);
    }
  }
}

// 3. Pre-sample 6 canonical 72-vertex polygons into Float32Array(144) once at startup
var svgCx = 250;
var svgCy = 250;
var svgR = 175;
if (gaugePolygon && gaugePolygon.ownerSVGElement) {
  var vb = gaugePolygon.ownerSVGElement.getAttribute("viewBox");
  if (vb) {
    var parts = vb.trim().split(/[\s,]+/);
    if (parts.length === 4) {
      var vw = parseFloat(parts[2]) || 500;
      var vh = parseFloat(parts[3]) || 500;
      svgCx = vw * 0.5;
      svgCy = vh * 0.5;
      svgR = Math.min(vw, vh) * 0.36;
    }
  }
}
buildGaugePolygons(svgCx, svgCy, svgR);
renderInterpolatedGaugePolygon(gaugePolygon, 0);

function syncGaugeReadout(progress) {
  var termIdx = clamp(Math.round(progress * (termsData.length - 1)), 0, termsData.length - 1);
  if (termIdx !== state.activeGaugeTermIndex) {
    state.activeGaugeTermIndex = termIdx;
    var termObj = termsData[termIdx] || DEFAULT_GAUGE_TERMS[termIdx];

    if (gaugeTermCode) {
      gaugeTermCode.textContent = termObj.code || padZero(termIdx + 1, 2);
    }
    if (gaugeTermTitle) {
      gaugeTermTitle.textContent = termObj.title || "";
    }
    if (gaugeTermSub) {
      gaugeTermSub.textContent = termObj.sub || termObj.desc || "";
    }

    for (var k = 0; k < termEls.length; k++) {
      if (k === termIdx) {
        termEls[k].classList.add("is-active");
      } else {
        termEls[k].classList.remove("is-active");
      }
    }
  }

  var stageIdx = clamp(Math.floor(progress * 6), 0, 5);
  if (stageIdx !== state.activeGaugeStageIndex) {
    state.activeGaugeStageIndex = stageIdx;
    var modelInfo = DATA.gaugeModels[stageIdx] || DEFAULT_GAUGE_MODELS[stageIdx];
    if (gaugeStageLabel && modelInfo) {
      gaugeStageLabel.textContent = modelInfo.stage || modelInfo.title || ("HÌNH THÁI 0" + (stageIdx + 1) + " / 06");
    }
  }
}

syncGaugeReadout(0);
buildPipSplineControlPoints();

if (!hasGSAP || !hasST) {
  return;
}

// 4. ScrollTrigger on #physics-gauge for 72-vertex polygon morphing
if (gaugeEl) {
  window.ScrollTrigger.create({
    trigger: gaugeEl,
    start: "top 75%",
    end: "bottom 25%",
    scrub: true,
    onUpdate: function (self) {
      var p = self.progress;
      if (Math.abs(p - state.lastGaugeProgress) <= 0.0005) {
        return;
      }
      state.lastGaugeProgress = p;
      renderInterpolatedGaugePolygon(gaugePolygon, p);
      syncGaugeReadout(p);
    }
  });
}

// 5. ScrollTrigger on #sec-domains for #quantum-pip along 20-point Catmull-Rom Spline
if (secDomains && quantumPip) {
  window.ScrollTrigger.create({
    trigger: secDomains,
    start: "top 65%",
    end: "bottom 35%",
    scrub: true,
    onRefresh: function () {
      buildPipSplineControlPoints();
    },
    onUpdate: function (self) {
      var pt = evaluateCatmullRom20(self.progress);
      var half = pt.size * 0.5;
      quantumPip.style.width = pt.size.toFixed(1) + "px";
      quantumPip.style.height = pt.size.toFixed(1) + "px";
      quantumPip.style.transform = "translate3d(" + (pt.x - half).toFixed(2) + "px, " + (pt.y - half).toFixed(2) + "px, 0)";
    }
  });
}
}
/* ==========================================================================
11. MECHANISM 09: .poster -> .field MATTER.JS HANDOFF & .footer REVEAL
========================================================================== */
function initMechanism09PosterToFieldAndFooter() {
if (!hasGSAP || !hasST) {
return;
}
var posterWrap = document.getElementById("poster-wrap");
var monumentalPoster = document.getElementById("monumental-poster");
var secField = document.getElementById("sec-field");
var fieldProxy = document.getElementById("field-poster-proxy");
var footer = document.getElementById("footer");
var footerChars = footer ? footer.querySelectorAll(".footer-char") : [];

// 1. #monumental-poster scale: 1 -> 0.1736 and drop into Matter.js physics engine
if (monumentalPoster && (posterWrap || secField)) {
  window.ScrollTrigger.create({
    trigger: posterWrap || monumentalPoster,
    start: "center center",
    endTrigger: secField || posterWrap,
    end: "top 30%",
    scrub: true,
    onUpdate: function (self) {
      var p = self.progress;
      var targetScale = 0.1736;
      var curScale = lerp(1, targetScale, p);
      var dropY = p * 260 * state.s;

      monumentalPoster.style.transformOrigin = "50% 50%";
      monumentalPoster.style.transform = "translate3d(0, " + dropY.toFixed(2) + "px, 0) scale(" + curScale.toFixed(4) + ")";

      if (p >= 0.88 && !state.posterDropped) {
        state.posterDropped = true;
        monumentalPoster.style.opacity = "0";
        if (fieldProxy) {
          fieldProxy.style.opacity = "0";
        }
        if (window.PHYSICS_ENGINE && typeof window.PHYSICS_ENGINE.dropPosterBody === "function") {
          window.PHYSICS_ENGINE.dropPosterBody();
        }
      } else if (p < 0.82 && state.posterDropped) {
        state.posterDropped = false;
        monumentalPoster.style.opacity = "1";
        if (fieldProxy) {
          fieldProxy.style.opacity = "1";
        }
      }
    }
  });
}

// 2. #footer monumental VẬT LÍ character slide-up
if (footer && footerChars && footerChars.length) {
  window.gsap.set(footerChars, { yPercent: 105 });
  window.ScrollTrigger.create({
    trigger: footer,
    start: "top 82%",
    onEnter: function () {
      window.gsap.to(footerChars, {
        yPercent: 0,
        duration: 0.88,
        ease: "power3.out",
        stagger: 0.075
      });
    },
    onLeaveBack: function () {
      window.gsap.to(footerChars, {
        yPercent: 105,
        duration: 0.45,
        ease: "power2.in"
      });
    }
  });
}
}
/* ==========================================================================
12. MECHANISM 10: NOTES MODE & NOTEBOOK SKETCH MODE (PIXEL FX + PARTICLES)
========================================================================== */
function syncToggleButtons(toggleType, isActive) {
var btns = document.querySelectorAll('[data-toggle="' + toggleType + '"]');
for (var i = 0; i < btns.length; i++) {
if (isActive) {
btns[i].classList.add("is-active");
btns[i].setAttribute("aria-pressed", "true");
} else {
btns[i].classList.remove("is-active");
btns[i].setAttribute("aria-pressed", "false");
}
}
}
function runSketchPixelationTransition() {
var fxCanvas = document.createElement("canvas");
fxCanvas.className = "sketch-fx-canvas";
var vw = state.vw || window.innerWidth;
var vh = state.vh || window.innerHeight;
fxCanvas.width = vw;
fxCanvas.height = vh;
fxCanvas.style.position = "fixed";
fxCanvas.style.left = "0";
fxCanvas.style.top = "0";
fxCanvas.style.width = "100vw";
fxCanvas.style.height = "100vh";
fxCanvas.style.pointerEvents = "none";
fxCanvas.style.zIndex = "9998";
document.body.appendChild(fxCanvas);
var ctx = fxCanvas.getContext("2d");
var bufferCanvas = document.createElement("canvas");
bufferCanvas.width = 160;
bufferCanvas.height = 100;
var bCtx = bufferCanvas.getContext("2d");

// Draw a low-res Swiss grid & architectural snapshot into the RAM buffer
if (bCtx) {
  var isSketchNow = ROOT.classList.contains("is-sketch");
  bCtx.fillStyle = isSketchNow ? "#f4f1ea" : "#0e0e0e";
  bCtx.fillRect(0, 0, 160, 100);

  bCtx.strokeStyle = isSketchNow ? "#1b3b6f" : "#d8d4cc";
  bCtx.lineWidth = 1;
  for (var gx = 0; gx < 160; gx += 16) {
    bCtx.beginPath();
    bCtx.moveTo(gx, 0);
    bCtx.lineTo(gx, 100);
    bCtx.stroke();
  }
  for (var gy = 0; gy < 100; gy += 16) {
    bCtx.beginPath();
    bCtx.moveTo(0, gy);
    bCtx.lineTo(160, gy);
    bCtx.stroke();
  }

  bCtx.fillStyle = isSketchNow ? "#1b3b6f" : "#f2efe9";
  bCtx.fillRect(14, 18, 52, 14);
  bCtx.fillRect(82, 42, 64, 24);
  bCtx.fillRect(24, 66, 40, 18);
}

var steps = [64, 32, 16, 8, 4, 2];
var stepIdx = 0;

function renderPixelStep() {
  if (!ctx || stepIdx >= steps.length) {
    if (fxCanvas.parentNode) {
      fxCanvas.parentNode.removeChild(fxCanvas);
    }
    return;
  }

  var blockSize = steps[stepIdx];
  var cols = Math.max(1, Math.floor(vw / blockSize));
  var rows = Math.max(1, Math.floor(vh / blockSize));

  ctx.clearRect(0, 0, vw, vh);
  ctx.imageSmoothingEnabled = false;
  ctx.globalAlpha = 1 - (stepIdx / (steps.length + 1)) * 0.75;
  ctx.drawImage(bufferCanvas, 0, 0, 160, 100, 0, 0, cols, rows);
  ctx.drawImage(fxCanvas, 0, 0, cols, rows, 0, 0, vw, vh);

  stepIdx++;
  window.setTimeout(renderPixelStep, 70);
}

renderPixelStep();
}
function spawnSketchParticles(triggerEl) {
var symbols = ["λ", "Φ", "ℏ", "∑"];
var startX = state.vw * 0.82;
var startY = 36;
if (triggerEl && typeof triggerEl.getBoundingClientRect === "function") {
  var rect = triggerEl.getBoundingClientRect();
  startX = rect.left + rect.width * 0.5;
  startY = rect.top + rect.height * 0.5;
}

var particles = [];
var vxPresets = [-5.4, -2.1, 2.3, 5.6];
var vyPresets = [-11.5, -13.8, -13.2, -10.9];

for (var i = 0; i < symbols.length; i++) {
  var el = document.createElement("span");
  el.className = "sketch-particle";
  el.textContent = symbols[i];
  el.style.position = "fixed";
  el.style.left = "0px";
  el.style.top = "0px";
  el.style.pointerEvents = "none";
  el.style.zIndex = "9999";
  el.style.willChange = "transform";
  el.style.transform = "translate3d(" + startX.toFixed(1) + "px, " + startY.toFixed(1) + "px, 0)";
  document.body.appendChild(el);

  particles.push({
    el: el,
    x: startX,
    y: startY,
    vx: vxPresets[i],
    vy: vyPresets[i],
    rot: 0,
    vRot: (i % 2 === 0 ? 1 : -1) * (4 + i * 1.5)
  });
}

function stepParticles() {
  var aliveCount = 0;
  var maxH = state.vh + 80;

  for (var p = 0; p < particles.length; p++) {
    var item = particles[p];
    if (!item.el) {
      continue;
    }
    item.x += item.vx;
    item.y += item.vy;
    item.vy += 0.62; // Gravity 0.62 per frame
    item.rot += item.vRot;

    if (item.y > maxH) {
      if (item.el.parentNode) {
        item.el.parentNode.removeChild(item.el);
      }
      item.el = null;
    } else {
      aliveCount++;
      item.el.style.transform = "translate3d(" + item.x.toFixed(1) + "px, " + item.y.toFixed(1) + "px, 0) rotate(" + item.rot.toFixed(1) + "deg)";
    }
  }

  if (aliveCount > 0) {
    window.requestAnimationFrame(stepParticles);
  }
}

window.requestAnimationFrame(stepParticles);
}
function initMechanism10NotesAndSketch() {
var noteBtns = document.querySelectorAll('[data-toggle="notes"]');
var sketchBtns = document.querySelectorAll('[data-toggle="sketch"]');
for (var i = 0; i < noteBtns.length; i++) {
  noteBtns[i].addEventListener("click", function (ev) {
    ev.preventDefault();
    state.notesActive = !ROOT.classList.contains("is-notes");
    if (state.notesActive) {
      positionMarginNotes();
      ROOT.classList.add("is-notes");
    } else {
      ROOT.classList.remove("is-notes");
    }
    syncToggleButtons("notes", state.notesActive);
  });
}

for (var j = 0; j < sketchBtns.length; j++) {
  sketchBtns[j].addEventListener("click", function (ev) {
    ev.preventDefault();
    state.sketchActive = !ROOT.classList.contains("is-sketch");
    if (state.sketchActive) {
      ROOT.classList.add("is-sketch");
    } else {
      ROOT.classList.remove("is-sketch");
    }
    syncToggleButtons("sketch", state.sketchActive);
    runSketchPixelationTransition();
    spawnSketchParticles(this);
  });
}
}
/* ==========================================================================
13. MASTER BOOTSTRAP & RESIZE ORCHESTRATION
========================================================================== */
var resizeTimer = null;
function onWindowResize() {
syncUnitScale();
if (resizeTimer) {
window.clearTimeout(resizeTimer);
}
resizeTimer = window.setTimeout(function () {
computeLayoutOffsets();
if (hasST) {
window.ScrollTrigger.refresh();
}
}, 120);
}
function boot() {
DATA = resolvePhysicsData();
syncUnitScale();
computeLayoutOffsets();
initSmoothScroll();
initMechanism02HeaderAndBackNav();
initMechanism03OriginsParallaxAndReel();
initMechanism04ClockAndBurst();
initMechanism05ExperimentMorphs();
initMechanism06SevenToDeck();
initMechanism07FanAndWindow();
initMechanism08DomainsGaugeAndPip();
initMechanism09PosterToFieldAndFooter();
initMechanism10NotesAndSketch();
initMechanism01Preloader();

window.addEventListener("resize", onWindowResize, { passive: true });
window.addEventListener("load", function () {
  computeLayoutOffsets();
  if (hasST) {
    window.ScrollTrigger.refresh();
  }
});
}
if (document.readyState === "loading") {
document.addEventListener("DOMContentLoaded", boot);
} else {
boot();
}
})(window, document);