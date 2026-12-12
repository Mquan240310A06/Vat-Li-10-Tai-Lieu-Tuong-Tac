/* ==========================================================================
   STUDY.JS — CLEAN 100% GPU SCROLL ENGINE (ZERO CLIP-PATH/CANVAS STUTTER)
   - Native-feel Lenis smooth scroll + GSAP ScrollTrigger
   - Pure-GPU Circle -> Square -> Widescreen Poster Morph (borderRadius + scale)
   - Flat, crisp Horizontal Filmstrip Reel (no rotateY blur, no card clipping)
   - Smooth Circular Singularity Polarity Wipe (Light -> Dark)
   - 3 Interactive Physics Labs + 4-Question Self-Test
   ========================================================================== */

(function () {
  "use strict";

  var scrollPctEl = document.getElementById("scroll-pct");
  var scrollBarEl = document.getElementById("scroll-bar");
  var scrollNorm = 0;

  /* ------------------------------------------------------------------------
     1. LENIS SMOOTH SCROLL + SCROLL TELEMETRY & POLARITY INVERSION
     ------------------------------------------------------------------------ */
  var lenis = null;
  if (window.Lenis) {
    lenis = new window.Lenis({
      duration: 1.05,
      easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
      smoothWheel: true
    });
    window.lenis = lenis;
    if (window.ScrollTrigger) {
      lenis.on("scroll", window.ScrollTrigger.update);
    }
    if (window.gsap && window.gsap.ticker) {
      window.gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
      window.gsap.ticker.lagSmoothing(0);
    }
  }

  document.querySelectorAll('.nav-links a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (e) {
      var target = document.querySelector(a.getAttribute("href"));
      if (target && lenis) {
        e.preventDefault();
        lenis.scrollTo(target, { offset: -54 });
      }
    });
  });

  var modernSec = document.getElementById("sec-modern");

  function updateScrollTelemetry() {
    var docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    var y = window.scrollY || window.pageYOffset || 0;
    scrollNorm = Math.max(0, Math.min(1, y / docH));

    var pct = Math.round(scrollNorm * 100);
    if (scrollPctEl) {
      scrollPctEl.textContent = (pct < 10 ? "00" + pct : (pct < 100 ? "0" + pct : "100")) + "%";
    }
    if (scrollBarEl) {
      scrollBarEl.style.width = (scrollNorm * 100).toFixed(2) + "%";
    }

    if (modernSec) {
      var rect = modernSec.getBoundingClientRect();
      var shouldBeDark = rect.top < window.innerHeight * 0.55;
      var curTheme = document.documentElement.getAttribute("data-theme");
      var nextTheme = shouldBeDark ? "dark" : "light";
      if (curTheme !== nextTheme) {
        document.documentElement.setAttribute("data-theme", nextTheme);
      }
    }
  }

  window.addEventListener("scroll", updateScrollTelemetry, { passive: true });
  window.addEventListener("resize", updateScrollTelemetry);
  updateScrollTelemetry();

  /* ------------------------------------------------------------------------
     2. PURE-GPU GSAP SCROLLTRIGGER CHOREOGRAPHY (ZERO STUTTER)
     ------------------------------------------------------------------------ */
  if (window.gsap && window.ScrollTrigger) {
    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // A. MORPH 1 (#sec-top -> #sec-morph): Pin Hero, Split Title & Morph Galileo Frame into Astrolabe Aperture
    (function initHeroToErasMorph() {
      var secTop = document.getElementById("sec-top");
      var heroFrame = document.getElementById("hero-morph-frame");
      var heroImg = document.getElementById("hero-parallax-img");
      var hwLeft = document.querySelector("#hero-giant-word .hw-left");
      var hwMid = document.querySelector("#hero-giant-word .hw-mid");
      var hwRight = document.querySelector("#hero-giant-word .hw-right");
      var quoteCol = document.querySelector(".hero-col-quote");
      if (!secTop || !heroFrame) return;

      var tlHero = gsap.timeline({
        scrollTrigger: {
          id: "obys-morph-1-hero-to-eras",
          trigger: secTop,
          start: "top top",
          end: "+=105%",
          pin: true,
          pinSpacing: true,
          scrub: 0.5,
          anticipatePin: 1
        }
      });

      if (hwLeft) tlHero.to(hwLeft, { xPercent: -35, opacity: 0, ease: "power2.inOut" }, 0);
      if (hwRight) tlHero.to(hwRight, { xPercent: 35, opacity: 0, ease: "power2.inOut" }, 0);
      if (hwMid) tlHero.to(hwMid, { scale: 0.65, opacity: 0, ease: "power2.inOut" }, 0.05);
      if (quoteCol) tlHero.to(quoteCol, { y: -32, opacity: 0, ease: "power2.inOut" }, 0.05);
      if (heroImg) tlHero.fromTo(heroImg, { scale: 1.08 }, { scale: 1.0, ease: "none" }, 0);

      tlHero.to(heroFrame, {
        scale: 0.72,
        borderRadius: "50%",
        borderColor: "#E63B2E",
        ease: "power2.inOut"
      }, 0.08);
    })();

    // B. MORPH 2 (#sec-morph -> #sec-pisa): Circle -> Arch -> Widescreen -> Vertical Plumb Slit opening #sec-pisa
    (function initSectionMorph() {
      var section = document.getElementById("sec-morph");
      var aperture = document.getElementById("morph-aperture-box");
      if (!section || !aperture) return;

      var ring = document.getElementById("astrolabe-ring");
      var pill = document.getElementById("morph-era-pill");
      var shapeTag = document.getElementById("morph-shape-tag");
      var img1 = document.getElementById("morph-img-1");
      var img2 = document.getElementById("morph-img-2");
      var img3 = document.getElementById("morph-img-3");
      var eraCards = gsap.utils.toArray(section.querySelectorAll(".morph-era-card"));

      var ERA_LABELS = [
        ["585 TCN – TK XVI", "HÌNH THÁI 01: VÒNG TRÒN SUY LUẬN"],
        ["TK XVII – TK XIX", "HÌNH THÁI 02: KHUNG THỰC NGHIỆM"],
        ["CUỐI TK XIX – NAY", "HÌNH THÁI 03: KHUNG HIỆN ĐẠI"]
      ];

      gsap.set(aperture, { borderRadius: "50%", scaleX: 1, scaleY: 1 });
      if (img1) gsap.set(img1, { opacity: 1 });
      if (img2) gsap.set(img2, { opacity: 0 });
      if (img3) gsap.set(img3, { opacity: 0 });

      eraCards.forEach(function (card, i) {
        card.classList.toggle("is-active", i === 0);
        gsap.set(card, { opacity: i === 0 ? 1 : 0, y: i === 0 ? 0 : 24 });
      });

      var tl = gsap.timeline({
        scrollTrigger: {
          id: "obys-morph-2-eras-to-pisa",
          trigger: section,
          start: "top 52px",
          end: "+=230%",
          scrub: 0.5,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: function (self) {
            var activeIdx = self.progress < 0.28 ? 0 : (self.progress < 0.58 ? 1 : 2);
            eraCards.forEach(function (c, i) { c.classList.toggle("is-active", i === activeIdx); });
            if (pill) pill.textContent = ERA_LABELS[activeIdx][0];
            if (shapeTag) shapeTag.textContent = ERA_LABELS[activeIdx][1];
          }
        }
      });

      tl.to(aperture, { borderRadius: "16%", scaleX: 0.94, scaleY: 1.06, duration: 0.9, ease: "power2.inOut" }, 0.15)
        .to(ring, { rotation: 180, duration: 0.9, ease: "power2.inOut" }, 0.15)
        .to(img1, { opacity: 0, duration: 0.35, ease: "power1.inOut" }, 0.45)
        .to(img2, { opacity: 1, duration: 0.35, ease: "power1.inOut" }, 0.5)

        .to(aperture, { borderRadius: "0%", scaleX: 1.15, scaleY: 0.88, duration: 0.9, ease: "power2.inOut" }, 1.2)
        .to(ring, { rotation: 360, opacity: 0.35, duration: 0.9, ease: "power2.inOut" }, 1.2)
        .to(img2, { opacity: 0, duration: 0.35, ease: "power1.inOut" }, 1.55)
        .to(img3, { opacity: 1, duration: 0.35, ease: "power1.inOut" }, 1.6)

        // Collapse aperture into vertical free-fall plumb slit leading straight into #sec-pisa
        .to(aperture, { scaleX: 0.04, scaleY: 1.1, borderRadius: "0px", borderColor: "#E63B2E", duration: 0.65, ease: "power3.inOut" }, 2.35);

      if (eraCards.length === 3) {
        tl.to(eraCards[0], { opacity: 0, y: -20, duration: 0.25 }, 0.72)
          .to(eraCards[1], { opacity: 1, y: 0, duration: 0.3 }, 0.98)
          .to(eraCards[1], { opacity: 0, y: -20, duration: 0.25 }, 1.8)
          .to(eraCards[2], { opacity: 1, y: 0, duration: 0.3 }, 2.05);
      }

      // Open #sec-pisa directly from the vertical slit via simple 4-value inset clip-path
      var secPisa = document.getElementById("sec-pisa");
      if (secPisa) {
        gsap.fromTo(secPisa,
          { clipPath: "inset(0% 48% 0% 48%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            ease: "power2.out",
            scrollTrigger: {
              id: "obys-morph-2b-pisa-open",
              trigger: secPisa,
              start: "top 90%",
              end: "top 18%",
              scrub: 0.5
            }
          }
        );
      }
    })();

    // C. MORPH 3 & 4 (#sec-pisa -> #sec-gallery Filmstrip -> Event Horizon Singularity Polarity Wipe)
    (function initGalleryAndSingularity() {
      var secPisa = document.getElementById("sec-pisa");
      var pisaWorkbench = secPisa ? secPisa.querySelector(".interactive-workbench") : null;
      if (secPisa && pisaWorkbench) {
        gsap.to(pisaWorkbench, {
          scaleY: 0.88,
          clipPath: "inset(8% 0% 8% 0%)",
          ease: "none",
          scrollTrigger: {
            id: "obys-morph-3-pisa-to-filmstrip",
            trigger: secPisa,
            start: "bottom 92%",
            end: "bottom top",
            scrub: 0.5
          }
        });
      }

      var gallery = document.getElementById("sec-gallery");
      var track = document.getElementById("reel-track");
      if (!gallery || !track) return;

      var portal = gallery.querySelector(".singularity-portal");
      if (!portal) {
        portal = document.createElement("div");
        portal.className = "singularity-portal";
        portal.setAttribute("aria-hidden", "true");
        gallery.appendChild(portal);
      }
      var eventRing = gallery.querySelector(".singularity-ring");
      if (!eventRing) {
        eventRing = document.createElement("div");
        eventRing.className = "singularity-ring";
        eventRing.setAttribute("aria-hidden", "true");
        gallery.appendChild(eventRing);
      }

      var getScrollDist = function () {
        return Math.max(0, track.scrollWidth - window.innerWidth + 48);
      };

      var tl = gsap.timeline({
        scrollTrigger: {
          id: "obys-morph-4-gallery-singularity",
          trigger: gallery,
          start: "top top",
          end: function () { return "+=" + (getScrollDist() + window.innerHeight * 0.75); },
          scrub: 0.55,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true
        }
      });

      tl.to(track, { x: function () { return -getScrollDist(); }, duration: 0.78, ease: "none" }, 0)
        .to(eventRing, { opacity: 1, scale: 0.45, duration: 0.06, ease: "power2.out" }, 0.78)
        .to(portal, { clipPath: "circle(150% at 50% 50%)", duration: 0.22, ease: "power3.inOut" }, 0.78)
        .to(eventRing, { scale: 3.4, opacity: 0, duration: 0.22, ease: "power3.inOut" }, 0.80);
    })();

    // D. MORPH 5 (#sec-modern -> #sec-check): Symmetrical Contraction splitting into 4 Quiz Quadrants
    (function initModernToQuizMorph() {
      var secModern = document.getElementById("sec-modern");
      var modernGrid = secModern ? secModern.querySelector(".modern-pillars-grid") : null;
      var secCheck = document.getElementById("sec-check");
      var testCards = gsap.utils.toArray("#sec-check .test-card");

      if (secModern && modernGrid) {
        gsap.to(modernGrid, {
          scale: 0.86,
          clipPath: "inset(10% 14% 10% 14%)",
          ease: "power2.inOut",
          scrollTrigger: {
            id: "obys-morph-5a-modern-collapse",
            trigger: secModern,
            start: "bottom 90%",
            end: "bottom top",
            scrub: 0.5
          }
        });
      }

      if (secCheck && testCards.length > 0) {
        testCards.forEach(function (card, idx) {
          var fromX = (idx % 2 === 0) ? 64 : -64;
          var fromY = (idx < 2) ? 48 : -48;
          gsap.fromTo(card,
            { x: fromX, y: fromY, scale: 0.88, opacity: 0.2 },
            {
              x: 0,
              y: 0,
              scale: 1,
              opacity: 1,
              ease: "power2.out",
              scrollTrigger: {
                id: "obys-morph-5b-quiz-quadrant-" + idx,
                trigger: secCheck,
                start: "top 86%",
                end: "top 22%",
                scrub: 0.5
              }
            }
          );
        });
      }
    })();

    // E. Reveal-Up Cards in Modern Section
    document.querySelectorAll(".reveal-up").forEach(function (card) {
      gsap.fromTo(card,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 90%", once: true }
        }
      );
    });

    window.addEventListener("load", function () { ScrollTrigger.refresh(true); }, { once: true });
  }

  /* ------------------------------------------------------------------------
     3. TRẠM TƯƠNG TÁC 01: THÍ NGHIỆM THÁP PISA & KIỂM CHỨNG GIẢ THUYẾT
     ------------------------------------------------------------------------ */
  (function initPisaStation() {
    var cv = document.getElementById("pisa-lab-canvas");
    if (!cv) return;
    var ctx = cv.getContext("2d");
    var massSlider = document.getElementById("mass-slider");
    var massReadout = document.getElementById("mass-readout");
    var btnVac = document.getElementById("env-vacuum");
    var btnAir = document.getElementById("env-air");
    var btnRun = document.getElementById("btn-run-pisa");
    var btnReset = document.getElementById("btn-reset-pisa");
    var feedback = document.getElementById("pisa-feedback");
    var timerEl = document.getElementById("pisa-timer");

    var isVacuum = true;
    var massKg = 15;
    var ballY = 58, featherY = 58;
    var running = false;
    var raf = null;

    function drawStage(tSec, done) {
      var W = cv.width, H = cv.height;
      var groundY = H - 42;
      ctx.clearRect(0, 0, W, H);

      ctx.fillStyle = "#EAE4D7";
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = "rgba(18,18,18,0.10)";
      for (var y = 58; y <= groundY; y += 56) {
        ctx.beginPath(); ctx.moveTo(40, y); ctx.lineTo(W - 30, y); ctx.stroke();
      }

      ctx.save();
      ctx.translate(125, groundY);
      ctx.rotate(4 * Math.PI / 180);
      ctx.strokeStyle = "#121212";
      ctx.lineWidth = 1.6;
      ctx.strokeRect(-42, -335, 84, 335);
      for (var f = 1; f <= 6; f++) {
        ctx.beginPath(); ctx.moveTo(-44, -f * 54); ctx.lineTo(44, -f * 54); ctx.stroke();
      }
      ctx.restore();

      ctx.strokeStyle = "#121212";
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(20, groundY); ctx.lineTo(W - 20, groundY); ctx.stroke();

      ctx.fillStyle = isVacuum ? "#E63B2E" : "#121212";
      ctx.font = "700 11px 'JetBrains Mono', monospace";
      ctx.fillText(isVacuum ? "CHẾ ĐỘ: BUỒNG CHÂN KHÔNG (0 Pa)" : "CHẾ ĐỘ: CÓ KHÔNG KHÍ (1 atm)", 220, 30);

      ctx.fillStyle = "#121212";
      ctx.beginPath(); ctx.arc(310, ballY, 17, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#F2EFE9";
      ctx.font = "700 10px 'JetBrains Mono', monospace";
      ctx.textAlign = "center";
      ctx.fillText(massKg + "kg", 310, ballY + 3);

      ctx.strokeStyle = "#E63B2E";
      ctx.fillStyle = "rgba(230,59,46,0.22)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(455, featherY, 18, 7, -0.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.textAlign = "left";
      ctx.fillStyle = "#121212";
      ctx.fillText("CẦU SẮT", 284, groundY + 22);
      ctx.fillStyle = "#E63B2E";
      ctx.fillText("LÔNG VŨ (0.01kg)", 405, groundY + 22);

      if (timerEl) timerEl.textContent = "t = " + tSec.toFixed(2) + " s" + (done ? " (HOÀN TẤT)" : "");
    }

    drawStage(0, false);

    massSlider.addEventListener("input", function () {
      massKg = parseInt(massSlider.value, 10) || 15;
      massReadout.textContent = massKg + " kg";
      if (!running) drawStage(0, false);
    });

    function setEnv(vac) {
      isVacuum = vac;
      btnVac.classList.toggle("is-selected", vac);
      btnAir.classList.toggle("is-selected", !vac);
      if (!running) drawStage(0, false);
    }
    btnVac.addEventListener("click", function () { setEnv(true); });
    btnAir.addEventListener("click", function () { setEnv(false); });

    btnRun.addEventListener("click", function () {
      var chosen = document.querySelector('input[name="pisa-predict"]:checked');
      if (!chosen) {
        feedback.className = "feedback-panel is-warn";
        feedback.innerHTML = "<strong>Chưa chọn giả thuyết (Trạng thái trống):</strong> Hãy tích chọn 1 trong 3 dự đoán ở Bước 1 trước khi thả vật để đối chiếu phương pháp thực nghiệm!";
        return;
      }

      if (raf) cancelAnimationFrame(raf);
      running = true;
      var groundY = cv.height - 59;
      var startY = 58;
      var distPx = groundY - startY;
      var tRealMax = 3.38;
      var animDur = 1.65;
      var t0 = performance.now();

      function step(now) {
        var frac = Math.min(1, (now - t0) / (animDur * 1000));
        var simT = frac * tRealMax;
        var ballProg = Math.min(1, frac * frac);
        var featherProg = isVacuum ? ballProg : Math.min(1, frac * 0.52);

        ballY = startY + distPx * ballProg;
        featherY = startY + distPx * featherProg;

        var finished = isVacuum ? (ballProg >= 1) : (frac >= 1);
        drawStage(simT, finished);

        if (!finished) {
          raf = requestAnimationFrame(step);
        } else {
          if (!isVacuum) {
            featherY = groundY;
            drawStage(5.85, true);
          }
          running = false;
          var val = chosen.value;
          if (val === "equal") {
            feedback.className = "feedback-panel is-ok";
            feedback.innerHTML = "<strong>Chính xác!</strong> Trong chân không (không còn sức cản không khí), dù quả cầu nặng <strong>" + massKg + " kg</strong> hay nhẹ đến đâu, gia tốc <code>a = F/m = (m·g)/m = g ≈ 9.81 m/s²</code> luôn như nhau — cả hai chạm đất đồng thời ở <strong>t ≈ 3.38 s</strong>!";
          } else {
            feedback.className = "feedback-panel is-warn";
            feedback.innerHTML = "<strong>Dự đoán chưa khớp thực nghiệm — Hãy tự kiểm chứng lại:</strong> Bạn dự đoán hai vật rơi lệch nhau, nhưng trên buồng chân không cả quả cầu <strong>" + massKg + " kg</strong> lẫn lông vũ đều chạm đất cùng lúc (3.38 s)! Lí do: vật nặng chịu lực hút lớn hơn nhưng cũng có quán tính <code>m</code> lớn hơn tương ứng, nên gia tốc <code>g</code> bằng nhau.";
          }
        }
      }
      raf = requestAnimationFrame(step);
    });

    btnReset.addEventListener("click", function () {
      if (raf) cancelAnimationFrame(raf);
      running = false;
      ballY = 58;
      featherY = 58;
      var checked = document.querySelector('input[name="pisa-predict"]:checked');
      if (checked) checked.checked = false;
      setEnv(true);
      drawStage(0, false);
      feedback.className = "feedback-panel";
      feedback.innerHTML = "Đã đặt lại buồng thí nghiệm. Hãy chọn giả thuyết và thử nghiệm lại.";
    });
  })();

  /* ------------------------------------------------------------------------
     4. TRẠM TƯƠNG TÁC 02: ĐĨA FARADAY & KIỂM TRA BIẾN THIÊN TỪ THÔNG
     ------------------------------------------------------------------------ */
  (function initFaradayStation() {
    var cv = document.getElementById("faraday-study-canvas");
    if (!cv) return;
    var ctx = cv.getContext("2d");
    var rpmSlider = document.getElementById("rpm-slider");
    var turnsSlider = document.getElementById("turns-slider");
    var rpmReadout = document.getElementById("rpm-readout");
    var fluxReadout = document.getElementById("flux-readout");
    var emfReadout = document.getElementById("faraday-emf-readout");
    var inputEl = document.getElementById("faraday-input");
    var btnCheck = document.getElementById("btn-check-faraday");
    var fb = document.getElementById("faraday-feedback");

    var rpm = 120;
    var bField = 0.8;
    var angle = 0;

    function updateLabels() {
      rpm = parseInt(rpmSlider.value, 10) || 0;
      bField = (parseInt(turnsSlider.value, 10) || 0) / 10;
      rpmReadout.textContent = rpm + " RPM";
      fluxReadout.textContent = bField.toFixed(1) + " T";
      var emf = (rpm * bField * 0.2).toFixed(1);
      emfReadout.textContent = "e = +" + emf + " mV";
    }

    rpmSlider.addEventListener("input", updateLabels);
    turnsSlider.addEventListener("input", updateLabels);
    updateLabels();

    function drawDisk() {
      var W = cv.width, H = cv.height;
      ctx.fillStyle = "#EAE4D7";
      ctx.fillRect(0, 0, W, H);

      angle += (rpm / 300) * 0.14;
      var emf = rpm * bField * 0.2;

      var dx = 195, dy = 180, r = 115;
      ctx.save();
      ctx.translate(dx, dy);
      ctx.rotate(angle);
      ctx.fillStyle = "rgba(212, 130, 70, 0.30)";
      ctx.strokeStyle = "#121212";
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      for (var i = 0; i < 8; i++) {
        var a = (i / 8) * Math.PI * 2;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); ctx.stroke();
      }
      ctx.restore();

      ctx.strokeStyle = "#E63B2E";
      ctx.fillStyle = "rgba(230,59,46,0.12)";
      ctx.fillRect(dx + 35, dy - 55, 92, 110);
      ctx.strokeRect(dx + 35, dy - 55, 92, 110);
      ctx.fillStyle = "#E63B2E";
      ctx.font = "700 11px 'JetBrains Mono', monospace";
      ctx.fillText("NAM CHÂM B = " + bField.toFixed(1) + "T", dx + 22, dy - 64);

      var gx = 465, gy = 180, gr = 68;
      ctx.strokeStyle = "#121212";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(dx, dy); ctx.lineTo(dx, 44); ctx.lineTo(gx, 44); ctx.lineTo(gx, gy - gr);
      ctx.moveTo(dx + r, dy); ctx.lineTo(dx + r, 316); ctx.lineTo(gx, 316); ctx.lineTo(gx, gy + gr);
      ctx.stroke();

      ctx.fillStyle = "#F2EFE9";
      ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#121212";
      ctx.textAlign = "center";
      ctx.fillText("ĐIỆN KẾ G", gx, gy + 28);

      ctx.save();
      ctx.translate(gx, gy);
      ctx.rotate(Math.min(1.1, emf / 45));
      ctx.strokeStyle = "#E63B2E";
      ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(0, 8); ctx.lineTo(0, -gr + 12); ctx.stroke();
      ctx.restore();
      ctx.textAlign = "left";

      requestAnimationFrame(drawDisk);
    }
    requestAnimationFrame(drawDisk);

    btnCheck.addEventListener("click", function () {
      var raw = (inputEl.value || "").trim();
      if (!raw) {
        fb.className = "feedback-panel is-warn";
        fb.innerHTML = "<strong>Ô trả lời đang trống:</strong> Hãy nhập một giá trị số (mV) trước khi bấm [KIỂM TRA].";
        return;
      }
      var num = parseFloat(raw.replace(",", "."));
      if (isNaN(num)) {
        fb.className = "feedback-panel is-warn";
        fb.innerHTML = "<strong>Định dạng chưa hợp lệ:</strong> Hãy nhập con số cụ thể (ví dụ: <code>0</code>).";
        return;
      }
      if (Math.abs(num) < 1e-6) {
        rpmSlider.value = "0";
        updateLabels();
        fb.className = "feedback-panel is-ok";
        fb.innerHTML = "<strong>Chính xác (e = 0 mV)!</strong> Dù từ trường nam châm <code>B</code> mạnh đến đâu, nếu đĩa đứng yên (<code>ω = 0</code>) thì từ thông gửi qua mạch không biến thiên (<code>ΔΦ/Δt = 0</code>), nên không sinh ra dòng điện cảm ứng!";
      } else {
        fb.className = "feedback-panel is-warn";
        fb.innerHTML = "<strong>Chưa chính xác:</strong> Bạn thử kéo thanh trượt <code>ω</code> về <code>0 RPM</code> ngay trên mô phỏng để quan sát kim điện kế G! Dòng điện cảm ứng chỉ sinh ra khi có sự <em>biến thiên</em> từ thông.";
      }
    });
  })();

  /* ------------------------------------------------------------------------
     5. TRẠM TƯƠNG TÁC 03: BỨC XẠ VẬT ĐEN TUYỆT ĐỐI (CỔ ĐIỂN vs PLANCK 1900)
     ------------------------------------------------------------------------ */
  (function initPlanckStation() {
    var cv = document.getElementById("planck-study-canvas");
    if (!cv) return;
    var ctx = cv.getContext("2d");
    var slider = document.getElementById("temp-slider");
    var tempOut = document.getElementById("temp-readout");
    var peakOut = document.getElementById("wien-peak");

    function renderCurve() {
      var T = parseInt(slider.value, 10) || 5000;
      tempOut.textContent = T + " K";
      var lambdaMax = Math.round(2898000 / T);
      peakOut.textContent = "λ_max ≈ " + lambdaMax + " nm";

      var W = cv.width, H = cv.height;
      ctx.fillStyle = "#121212";
      ctx.fillRect(0, 0, W, H);

      var ox = 56, oy = H - 44, gw = W - 84, gh = H - 76;

      ctx.fillStyle = "rgba(255,77,42,0.14)";
      ctx.fillRect(ox, 28, gw * 0.25, oy - 28);
      ctx.fillStyle = "#FF4D2A";
      ctx.font = "700 11px 'JetBrains Mono', monospace";
      ctx.fillText("VÙNG TỬ NGOẠI (UV)", ox + 8, 48);

      ctx.strokeStyle = "#F2EFE9";
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(ox, 24); ctx.lineTo(ox, oy); ctx.lineTo(ox + gw, oy);
      ctx.stroke();

      ctx.save();
      ctx.beginPath(); ctx.rect(ox, 24, gw, oy - 24); ctx.clip();
      ctx.strokeStyle = "#FF4D2A";
      ctx.lineWidth = 2.4;
      ctx.setLineDash([7, 5]);
      ctx.beginPath();
      var tScale = T / 5000;
      for (var i = 4; i <= 200; i++) {
        var lam = (i / 200) * 2400;
        var uClass = (tScale * 1.1e11) / Math.pow(lam, 3.6);
        var px = ox + (i / 200) * gw;
        var py = oy - Math.min(gh + 40, uClass * gh);
        if (i === 4) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      ctx.setLineDash([]);
      ctx.strokeStyle = "#F2EFE9";
      ctx.lineWidth = 3;
      ctx.beginPath();
      var c2 = 1.4388e7;
      var normPeak = 1 / (Math.pow(580, 5) * (Math.exp(c2 / (580 * 5500)) - 1));
      for (var j = 4; j <= 200; j++) {
        var lamP = (j / 200) * 2400;
        var denom = Math.pow(lamP, 5) * (Math.exp(c2 / (lamP * T)) - 1);
        var val = (1 / denom) / normPeak;
        var qx = ox + (j / 200) * gw;
        var qy = oy - Math.min(gh * 0.94, val * gh * 0.55);
        if (j === 4) ctx.moveTo(qx, qy);
        else ctx.lineTo(qx, qy);
      }
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = "rgba(242,239,233,0.75)";
      ctx.fillText("--- CỔ ĐIỂN MAXWELL (PHÂN KÌ → ∞)", ox + gw * 0.34, 48);
      ctx.fillStyle = "#F2EFE9";
      ctx.fillText("─── LƯỢNG TỬ PLANCK 1900 (KHỚP THỰC NGHIỆM)", ox + gw * 0.34, 68);
      ctx.fillText("BƯỚC SÓNG λ (100 nm → 2400 nm)", ox + gw * 0.32, H - 14);
    }

    slider.addEventListener("input", renderCurve);
    renderCurve();
  })();

  /* ------------------------------------------------------------------------
     6. PHIẾU TỰ KIỂM TRA 04 CÂU (XỬ LÝ TRỐNG / SAI CÓ GỢI Ý TỰ SỬA / ĐẶT LẠI)
     ------------------------------------------------------------------------ */
  (function initSelfTest() {
    var form = document.getElementById("self-test-form");
    var btnGrade = document.getElementById("btn-grade-test");
    var btnReset = document.getElementById("btn-reset-test");
    var summary = document.getElementById("test-summary");
    if (!form) return;

    var cards = form.querySelectorAll(".test-card");

    btnGrade.addEventListener("click", function () {
      var unanswered = [];
      var correctCount = 0;

      cards.forEach(function (card, idx) {
        var qName = card.getAttribute("data-q");
        var ans = card.getAttribute("data-ans");
        var hint = card.getAttribute("data-hint");
        var msg = card.querySelector(".test-msg");
        var picked = form.querySelector('input[name="' + qName + '"]:checked');

        card.classList.remove("is-correct", "is-wrong");

        if (!picked) {
          unanswered.push(idx + 1);
          card.classList.add("is-wrong");
          msg.style.color = "#E67700";
          msg.textContent = "Bạn chưa chọn đáp án cho câu này — hãy chọn 1 phương án trước khi nộp!";
        } else if (picked.value === ans) {
          correctCount++;
          card.classList.add("is-correct");
          msg.style.color = "#2F9E44";
          msg.textContent = "Chính xác! Kiến thức hoàn toàn khớp tài liệu giáo khoa.";
        } else {
          card.classList.add("is-wrong");
          msg.style.color = "#FF4D2A";
          msg.textContent = "Chưa chính xác. " + hint;
        }
      });

      if (unanswered.length > 0) {
        summary.textContent = "Còn " + unanswered.length + " câu bỏ trống (Câu " + unanswered.join(", ") + "). Các lựa chọn đã tích của bạn vẫn được giữ nguyên — hãy hoàn thành nốt rồi bấm chấm điểm lại!";
      } else {
        summary.textContent = "KẾT QUẢ: ĐẠT " + correctCount + " / " + cards.length + " CÂU ĐÚNG (" + Math.round((correctCount / cards.length) * 100) + "%). " +
          (correctCount === cards.length
            ? "Xuất sắc! Bạn đã nắm vững cả 3 mục tiêu học tập (MT1, MT2, MT3)."
            : "Hãy đọc gợi ý tự sửa màu cam dưới câu chưa đúng để chọn lại và bấm chấm điểm lần nữa!");
      }
    });

    btnReset.addEventListener("click", function () {
      form.reset();
      cards.forEach(function (card) {
        card.classList.remove("is-correct", "is-wrong");
        var msg = card.querySelector(".test-msg");
        if (msg) msg.textContent = "";
      });
      summary.textContent = "Đã đặt lại phiếu tự kiểm tra về trạng thái ban đầu.";
    });
  })();
})();
