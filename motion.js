/*============================================================================MOTION.JS
                                                        — BIÊN ĐẠO CHUYỂN ĐỘNG 10 CƠ CHẾ LIÊN TỤC KHÔNG GIAN, ĐO HỘP MỰC
                                                        QUANG HỌC CANVAS, MORPH ĐA GIÁC 72 ĐỈNH (Float32Array), SPLINE
                                                        20 ĐIỂM (.pip), NOTES MODE & NOTEBOOK SKETCH
                                                        MODE============================================================================*/
                                                        (function () { "use strict" ; var DATA=window.PHYSICS_DATA; var
                                                        lenis=null; /*
                                                        --------------------------------------------------------------------------
                                                        1. ĐỒNG BỘ TỶ LỆ --s (100vw / 1440) & TÍNH TỌA ĐỘ DỌC ĐỘNG
                                                        --------------------------------------------------------------------------
                                                        */ function syncUnitScale() { var
                                                        w=document.documentElement.clientWidth || window.innerWidth; var
                                                        scalePx=w < 820 ? w / 720 : w / 1440;
                                                        document.documentElement.style.setProperty("--s", scalePx + "px"
                                                        ); return scalePx; } function computeLayoutOffsets() { var
                                                        s=syncUnitScale(); // Định vị lại toàn bộ 18 thẻ Note theo tọa độ thực tế của phần tử neo (data-anchor)
    positionAllNotes(s); }
                                                        /*
                                                        --------------------------------------------------------------------------
                                                        2. KHỞI TẠO LENIS SMOOTH SCROLL & GẮN GSAP SCROLLTRIGGER
                                                        --------------------------------------------------------------------------
                                                        */ function initLenisAndGSAP() { if (window.gsap &&
                                                        window.ScrollTrigger) { gsap.registerPlugin(ScrollTrigger); }
                                                        window.__lenisVelocity=0; if (window.Lenis) { lenis=new Lenis({
                                                        duration: 1.05, easing: function (t) { return Math.min(1, 1.001
                                                        - Math.pow(2, -10 * t)); }, smoothWheel: true });
                                                        lenis.on("scroll", function (e) {
                                                        window.__lenisVelocity=e.velocity || 0; if
                                                        (window.ScrollTrigger) ScrollTrigger.update();
                                                        handleSmartBackNav(e); }); gsap.ticker.add(function (time) {
                                                        lenis.raf(time * 1000); }); gsap.ticker.lagSmoothing(0); } else
                                                        { window.addEventListener("scroll", function () {
                                                        handleSmartBackNav({ scroll: window.scrollY, velocity: 0 }); });
                                                        } } /*
                                                        --------------------------------------------------------------------------
                                                        3. CƠ CHẾ 01: PRELOADER (.curtain + .strip-view MICRO-LAYOUT
                                                        ZOOM-IN)
                                                        --------------------------------------------------------------------------
                                                        */ function runPreloader() { var
                                                        curtain=document.getElementById("curtain"); var
                                                        stripView=document.getElementById("stripView"); var
                                                        strip=document.getElementById("strip"); var
                                                        skipBtn=document.getElementById("skipPreloader"); var
                                                        logoFixed=document.getElementById("logoFixed"); var
                                                        mainNav=document.getElementById("mainNav"); var
                                                        chronicle=document.getElementById("chronicle"); var
                                                        finished=false; var s=syncUnitScale(); function finishIntro() {
                                                        if (finished) return; finished=true;
                                                        document.body.classList.remove("is-loading"); if (curtain &&
                                                        curtain.parentNode) curtain.parentNode.removeChild(curtain); if
                                                        (stripView && stripView.parentNode)
                                                        stripView.parentNode.removeChild(stripView);
                                                        gsap.set([logoFixed, mainNav, chronicle], {
                                                        clearProps: "transform,opacity" }); computeLayoutOffsets(); if
                                                        (window.ScrollTrigger) ScrollTrigger.refresh(true); } if
                                                        (skipBtn) { skipBtn.addEventListener("click", finishIntro); } if
                                                        (!window.gsap || !curtain || !strip) { finishIntro(); return; }
                                                        if (lenis) lenis.stop(); var startRatio=191 / 1400; // 0.136428
    var startOffsetY=window.innerHeight - 293 * s;
                                                        gsap.set(chronicle, { opacity: 0 }); gsap.set([logoFixed,
                                                        mainNav], { y: startOffsetY }); gsap.set(".logo-fixed__glyph", {
                                                        y: 232 }); gsap.set([".nav__bar", ".nav__box" ], { scaleY: 0 });
                                                        gsap.set(".nav .line__in", { yPercent: 110 }); gsap.set(strip, {
                                                        scale: startRatio, y: -7760 * startRatio * s + 120 * s }); var
                                                        tl=gsap.timeline({ onComplete: function () { if (lenis)
                                                        lenis.start(); finishIntro(); } }); // 1. 0.00s: Rút màn .curtain lên trên
    tl.to(curtain, { scaleY: 0, duration: 0.9,
                                                        ease: "power3.inOut" }, 0); // 2. 0.34s: Trượt từng chữ cái SVG "VẬT LÍ 10"
    tl.to(".logo-fixed__glyph", { y: 0, duration:
                                                        0.95, ease: "power3.out" , stagger: 0.085 }, 0.34); // 3. 0.75s: Bung thanh .nav__bar & .nav__box + 0.92s: trượt chữ .line__in
                                                        tl.to([".nav__bar", ".nav__box" ], { scaleY: 1, duration: 0.5,
                                                        ease: "power2.out" , stagger: 0.08 }, 0.75); tl.to(".nav .line__in", { yPercent: 0, duration: 0.7, ease: "power3.out" ,
                                                        stagger: 0.04 }, 0.92); // 4. 1.65s: Đưa Header lên đỉnh + Phóng to .strip khớp khít vào .block-one
    tl.to([logoFixed, mainNav], {
                                                        y: 0, duration: 1.05, ease: "power3.inOut" }, 1.65);
                                                        tl.to(strip, { scale: 1, y: 436 * s, duration: 1.75,
                                                        ease: "power2.inOut" }, 1.65); // 5. Crossfade sang nội dung thật
    tl.to(chronicle, { opacity: 1, duration: 0.45,
                                                        ease: "power2.out" }, 3.05); tl.to(stripView, { opacity: 0,
                                                        duration: 0.35 }, 3.15); } /*
                                                        --------------------------------------------------------------------------
                                                        4. CƠ CHẾ 02 & 03: SMART .back-nav & BĂNG CHUYỀN .wide__reel
                                                        GHÉP TỐC ĐỘ CUỘN
                                                        --------------------------------------------------------------------------
                                                        */ var lastScrollY=0; function handleSmartBackNav(e) { var
                                                        backNav=document.getElementById("backNav"); var
                                                        pctEl=document.getElementById("scrollPct"); var
                                                        footer=document.getElementById("siteFooter"); var scrollY=typeof
                                                        e.scroll==="number" ? e.scroll : window.scrollY; var
                                                        deltaY=scrollY - lastScrollY; lastScrollY=scrollY; var
                                                        maxScroll=Math.max(1, document.documentElement.scrollHeight -
                                                        window.innerHeight); var pct=Math.min(100, Math.max(0,
                                                        Math.round((scrollY / maxScroll) * 100))); if (pctEl) {
                                                        pctEl.textContent=String(pct).padStart(3, "0" ) + "%" ; } if
                                                        (!backNav) return; var footerTop=footer ?
                                                        footer.getBoundingClientRect().top : 9999; var
                                                        pastTwoScreens=scrollY> window.innerHeight * 1.4;
                                                        var beforeFooter = footerTop > window.innerHeight * 0.85;

                                                        if (pastTwoScreens && beforeFooter) {
                                                        if (deltaY < -2) { backNav.classList.add("is-visible"); } else
                                                            if (deltaY> 2) {
                                                            backNav.classList.remove("is-visible");
                                                            }
                                                            } else {
                                                            backNav.classList.remove("is-visible");
                                                            }
                                                            }

                                                            function initWideReelAndHeaderFade() {
                                                            var reelTrack = document.getElementById("wideReelTrack");
                                                            var reelOffset = 0;
                                                            var lastT = performance.now();

                                                            function stepReel(now) {
                                                            var dt = Math.min(0.1, (now - lastT) / 1000);
                                                            lastT = now;
                                                            var s = syncUnitScale();
                                                            var vel = Math.abs(window.__lenisVelocity || 0);
                                                            var speedPxPerSec = 14 * s + vel * 26 * s;
                                                            reelOffset = (reelOffset + speedPxPerSec * dt) % (520 * s);
                                                            if (reelTrack) {
                                                            reelTrack.style.transform = "rotate(180deg) translate3d(0,"
                                                            + (-reelOffset).toFixed(1) + "px,0)";
                                                            }
                                                            requestAnimationFrame(stepReel);
                                                            }
                                                            requestAnimationFrame(stepReel);

                                                            // Mờ dần .logo-fixed và .nav khi các tấm bản in cuộn đè qua
                                                            if (window.gsap && window.ScrollTrigger) {
                                                            gsap.to(["#logoFixed", "#mainNav"], {
                                                            opacity: 0,
                                                            ease: "none",
                                                            scrollTrigger: {
                                                            trigger: "#groundPhotoWrap",
                                                            start: "top 75%",
                                                            end: "top 15%",
                                                            scrub: true
                                                            }
                                                            });

                                                            // Hiệu ứng Parallax dọc cho toàn bộ ảnh .parallax-img
                                                            var pImgs = document.querySelectorAll(".parallax-img");
                                                            for (var i = 0; i < pImgs.length; i++) { (function (img) {
                                                                var drift=parseFloat(img.getAttribute("data-drift")
                                                                || "0.08" ); gsap.fromTo( img, { yPercent: -drift * 100
                                                                }, { yPercent: drift * 100, ease: "none" ,
                                                                scrollTrigger: { trigger: img.parentElement,
                                                                start: "top bottom" , end: "bottom top" , scrub: true }
                                                                } ); })(pImgs[i]); } } } /*
                                                                --------------------------------------------------------------------------
                                                                5. CƠ CHẾ 04: MẶT SỐ LỊCH SỬ .clock (12 MỐC) & 3 VÒNG
                                                                TRÒN ĐỒNG TÂM .clock__burst
                                                                --------------------------------------------------------------------------
                                                                */ function initHistoryClockAndBurst() { var
                                                                marksContainer=document.getElementById("clockMarks");
                                                                var clockHand=document.getElementById("clockHand"); var
                                                                activeTitle=document.getElementById("clockActiveTitle");
                                                                var clockEl=document.getElementById("historyClock"); var
                                                                burstDot=document.getElementById("burstDot"); var
                                                                burstLight=document.getElementById("burstLight"); var
                                                                burstDark=document.getElementById("burstDark"); if
                                                                (!marksContainer || !clockEl) return; // Tạo 12 mốc lịch sử mỗi mốc cách nhau 30 độ (bắt đầu từ -60deg là mốc 01)
                                                                var markEls=[]; for (var i=0; i <
                                                                DATA.clockMilestones.length; i++) { var
                                                                m=DATA.clockMilestones[i]; var angleDeg=i * 30 - 60; var
                                                                div=document.createElement("div");
                                                                div.className="clock__mark" + (i===0 ? " is-active" : ""
                                                                ); div.style.setProperty("--angle", angleDeg + "deg" );
                                                                div.innerHTML='<span class="clock__mark-num">' + m.num
                                                                + "</span>" + '<span class="clock__mark-label">' +
                                                                m.year + "</span>" ; marksContainer.appendChild(div);
                                                                markEls.push(div); } // Tạo 12 vạch chia cho đĩa .dial (Cơ chế 05)
    var
                                                                dialTicks=document.getElementById("dialTicks"); if
                                                                (dialTicks) { for (var t=0; t < 12; t++) { var
                                                                tick=document.createElement("div");
                                                                tick.className="dial__tick" ;
                                                                tick.style.setProperty("--angle", t * 30 - 90 + "deg" );
                                                                tick.textContent=DATA.clockMilestones[t].year;
                                                                dialTicks.appendChild(tick); } } if (!window.gsap ||
                                                                !window.ScrollTrigger) return; // 1. Khi .clock tiến tới giữa viewport: kim xoay 0 -> 330deg và kích hoạt từng
                                                                mốc
                                                                ScrollTrigger.create({
                                                                trigger: "#clockStage",
                                                                start: "top 85%",
                                                                end: "center center",
                                                                scrub: true,
                                                                onUpdate: function (self) {
                                                                var p = self.progress;
                                                                var deg = p * 330;
                                                                if (clockHand) {
                                                                clockHand.style.transform = "translateX(-50%) rotate(" +
                                                                deg.toFixed(1) + "deg)";
                                                                }
                                                                var activeIdx = Math.min(11, Math.floor((deg + 15) /
                                                                30));
                                                                for (var j = 0; j <= 11; j++) { if (j <=activeIdx)
                                                                    markEls[j].classList.add("is-active"); else
                                                                    markEls[j].classList.remove("is-active"); } if
                                                                    (activeTitle && DATA.clockMilestones[activeIdx]) {
                                                                    activeTitle.textContent=DATA.clockMilestones[activeIdx].full;
                                                                    } } }); // 2. Khi cuộn qua tâm .clock: kim quét nốt 330 -> 390deg + 3 vòng đồng tâm .clock__burst quét mở chương mới
                                                                    ScrollTrigger.create({
                                                                    trigger: "#clockStage",
                                                                    start: "center center",
                                                                    end: "bottom top",
                                                                    scrub: true,
                                                                    onUpdate: function (self) {
                                                                    var p = self.progress;
                                                                    var deg = 330 + p * 60;
                                                                    if (clockHand) {
                                                                    clockHand.style.transform = "translateX(-50%) rotate(" + deg.toFixed(1) + "deg)";
                                                                    }

                                                                    var vw = window.innerWidth;
                                                                    var vh = window.innerHeight;
                                                                    var diag = Math.hypot(vw, vh) * 1.15;

                                                                    var rect = clockEl.getBoundingClientRect();
                                                                    var clockCx = rect.left + rect.width * 0.5;
                                                                    var clockCy = rect.top + rect.height * 0.5;

                                                                    // Nội suy tâm vòng tròn từ tâm thực của .clock về tâm màn hình (vw/2, vh/2)
                                                                    var cx = clockCx + (vw * 0.5 - clockCx) * p;
                                                                    var cy = clockCy + (vh * 0.5 - clockCy) * p;

                                                                    var layers = [burstDot, burstLight, burstDark];
                                                                    for (var k = 0; k < layers.length; k++) { if
                                                                        (!layers[k]) continue;
                                                                        layers[k].style.width=diag + "px" ;
                                                                        layers[k].style.height=diag + "px" ;
                                                                        layers[k].style.left=cx + "px" ;
                                                                        layers[k].style.top=cy + "px" ; } if (p <=0.01
                                                                        || p>= 0.99) {
                                                                        // Ẩn lớp phủ khi chưa bắt đầu hoặc đã trả lại nền #222 hoàn tất
                                                                        burstDot.style.transform = "translate(-50%, -50%) scale(0)";
                                                                        burstLight.style.transform = "translate(-50%, -50%) scale(0)";
                                                                        burstDark.style.transform = "translate(-50%, -50%) scale(0)";
                                                                        return;
                                                                        }

                                                                        var sDot = Math.pow(Math.min(1, p / 0.72), 2.2);
                                                                        var pLight = Math.max(0, (p - 0.22) / 0.68);
                                                                        var sLight = Math.pow(Math.min(1, pLight), 2.0);
                                                                        var pDark = Math.max(0, (p - 0.44) / 0.54);
                                                                        var sDark = Math.pow(Math.min(1, pDark), 1.85);

                                                                        burstDot.style.transform = "translate(-50%, -50%) scale(" + sDot.toFixed(4) + ")";
                                                                        burstLight.style.transform = "translate(-50%, -50%) scale(" + sLight.toFixed(4) + ")";
                                                                        burstDark.style.transform = "translate(-50%, -50%) scale(" + sDark.toFixed(4) + ")";
                                                                        }
                                                                        });
                                                                        }

                                                                        /*
                                                                        --------------------------------------------------------------------------
                                                                        6. CƠ CHẾ 05 & 06: RECIPROCAL BORDER-RADIUS
                                                                        (.bar ↔ .pill) &
                                                                        THU NHỎ ẢNH TOÀN MÀN HÌNH (.seven__ground) LỌT
                                                                        VÀO Ô SỐ 3 CỦA .deck__reel
                                                                        --------------------------------------------------------------------------
                                                                        */
                                                                        function initReciprocalAndDeckMorph() {
                                                                        if (!window.gsap || !window.ScrollTrigger)
                                                                        return;

                                                                        var barPlate =
                                                                        document.getElementById("barPlate");
                                                                        var pillPlate =
                                                                        document.getElementById("pillPlate");

                                                                        // 6A. Reciprocal Border-Radius Morph: .bar (79*s -> 0px) đối nghịch với .pill (0px -> 79*s)
                                                                        ScrollTrigger.create({
                                                                        trigger: "#trioRow",
                                                                        start: "top 92%",
                                                                        end: "center 35%",
                                                                        scrub: true,
                                                                        onUpdate: function (self) {
                                                                        var s = syncUnitScale();
                                                                        var maxR = 79 * s;
                                                                        var eased =
                                                                        gsap.parseEase("power2.inOut")(self.progress);
                                                                        if (barPlate) {
                                                                        barPlate.style.borderRadius = ((1 - eased) *
                                                                        maxR).toFixed(1) + "px";
                                                                        }
                                                                        if (pillPlate) {
                                                                        pillPlate.style.borderRadius = (eased *
                                                                        maxR).toFixed(1) + "px";
                                                                        }
                                                                        }
                                                                        });

                                                                        // 6B. .seven__ground (1440px) thu nhỏ lọt thẳng vào ô số 3 (#deckTargetSlot) của .deck__reel
                                                                        var sevenWrap =
                                                                        document.getElementById("sevenPinWrap");
                                                                        var sevenGround =
                                                                        document.getElementById("sevenGround");
                                                                        var sevenCaption =
                                                                        document.getElementById("sevenHeroCaption");
                                                                        var targetSlot =
                                                                        document.getElementById("deckTargetSlot");

                                                                        if (sevenWrap && sevenGround && targetSlot) {
                                                                        ScrollTrigger.create({
                                                                        trigger: sevenWrap,
                                                                        start: "top 65%",
                                                                        end: "center 35%",
                                                                        scrub: true,
                                                                        onUpdate: function (self) {
                                                                        var p =
                                                                        gsap.parseEase("power2.inOut")(self.progress);
                                                                        var wrapRect =
                                                                        sevenWrap.getBoundingClientRect();
                                                                        var slotRect =
                                                                        targetSlot.getBoundingClientRect();

                                                                        var startW = wrapRect.width;
                                                                        var startH = 820 * syncUnitScale();
                                                                        var endW = slotRect.width;
                                                                        var endH = slotRect.height;

                                                                        var targetX = slotRect.left - wrapRect.left;
                                                                        var targetY = slotRect.top - wrapRect.top;

                                                                        var curW = startW + (endW - startW) * p;
                                                                        var curH = startH + (endH - startH) * p;
                                                                        var curX = targetX * p;
                                                                        var curY = targetY * p;

                                                                        sevenGround.style.width = curW.toFixed(2) +
                                                                        "px";
                                                                        sevenGround.style.height = curH.toFixed(2) +
                                                                        "px";
                                                                        sevenGround.style.transform =
                                                                        "translate3d(" + curX.toFixed(2) + "px," +
                                                                        curY.toFixed(2) + "px,0)";

                                                                        if (sevenCaption) {
                                                                        sevenCaption.style.opacity = String(Math.max(0,
                                                                        1 - p * 2.4));
                                                                        }

                                                                        document.documentElement.style.setProperty("--grey",
                                                                        p.toFixed(3));
                                                                        sevenGround.style.opacity = p >= 0.98 ? "0" :
                                                                        "1";
                                                                        }
                                                                        });
                                                                        }
                                                                        }

                                                                        /*
                                                                        --------------------------------------------------------------------------
                                                                        7. CƠ CHẾ 07: QUẠT 6 NHÀ BÁC HỌC (.fan) & CỬA SỔ
                                                                        ĐĨA ĐEN (.win)
                                                                        --------------------------------------------------------------------------
                                                                        */
                                                                        function initScientistFanAndCrisisWindow() {
                                                                        var fanContainer =
                                                                        document.getElementById("fanCardsContainer");
                                                                        var detailYear =
                                                                        document.getElementById("fanDetailYear");
                                                                        var detailName =
                                                                        document.getElementById("fanDetailName");
                                                                        var detailDesc =
                                                                        document.getElementById("fanDetailDesc");

                                                                        if (fanContainer) {
                                                                        var cardsHTML = "";
                                                                        // Công thức xoay phẳng 2D chuẩn Obys: rotate(calc((var(--base) + (var(--carry) + var(--v)) * var(--open)) * 60deg))
                                                                        var bases = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5];
                                                                        var carries = [0.2, 0.35, 0.5, 0.65, 0.8, 0.95];
                                                                        var velocities = [0.8, 0.95, 1.1, 1.25, 1.4,
                                                                        1.55];

                                                                        for (var i = 0; i < DATA.fanScientists.length;
                                                                            i++) { var sc=DATA.fanScientists[i];
                                                                            cardsHTML +='<article class="fan__card' +
                                                                            (i===5 ? " is-selected" : "" )
                                                                            + '" data-idx="' + i + '" style="--base:' +
                                                                            bases[i] + ";--carry:" + carries[i]
                                                                            + ";--v:" + velocities[i] + ";z-index:" + (i
                                                                            + 1) + '">' + '<div class="fan__card-top">'
                                                                            + '<img class="fan__card-img" src="' +
                                                                            sc.photo + '" alt="' + sc.shortTitle
                                                                            + '" />' + "<div>"
                                                                            + '<span class="micro-index">(0' + (i + 1)
                                                                            + ") · " + sc.period + "</span>"
                                                                            + '<h4 class="fan__card-title">' +
                                                                            sc.shortTitle + "</h4>" + "</div>"
                                                                            + "</div>" + '<p class="fan__card-summary">'
                                                                            + sc.summary + "</p>"
                                                                            + '<span class="micro-index">[BẤM ĐỂ ĐỌC HỒ SƠ ĐẦY ĐỦ →]</span>'
                                                                            + "</article>" ; }
                                                                            fanContainer.innerHTML=cardsHTML; var
                                                                            cardEls=fanContainer.querySelectorAll(".fan__card");
                                                                            for (var c=0; c < cardEls.length; c++) {
                                                                            cardEls[c].addEventListener("click",
                                                                            function () { var
                                                                            idx=parseInt(this.getAttribute("data-idx"),
                                                                            10); var item=DATA.fanScientists[idx]; for
                                                                            (var k=0; k < cardEls.length; k++)
                                                                            cardEls[k].classList.remove("is-selected");
                                                                            this.classList.add("is-selected"); if
                                                                            (detailYear)
                                                                            detailYear.textContent="HỒ SƠ KHOA HỌC // "
                                                                            + item.period; if (detailName)
                                                                            detailName.textContent=item.name; if
                                                                            (detailDesc)
                                                                            detailDesc.textContent=item.detail; }); } }
                                                                            if (!window.gsap || !window.ScrollTrigger)
                                                                            return; // Xòe quạt .fan theo tiến độ cuộn (--open: -0.5 -> +0.5)
                                                                            ScrollTrigger.create({
                                                                            trigger: "#scientistFan",
                                                                            start: "top 85%",
                                                                            end: "bottom 15%",
                                                                            scrub: true,
                                                                            onUpdate: function (self) {
                                                                            var openVal = -0.5 + self.progress;
                                                                            document.documentElement.style.setProperty("--open",
                                                                            openVal.toFixed(4));
                                                                            }
                                                                            });

                                                                            // Cửa sổ đĩa đen .win: xoay đĩa --turn: 0 -> 270deg & trượt ngược chiều 2 cột ảnh
                                                                            ScrollTrigger.create({
                                                                            trigger: "#crisisWindow",
                                                                            start: "top 85%",
                                                                            end: "bottom 15%",
                                                                            scrub: 0.8,
                                                                            onUpdate: function (self) {
                                                                            var p = self.progress;
                                                                            var turnDeg = p * 270;
                                                                            document.documentElement.style.setProperty("--turn",
                                                                            turnDeg.toFixed(1) + "deg");

                                                                            var s = syncUnitScale();
                                                                            var colL =
                                                                            document.getElementById("winColLeft");
                                                                            var colR =
                                                                            document.getElementById("winColRight");
                                                                            if (colL) colL.style.transform =
                                                                            "translate3d(0," + (-p * 42 * s).toFixed(1)
                                                                            + "px,0)";
                                                                            if (colR) colR.style.transform =
                                                                            "translate3d(0," + ((1 - p) * -42 *
                                                                            s).toFixed(1) + "px,0)";
                                                                            }
                                                                            });
                                                                            }

                                                                            /*
                                                                            --------------------------------------------------------------------------
                                                                            8. CƠ CHẾ 08 & 09: ĐO MỰC QUANG HỌC CANVAS
                                                                            (measureOpticalBounds),
                                                                            LẤY MẪU ĐỀU 72 ĐỈNH VÀO Float32Array CHO
                                                                            .gauge__shape,
                                                                            HÀNH TRÌNH HẠT .pip (SPLINE 20 ĐIỂM) & BÀN
                                                                            GIAO .poster -> .field
                                                                            --------------------------------------------------------------------------
                                                                            */
                                                                            function measureOpticalBounds(word) {
                                                                            var c = document.createElement("canvas");
                                                                            c.width = 240;
                                                                            c.height = 48;
                                                                            var ctx = c.getContext("2d");
                                                                            ctx.font = "500 22px 'Be Vietnam Pro', sans-serif";
                                                                            ctx.fillStyle = "#000";
                                                                            ctx.fillText(word, 8, 32);
                                                                            var imgData = ctx.getImageData(0, 0,
                                                                            c.width, c.height).data;
                                                                            var minX = c.width;
                                                                            var maxX = 0;
                                                                            for (var y = 0; y < c.height; y++) { for
                                                                                (var x=0; x < c.width; x++) { var
                                                                                alpha=imgData[(y * c.width + x) * 4 +
                                                                                3]; if (alpha> 40) {
                                                                                if (x < minX) minX=x; if (x> maxX) maxX
                                                                                    = x;
                                                                                    }
                                                                                    }
                                                                                    }
                                                                                    return {
                                                                                    inkOffset: minX < maxX ? minX - 8 :
                                                                                        0, inkWidth: minX < maxX ? maxX
                                                                                        - minX : word.length * 10 }; }
                                                                                        // Tạo đa giác gốc cho 6 mô hình vật lí và lấy mẫu đều đúng 72 đỉnh dọc chu vi vào Float32Array (1 lần duy nhất lúc khởi chạy)
                                                                                        function build72VertexModels() {
                                                                                        var N=72; function
                                                                                        resamplePolygon(pts) { var
                                                                                        segLengths=[]; var totalLen=0;
                                                                                        for (var i=0; i < pts.length;
                                                                                        i++) { var p1=pts[i]; var
                                                                                        p2=pts[(i + 1) % pts.length];
                                                                                        var len=Math.hypot(p2[0] -
                                                                                        p1[0], p2[1] - p1[1]);
                                                                                        segLengths.push(len); totalLen
                                                                                        +=len; } var out=new
                                                                                        Float32Array(N * 2); for (var
                                                                                        k=0; k < N; k++) { var
                                                                                        targetD=(k / N) * totalLen; var
                                                                                        acc=0; for (var s=0; s <
                                                                                        pts.length; s++) { var
                                                                                        sLen=segLengths[s]; if (acc +
                                                                                        sLen>= targetD || s ===
                                                                                        pts.length - 1) {
                                                                                        var t = sLen > 0 ? (targetD -
                                                                                        acc) / sLen : 0;
                                                                                        var a = pts[s];
                                                                                        var b = pts[(s + 1) %
                                                                                        pts.length];
                                                                                        out[k * 2] = a[0] + (b[0] -
                                                                                        a[0]) * t;
                                                                                        out[k * 2 + 1] = a[1] + (b[1] -
                                                                                        a[1]) * t;
                                                                                        break;
                                                                                        }
                                                                                        acc += sLen;
                                                                                        }
                                                                                        }
                                                                                        return out;
                                                                                        }

                                                                                        // 1. Nguyên tử tròn (36 đỉnh tròn chuẩn)
                                                                                        var circlePts = [];
                                                                                        for (var c = 0; c < 36; c++) {
                                                                                            var ang=(c / 36) * Math.PI *
                                                                                            2; circlePts.push([50 +
                                                                                            Math.cos(ang) * 44, 50 +
                                                                                            Math.sin(ang) * 44]); } // 2. Tháp rơi tự do Pisa (Trục đứng nghiêng nhẹ)
                                                                                            var towerPts=[ [38, 6], [66, 8],
                                                                                            [60, 94], [32, 92] ]; // 3. Sóng điện từ Maxwell (Chữ thập giao thoa vuông góc E × B)
                                                                                            var waveCrossPts=[ [40,
                                                                                            8], [60, 8], [60, 40], [92,
                                                                                            40], [92, 60], [60, 60],
                                                                                            [60, 92], [40, 92], [40,
                                                                                            60], [8, 60], [8, 40], [40,
                                                                                            40] ]; // 4. Lăng kính tán sắc & nhiễu xạ Quang học (Tam giác đều)
                                                                                            var prismPts=[ [50, 8], [92,
                                                                                            88], [8, 88] ]; // 5. Chân trời sự kiện Hố đen M87* (Ngôi sao 8 cánh bức xạ)
                                                                                            var bhPts=[]; for (var b=0; b <
                                                                                            16; b++) { var bAng=(b / 16)
                                                                                            * Math.PI * 2; var rad=b %
                                                                                            2===0 ? 46 : 24;
                                                                                            bhPts.push([50 +
                                                                                            Math.cos(bAng) * rad, 50 +
                                                                                            Math.sin(bAng) * rad]); } // 6. Khối Không-Thời gian Tương đối Einstein (Lục giác chuẩn)
                                                                                            var relPts=[]; for
                                                                                            (var h=0; h < 6; h++) { var
                                                                                            hAng=(h / 6) * Math.PI * 2 -
                                                                                            Math.PI / 6; relPts.push([50
                                                                                            + Math.cos(hAng) * 45, 50 +
                                                                                            Math.sin(hAng) * 45]); }
                                                                                            return [
                                                                                            resamplePolygon(circlePts),
                                                                                            resamplePolygon(towerPts),
                                                                                            resamplePolygon(waveCrossPts),
                                                                                            resamplePolygon(prismPts),
                                                                                            resamplePolygon(bhPts),
                                                                                            resamplePolygon(relPts) ]; }
                                                                                            function
                                                                                            initGaugePipAndPosterDrop()
                                                                                            { var
                                                                                            wordsLeft=document.getElementById("gaugeWordsLeft");
                                                                                            var
                                                                                            wordsRight=document.getElementById("gaugeWordsRight");
                                                                                            var
                                                                                            needleLeft=document.getElementById("gaugeNeedleLeft");
                                                                                            var
                                                                                            needleRight=document.getElementById("gaugeNeedleRight");
                                                                                            var
                                                                                            morphShape=document.getElementById("gaugeMorphShape");
                                                                                            var
                                                                                            modelIndexEl=document.getElementById("gaugeModelIndex");
                                                                                            var
                                                                                            modelNameEl=document.getElementById("gaugeModelName");
                                                                                            var
                                                                                            pipEl=document.getElementById("quantumPip");
                                                                                            var
                                                                                            journeySection=document.getElementById("sec-journey");
                                                                                            var
                                                                                            posterEl=document.getElementById("mainPoster");
                                                                                            var
                                                                                            pipSeat=document.getElementById("posterPipSeat");
                                                                                            if (!wordsLeft ||
                                                                                            !wordsRight || !morphShape)
                                                                                            return; // 8A. Render 26 thuật ngữ Vật lí lên 2 mặt số .gauge (căn biên mực bằng measureOpticalBounds)
                                                                                            var leftWordEls=[]; var
                                                                                            rightWordEls=[]; for (var
                                                                                            i=0; i <
                                                                                            DATA.gaugeTerms.length; i++)
                                                                                            { var
                                                                                            term=DATA.gaugeTerms[i]; var
                                                                                            bounds=measureOpticalBounds(term);
                                                                                            var baseAngle=(i - 12) *
                                                                                            7.5; // trải mỗi từ 7.5deg
    var
                                                                                            wL=document.createElement("div");
                                                                                            wL.className="gauge__word" ;
                                                                                            wL.textContent=term;
                                                                                            wL.setAttribute("data-base-angle",
                                                                                            baseAngle);
                                                                                            wL.setAttribute("data-ink",
                                                                                            bounds.inkOffset);
                                                                                            wordsLeft.appendChild(wL);
                                                                                            leftWordEls.push(wL); var
                                                                                            wR=document.createElement("div");
                                                                                            wR.className="gauge__word" ;
                                                                                            wR.textContent=term;
                                                                                            wR.setAttribute("data-base-angle",
                                                                                            baseAngle);
                                                                                            wR.setAttribute("data-ink",
                                                                                            bounds.inkOffset);
                                                                                            wordsRight.appendChild(wR);
                                                                                            rightWordEls.push(wR); }
                                                                                            function
                                                                                            updateGaugeWords(progress) {
                                                                                            var s=syncUnitScale(); var
                                                                                            radius=195 * s; var
                                                                                            activeIdx=Math.min(
                                                                                            DATA.gaugeTerms.length - 1,
                                                                                            Math.max(0,
                                                                                            Math.round(progress *
                                                                                            (DATA.gaugeTerms.length -
                                                                                            1))) ); for (var i=0; i <
                                                                                            leftWordEls.length; i++) {
                                                                                            var relDeg=(i - activeIdx) *
                                                                                            7.5; var
                                                                                            isVisible=Math.abs(relDeg)
                                                                                            <=78; var
                                                                                            elL=leftWordEls[i]; var
                                                                                            elR=rightWordEls[i]; if
                                                                                            (!isVisible) {
                                                                                            elL.style.opacity="0" ;
                                                                                            elR.style.opacity="0" ;
                                                                                            continue; }
                                                                                            elL.style.opacity="1" ;
                                                                                            elR.style.opacity="1" ; if
                                                                                            (i===activeIdx) {
                                                                                            elL.classList.add("is-active");
                                                                                            elR.classList.add("is-active");
                                                                                            } else {
                                                                                            elL.classList.remove("is-active");
                                                                                            elR.classList.remove("is-active");
                                                                                            }
                                                                                            elL.style.transform="translateY(-50%) rotate("
                                                                                            + relDeg.toFixed(1)
                                                                                            + "deg) translateX(" +
                                                                                            radius.toFixed(1) + "px)" ;
                                                                                            elR.style.transform="translate(-100%, -50%) rotate("
                                                                                            + (-relDeg).toFixed(1)
                                                                                            + "deg) translateX(" +
                                                                                            (-radius).toFixed(1) + "px)"
                                                                                            ; } var needleSweep=-82.5 +
                                                                                            progress * 82.5; if
                                                                                            (needleLeft)
                                                                                            needleLeft.style.transform="rotate("
                                                                                            + needleSweep.toFixed(1)
                                                                                            + "deg)" ; if (needleRight)
                                                                                            needleRight.style.transform="rotate("
                                                                                            + (-needleSweep).toFixed(1)
                                                                                            + "deg)" ; } // 8B. Tiền tính toán 72 đỉnh Float32Array cho 6 mô hình vật lí (0 GC stutter)
                                                                                            var models72=build72VertexModels();
                                                                                            var lastMorphProgress=-1;
                                                                                            function
                                                                                            update72PolygonMorph(progress)
                                                                                            { if (Math.abs(progress -
                                                                                            lastMorphProgress) < 0.0005)
                                                                                            return;
                                                                                            lastMorphProgress=progress;
                                                                                            var
                                                                                            totalTransitions=models72.length
                                                                                            - 1; var scaled=progress *
                                                                                            totalTransitions; var
                                                                                            idxA=Math.min(totalTransitions
                                                                                            - 1, Math.max(0,
                                                                                            Math.floor(scaled))); var
                                                                                            idxB=idxA + 1; var
                                                                                            localT=scaled - idxA; var
                                                                                            polyA=models72[idxA]; var
                                                                                            polyB=models72[idxB]; var
                                                                                            parts=[]; for (var k=0; k <
                                                                                            72; k++) { var x=polyA[k *
                                                                                            2] + (polyB[k * 2] - polyA[k
                                                                                            * 2]) * localT; var
                                                                                            y=polyA[k * 2 + 1] +
                                                                                            (polyB[k * 2 + 1] - polyA[k
                                                                                            * 2 + 1]) * localT;
                                                                                            parts.push(x.toFixed(2)
                                                                                            + "% " + y.toFixed(2) + "%"
                                                                                            ); }
                                                                                            morphShape.style.clipPath="polygon("
                                                                                            + parts.join(",") + ")" ;
                                                                                            var
                                                                                            displayIdx=Math.min(DATA.gaugeModels.length
                                                                                            - 1, Math.round(scaled)); if
                                                                                            (modelIndexEl) {
                                                                                            modelIndexEl.textContent="MÔ HÌNH HÌNH HỌC 0"
                                                                                            + (displayIdx + 1) + " / 06"
                                                                                            ; } if (modelNameEl) {
                                                                                            modelNameEl.textContent=DATA.gaugeModels[displayIdx].name;
                                                                                            } } updateGaugeWords(0);
                                                                                            update72PolygonMorph(0); if
                                                                                            (!window.gsap ||
                                                                                            !window.ScrollTrigger)
                                                                                            return; // ScrollTrigger cho .gauge
                                                                                            ScrollTrigger.create({
                                                                                            trigger: "#opticalGauge" ,
                                                                                            start: "top 80%" ,
                                                                                            end: "bottom 20%" , scrub:
                                                                                            true, onUpdate: function
                                                                                            (self) { var
                                                                                            p=self.progress;
                                                                                            updateGaugeWords(p);
                                                                                            update72PolygonMorph(p); var
                                                                                            swell=Math.sin(p * Math.PI);
                                                                                            document.documentElement.style.setProperty("--swelled",
                                                                                            swell.toFixed(3)); } }); // 8C. Đường cong Spline 20 điểm cho hạt lượng tử .pip từ đỉnh .vee xuyên qua .gauge đáp vào .poster__seat
                                                                                            var spline20=[ [720, 620],
                                                                                            [720, 690], [705, 760],
                                                                                            [680, 840], [665, 920],
                                                                                            [690, 1000], [720, 1080],
                                                                                            [750, 1160], [760, 1240],
                                                                                            [735, 1320], [720, 1400],
                                                                                            [710, 1490], [725, 1580],
                                                                                            [760, 1670], [830, 1760],
                                                                                            [910, 1850], [990, 1940],
                                                                                            [1060, 2020], [1120, 2100],
                                                                                            [1175, 2180] ];
                                                                                            ScrollTrigger.create({
                                                                                            trigger: journeySection,
                                                                                            start: "top 35%" ,
                                                                                            end: "bottom 65%" , scrub:
                                                                                            true, onUpdate: function
                                                                                            (self) { if (!pipEl ||
                                                                                            !journeySection) return; var
                                                                                            p=self.progress; var
                                                                                            s=syncUnitScale(); // Nếu gần cuối hành trình, lấy tọa độ thực của ổ đáp .poster__seat để khớp khít 100%
                                                                                            var totalPts=spline20.length -
                                                                                            1; var scaled=p * totalPts;
                                                                                            var i0=Math.min(totalPts -
                                                                                            1, Math.max(0,
                                                                                            Math.floor(scaled))); var
                                                                                            t=scaled - i0; var
                                                                                            pA=spline20[i0]; var
                                                                                            pB=spline20[i0 + 1]; var
                                                                                            x=(pA[0] + (pB[0] - pA[0]) *
                                                                                            t) * s; var y=(pA[1] +
                                                                                            (pB[1] - pA[1]) * t) * s; if
                                                                                            (pipSeat && p> 0.7) {
                                                                                            var secRect =
                                                                                            journeySection.getBoundingClientRect();
                                                                                            var seatRect =
                                                                                            pipSeat.getBoundingClientRect();
                                                                                            var seatCx = seatRect.left -
                                                                                            secRect.left +
                                                                                            seatRect.width * 0.5;
                                                                                            var seatCy = seatRect.top -
                                                                                            secRect.top +
                                                                                            seatRect.height * 0.5;
                                                                                            var blend = (p - 0.7) / 0.3;
                                                                                            x = x + (seatCx - x) *
                                                                                            blend;
                                                                                            y = y + (seatCy - y) *
                                                                                            blend;
                                                                                            }

                                                                                            // Kích thước .pip phồng từ 20*s lên 210*s khi tiến vào ổ đáp
                                                                                            var swellRatio =
                                                                                            Math.pow(Math.max(0, (p -
                                                                                            0.65) / 0.35), 2);
                                                                                            var diameter = (20 + 190 *
                                                                                            swellRatio) * s;

                                                                                            pipEl.style.left =
                                                                                            x.toFixed(1) + "px";
                                                                                            pipEl.style.top =
                                                                                            y.toFixed(1) + "px";
                                                                                            pipEl.style.width =
                                                                                            diameter.toFixed(1) + "px";
                                                                                            pipEl.style.height =
                                                                                            diameter.toFixed(1) + "px";
                                                                                            pipEl.style.opacity = p >=
                                                                                            0.98 ? "0" : "1";

                                                                                            // Kích hoạt lực đẩy từ trường từng ký tự khi hạt .pip bay ngang qua .poster__say
                                                                                            if (window.__magnet) {
                                                                                            var pipRect =
                                                                                            pipEl.getBoundingClientRect();
                                                                                            window.__magnet(
                                                                                            pipRect.left + pipRect.width
                                                                                            * 0.5,
                                                                                            pipRect.top + pipRect.height
                                                                                            * 0.5,
                                                                                            Math.max(60, diameter *
                                                                                            0.85)
                                                                                            );
                                                                                            }
                                                                                            }
                                                                                            });

                                                                                            // 8D. Cơ chế 09: Thu nhỏ .poster (scale: 1 -> 0.1736) bù viền --edge-thin và bàn giao vào Matter.js
                                                                                            if (posterEl) {
                                                                                            ScrollTrigger.create({
                                                                                            trigger: "#sec-playground",
                                                                                            start: "top 95%",
                                                                                            end: "top 35%",
                                                                                            scrub: true,
                                                                                            onUpdate: function (self) {
                                                                                            var p = self.progress;
                                                                                            if (p > 0.02) {
                                                                                            posterEl.classList.add("is-dropping");
                                                                                            var sc = 1 - p * (1 - 0.55);
                                                                                            var invEdge = 1 /
                                                                                            Math.max(0.2, sc);
                                                                                            document.documentElement.style.setProperty("--edge-thin",
                                                                                            invEdge.toFixed(2));
                                                                                            } else {
                                                                                            posterEl.classList.remove("is-dropping");
                                                                                            document.documentElement.style.setProperty("--edge-thin",
                                                                                            "1");
                                                                                            }

                                                                                            if (p >= 0.85 &&
                                                                                            window.__dropPosterIntoField)
                                                                                            {
                                                                                            window.__dropPosterIntoField();
                                                                                            }
                                                                                            }
                                                                                            });
                                                                                            }

                                                                                            // 8E. Khép vòng Footer: Trượt chữ SVG "VẬT LÍ 10" như lúc mở màn
                                                                                            gsap.fromTo(
                                                                                            ".footer__glyph",
                                                                                            { y: 220 },
                                                                                            {
                                                                                            y: 0,
                                                                                            duration: 0.9,
                                                                                            ease: "power3.out",
                                                                                            stagger: 0.085,
                                                                                            scrollTrigger: {
                                                                                            trigger: "#siteFooter",
                                                                                            start: "top 92%"
                                                                                            }
                                                                                            }
                                                                                            );
                                                                                            }

                                                                                            /*
                                                                                            --------------------------------------------------------------------------
                                                                                            9. CƠ CHẾ 10: HAI CHẾ ĐỘ
                                                                                            CHỒNG LỚP (NOTES MODE &
                                                                                            NOTEBOOK SKETCH MODE)
                                                                                            --------------------------------------------------------------------------
                                                                                            */
                                                                                            var noteElements = [];

                                                                                            function buildNotesDOM() {
                                                                                            var layer =
                                                                                            document.getElementById("notesLayer");
                                                                                            if (!layer ||
                                                                                            !DATA.notesList) return;

                                                                                            var html = "";
                                                                                            for (var i = 0; i <
                                                                                                DATA.notesList.length;
                                                                                                i++) { var
                                                                                                n=DATA.notesList[i];
                                                                                                html
                                                                                                +='<aside class="note" data-idx="'
                                                                                                + i + '" data-anchor="'
                                                                                                + n.anchor
                                                                                                + '" data-side="' +
                                                                                                n.side + '">'
                                                                                                + '<span class="note__label">(Note 0'
                                                                                                + (i + 1) + ")</span>"
                                                                                                + '<div class="note__body">'
                                                                                                + n.text + "</div>"
                                                                                                + "</aside>" ; }
                                                                                                layer.innerHTML=html;
                                                                                                noteElements=Array.prototype.slice.call(layer.querySelectorAll(".note"));
                                                                                                } function
                                                                                                positionAllNotes(s) { if
                                                                                                (!noteElements.length)
                                                                                                return; var
                                                                                                scrollTop=window.scrollY
                                                                                                ||
                                                                                                document.documentElement.scrollTop;
                                                                                                var
                                                                                                scrollLeft=window.scrollX
                                                                                                ||
                                                                                                document.documentElement.scrollLeft;
                                                                                                for (var i=0; i <
                                                                                                noteElements.length;
                                                                                                i++) { var
                                                                                                el=noteElements[i]; var
                                                                                                cfg=DATA.notesList[i];
                                                                                                var
                                                                                                target=document.querySelector(cfg.anchor);
                                                                                                if (!target) continue;
                                                                                                var
                                                                                                rect=target.getBoundingClientRect();
                                                                                                var left=rect.left +
                                                                                                scrollLeft + cfg.dx * s;
                                                                                                var top=rect.top +
                                                                                                scrollTop + cfg.dy * s;
                                                                                                var width=(cfg.w || 220)
                                                                                                * s; // Giữ thẻ Note luôn nằm trong biên an toàn của màn hình
                                                                                                var maxLeft=document.documentElement.clientWidth
                                                                                                - width - 12 * s;
                                                                                                left=Math.max(12 * s,
                                                                                                Math.min(maxLeft,
                                                                                                left));
                                                                                                el.style.left=left.toFixed(1)
                                                                                                + "px" ;
                                                                                                el.style.top=top.toFixed(1)
                                                                                                + "px" ;
                                                                                                el.style.width=width.toFixed(1)
                                                                                                + "px" ; } } // Hiệu ứng phân rã điểm ảnh từng bước (64 -> 32 -> 16 -> 8 -> 4 -> 2px, mỗi bước 70ms) trên <canvas> 2D tạm
                                                                                                    function runPixelStepTransition(targetPlates)
                                                                                                    {
                                                                                                    var steps = [64, 32,
                                                                                                    16, 8, 4, 2];
                                                                                                    for (var i = 0; i <
                                                                                                        targetPlates.length;
                                                                                                        i++) { (function
                                                                                                        (plate, idx) {
                                                                                                        var
                                                                                                        rect=plate.getBoundingClientRect();
                                                                                                        if (rect.bottom
                                                                                                        < 0 || rect.top>
                                                                                                        window.innerHeight)
                                                                                                        return;

                                                                                                        setTimeout(function
                                                                                                        () {
                                                                                                        var cvs =
                                                                                                        document.createElement("canvas");
                                                                                                        cvs.style.position
                                                                                                        = "fixed";
                                                                                                        cvs.style.left =
                                                                                                        rect.left +
                                                                                                        "px";
                                                                                                        cvs.style.top =
                                                                                                        rect.top + "px";
                                                                                                        cvs.style.width
                                                                                                        = rect.width +
                                                                                                        "px";
                                                                                                        cvs.style.height
                                                                                                        = rect.height +
                                                                                                        "px";
                                                                                                        cvs.style.zIndex
                                                                                                        = "85";
                                                                                                        cvs.style.pointerEvents
                                                                                                        = "none";
                                                                                                        cvs.width =
                                                                                                        Math.max(32,
                                                                                                        Math.floor(rect.width));
                                                                                                        cvs.height =
                                                                                                        Math.max(32,
                                                                                                        Math.floor(rect.height));
                                                                                                        document.body.appendChild(cvs);

                                                                                                        var ctx =
                                                                                                        cvs.getContext("2d");
                                                                                                        ctx.imageSmoothingEnabled
                                                                                                        = false;
                                                                                                        var stepIdx = 0;

                                                                                                        var timer =
                                                                                                        setInterval(function
                                                                                                        () {
                                                                                                        if (stepIdx >=
                                                                                                        steps.length) {
                                                                                                        clearInterval(timer);
                                                                                                        if
                                                                                                        (cvs.parentNode)
                                                                                                        cvs.parentNode.removeChild(cvs);
                                                                                                        return;
                                                                                                        }
                                                                                                        var blockSize =
                                                                                                        steps[stepIdx++];
                                                                                                        ctx.clearRect(0,
                                                                                                        0, cvs.width,
                                                                                                        cvs.height);
                                                                                                        var cols =
                                                                                                        Math.ceil(cvs.width
                                                                                                        / blockSize);
                                                                                                        var rows =
                                                                                                        Math.ceil(cvs.height
                                                                                                        / blockSize);
                                                                                                        for (var r = 0;
                                                                                                        r < rows; r++) {
                                                                                                            for (var
                                                                                                            c=0; c <
                                                                                                            cols; c++) {
                                                                                                            if ((r + c +
                                                                                                            stepIdx) %
                                                                                                            3===0) {
                                                                                                            ctx.fillStyle=(r
                                                                                                            + c) % 2===0
                                                                                                            ? "rgba(224, 221, 191, 0.42)"
                                                                                                            : "rgba(34, 34, 34, 0.35)"
                                                                                                            ;
                                                                                                            ctx.fillRect(c
                                                                                                            * blockSize,
                                                                                                            r *
                                                                                                            blockSize,
                                                                                                            blockSize,
                                                                                                            blockSize);
                                                                                                            } } } },
                                                                                                            70); }, idx
                                                                                                            * 40);
                                                                                                            })(targetPlates[i],
                                                                                                            i); } } // Bắn 4 tia ký hiệu vật lí (λ, Φ, ℏ, ∑) có trọng lực vy += 0.62 từ đúng vị trí nút bấm
                                                                                                            function spawnPhysicsSymbolBurst(originBtn)
                                                                                                            { var
                                                                                                            rect=originBtn.getBoundingClientRect();
                                                                                                            var
                                                                                                            startX=rect.left
                                                                                                            + rect.width
                                                                                                            * 0.5; var
                                                                                                            startY=rect.top
                                                                                                            +
                                                                                                            rect.height
                                                                                                            * 0.5; var
                                                                                                            symbols=["λ=h/p", "Φ = B·S"
                                                                                                            , "ℏ = h/2π"
                                                                                                            , "∑F = m·a"
                                                                                                            ]; for (var
                                                                                                            i=0; i <
                                                                                                            symbols.length;
                                                                                                            i++) {
                                                                                                            (function
                                                                                                            (sym, idx) {
                                                                                                            var
                                                                                                            el=document.createElement("div");
                                                                                                            el.className="sketch-burst-particle"
                                                                                                            ;
                                                                                                            el.textContent=sym;
                                                                                                            document.body.appendChild(el);
                                                                                                            var
                                                                                                            x=startX;
                                                                                                            var
                                                                                                            y=startY;
                                                                                                            var vx=(idx
                                                                                                            - 1.5) * 4.2
                                                                                                            +
                                                                                                            (Math.random()
                                                                                                            - 0.5) * 2;
                                                                                                            var vy=-7.5
                                                                                                            -
                                                                                                            Math.random()
                                                                                                            * 3.5; var
                                                                                                            rot=0; var
                                                                                                            vrot=(Math.random()
                                                                                                            - 0.5) * 10;
                                                                                                            var
                                                                                                            frames=0;
                                                                                                            function
                                                                                                            stepParticle()
                                                                                                            { frames++;
                                                                                                            vy +=0.62;
                                                                                                            // gia tốc trọng trường chuẩn yêu cầu
                                                                                                            x +=vx;
                                                                                                            y +=vy; rot
                                                                                                            +=vrot;
                                                                                                            el.style.left=x.toFixed(1)
                                                                                                            + "px" ;
                                                                                                            el.style.top=y.toFixed(1)
                                                                                                            + "px" ;
                                                                                                            el.style.transform="translate(-50%, -50%) rotate("
                                                                                                            +
                                                                                                            rot.toFixed(1)
                                                                                                            + "deg)" ;
                                                                                                            if (frames <
                                                                                                            75 && y <
                                                                                                            window.innerHeight
                                                                                                            + 60) {
                                                                                                            requestAnimationFrame(stepParticle);
                                                                                                            } else if
                                                                                                            (el.parentNode)
                                                                                                            {
                                                                                                            el.parentNode.removeChild(el);
                                                                                                            } }
                                                                                                            requestAnimationFrame(stepParticle);
                                                                                                            })(symbols[i],
                                                                                                            i); } }
                                                                                                            function
                                                                                                            initDualModes()
                                                                                                            {
                                                                                                            buildNotesDOM();
                                                                                                            positionAllNotes(syncUnitScale());
                                                                                                            var
                                                                                                            btnNotesTop=document.getElementById("btnNotesTop");
                                                                                                            var
                                                                                                            btnNotesFloating=document.getElementById("btnNotesFloating");
                                                                                                            var
                                                                                                            btnSketchTop=document.getElementById("btnSketchTop");
                                                                                                            var
                                                                                                            btnSketchFloating=document.getElementById("btnSketchFloating");
                                                                                                            var
                                                                                                            notesActive=false;
                                                                                                            var
                                                                                                            sketchActive=false;
                                                                                                            function
                                                                                                            toggleNotesMode()
                                                                                                            {
                                                                                                            notesActive=!notesActive;
                                                                                                            document.documentElement.classList.toggle("is-notes",
                                                                                                            notesActive);
                                                                                                            positionAllNotes(syncUnitScale());
                                                                                                            if
                                                                                                            (btnNotesTop)
                                                                                                            {
                                                                                                            btnNotesTop.setAttribute("aria-pressed",
                                                                                                            String(notesActive));
                                                                                                            btnNotesTop.innerHTML='<span class="line"><span class="line__in">[GHI CHÚ: '
                                                                                                            +
                                                                                                            (notesActive
                                                                                                            ? "BẬT"
                                                                                                            : "TẮT" )
                                                                                                            + "]</span></span>"
                                                                                                            ; } if
                                                                                                            (btnNotesFloating)
                                                                                                            {
                                                                                                            btnNotesFloating.setAttribute("aria-pressed",
                                                                                                            String(notesActive));
                                                                                                            } // Làn sóng mask-size từ trên xuống dưới (delay=idx * 50ms)
                                                                                                            for
                                                                                                            (var i=0; i
                                                                                                            <
                                                                                                            noteElements.length;
                                                                                                            i++) {
                                                                                                            (function
                                                                                                            (noteEl,
                                                                                                            idx) { if
                                                                                                            (notesActive)
                                                                                                            {
                                                                                                            setTimeout(function
                                                                                                            () { if
                                                                                                            (notesActive)
                                                                                                            noteEl.classList.add("is-revealed");
                                                                                                            }, idx *
                                                                                                            50); } else
                                                                                                            {
                                                                                                            noteEl.classList.remove("is-revealed");
                                                                                                            }
                                                                                                            })(noteElements[i],
                                                                                                            i); } }
                                                                                                            function
                                                                                                            toggleSketchMode(triggerBtn)
                                                                                                            {
                                                                                                            sketchActive=!sketchActive;
                                                                                                            document.documentElement.classList.toggle("is-sketch",
                                                                                                            sketchActive);
                                                                                                            if
                                                                                                            (btnSketchTop)
                                                                                                            {
                                                                                                            btnSketchTop.setAttribute("aria-pressed",
                                                                                                            String(sketchActive));
                                                                                                            btnSketchTop.innerHTML='<span class="line"><span class="line__in">[SỔ TAY PHÁC THẢO: '
                                                                                                            +
                                                                                                            (sketchActive
                                                                                                            ? "BẬT"
                                                                                                            : "TẮT" )
                                                                                                            + "]</span></span>"
                                                                                                            ; } if
                                                                                                            (btnSketchFloating)
                                                                                                            {
                                                                                                            btnSketchFloating.setAttribute("aria-pressed",
                                                                                                            String(sketchActive));
                                                                                                            } if
                                                                                                            (triggerBtn)
                                                                                                            {
                                                                                                            spawnPhysicsSymbolBurst(triggerBtn);
                                                                                                            } var
                                                                                                            visiblePlates=document.querySelectorAll( ".block-one__card, .wide, .bar__plate, .pill__plate, .dial, .side-a, .tri, .deck, .newton-chronicle, .fan-intro, .win, .planck-lab-plate, .poster"
                                                                                                            );
                                                                                                            runPixelStepTransition(visiblePlates);
                                                                                                            } if
                                                                                                            (btnNotesTop)
                                                                                                            btnNotesTop.addEventListener("click",
                                                                                                            toggleNotesMode);
                                                                                                            if
                                                                                                            (btnNotesFloating)
                                                                                                            btnNotesFloating.addEventListener("click",
                                                                                                            toggleNotesMode);
                                                                                                            if
                                                                                                            (btnSketchTop)
                                                                                                            {
                                                                                                            btnSketchTop.addEventListener("click",
                                                                                                            function ()
                                                                                                            {
                                                                                                            toggleSketchMode(btnSketchTop);
                                                                                                            }); } if
                                                                                                            (btnSketchFloating)
                                                                                                            {
                                                                                                            btnSketchFloating.addEventListener("click",
                                                                                                            function ()
                                                                                                            {
                                                                                                            toggleSketchMode(btnSketchFloating);
                                                                                                            }); } } /*
                                                                                                            --------------------------------------------------------------------------
                                                                                                            KHỞI ĐỘNG HỆ
                                                                                                            THỐNG KHI
                                                                                                            DOM SẴN SÀNG
                                                                                                            --------------------------------------------------------------------------
                                                                                                            */
                                                                                                            window.addEventListener("DOMContentLoaded",
                                                                                                            function ()
                                                                                                            {
                                                                                                            syncUnitScale();
                                                                                                            initLenisAndGSAP();
                                                                                                            if
                                                                                                            (window.PHYSICS_ENGINE
                                                                                                            &&
                                                                                                            window.PHYSICS_ENGINE.initAll)
                                                                                                            {
                                                                                                            window.PHYSICS_ENGINE.initAll();
                                                                                                            }
                                                                                                            initWideReelAndHeaderFade();
                                                                                                            initHistoryClockAndBurst();
                                                                                                            initReciprocalAndDeckMorph();
                                                                                                            initScientistFanAndCrisisWindow();
                                                                                                            initGaugePipAndPosterDrop();
                                                                                                            initDualModes();
                                                                                                            runPreloader();
                                                                                                            });
                                                                                                            window.addEventListener("resize",
                                                                                                            function ()
                                                                                                            {
                                                                                                            computeLayoutOffsets();
                                                                                                            if
                                                                                                            (window.ScrollTrigger)
                                                                                                            ScrollTrigger.refresh();
                                                                                                            });
                                                                                                            window.addEventListener("load",
                                                                                                            function ()
                                                                                                            {
                                                                                                            computeLayoutOffsets();
                                                                                                            if
                                                                                                            (window.ScrollTrigger)
                                                                                                            ScrollTrigger.refresh(true);
                                                                                                            }); })();
