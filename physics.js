(function (window, document) {
  "use strict";

  /* ==========================================================================
   * 0. TRẠNG THÁI, CẤU HÌNH & CHUẨN HÓA DỮ LIỆU
   * ========================================================================== */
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
    splinePoints: []
  };

  var DEFAULT_CLOCK_MILESTONES = [
    { year: "585 TCN", title: "Triết học Tự nhiên & Toán học hóa", detail: "Thales dự đoán nhật thực năm 585 TCN; Pythagoras liên hệ độ dài dây đàn với cao độ âm thanh.", formula: "Phương pháp: Quan sát trực quan" },
    { year: "350 TCN", title: "Vật lí học Aristotle", detail: "Suy luận chủ quan cho rằng vật nặng rơi nhanh hơn vật nhẹ.", formula: "Quan niệm cũ (sai): v ~ P/R" },
    { year: "1589", title: "Thí nghiệm Tháp nghiêng Pisa", detail: "Galileo chứng minh mọi vật rơi tự do với cùng gia tốc khi bỏ qua sức cản không khí.", formula: "s = ½·g·t²" },
    { year: "1609", title: "Kính thiên văn Galileo", detail: "Quan sát Mặt Trăng và 4 vệ tinh Sao Mộc, mở đầu kỉ nguyên vũ trụ.", formula: "G = f₁ / f₂" },
    { year: "1665", title: "Nhiễu xạ & Sóng ánh sáng", detail: "Grimaldi phát hiện nhiễu xạ ánh sáng; Huygens đề xuất lí thuyết sóng ánh sáng.", formula: "sin θ = m·λ / a" },
    { year: "1687", title: "Newton & Principia", detail: "Hệ thống 3 định luật chuyển động và Định luật Vạn vật hấp dẫn.", formula: "F = m·a // F_hd = G·m₁m₂/r²" },
    { year: "1765", title: "Máy hơi nước James Watt", detail: "Cải tiến máy hơi nước, thúc đẩy Cách mạng Công nghiệp lần I và Nhiệt động lực học.", formula: "ΔU = Q + A" },
    { year: "1800", title: "Pin Volta & Điện hóa", detail: "Alessandro Volta chế tạo nguồn điện một chiều liên tục đầu tiên.", formula: "U = E - I·r" },
    { year: "1831", title: "Cảm ứng điện từ Faraday", detail: "Michael Faraday khám phá cảm ứng điện từ và chế tạo máy phát điện đĩa đồng.", formula: "e_c = -dΦ/dt" },
    { year: "1865", title: "Hệ phương trình Maxwell", detail: "Thống nhất Điện học, Từ học và Quang học; ánh sáng là sóng điện từ.", formula: "c = 1/√(ε₀μ₀)" },
    { year: "1900", title: "Thuyết lượng tử Max Planck", detail: "Giải quyết khủng hoảng vùng tử ngoại bằng giả thuyết lượng tử năng lượng.", formula: "ε = h·f" },
    { year: "1905–2019", title: "Thuyết Tương đối & Hố đen M87*", detail: "Einstein xây dựng Thuyết Tương đối; EHT chụp ảnh hố đen M87* năm 2019.", formula: "E = m·c²" }
  ];

  var DEFAULT_FAN_CARDS = [
    { era: "1780 – 1807", name: "Luigi Galvani & Sir Humphry Davy", fullDetail: "Phát hiện điện sinh học qua thí nghiệm đùi ếch và tiên phong về điện phân, đèn hồ quang." },
    { era: "1800", name: "Alessandro Volta (1745–1827)", fullDetail: "Phát minh Pin Volta — nguồn điện một chiều liên tục đầu tiên." },
    { era: "1820", name: "Hans Christian Ørsted (1777–1851)", fullDetail: "Chứng minh dòng điện chạy qua dây dẫn làm lệch kim nam châm." },
    { era: "1820 – 1826", name: "André-Marie Ampère (1775–1836)", fullDetail: "Thiết lập định luật tương tác lực từ giữa hai dòng điện." },
    { era: "1665", name: "Francesco Maria Grimaldi (1618–1663)", fullDetail: "Quan sát và đặt tên hiện tượng nhiễu xạ ánh sáng." },
    { era: "1865", name: "James Clerk Maxwell (1831–1879)", fullDetail: "Xây dựng hệ 4 phương trình Maxwell thống nhất Điện – Từ – Quang." }
  ];

  var DEFAULT_GAUGE_TERMS = [
    { id: 1, term: "TRIẾT HỌC TỰ NHIÊN", year: "585 TCN" },
    { id: 2, term: "SUY LUẬN ARISTOTLE", year: "350 TCN" },
    { id: 3, term: "THỰC NGHIỆM GALILEO", year: "1589" },
    { id: 4, term: "RƠI TỰ DO PISA", year: "1590" },
    { id: 5, term: "MẶT PHẲNG NGHIÊNG", year: "1604" },
    { id: 6, term: "KÍNH THIÊN VĂN", year: "1609" },
    { id: 7, term: "NHIỄU XẠ GRIMALDI", year: "1665" },
    { id: 8, term: "TÁN SẮC ÁNH SÁNG", year: "1666" },
    { id: 9, term: "SÓNG HUYGENS", year: "1678" },
    { id: 10, term: "QUÁN TÍNH NEWTON", year: "1687" },
    { id: 11, term: "ĐỘNG LỰC HỌC F=MA", year: "1687" },
    { id: 12, term: "VẠN VẬT HẤP DẪN", year: "1687" },
    { id: 13, term: "NHỊ THỨC NEWTON", year: "1665" },
    { id: 14, term: "MÁY HƠI NƯỚC WATT", year: "1765" },
    { id: 15, term: "ĐIỆN SINH HỌC GALVANI", year: "1780" },
    { id: 16, term: "PIN ĐIỆN HÓA VOLTA", year: "1800" },
    { id: 17, term: "TỪ TRƯỜNG ØRSTED", year: "1820" },
    { id: 18, term: "LỰC TỪ AMPÈRE", year: "1820" },
    { id: 19, term: "CẢM ỨNG FARADAY", year: "1831" },
    { id: 20, term: "ĐĨA ĐỒNG FARADAY", year: "1832" },
    { id: 21, term: "PHƯƠNG TRÌNH MAXWELL", year: "1865" },
    { id: 22, term: "TAI BIẾN TỬ NGOẠI", year: "1899" },
    { id: 23, term: "LƯỢNG TỬ PLANCK E=HF", year: "1900" },
    { id: 24, term: "TƯƠNG ĐỐI HẸP E=MC²", year: "1905" },
    { id: 25, term: "KHÔNG-THỜI GIAN CONG", year: "1915" },
    { id: 26, term: "CHÂN TRỜI HỐ ĐEN M87*", year: "2019" }
  ];

  var DEFAULT_GAUGE_MODELS = [
    { code: "HÌNH THÁI 01 / 06", name: "Thiên cầu Cổ đại (Aristotle – Pythagoras)" },
    { code: "HÌNH THÁI 02 / 06", name: "Tam giác Nghiêng & Rơi tự do Pisa (Galileo)" },
    { code: "HÌNH THÁI 03 / 06", name: "Lăng kính Tán sắc & Cơ học (Newton)" },
    { code: "HÌNH THÁI 04 / 06", name: "Hoa gió Cảm ứng Điện từ (Faraday – Maxwell)" },
    { code: "HÌNH THÁI 05 / 06", name: "Phổ Bức xạ Lượng tử (Max Planck 1900)" },
    { code: "HÌNH THÁI 06 / 06", name: "Giếng Không-Thời gian & Hố đen M87*" }
  ];

  function resolvePhysicsData() {
    var raw = window.PHYSICS_DATA || {};
    return {
      clockMilestones: Array.isArray(raw.clockMilestones) && raw.clockMilestones.length ? raw.clockMilestones : DEFAULT_CLOCK_MILESTONES,
      fanCards: Array.isArray(raw.fanCards) && raw.fanCards.length ? raw.fanCards : DEFAULT_FAN_CARDS,
      gaugeTerms: Array.isArray(raw.gaugeTerms) && raw.gaugeTerms.length ? raw.gaugeTerms : DEFAULT_GAUGE_TERMS,
      gaugeModels: Array.isArray(raw.gaugeModels) && raw.gaugeModels.length ? raw.gaugeModels : DEFAULT_GAUGE_MODELS,
      notes: Array.isArray(raw.notes) ? raw.notes : []
    };
  }

  var DATA = resolvePhysicsData();

  /* ==========================================================================
   * 1. HỆ TỶ LỆ & ĐỊNH VỊ GHI CHÚ LỀ (NOTES)
   * ========================================================================== */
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
    state.vw = vw;
    state.vh = vh;
    state.isMobile = vw <= 820;
    // Giữ nguyên --s do CSS quản lí (calc(100vw / 1440) và 1px ở <=820px),
    // chỉ lưu giá trị số vào state.s cho các phép tính JS
    state.s = state.isMobile ? 1 : vw / DESIGN_WIDTH;
    return state.s;
  }

  function positionMarginNotes() {
    var noteEls = document.querySelectorAll("aside.note[data-note-id]");
    if (!noteEls || !noteEls.length || state.isMobile) {
      return;
    }

    var s = state.s;
    var w = clamp(230 * s, 195, 260);

    for (var n = 0; n < noteEls.length; n++) {
      var noteEl = noteEls[n];
      var anchorSel = noteEl.getAttribute("data-anchor");
      var side = noteEl.getAttribute("data-side") || "right";
      var parentEl = noteEl.offsetParent || noteEl.parentElement;
      if (!parentEl) continue;

      var parentRect = parentEl.getBoundingClientRect();
      var anchorEl = null;
      if (anchorSel) {
        try {
          anchorEl = document.querySelector(anchorSel);
        } catch (err) {
          anchorEl = null;
        }
      }

      var x = side === "left" ? 16 : Math.max(16, parentRect.width - w - 16);
      var y = 24;

      if (anchorEl) {
        var rect = anchorEl.getBoundingClientRect();
        var relTop = rect.top - parentRect.top;
        var relLeft = rect.left - parentRect.left;

        if (side === "left") {
          x = relLeft - w - 16 * s;
          if (x < 10) x = 16;
        } else {
          x = relLeft + rect.width + 16 * s;
          if (x + w > parentRect.width - 10) {
            x = Math.max(16, parentRect.width - w - 16);
          }
        }

        y = clamp(relTop + 16, 12, Math.max(12, parentRect.height - 150));
      }

      noteEl.style.setProperty("--note-x", x.toFixed(1) + "px");
      noteEl.style.setProperty("--note-y", y.toFixed(1) + "px");
      noteEl.style.setProperty("--note-w", w.toFixed(1) + "px");
      noteEl.style.transitionDelay = ((n % 6) * 45) + "ms";
    }
  }

  function cacheSpatialGeometries() {
    var reelTrack = document.getElementById("wide-reel-track");
    if (reelTrack) {
      var totalW = reelTrack.scrollWidth;
      state.reelHalfWidth = totalW > 100 ? totalW / 2 : 1200 * state.s;
    }
    buildPipSplineControlPoints();
  }

  function computeLayoutOffsets() {
    syncUnitScale();
    positionMarginNotes();
    cacheSpatialGeometries();
  }

  /* ==========================================================================
   * 2. LENIS SMOOTH SCROLL + GSAP SCROLLTRIGGER SYNC
   * ========================================================================== */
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

    var jumpButtons = document.querySelectorAll("[data-jump]");
    for (var i = 0; i < jumpButtons.length; i++) {
      jumpButtons[i].addEventListener("click", function (ev) {
        ev.preventDefault();
        var targetSel = this.getAttribute("data-jump") || this.getAttribute("href");
        if (!targetSel) return;

        var targetEl = null;
        try {
          targetEl = document.querySelector(targetSel) || document.getElementById(targetSel.replace(/^#/, ""));
        } catch (err) {
          targetEl = null;
        }
        if (!targetEl) return;

        if (lenis) {
          lenis.scrollTo(targetEl, { offset: -48 });
        } else {
          var top = targetEl.getBoundingClientRect().top + (window.pageYOffset || 0) - 48;
          window.scrollTo({ top: top, behavior: "smooth" });
        }
      });
    }
  }

  /* ==========================================================================
   * 3. CƠ CHẾ 01: PRELOADER + #preloader-skip + SAFETY TIMEOUT
   * ========================================================================== */
  var preloaderTl = null;

  function finishPreloader() {
    if (state.preloaderDone) return;
    state.preloaderDone = true;
    ROOT.classList.remove("is-loading");

    var curtain = document.getElementById("curtain");
    var stripView = document.getElementById("strip-view");
    var skipBtn = document.getElementById("preloader-skip");
    var strip = document.getElementById("strip");

    if (curtain) curtain.classList.add("is-done");
    if (stripView) stripView.classList.add("is-done");
    if (skipBtn) skipBtn.classList.add("is-done");
    if (strip) strip.style.transform = "";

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

    // Timeout an toàn đảm bảo người dùng không bao giờ bị kẹt màn hình loading
    window.setTimeout(finishPreloader, 4200);

    if (!hasGSAP) {
      finishPreloader();
      return;
    }

    var gsap = window.gsap;
    var s = state.s;
    var stripInitialScale = 0.22;

    preloaderTl = gsap.timeline({
      onComplete: function () {
        finishPreloader();
      }
    });

    if (strip && stripView) {
      gsap.set(strip, {
        scale: stripInitialScale,
        y: -140 * s,
        transformOrigin: "50% 0%"
      });
    }

    if (logoFixed && !state.isMobile) {
      gsap.set(logoFixed, { y: 90 * s });
    }
    if (nav && !state.isMobile) {
      gsap.set(nav, { y: 90 * s });
    }

    if (curtain) {
      gsap.set(curtain, { scaleY: 1, transformOrigin: "50% 0%" });
      preloaderTl.to(curtain, {
        scaleY: 0,
        duration: 0.75,
        ease: "power3.inOut"
      }, 0.0);
    }

    if (logoChars && logoChars.length) {
      gsap.set(logoChars, { y: 180 * s });
      preloaderTl.to(logoChars, {
        y: 0,
        duration: 0.85,
        ease: "power3.out",
        stagger: 0.07
      }, 0.28);
    }

    if (navBars && navBars.length) {
      gsap.set(navBars, { scaleY: 0, transformOrigin: "50% 0%" });
      preloaderTl.to(navBars, {
        scaleY: 1,
        duration: 0.45,
        ease: "power2.out",
        stagger: 0.04
      }, 0.65);
    }

    if (navLines && navLines.length) {
      gsap.set(navLines, { yPercent: 110 });
      preloaderTl.to(navLines, {
        yPercent: 0,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.05
      }, 0.65);
    }

    if (logoFixed && !state.isMobile) {
      preloaderTl.to(logoFixed, { y: 0, duration: 1.25, ease: "power2.inOut" }, 1.35);
    }
    if (nav && !state.isMobile) {
      preloaderTl.to(nav, { y: 0, duration: 1.25, ease: "power2.inOut" }, 1.35);
    }
    if (strip && stripView) {
      preloaderTl.to(strip, {
        scale: 1,
        y: 260 * s,
        duration: 1.5,
        ease: "power2.inOut"
      }, 1.35);
    }

    if (stripView) {
      preloaderTl.to(stripView, {
        autoAlpha: 0,
        duration: 0.35,
        ease: "power2.out"
      }, 2.7);
    }

    preloaderTl.call(finishPreloader, null, 2.95);
  }

  /* ==========================================================================
   * 4. CƠ CHẾ 02: HEADER PASS-OVER & SMART SCROLL-UP .back-nav
   * ========================================================================== */
  var backNavEl = null;
  var scrollPctEl = null;
  var fixedNavEl = null;
  var trackedSections = [];

  function initMechanism02HeaderAndBackNav() {
    backNavEl = document.getElementById("back-nav");
    scrollPctEl = document.getElementById("scroll-pct");
    fixedNavEl = document.getElementById("nav");

    var sectionIds = [
      "sec-origins",
      "sec-experiment",
      "sec-classical",
      "sec-modern",
      "sec-check"
    ];
    trackedSections = [];
    for (var i = 0; i < sectionIds.length; i++) {
      var el = document.getElementById(sectionIds[i]);
      if (el) {
        trackedSections.push({ id: sectionIds[i], el: el });
      }
    }

    if (!hasGSAP || !hasST || state.isMobile) {
      return;
    }

    var logoFixed = document.getElementById("logo-fixed");
    var blockOne = document.getElementById("block-one");

    if (blockOne && (logoFixed || fixedNavEl)) {
      var targets = [];
      if (logoFixed) targets.push(logoFixed);
      if (fixedNavEl) targets.push(fixedNavEl);

      window.gsap.to(targets, {
        opacity: 0.04,
        ease: "none",
        scrollTrigger: {
          trigger: blockOne,
          start: "top 40%",
          end: "bottom 15%",
          scrub: true,
          onUpdate: function (self) {
            if (fixedNavEl) {
              if (self.progress > 0.65) {
                fixedNavEl.classList.add("is-faded");
              } else {
                fixedNavEl.classList.remove("is-faded");
              }
            }
          }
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

    if (scrollPctEl) {
      var maxScroll = Math.max(1, (ROOT.scrollHeight || document.body.scrollHeight) - state.vh);
      var pct = clamp(Math.round((currentY / maxScroll) * 100), 0, 100);
      var pctStr = padZero(pct, 3) + "%";
      if (pctStr !== state.lastPctString) {
        state.lastPctString = pctStr;
        scrollPctEl.textContent = pctStr;
      }
    }

    if (backNavEl) {
      var threshold = state.vh * 0.85;
      if (currentY > threshold) {
        if (deltaY < -1.5 || velocity < -0.1) {
          backNavEl.classList.add("is-visible");
        } else if (deltaY > 3.5 || velocity > 0.25) {
          backNavEl.classList.remove("is-visible");
        }
      } else {
        backNavEl.classList.remove("is-visible");
      }
    }

    var activeId = "";
    var probeY = state.vh * 0.36;
    for (var i = 0; i < trackedSections.length; i++) {
      var rect = trackedSections[i].el.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom >= probeY * 0.3) {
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
   * 5. CƠ CHẾ 03: PARALLAX .ground, .drift-img & BĂNG CHUYỀN VÔ TẬN .wide__reel
   * ========================================================================== */
  var reelTrackEl = null;

  function initMechanism03OriginsParallaxAndReel() {
    reelTrackEl = document.getElementById("wide-reel-track");
    if (reelTrackEl) {
      var totalW = reelTrackEl.scrollWidth;
      state.reelHalfWidth = totalW > 100 ? totalW / 2 : 1200 * state.s;
    }

    if (!hasGSAP || !hasST) return;

    var gsap = window.gsap;
    var ground = document.getElementById("ground");
    var groundImg = ground ? ground.querySelector(".ground__img") : null;
    var heroTag = document.getElementById("hero-tag");
    var heroSide = document.getElementById("hero-side");
    var driftImgs = document.querySelectorAll(".drift-img");

    if (ground && groundImg) {
      gsap.to(groundImg, {
        yPercent: -14,
        ease: "none",
        scrollTrigger: {
          trigger: ground,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    }

    if (heroTag && !state.isMobile) {
      gsap.to(heroTag, {
        y: function () { return -32 * state.s; },
        ease: "none",
        scrollTrigger: {
          trigger: heroTag,
          start: "top 80%",
          end: "bottom 20%",
          scrub: true
        }
      });
    }

    if (heroSide && !state.isMobile) {
      gsap.to(heroSide, {
        y: function () { return -42 * state.s; },
        ease: "none",
        scrollTrigger: {
          trigger: heroSide,
          start: "top 80%",
          end: "bottom 20%",
          scrub: true
        }
      });
    }

    for (var i = 0; i < driftImgs.length; i++) {
      (function (imgEl) {
        gsap.to(imgEl, {
          yPercent: -8,
          ease: "none",
          scrollTrigger: {
            trigger: imgEl,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      })(driftImgs[i]);
    }
  }

  function tickInfiniteReel(deltaRatio) {
    if (!reelTrackEl) return;
    var dt = (deltaRatio || 1) / 60;
    var s = state.s;
    var speed = (28 * s) + (Math.abs(state.scrollVelocity) * 24 * s);
    state.reelOffset -= speed * dt;

    var halfW = state.reelHalfWidth || (1200 * s);
    if (halfW > 0 && Math.abs(state.reelOffset) >= halfW) {
      state.reelOffset = state.reelOffset % halfW;
    }

    reelTrackEl.style.transform = "translate3d(" + state.reelOffset.toFixed(2) + "px, 0px, 0px)";
  }

  /* ==========================================================================
   * 6. CƠ CHẾ 04: ĐỒNG HỒ 12 MỐC .clock & 3 VÒNG TRÒN ĐỒNG TÂM .clock__burst
   * ========================================================================== */
  function initMechanism04ClockAndBurst() {
    var secClock = document.getElementById("sec-clock");
    var clockEl = document.getElementById("historical-clock");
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

    if (!secClock || !clockEl) return;

    var milestones = DATA.clockMilestones;
    var tickNodes = clockEl.querySelectorAll(".clock__tick[data-index]");

    function setHandAngle(deg) {
      if (clockHand) {
        clockHand.style.transform = "translate(-50%, -100%) rotate(" + deg.toFixed(2) + "deg)";
      }
      if (angleReadout) {
        angleReadout.textContent = padZero(Math.round(deg), 3) + "°";
      }
    }

    function updateClockReadout(idx) {
      var safeIdx = clamp(idx, 0, milestones.length - 1);
      if (safeIdx === state.activeClockIndex) return;
      state.activeClockIndex = safeIdx;

      var item = milestones[safeIdx] || DEFAULT_CLOCK_MILESTONES[safeIdx];
      if (activeIdxEl) {
        activeIdxEl.textContent = "(MỐC " + padZero(safeIdx + 1, 2) + " / 12)";
      }
      if (activeYearEl) {
        activeYearEl.textContent = item.year || "";
      }
      if (activeTitleEl) {
        activeTitleEl.textContent = item.title || "";
      }
      if (activeDescEl) {
        activeDescEl.textContent = item.detail || item.desc || item.body || "";
      }
      if (activeFormulaEl) {
        var sciPrefix = item.scientist ? item.scientist + " — " : "";
        activeFormulaEl.textContent = sciPrefix + (item.formula || "");
      }

      for (var t = 0; t < tickNodes.length; t++) {
        var nodeIdx = parseInt(tickNodes[t].getAttribute("data-index"), 10);
        if (isNaN(nodeIdx)) nodeIdx = t;
        if (nodeIdx === safeIdx) {
          tickNodes[t].classList.add("is-active");
        } else {
          tickNodes[t].classList.remove("is-active");
        }
        if (nodeIdx <= safeIdx) {
          tickNodes[t].classList.add("is-passed");
        } else {
          tickNodes[t].classList.remove("is-passed");
        }
      }
    }

    for (var i = 0; i < tickNodes.length; i++) {
      (function (tickEl, fallbackIdx) {
        tickEl.addEventListener("click", function (ev) {
          ev.preventDefault();
          var targetIdx = parseInt(tickEl.getAttribute("data-index"), 10);
          if (isNaN(targetIdx)) targetIdx = fallbackIdx;
          targetIdx = clamp(targetIdx, 0, 11);
          state.pinnedClockIndex = targetIdx;
          updateClockReadout(targetIdx);
          setHandAngle(targetIdx * 30);
        });
      })(tickNodes[i], i);
    }

    updateClockReadout(0);
    setHandAngle(0);

    if (!hasGSAP || !hasST) return;

    window.ScrollTrigger.create({
      trigger: secClock,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onLeave: function () {
        if (burstWrap) burstWrap.style.opacity = "0";
      },
      onLeaveBack: function () {
        if (burstWrap) burstWrap.style.opacity = "0";
      },
      onUpdate: function (self) {
        var p = self.progress;
        var totalAngle = p * 390;
        var dialAngle = clamp(totalAngle, 0, 330);

        setHandAngle(dialAngle);
        updateClockReadout(clamp(Math.round(dialAngle / 30), 0, 11));

        if (burstWrap) {
          if (totalAngle > 330 && totalAngle < 389) {
            var burstP = clamp((totalAngle - 330) / 59, 0, 1);
            burstWrap.style.opacity = String(1 - Math.max(0, (burstP - 0.8) / 0.2));

            var cRect = clockEl.getBoundingClientRect();
            var startCx = cRect.left + cRect.width * 0.5;
            var startCy = cRect.top + cRect.height * 0.5;
            var curCx = lerp(startCx, state.vw * 0.5, burstP);
            var curCy = lerp(startCy, state.vh * 0.5, burstP);
            var maxDiam = Math.hypot(state.vw, state.vh) * 1.15;

            var rings = [
              { el: ring1, p: clamp(burstP / 0.78, 0, 1) },
              { el: ring2, p: clamp((burstP - 0.22) / 0.78, 0, 1) },
              { el: ring3, p: clamp((burstP - 0.44) / 0.56, 0, 1) }
            ];

            for (var r = 0; r < rings.length; r++) {
              if (!rings[r].el) continue;
              var diam = rings[r].p * maxDiam;
              rings[r].el.style.width = diam.toFixed(1) + "px";
              rings[r].el.style.height = diam.toFixed(1) + "px";
              rings[r].el.style.left = curCx.toFixed(1) + "px";
              rings[r].el.style.top = curCy.toFixed(1) + "px";
              rings[r].el.style.transform = "translate3d(-50%, -50%, 0)";
            }
          } else {
            burstWrap.style.opacity = "0";
          }
        }
      }
    });
  }

  /* ==========================================================================
   * 7. CƠ CHẾ 05: .bar <-> .pill, FARADAY & PISA .tri
   * ========================================================================== */
  function initMechanism05ExperimentMorphs() {
    if (!hasGSAP || !hasST) return;

    var morphRow = document.getElementById("morph-row");
    var morphBar = document.getElementById("morph-bar");
    var morphPill = document.getElementById("morph-pill");
    var pillCircles = morphPill ? morphPill.querySelectorAll(".pill__circle") : [];
    var pisaStage = document.getElementById("pisa-stage");
    var pisaTri = document.getElementById("pisa-tri");

    if (morphRow && (morphBar || morphPill)) {
      window.ScrollTrigger.create({
        trigger: morphRow,
        start: "top 85%",
        end: "bottom 15%",
        scrub: true,
        onUpdate: function (self) {
          var p = self.progress;
          var maxR = 79 * state.s;
          if (morphBar) morphBar.style.borderRadius = ((1 - p) * maxR).toFixed(2) + "px";
          if (morphPill) morphPill.style.borderRadius = (p * maxR).toFixed(2) + "px";

          for (var c = 0; c < pillCircles.length; c++) {
            var dir = c % 2 === 0 ? 1 : -1;
            var shiftX = Math.sin(p * Math.PI) * 16 * state.s * dir;
            var scaleC = 0.9 + 0.18 * Math.sin((p + c * 0.25) * Math.PI);
            pillCircles[c].style.transform = "translate3d(" + shiftX.toFixed(2) + "px, 0, 0) scale(" + scaleC.toFixed(3) + ")";
          }
        }
      });
    }

    if (pisaTri) {
      window.ScrollTrigger.create({
        trigger: pisaStage || pisaTri,
        start: "top 85%",
        end: "bottom 25%",
        scrub: true,
        onUpdate: function (self) {
          var p = self.progress;
          var apexX = lerp(10, 4, p);
          var apexY = lerp(28, 6, p);
          var rightX = lerp(90, 96, p);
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
   * 8. CƠ CHẾ 06: CHƯƠNG NEWTON (.seven__ground & .deck__reel)
   * ========================================================================== */
  function initMechanism06SevenToDeck() {
    if (!hasGSAP || !hasST) return;

    var sevenSection = document.getElementById("seven-section");
    var sevenGroundImg = sevenSection ? sevenSection.querySelector(".seven__ground-img") : null;
    var deckReel = document.getElementById("deck-reel");

    if (!sevenSection) return;

    if (sevenGroundImg) {
      window.gsap.to(sevenGroundImg, {
        scale: 1.08,
        yPercent: -6,
        ease: "none",
        scrollTrigger: {
          trigger: sevenSection,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    }

    if (deckReel) {
      window.gsap.fromTo(deckReel,
        { x: 24 },
        {
          x: 0,
          ease: "none",
          scrollTrigger: {
            trigger: deckReel,
            start: "top 85%",
            end: "top 40%",
            scrub: true
          }
        }
      );
    }
  }

  /* ==========================================================================
   * 9. CƠ CHẾ 07: QUẠT 6 NHÀ BÁC HỌC (.fan) & CỬA SỔ ĐĨA ĐEN (.win)
   * ========================================================================== */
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
        detailIdx.textContent = "(THẺ QUẠT " + padZero(safeIdx + 1, 2) + " / 06)";
      }
      if (detailYears) {
        detailYears.textContent = info.era || info.years || "";
      }
      if (detailName) {
        detailName.textContent = info.name || "";
      }
      if (detailDesc) {
        detailDesc.textContent = info.fullDetail || info.desc || info.shortSummary || "";
      }

      for (var i = 0; i < fanCards.length; i++) {
        var cardIdx = parseInt(fanCards[i].getAttribute("data-fan-index"), 10);
        if (isNaN(cardIdx)) cardIdx = i;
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
          var idx = parseInt(cardEl.getAttribute("data-fan-index"), 10);
          if (isNaN(idx)) idx = fallbackIdx;
          idx = clamp(idx, 0, 5);
          state.pinnedFanIndex = idx;
          selectFanCard(idx);
        });
      })(fanCards[c], c);
    }

    selectFanCard(0);

    if (!hasGSAP || !hasST) return;

    if (fanEl && fanCards.length) {
      var targetAngles = [-37.5, -22.5, -7.5, 7.5, 22.5, 37.5];
      var targetX = [-175, -105, -35, 35, 105, 175];
      var targetY = [36, 14, 2, 2, 14, 36];

      window.ScrollTrigger.create({
        trigger: fanEl,
        start: "top 85%",
        end: "bottom 20%",
        scrub: true,
        onUpdate: function (self) {
          var p = self.progress;
          var spreadP = clamp(p * 1.4, 0, 1);
          var scaleFactor = state.isMobile ? 0.55 : state.s;

          for (var i = 0; i < fanCards.length; i++) {
            var deg = (targetAngles[i] || 0) * spreadP;
            var tx = (targetX[i] || 0) * scaleFactor * spreadP;
            var ty = (targetY[i] || 0) * scaleFactor * spreadP;
            var isSel = fanCards[i].classList.contains("is-selected");
            var liftY = isSel ? -14 * scaleFactor : 0;

            fanCards[i].style.transform =
              "translate3d(" + tx.toFixed(2) + "px, " + (ty + liftY).toFixed(2) + "px, 0) rotate(" + deg.toFixed(2) + "deg)";
          }

          if (state.pinnedFanIndex === -1) {
            selectFanCard(clamp(Math.floor(p * 6), 0, 5));
          }
        }
      });
    }

    if (uvWin) {
      window.ScrollTrigger.create({
        trigger: uvWin,
        start: "top 85%",
        end: "bottom 15%",
        scrub: true,
        onUpdate: function (self) {
          var p = self.progress;
          var rotDeg = p * 270;
          var slidePx = (p - 0.5) * 44 * state.s;
          var bright = lerp(1, 0.72, p);

          if (blackDisk) {
            blackDisk.style.transform = "rotate(" + rotDeg.toFixed(2) + "deg)";
          }
          if (colPlanck && !state.isMobile) {
            colPlanck.style.transform = "translate3d(0, " + slidePx.toFixed(2) + "px, 0)";
            colPlanck.style.filter = "brightness(" + bright.toFixed(3) + ")";
          }
          if (colEinstein && !state.isMobile) {
            colEinstein.style.transform = "translate3d(0, " + (-slidePx).toFixed(2) + "px, 0)";
            colEinstein.style.filter = "brightness(" + bright.toFixed(3) + ")";
          }
        }
      });
    }
  }

  /* ==========================================================================
   * 10. CƠ CHẾ 08: .vee -> .pip SPLINE -> .gauge 72 ĐỈNH & 26 THUẬT NGỮ
   * ========================================================================== */
  var opticalCache = {};
  var opticalCanvas = null;
  var opticalCtx = null;

  function measureOpticalBounds(text, font) {
    var key = (font || "600 10px sans-serif") + "::" + text;
    if (opticalCache[key]) return opticalCache[key];

    if (!opticalCanvas) {
      opticalCanvas = document.createElement("canvas");
      opticalCanvas.width = 280;
      opticalCanvas.height = 48;
      opticalCtx = opticalCanvas.getContext("2d", { willReadFrequently: true });
    }

    var ctx = opticalCtx;
    if (!ctx) {
      var fb = { dx: 0, dy: 0 };
      opticalCache[key] = fb;
      return fb;
    }

    var w = opticalCanvas.width;
    var h = opticalCanvas.height;
    ctx.clearRect(0, 0, w, h);
    ctx.font = font || "600 10px sans-serif";
    ctx.textBaseline = "middle";
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.fillText(text, w * 0.5, h * 0.5);

    var imgData = ctx.getImageData(0, 0, w, h).data;
    var minX = w, maxX = 0, minY = h, maxY = 0, found = false;

    for (var y = 0; y < h; y += 2) {
      for (var x = 0; x < w; x += 2) {
        if (imgData[(y * w + x) * 4 + 3] > 24) {
          if (x < minX) minX = x;
          if (x > maxX) maxX = x;
          if (y < minY) minY = y;
          if (y > maxY) maxY = y;
          found = true;
        }
      }
    }

    var res = found
      ? { dx: w * 0.5 - (minX + maxX) * 0.5, dy: h * 0.5 - (minY + maxY) * 0.5 }
      : { dx: 0, dy: 0 };
    opticalCache[key] = res;
    return res;
  }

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
      var acc = 0, px = cx, py = cy;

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

    // 0: Thiên cầu cổ đại
    var m0 = new Float32Array(GAUGE_VERTEX_COUNT * 2);
    for (var i0 = 0; i0 < GAUGE_VERTEX_COUNT; i0++) {
      var theta0 = (i0 / GAUGE_VERTEX_COUNT) * Math.PI * 2 - Math.PI * 0.5;
      var r0 = baseR * (0.94 + 0.06 * Math.cos(theta0 * 4));
      m0[i0 * 2] = cx + Math.cos(theta0) * r0;
      m0[i0 * 2 + 1] = cy + Math.sin(theta0) * r0;
    }
    gaugeModelsFloat32.push(m0);

    // 1: Tam giác Pisa
    gaugeModelsFloat32.push(samplePolygonPerimeter([
      [cx - baseR * 0.85, cy - baseR * 0.78],
      [cx + baseR * 0.92, cy + baseR * 0.78],
      [cx - baseR * 0.85, cy + baseR * 0.78]
    ], GAUGE_VERTEX_COUNT, cx, cy));

    // 2: Lăng kính Newton
    gaugeModelsFloat32.push(samplePolygonPerimeter([
      [cx, cy - baseR * 0.96],
      [cx + baseR * 0.52, cy - baseR * 0.05],
      [cx + baseR * 0.98, cy + baseR * 0.12],
      [cx + baseR * 0.86, cy + baseR * 0.82],
      [cx - baseR * 0.86, cy + baseR * 0.82]
    ], GAUGE_VERTEX_COUNT, cx, cy));

    // 3: Hoa gió Điện từ Faraday - Maxwell
    var m3 = new Float32Array(GAUGE_VERTEX_COUNT * 2);
    for (var i3 = 0; i3 < GAUGE_VERTEX_COUNT; i3++) {
      var theta3 = (i3 / GAUGE_VERTEX_COUNT) * Math.PI * 2 - Math.PI * 0.5;
      var r3 = baseR * (0.44 + 0.56 * Math.abs(Math.cos(theta3 * 2)));
      m3[i3 * 2] = cx + Math.cos(theta3) * r3;
      m3[i3 * 2 + 1] = cy + Math.sin(theta3) * r3;
    }
    gaugeModelsFloat32.push(m3);

    // 4: Phổ lượng tử Planck
    var m4 = new Float32Array(GAUGE_VERTEX_COUNT * 2);
    for (var i4 = 0; i4 < GAUGE_VERTEX_COUNT; i4++) {
      var theta4 = (i4 / GAUGE_VERTEX_COUNT) * Math.PI * 2 - Math.PI * 0.5;
      var stepBand = Math.floor(((i4 % 6) / 6) * 3) / 3;
      var r4 = baseR * (0.58 + 0.38 * stepBand + 0.08 * Math.cos(theta4 * 12));
      m4[i4 * 2] = cx + Math.cos(theta4) * r4;
      m4[i4 * 2 + 1] = cy + Math.sin(theta4) * r4;
    }
    gaugeModelsFloat32.push(m4);

    // 5: Vòng photon Hố đen M87*
    var m5 = new Float32Array(GAUGE_VERTEX_COUNT * 2);
    for (var i5 = 0; i5 < GAUGE_VERTEX_COUNT; i5++) {
      var theta5 = (i5 / GAUGE_VERTEX_COUNT) * Math.PI * 2 - Math.PI * 0.5;
      var doppler = 1 + 0.22 * Math.sin(theta5 - 0.45);
      var r5 = 0.82 * baseR * doppler;
      m5[i5 * 2] = cx + Math.cos(theta5) * r5 + baseR * 0.06;
      m5[i5 * 2 + 1] = cy + Math.sin(theta5) * r5 * 0.92;
    }
    gaugeModelsFloat32.push(m5);
  }

  function renderInterpolatedGaugePolygon(polygonEl, progress) {
    if (!polygonEl || !gaugeModelsFloat32.length) return;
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

  function buildPipSplineControlPoints() {
    var secDomains = document.getElementById("sec-domains");
    var veeSection = document.getElementById("vee-section");
    var gaugeEl = document.getElementById("physics-gauge");
    var posterSeat = document.getElementById("poster-seat") || document.getElementById("monumental-poster");
    if (!secDomains) return;

    var domRect = secDomains.getBoundingClientRect();
    var s = state.s;
    var domainW = domRect.width || (1440 * s);
    var domainH = domRect.height || (2600 * s);

    var startX = domainW * 0.5, startY = 80 * s;
    if (veeSection) {
      var vRect = veeSection.getBoundingClientRect();
      startX = (vRect.left - domRect.left) + vRect.width * 0.5;
      startY = (vRect.top - domRect.top) + vRect.height * 0.7;
    }

    var midX = domainW * 0.5, midY = domainH * 0.45;
    if (gaugeEl) {
      var gRect = gaugeEl.getBoundingClientRect();
      midX = (gRect.left - domRect.left) + gRect.width * 0.5;
      midY = (gRect.top - domRect.top) + gRect.height * 0.45;
    }

    var endX = domainW * 0.25, endY = domainH * 0.82;
    if (posterSeat) {
      var pRect = posterSeat.getBoundingClientRect();
      endX = (pRect.left - domRect.left) + pRect.width * 0.5;
      endY = (pRect.top - domRect.top) + pRect.height * 0.5;
    }

    var pts = [];
    for (var i = 0; i < 20; i++) {
      var u = i / 19;
      var bx, by, dSize;
      if (u <= 0.5) {
        var u1 = u / 0.5;
        bx = lerp(startX, midX, u1) + Math.sin(u1 * Math.PI * 2) * (90 * s) * (1 - u1 * 0.6);
        by = lerp(startY, midY, u1);
        dSize = lerp(22 * s, 96 * s, u1);
      } else {
        var u2 = (u - 0.5) / 0.5;
        bx = lerp(midX, endX, u2) - Math.sin(u2 * Math.PI * 2) * (70 * s) * (1 - u2);
        by = lerp(midY, endY, u2);
        dSize = lerp(96 * s, 140 * s, u2);
      }
      pts.push({ x: bx, y: by, size: dSize });
    }
    state.splinePoints = pts;
  }

  function evaluateCatmullRom20(t) {
    var pts = state.splinePoints;
    if (!pts || pts.length < 4) return { x: 0, y: 0, size: 22 * state.s };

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

    var x = 0.5 * ((2 * p1.x) + (-p0.x + p2.x) * localT + (2 * p0.x - 5 * p1.x + 4 * p2.x - p3.x) * t2 + (-p0.x + 3 * p1.x - 3 * p2.x + p3.x) * t3);
    var y = 0.5 * ((2 * p1.y) + (-p0.y + p2.y) * localT + (2 * p0.y - 5 * p1.y + 4 * p2.y - p3.y) * t2 + (-p0.y + 3 * p1.y - 3 * p2.y + p3.y) * t3);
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

    var termsData = DATA.gaugeTerms;
    var termEls = [];

    // 1. Dựng 26 thuật ngữ Vật lí theo quỹ đạo elip dễ đọc quanh mặt số Gauge
    if (gaugeTermsWrap) {
      gaugeTermsWrap.innerHTML = "";
      var frag = document.createDocumentFragment();
      var totalTerms = Math.min(26, termsData.length);

      for (var i = 0; i < totalTerms; i++) {
        var tItem = termsData[i] || DEFAULT_GAUGE_TERMS[i];
        var labelTitle = tItem.term || tItem.title || "";
        var codeStr = padZero(tItem.id || (i + 1), 2);
        var opt = measureOpticalBounds(codeStr + " " + labelTitle, "600 10px sans-serif");

        var theta = (i / totalTerms) * Math.PI * 2 - Math.PI * 0.5;
        var rxPct = 36; // % theo bề ngang vùng .gauge__rings
        var ryPct = 42; // % theo chiều cao vùng .gauge__rings
        var leftPct = 50 + Math.cos(theta) * rxPct;
        var topPct = 50 + Math.sin(theta) * ryPct;

        var el = document.createElement("div");
        el.className = "gauge__term";
        el.setAttribute("data-term-index", String(i));
        el.style.left = leftPct.toFixed(2) + "%";
        el.style.top = topPct.toFixed(2) + "%";
        el.style.transform = "translate(-50%, -50%) translate(" + opt.dx.toFixed(1) + "px, " + opt.dy.toFixed(1) + "px)";
        el.innerHTML = "<span class=\"gauge__term-code\">" + codeStr + "</span> · <span class=\"gauge__term-name\">" + labelTitle + "</span>";
        frag.appendChild(el);
        termEls.push(el);
      }
      gaugeTermsWrap.appendChild(frag);
    }

    // 2. Lấy đúng tâm viewBox (-220 -220 440 440 -> tâm 0, 0) cho đa giác 72 đỉnh
    var svgCx = 0;
    var svgCy = 0;
    var svgR = 175;
    if (gaugePolygon && gaugePolygon.ownerSVGElement) {
      var vb = gaugePolygon.ownerSVGElement.getAttribute("viewBox");
      if (vb) {
        var parts = vb.trim().split(/[\s,]+/);
        if (parts.length === 4) {
          var minX = parseFloat(parts[0]) || 0;
          var minY = parseFloat(parts[1]) || 0;
          var vw = parseFloat(parts[2]) || 440;
          var vh = parseFloat(parts[3]) || 440;
          svgCx = minX + vw * 0.5;
          svgCy = minY + vh * 0.5;
          svgR = Math.min(vw, vh) * 0.4;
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
          gaugeTermCode.textContent = padZero(termObj.id || (termIdx + 1), 2) + " / 26";
        }
        if (gaugeTermTitle) {
          gaugeTermTitle.textContent = termObj.term || termObj.title || "";
        }
        if (gaugeTermSub) {
          gaugeTermSub.textContent = termObj.year || termObj.sub || "";
        }

        for (var k = 0; k < termEls.length; k++) {
          termEls[k].classList.toggle("is-active", k === termIdx);
        }
      }

      var stageIdx = clamp(Math.floor(progress * 6), 0, 5);
      if (stageIdx !== state.activeGaugeStageIndex) {
        state.activeGaugeStageIndex = stageIdx;
        var modelInfo = DATA.gaugeModels[stageIdx] || DEFAULT_GAUGE_MODELS[stageIdx];
        if (gaugeStageLabel && modelInfo) {
          gaugeStageLabel.textContent = (modelInfo.code ? modelInfo.code + " — " + modelInfo.name : modelInfo.stage || "");
        }
      }
    }

    syncGaugeReadout(0);
    buildPipSplineControlPoints();

    if (!hasGSAP || !hasST) return;

    if (gaugeEl) {
      window.ScrollTrigger.create({
        trigger: gaugeEl,
        start: "top 70%",
        end: "bottom 30%",
        scrub: true,
        onUpdate: function (self) {
          var p = self.progress;
          if (Math.abs(p - state.lastGaugeProgress) <= 0.0005) return;
          state.lastGaugeProgress = p;
          renderInterpolatedGaugePolygon(gaugePolygon, p);
          syncGaugeReadout(p);
        }
      });
    }

    if (secDomains && quantumPip) {
      window.ScrollTrigger.create({
        trigger: secDomains,
        start: "top 65%",
        end: "bottom 40%",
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
   * 11. CƠ CHẾ 09: SÂN CHƠI MATTER.JS & CHÂN TRANG .footer
   * ========================================================================== */
  function initMechanism09PosterToFieldAndFooter() {
    if (!hasGSAP || !hasST) return;

    var secField = document.getElementById("sec-field");
    var footer = document.getElementById("footer");
    var footerChars = footer ? footer.querySelectorAll(".footer-char") : [];

    if (secField) {
      window.ScrollTrigger.create({
        trigger: secField,
        start: "top 80%",
        onEnter: function () {
          if (!state.posterDropped) {
            state.posterDropped = true;
            if (window.PHYSICS_ENGINE && typeof window.PHYSICS_ENGINE.dropPosterBody === "function") {
              window.PHYSICS_ENGINE.dropPosterBody();
            }
          }
        }
      });
    }

    if (footer && footerChars && footerChars.length) {
      window.gsap.set(footerChars, { yPercent: 105 });
      window.ScrollTrigger.create({
        trigger: footer,
        start: "top 88%",
        onEnter: function () {
          window.gsap.to(footerChars, {
            yPercent: 0,
            duration: 0.85,
            ease: "power3.out",
            stagger: 0.07
          });
        },
        onLeaveBack: function () {
          window.gsap.to(footerChars, {
            yPercent: 105,
            duration: 0.4,
            ease: "power2.in"
          });
        }
      });
    }
  }

  /* ==========================================================================
   * 12. CƠ CHẾ 10: NOTES MODE & SKETCH MODE
   * ========================================================================== */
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
    }

    var steps = [64, 32, 16, 8, 4, 2];
    var stepIdx = 0;

    function renderPixelStep() {
      if (!ctx || stepIdx >= steps.length) {
        if (fxCanvas.parentNode) fxCanvas.parentNode.removeChild(fxCanvas);
        return;
      }

      var blockSize = steps[stepIdx];
      var cols = Math.max(1, Math.floor(vw / blockSize));
      var rows = Math.max(1, Math.floor(vh / blockSize));

      ctx.clearRect(0, 0, vw, vh);
      ctx.imageSmoothingEnabled = false;
      ctx.globalAlpha = 0.65 * (1 - stepIdx / (steps.length + 1));
      ctx.drawImage(bufferCanvas, 0, 0, 160, 100, 0, 0, cols, rows);
      ctx.drawImage(fxCanvas, 0, 0, cols, rows, 0, 0, vw, vh);

      stepIdx++;
      window.setTimeout(renderPixelStep, 60);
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
        if (!item.el) continue;
        item.x += item.vx;
        item.y += item.vy;
        item.vy += 0.62;
        item.rot += item.vRot;

        if (item.y > maxH) {
          if (item.el.parentNode) item.el.parentNode.removeChild(item.el);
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
   * 13. KHỞI TẠO HỆ THỐNG & RESIZE
   * ========================================================================== */
  var resizeTimer = null;

  function onWindowResize() {
    syncUnitScale();
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      computeLayoutOffsets();
      if (hasST) window.ScrollTrigger.refresh();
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
      if (hasST) window.ScrollTrigger.refresh();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})(window, document);
