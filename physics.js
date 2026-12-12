/*============================================================================PHYSICS.JS
    — BỘ MÁY VẬT LÍ TƯƠNG TÁC, ĐỒNG HỒ QUỸ ĐẠO, 3 TRẠM THỰC HÀNH, TỪ TRƯỜNG KÝ TỰ (window.__magnet), MATTER.JS PHẢN
    TRỌNG LỰC & CHẤM BÀI============================================================================*/ (function ()
    { "use strict" ; var DATA=window.PHYSICS_DATA; /*
    -------------------------------------------------------------------------- 1. THUẬT TOÁN TRÁNH VA CHẠM HƯỚNG TÂM CHO
    ĐỒNG HỒ BI QUỸ ĐẠO (BALL CLOCK) -------------------------------------------------------------------------- */
    function computeRadialAvoidance(balls) { // balls: mảng [{ angle (rad), r, baseRail, currentRail }] sắp xếp từ hạt nhỏ đến hạt lớn
    for (var i=0; i < balls.length; i++) { balls[i].targetRail=balls[i].baseRail; } for (var a=0; a <
    balls.length; a++) { for (var b=a + 1; b < balls.length; b++) { var small=balls[a]; var large=balls[b]; var
    dTheta=small.angle - large.angle; var c=Math.cos(dTheta); var s=Math.sin(dTheta); var minDist=small.r + large.r +
    1.25; var rail1=small.targetRail; var perp=rail1 * Math.abs(s); if (c> 0 && perp < minDist) { var neededRail=rail1 *
        c - Math.sqrt(Math.max(0, minDist * minDist - perp * perp)); if (neededRail < large.targetRail) {
        large.targetRail=Math.max(6, neededRail); } } } } } function initOrbitalClocks() { var
        svgHero=document.getElementById("heroBallClock"); if (!svgHero) return; var
        elHour=svgHero.querySelector(".orbital-ball--hour"); var elMin=svgHero.querySelector(".orbital-ball--min"); var
        elSec=svgHero.querySelector(".orbital-ball--sec"); var secHandPoster=document.getElementById("posterSecHand");
        var timeReadoutPoster=document.getElementById("posterTimeReadout"); var heroBalls=[ { r: 2, baseRail: 25,
        currentRail: 25, targetRail: 25, angle: 0, el: elSec }, { r: 3, baseRail: 24, currentRail: 24, targetRail: 24,
        angle: 0, el: elMin }, { r: 5, baseRail: 22, currentRail: 22, targetRail: 22, angle: 0, el: elHour } ]; // Đĩa .dial 697x697*s ghép tốc độ cuộn
        var dialBall1=document.getElementById("dialBall1"); var
        dialBall2=document.getElementById("dialBall2"); var dialBall3=document.getElementById("dialBall3"); var
        dialPhase=0; var dialBalls=[ { r: 3.5, baseRail: 275, currentRail: 275, targetRail: 275, speedMult: 1.0, angle:
        0, el: dialBall3 }, { r: 5.5, baseRail: 275, currentRail: 275, targetRail: 275, speedMult: 0.25, angle: 2.1, el:
        dialBall2 }, { r: 8.0, baseRail: 275, currentRail: 275, targetRail: 275, speedMult: 1 / 12, angle: 4.2, el:
        dialBall1 } ]; var lastTime=performance.now(); function tick(now) { var dt=Math.min(0.1, (now - lastTime) /
        1000); lastTime=now; // 1A. Giờ thực Việt Nam (Asia/Ho_Chi_Minh, UTC+7) var d=new Date(); var utcMs=d.getTime()
        + d.getTimezoneOffset() * 60000; var vnDate=new Date(utcMs + 7 * 3600000); var hrs=vnDate.getHours(); var
        mins=vnDate.getMinutes(); var secs=vnDate.getSeconds() + vnDate.getMilliseconds() / 1000; var secAngle=(secs /
        60) * Math.PI * 2 - Math.PI / 2; var minAngle=((mins + secs / 60) / 60) * Math.PI * 2 - Math.PI / 2; var
        hourAngle=(((hrs % 12) + mins / 60) / 12) * Math.PI * 2 - Math.PI / 2; heroBalls[0].angle=secAngle;
        heroBalls[1].angle=minAngle; heroBalls[2].angle=hourAngle; computeRadialAvoidance(heroBalls); for (var i=0; i <
        heroBalls.length; i++) { var b=heroBalls[i]; b.currentRail +=(b.targetRail - b.currentRail) * 0.25; var cx=34 +
        Math.cos(b.angle) * b.currentRail; var cy=34 + Math.sin(b.angle) * b.currentRail; b.el.setAttribute("cx",
        cx.toFixed(2)); b.el.setAttribute("cy", cy.toFixed(2)); } // Đồng hồ giây thực trong .poster
        if (secHandPoster)
        { var deg=(secs / 60) * 360; secHandPoster.style.transform="rotate(" + deg.toFixed(2) + "deg)" ; } if
        (timeReadoutPoster) { var hh=String(hrs).padStart(2, "0" ); var mm=String(mins).padStart(2, "0" ); var
        ss=String(Math.floor(secs)).padStart(2, "0" ); timeReadoutPoster.textContent="UTC+7 (HÀ NỘI / TP.HCM) // " + hh
        + ":" + mm + ":" + ss; } // 1B. Đĩa .dial 3 hạt ghép vận tốc cuộn: (24 + 240 * scrollSpeed) * dt (độ/giây -> rad)
        var scrollSpeed = Math.min(3.5, Math.abs(window.__lenisVelocity || 0) * 0.05);
        var degStep = (24 + 240 * scrollSpeed) * dt;
        var radStep = (degStep * Math.PI) / 180;
        dialPhase += radStep;

        for (var j = 0; j < dialBalls.length; j++) { dialBalls[j].angle +=radStep * dialBalls[j].speedMult; } // Tránh va chạm hướng tâm trên bán kính 275 của .dial
        for (var k=0; k < dialBalls.length; k++) {
            dialBalls[k].targetRail=dialBalls[k].baseRail; } for (var m=0; m < dialBalls.length; m++) { for (var n=m +
            1; n < dialBalls.length; n++) { var sBall=dialBalls[m]; var lBall=dialBalls[n]; var dAng=sBall.angle -
            lBall.angle; var cosA=Math.cos(dAng); var sinA=Math.sin(dAng); var minD=(sBall.r + lBall.r) * 2.4; var
            pDist=sBall.targetRail * Math.abs(sinA); if (cosA> 0 && pDist < minD) { var nRail=sBall.targetRail * cosA -
                Math.sqrt(Math.max(0, minD * minD - pDist * pDist)); if (nRail < lBall.targetRail) {
                lBall.targetRail=Math.max(210, nRail); } } } } for (var p=0; p < dialBalls.length; p++) { var
                db=dialBalls[p]; if (!db.el) continue; db.currentRail +=(db.targetRail - db.currentRail) * 0.22; var
                dcx=348.5 + Math.cos(db.angle) * db.currentRail; var dcy=348.5 + Math.sin(db.angle) * db.currentRail;
                db.el.setAttribute("cx", dcx.toFixed(2)); db.el.setAttribute("cy", dcy.toFixed(2)); }
                requestAnimationFrame(tick); } requestAnimationFrame(tick); } /*
                -------------------------------------------------------------------------- 2. TRẠM THỰC HÀNH 01: THÍ
                NGHIỆM RƠI TỰ DO THÁP NGHIÊNG PISA (h=56 m)
                -------------------------------------------------------------------------- */ function initPisaLab() {
                var canvas=document.getElementById("pisaCanvas"); if (!canvas) return; var ctx=canvas.getContext("2d");
                var massSlider=document.getElementById("pisaMass"); var
                massValEl=document.getElementById("pisaMassVal"); var btnVacuum=document.getElementById("btnEnvVacuum");
                var btnAir=document.getElementById("btnEnvAir"); var btnRun=document.getElementById("btnRunPisa"); var
                btnReset=document.getElementById("btnResetPisa"); var
                feedbackEl=document.getElementById("pisaFeedback"); var env="vacuum" ; // "vacuum" | "air"
    var m1=20;
                var m2=0.5; var hTower=56.0; // mét
    var g=9.81; // m/s^2
    var simState={ running: false, t: 0, y1: 0, v1:
                0, t1Done: null, y2: 0, v2: 0, t2Done: null }; function showFeedback(type, html) {
                feedbackEl.className="lab-feedback is-shown is-" + type; feedbackEl.innerHTML=html; } function
                clearFeedback() { feedbackEl.className="lab-feedback" ; feedbackEl.innerHTML="" ; } function
                drawPisaScene() { var W=canvas.width; var H=canvas.height; ctx.clearRect(0, 0, W, H); // Nền buồng thí nghiệm
    ctx.fillStyle=env==="vacuum" ? "#101010" : "#181d22" ; ctx.fillRect(0, 0, W, H); // Lưới chia độ cao 56m -> mặt đất
                ctx.strokeStyle = "rgba(255,255,255,0.12)";
                ctx.lineWidth = 1;
                var topY = 22;
                var groundY = H - 22;
                var trackH = groundY - topY;

                for (var i = 0; i <= 4; i++) { var gy=topY + (trackH * i) / 4; ctx.beginPath(); ctx.moveTo(48, gy);
                    ctx.lineTo(W - 16, gy); ctx.stroke(); ctx.fillStyle="rgba(255,255,255,0.5)" ;
                    ctx.font="10px 'Be Vietnam Pro', sans-serif" ; var meterLabel=Math.round(hTower * (1 - i / 4)) + "m"
                    ; ctx.fillText(meterLabel, 12, gy + 3); } // Vẽ Tháp nghiêng Pisa cách điệu bên trái
    ctx.strokeStyle="rgba(255,255,255,0.4)" ; ctx.beginPath(); ctx.moveTo(75, groundY); ctx.lineTo(86,
                    topY); ctx.lineTo(114, topY); ctx.lineTo(103, groundY); ctx.closePath(); ctx.stroke(); // Vị trí 2 quả cầu
    var x1=195; var x2=325; var py1=topY + (Math.min(hTower, simState.y1) / hTower) * trackH;
                    var py2=topY + (Math.min(hTower, simState.y2) / hTower) * trackH; // Quả cầu 1 (Nặng: bán kính tỉ lệ nhẹ theo khối lượng)
    var r1=7 + (m1 / 50) * 6; ctx.fillStyle="#FFFFFF" ; ctx.beginPath();
                    ctx.arc(x1, py1, r1, 0, Math.PI * 2); ctx.fill(); // Quả cầu 2 (Nhẹ 0.5 kg)
    var r2=5.5;
                    ctx.fillStyle="#E0DDBF" ; ctx.beginPath(); ctx.arc(x2, py2, r2, 0, Math.PI * 2); ctx.fill(); // Thông số thời gian thực
    ctx.fillStyle="#FFFFFF" ; ctx.font="11px 'Be Vietnam Pro', sans-serif" ;
                    ctx.fillText("Vật 1 (" + m1 + " kg): y = " + simState.y1.toFixed(1) + "m" , x1 - 45, topY - 7);
                    ctx.fillText("Vật 2 (0.5 kg): y=" + simState.y2.toFixed(1) + " m", x2 - 45, topY - 7); var
                    t1Text=simState.t1Done !==null ? "Chạm đất: " + simState.t1Done.toFixed(2) + " s" : "t = " +
                    simState.t.toFixed(2) + " s" ; var t2Text=simState.t2Done !==null ? "Chạm đất: " +
                    simState.t2Done.toFixed(2) + " s" : "t = " + simState.t.toFixed(2) + " s" ; ctx.fillStyle="#E63B2E"
                    ; ctx.fillText(t1Text, x1 - 45, groundY + 15); ctx.fillText(t2Text, x2 - 45, groundY + 15); }
                    function stepPisaPhysics() { if (!simState.running) return; var dt=0.025; // bước thời gian mô phỏng
    simState.t +=dt; // Môi trường chân không (F_d=0) vs Không khí (F_d=0.5 * rho * Cd * A * v^2)
    var
                    dragCoeff1=env==="air" ? 0.012 : 0; var dragCoeff2=env==="air" ? 0.055 : 0; // vật nhẹ có diện tích/khối lượng lớn hơn
    if (simState.t1Done===null) { var a1=g - (dragCoeff1 * simState.v1 *
                    simState.v1) / m1; simState.v1 +=a1 * dt; simState.y1 +=simState.v1 * dt; if (simState.y1>= hTower)
                    {
                    simState.y1 = hTower;
                    simState.t1Done = simState.t;
                    }
                    }

                    if (simState.t2Done === null) {
                    var a2 = g - (dragCoeff2 * simState.v2 * simState.v2) / m2;
                    simState.v2 += a2 * dt;
                    simState.y2 += simState.v2 * dt;
                    if (simState.y2 >= hTower) {
                    simState.y2 = hTower;
                    simState.t2Done = simState.t;
                    }
                    }

                    drawPisaScene();

                    if (simState.t1Done !== null && simState.t2Done !== null) {
                    simState.running = false;
                    } else {
                    requestAnimationFrame(stepPisaPhysics);
                    }
                    }

                    massSlider.addEventListener("input", function () {
                    m1 = parseFloat(massSlider.value);
                    massValEl.textContent = m1 + " kg";
                    if (!simState.running) drawPisaScene();
                    });

                    btnVacuum.addEventListener("click", function () {
                    env = "vacuum";
                    btnVacuum.classList.add("is-active");
                    btnVacuum.classList.remove("btn-swiss--ghost");
                    btnAir.classList.remove("is-active");
                    btnAir.classList.add("btn-swiss--ghost");
                    drawPisaScene();
                    });

                    btnAir.addEventListener("click", function () {
                    env = "air";
                    btnAir.classList.add("is-active");
                    btnAir.classList.remove("btn-swiss--ghost");
                    btnVacuum.classList.remove("is-active");
                    btnVacuum.classList.add("btn-swiss--ghost");
                    drawPisaScene();
                    });

                    btnRun.addEventListener("click", function () {
                    var checked = document.querySelector('input[name="pisaHyp"]:checked');
                    // Trạng thái 1: Chưa chọn giả thuyết (Rỗng)
                    if (!checked) {
                    showFeedback(
                    "empty",
                    "<strong>[CHƯA CHỌN GIẢ THUYẾT — BƯỚC 1]:</strong> Vui lòng chọn 1 trong 3 giả thuyết phía trên trước khi thả vật để đối chiếu phương pháp thực nghiệm của Galileo!"
                    );
                    return;
                    }

                    // Chạy mô phỏng vật lí thật
                    simState.running = true;
                    simState.t = 0;
                    simState.y1 = 0;
                    simState.v1 = 0;
                    simState.t1Done = null;
                    simState.y2 = 0;
                    simState.v2 = 0;
                    simState.t2Done = null;
                    requestAnimationFrame(stepPisaPhysics);

                    var val = checked.value;
                    if (val === "galileo") {
                    // Trạng thái 3: Đúng
                    showFeedback(
                    "correct",
                    "<strong>[CHÍNH XÁC — PHƯƠNG PHÁP THỰC NGHIỆM GALILEO]:</strong> Trong chân không (loại bỏ sức cản không khí), gia tốc rơi tự do <code>g = 9.81 m/s²</code> độc lập với khối lượng. Cả hai vật (" +
                    m1 +
                    " kg và 0.5 kg) đều chạm đất cùng lúc tại <code>t = √(2h/g) = √(112/9.81) ≈ 3.38 s</code>! (Nếu bật môi trường Không khí 1 atm, lực cản F<sub>d</sub> mới làm vật nhẹ rơi chậm hơn)."
                    );
                    } else if (val === "aristotle") {
                    // Trạng thái 2: Sai kèm gợi ý kiến thức
                    showFeedback(
                    "wrong",
                    "<strong>[CHƯA CHÍNH XÁC — NHẬN ĐỊNH CHỦ QUAN CỦA ARISTOTLE]:</strong> Gợi ý từ bài học: Sở dĩ ngoài đời thường ta thấy vật nặng rơi nhanh hơn là do <em>sức cản của không khí</em>. Khi Galileo loại bỏ yếu tố cản này, mọi vật đều rơi với cùng một gia tốc <code>g ≈ 9.81 m/s²</code>. Hãy chọn lại giả thuyết thứ 2!"
                    );
                    } else {
                    showFeedback(
                    "wrong",
                    "<strong>[CHƯA CHÍNH XÁC]:</strong> Gợi ý từ bài học: Theo định luật II Newton và thí nghiệm Galileo tại Tháp nghiêng Pisa, lực hấp dẫn tỉ lệ thuận với khối lượng quán tính (<code>F = m·g ⇒ a = F/m = g</code>), nên vật nhẹ không rơi nhanh hơn vật nặng. Hãy chọn lại giả thuyết của Galileo!"
                    );
                    }
                    });

                    // Trạng thái 4: Đặt lại
                    btnReset.addEventListener("click", function () {
                    simState.running = false;
                    simState.t = 0;
                    simState.y1 = 0;
                    simState.v1 = 0;
                    simState.t1Done = null;
                    simState.y2 = 0;
                    simState.v2 = 0;
                    simState.t2Done = null;
                    massSlider.value = "20";
                    m1 = 20;
                    massValEl.textContent = "20 kg";
                    var radios = document.querySelectorAll('input[name="pisaHyp"]');
                    for (var i = 0; i < radios.length; i++) radios[i].checked=false; clearFeedback(); drawPisaScene();
                        }); drawPisaScene(); } /*
                        -------------------------------------------------------------------------- 3. TRẠM THỰC HÀNH 02:
                        ĐĨA ĐỒNG FARADAY (1831–1832) & CẢM ỨNG ĐIỆN TỪ
                        -------------------------------------------------------------------------- */ function
                        initFaradayLab() { var canvas=document.getElementById("faradayCanvas"); if (!canvas) return; var
                        ctx=canvas.getContext("2d"); var rpmSlider=document.getElementById("faradayRpm"); var
                        rpmValEl=document.getElementById("faradayRpmVal"); var
                        omegaValEl=document.getElementById("faradayOmegaVal"); var
                        emfValEl=document.getElementById("faradayEmfVal"); var
                        discVisual=document.getElementById("faradayDiscVisual"); var
                        btnCheck=document.getElementById("btnCheckFaraday"); var
                        btnReset=document.getElementById("btnResetFaraday"); var
                        feedbackEl=document.getElementById("faradayFeedback"); var B=0.85; // Tesla
    var R=0.15; // mét
    var rpm=0; var discAngle=0; var waveHistory=[]; for (var i=0; i < 160; i++) waveHistory.push(0);
                        function updateReadouts() { var omega=(rpm * 2 * Math.PI) / 60; var emf=0.5 * B * omega * R * R;
                        rpmValEl.textContent=rpm + " RPM" ; omegaValEl.textContent=omega.toFixed(2) + " rad/s" ;
                        emfValEl.textContent=emf.toFixed(3) + " V" ; return { omega: omega, emf: emf }; }
                        rpmSlider.addEventListener("input", function () { rpm=parseFloat(rpmSlider.value);
                        updateReadouts(); }); function animateFaraday() { var stats=updateReadouts(); // Quay đĩa đồng .side-a__disc (cơ bản 360deg/100s + tăng tốc theo RPM)
    var baseSpeed=0.06; var extraSpeed=(rpm /
                        600) * 4.8; discAngle=(discAngle + baseSpeed + extraSpeed) % 360; if (discVisual) {
                        discVisual.style.transform="rotate(" + discAngle.toFixed(2) + "deg)" ; } // Vẽ đường sức từ B và đồ thị suất điện động cảm ứng E_c trên Canvas
    var W=canvas.width; var H=canvas.height;
                        ctx.clearRect(0, 0, W, H); ctx.fillStyle="#101010" ; ctx.fillRect(0, 0, W, H); // Vẽ đĩa đồng thu nhỏ bên trái Canvas
    var cx=56; var cy=H / 2; var rad=36; ctx.strokeStyle="#E0DDBF" ;
                        ctx.lineWidth=2; ctx.beginPath(); ctx.arc(cx, cy, rad, 0, Math.PI * 2); ctx.stroke(); // Nan hoa quay theo góc đĩa
    for (var k=0; k < 6; k++) { var a=((discAngle + k * 60) * Math.PI) / 180;
                        ctx.strokeStyle="rgba(224,221,191,0.55)" ; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(cx, cy);
                        ctx.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad); ctx.stroke(); } // Ký hiệu đường sức từ B vuông góc (dấu ×)
    ctx.fillStyle="#E63B2E" ; ctx.font="10px 'Be Vietnam Pro', sans-serif" ;
                        ctx.fillText("B ⊗", 12, 16); // Cập nhật đồ thị suất điện động bên phải
    waveHistory.push(stats.emf); if (waveHistory.length> 180) waveHistory.shift();

                        var gx0 = 115;
                        var gw = W - gx0 - 12;
                        ctx.strokeStyle = "rgba(255,255,255,0.2)";
                        ctx.beginPath();
                        ctx.moveTo(gx0, H - 18);
                        ctx.lineTo(W - 12, H - 18);
                        ctx.stroke();

                        ctx.strokeStyle = stats.emf > 0 ? "#E63B2E" : "#939393";
                        ctx.lineWidth = 2;
                        ctx.beginPath();
                        for (var m = 0; m < waveHistory.length; m++) { var px=gx0 + (m / (waveHistory.length - 1)) * gw;
                            var norm=Math.min(1, waveHistory[m] / 0.65); var py=H - 18 - norm * (H - 36); if (m===0)
                            ctx.moveTo(px, py); else ctx.lineTo(px, py); } ctx.stroke(); ctx.fillStyle="#FFFFFF" ;
                            ctx.font="10px 'Be Vietnam Pro', sans-serif" ; ctx.fillText("Đồ thị E_c(t)=" + stats.emf.toFixed(3) + " V", gx0, 16); requestAnimationFrame(animateFaraday); }
                            btnCheck.addEventListener("click", function () { var
                            picked=document.querySelector('input[name="faradayQ" ]:checked'); if (!picked) {
                            feedbackEl.className="lab-feedback is-shown is-empty" ;
                            feedbackEl.innerHTML="<strong>[CHƯA CHỌN ĐÁP ÁN]:</strong> Vui lòng chọn 1 trong 3 phương án về hiện tượng cảm ứng điện từ trước khi bấm Kiểm chứng!"
                            ; return; } if (picked.value==="correct" ) {
                            feedbackEl.className="lab-feedback is-shown is-correct" ;
                            feedbackEl.innerHTML="<strong>[CHÍNH XÁC — ĐỊNH LUẬT CẢM ỨNG FARADAY (1831)]:</strong> Suất điện động cảm ứng chỉ xuất hiện khi có <em>từ thông biến thiên</em> (<code>e<sub>c</sub> = -dΦ/dt</code>). Khi đĩa ngừng quay (<code>ω = 0</code>), từ thông gửi qua diện tích quét không biến thiên nên <code>E<sub>c</sub> = 0 V</code> dù nam châm mạnh đến đâu!"
                            ; } else { feedbackEl.className="lab-feedback is-shown is-wrong" ;
                            feedbackEl.innerHTML="<strong>[CHƯA CHÍNH XÁC]:</strong> Gợi ý: Hãy kéo thanh trượt tốc độ quay về <code>0 RPM</code> và quan sát đồng hồ đo <code>E<sub>c</sub></code>. Theo Định luật Faraday, điều kiện sinh ra dòng điện cảm ứng là sự <em>biến thiên</em> của từ thông chứ không chỉ là độ lớn từ trường tĩnh."
                            ; } }); btnReset.addEventListener("click", function () { rpm=0; rpmSlider.value="0" ;
                            updateReadouts(); var radios=document.querySelectorAll('input[name="faradayQ" ]'); for (var
                            i=0; i < radios.length; i++) radios[i].checked=false; feedbackEl.className="lab-feedback" ;
                            feedbackEl.innerHTML="" ; }); requestAnimationFrame(animateFaraday); } /*
                            -------------------------------------------------------------------------- 4. TRẠM THỰC HÀNH
                            03: BỨC XẠ VẬT ĐEN MAX PLANCK (1900) & TAI BIẾN CỰC TÍM
                            -------------------------------------------------------------------------- */ function
                            initPlanckLab() { var canvas=document.getElementById("planckCanvas"); if (!canvas) return;
                            var ctx=canvas.getContext("2d"); var tempSlider=document.getElementById("planckTemp"); var
                            tempValEl=document.getElementById("planckTempVal"); var
                            lambdaValEl=document.getElementById("planckLambdaVal"); var
                            photonValEl=document.getElementById("planckPhotonVal"); var
                            btnCheck=document.getElementById("btnCheckPlanck"); var
                            btnReset=document.getElementById("btnResetPlanck"); var
                            feedbackEl=document.getElementById("planckFeedback"); var T=5000; // Kelvin
                            function drawPlanckGraph() { var lambdaMax=2897800 / T; // nm (Định luật dịch chuyển Wien)
    var
                            eV=1239.84 / lambdaMax; // eV
    tempValEl.textContent=T + " K" ;
                            lambdaValEl.textContent=lambdaMax.toFixed(1) + " nm" ; photonValEl.textContent=eV.toFixed(2)
                            + " eV" ; var W=canvas.width; var H=canvas.height; ctx.clearRect(0, 0, W, H);
                            ctx.fillStyle="#101010" ; ctx.fillRect(0, 0, W, H); var padL=42; var padR=16; var padT=22;
                            var padB=26; var gw=W - padL - padR; var gh=H - padT - padB; // Dải vùng Tử ngoại (UV < 400nm) và Khả kiến (400 - 700nm)
    var lMin=100; // nm
    var lMax=2000; // nm
                            function xOfLambda(lam) { return padL + ((lam - lMin) / (lMax - lMin)) * gw; } var
                            xUVEnd=xOfLambda(400); var xVisEnd=xOfLambda(700); ctx.fillStyle="rgba(230, 59, 46, 0.14)" ;
                            ctx.fillRect(padL, padT, xUVEnd - padL, gh); ctx.fillStyle="rgba(224, 221, 191, 0.14)" ;
                            ctx.fillRect(xUVEnd, padT, xVisEnd - xUVEnd, gh); ctx.fillStyle="rgba(255,255,255,0.55)" ;
                            ctx.font="9.5px 'Be Vietnam Pro', sans-serif" ; ctx.fillText("TỬ NGOẠI (UV)", padL + 4, padT
                            + 12); ctx.fillText("ÁNH SÁNG NHÌN THẤY", xUVEnd + 4, padT + 12); // Hàm mật độ bức xạ Planck B(lambda, T) ~ (1/lam^5) / (exp(c2/(lam*T)) - 1)
    var c2=1.4388e7; // nm * K
                            function planckIntensity(lam, temp) { var x=c2 / (lam * temp); if (x> 80) return 0;
                            return 1 / (Math.pow(lam / 500, 5) * (Math.exp(x) - 1));
                            }

                            var peakVal = planckIntensity(lambdaMax, 6000); // chuẩn hóa trục tung để thấy rõ sự tăng theo T

                            // 1. Vẽ đường Cổ điển Rayleigh-Jeans (phân kì 1/lambda^4 ở tử ngoại)
                            ctx.strokeStyle = "#E63B2E";
                            ctx.lineWidth = 1.6;
                            ctx.setLineDash([4, 3]);
                            ctx.beginPath();
                            var startedRJ = false;
                            for (var lamRJ = 180; lamRJ <= lMax; lamRJ +=15) { var rj=(T / 5000) * 1.15 / Math.pow(lamRJ
                                / 650, 4); var normRJ=rj / 4.2; var pxRJ=xOfLambda(lamRJ); var pyRJ=padT + gh -
                                Math.min(1.08, normRJ) * gh; if (!startedRJ) { ctx.moveTo(pxRJ, pyRJ); startedRJ=true; }
                                else { ctx.lineTo(pxRJ, pyRJ); } } ctx.stroke(); ctx.setLineDash([]); // 2. Vẽ đường Lượng tử Max Planck (1900)
    ctx.strokeStyle="#FFFFFF" ; ctx.lineWidth=2.2;
                                ctx.beginPath(); for (var lam=lMin; lam <=lMax; lam +=12) { var val=planckIntensity(lam,
                                T); var norm=Math.min(1.05, val / (peakVal * 0.65)); var px=xOfLambda(lam); var py=padT
                                + gh - norm * gh; if (lam===lMin) ctx.moveTo(px, py); else ctx.lineTo(px, py); }
                                ctx.stroke(); // Đánh dấu đỉnh Wien lambda_max
    var xPeak=xOfLambda(lambdaMax); var
                                yPeak=padT + gh - Math.min(1.05, planckIntensity(lambdaMax, T) / (peakVal * 0.65)) * gh;
                                ctx.fillStyle="#E0DDBF" ; ctx.beginPath(); ctx.arc(xPeak, yPeak, 4, 0, Math.PI * 2);
                                ctx.fill(); ctx.fillText("λ_max=" + lambdaMax.toFixed(0) + " nm", Math.min(W - 95, xPeak
                                + 6), Math.max(padT + 14, yPeak - 4)); // Trục tọa độ & Chú giải
    ctx.strokeStyle="rgba(255,255,255,0.4)" ; ctx.beginPath(); ctx.moveTo(padL, padT);
                                ctx.lineTo(padL, padT + gh); ctx.lineTo(W - padR, padT + gh); ctx.stroke();
                                ctx.fillStyle="#FFFFFF" ; ctx.fillText("— Đường Lượng tử Planck (E=hf)", W - 185, padT +
                                12); ctx.fillStyle="#E63B2E" ; ctx.fillText("--- Cổ điển Rayleigh–Jeans (Phân kì UV)", W
                                - 185, padT + 25); ctx.fillStyle="rgba(255,255,255,0.6)" ; ctx.fillText("Bước sóng λ (100 nm → 2000 nm)", padL + gw / 2 - 70, H - 7); } tempSlider.addEventListener("input",
                                function () { T=parseFloat(tempSlider.value); drawPlanckGraph(); });
                                btnCheck.addEventListener("click", function () { var
                                picked=document.querySelector('input[name="planckQ" ]:checked'); if (!picked) {
                                feedbackEl.className="lab-feedback is-shown is-empty" ;
                                feedbackEl.innerHTML="<strong>[CHƯA CHỌN ĐÁP ÁN]:</strong> Vui lòng chọn 1 trong 3 giải thích về 'tai biến cực tím' trước khi bấm Kiểm chứng!"
                                ; return; } if (picked.value==="correct" ) {
                                feedbackEl.className="lab-feedback is-shown is-correct" ;
                                feedbackEl.innerHTML="<strong>[CHÍNH XÁC — KHỦNG HOẢNG VÙNG TỬ NGOẠI &amp; LƯỢNG TỬ PLANCK (1900)]:</strong> Định luật cổ điển Rayleigh–Jeans tỉ lệ với <code>1/λ⁴</code> nên khi bước sóng tiến vào vùng tử ngoại (<code>λ → 0</code>), đường nét đứt màu đỏ tăng vọt lên vô cực! Năm 1900, Max Planck đưa ra giả thuyết năng lượng bức xạ phát ra theo từng lượng tử <code>E = h·f</code>, làm đường cong trắng giảm về 0 ở vùng tử ngoại, khớp 100% với thực nghiệm."
                                ; } else { feedbackEl.className="lab-feedback is-shown is-wrong" ;
                                feedbackEl.innerHTML="<strong>[CHƯA CHÍNH XÁC]:</strong> Gợi ý: Hãy nhìn đường nét đứt màu đỏ (Rayleigh–Jeans) bên trái đồ thị trong vùng TỬ NGOẠI (UV): khi bước sóng λ càng ngắn, đường cổ điển lại càng vọt lên cao tới vô cùng thay vì giảm xuống như thực nghiệm."
                                ; } }); btnReset.addEventListener("click", function () { T=5000; tempSlider.value="5000"
                                ; drawPlanckGraph(); var radios=document.querySelectorAll('input[name="planckQ" ]'); for
                                (var i=0; i < radios.length; i++) radios[i].checked=false;
                                feedbackEl.className="lab-feedback" ; feedbackEl.innerHTML="" ; }); drawPlanckGraph(); }
                                /* -------------------------------------------------------------------------- 5. LỰC ĐẨY
                                TỪ TRƯỜNG LÒ XO TỪNG KÝ TỰ (window.__magnet) TRÊN .poster__say
                                -------------------------------------------------------------------------- */ function
                                initPosterMagnet() { var hero=document.getElementById("posterHeroMagnet"); if (!hero)
                                return; var lines=hero.querySelectorAll(".poster__line"); var glyphs=[]; for (var i=0; i
                                < lines.length; i++) { var text=lines[i].textContent; lines[i].innerHTML="" ; for (var
                                c=0; c < text.length; c++) { var ch=text[c]; if (ch===" " ) {
                                lines[i].appendChild(document.createTextNode(" "));
        } else {
          var span = document.createElement("span"); span.className="poster__glyph" ; span.textContent=ch;
                                lines[i].appendChild(span); glyphs.push({ el: span, x: 0, y: 0, rot: 0, vx: 0, vy: 0,
                                vrot: 0, tx: 0, ty: 0, trot: 0 }); } } } var stiffness=0.09; var damping=0.85; // Hàm toàn cục chuẩn cơ chế Obys: đẩy xuyên tâm + xoay tiếp tuyến ±34deg trong bán kính 1.75 * radius
                                window.__magnet=function (clientX, clientY, radius) { var effectiveR=1.75 *
                                radius; for (var i=0; i < glyphs.length; i++) { var g=glyphs[i]; var
                                rect=g.el.getBoundingClientRect(); var gx=rect.left + rect.width * 0.5 - g.x; var
                                gy=rect.top + rect.height * 0.5 - g.y; var dx=gx - clientX; var dy=gy - clientY; var
                                dist=Math.hypot(dx, dy); if (dist < effectiveR && dist> 0.001) {
                                var falloff = 1 - dist / effectiveR;
                                var push = falloff * falloff * radius * 0.72;
                                var ux = dx / dist;
                                var uy = dy / dist;
                                g.tx = ux * push;
                                g.ty = uy * push;
                                var tangent = (ux * -uy >= 0 ? 1 : -1) * falloff * 34;
                                g.trot = Math.max(-34, Math.min(34, tangent));
                                } else {
                                g.tx = 0;
                                g.ty = 0;
                                g.trot = 0;
                                }
                                }
                                };

                                hero.addEventListener("mousemove", function (e) {
                                window.__magnet(e.clientX, e.clientY, 88);
                                });

                                hero.addEventListener("mouseleave", function () {
                                for (var i = 0; i < glyphs.length; i++) { glyphs[i].tx=0; glyphs[i].ty=0;
                                    glyphs[i].trot=0; } }); function stepSpring() { for (var i=0; i < glyphs.length;
                                    i++) { var g=glyphs[i]; g.vx=(g.vx + (g.tx - g.x) * stiffness) * damping; g.vy=(g.vy
                                    + (g.ty - g.y) * stiffness) * damping; g.vrot=(g.vrot + (g.trot - g.rot) *
                                    stiffness) * damping; g.x +=g.vx; g.y +=g.vy; g.rot +=g.vrot; if (Math.abs(g.x)>
                                    0.05 || Math.abs(g.y) > 0.05 || Math.abs(g.rot) > 0.05) {
                                    g.el.style.transform =
                                    "translate3d(" + g.x.toFixed(2) + "px," + g.y.toFixed(2) + "px,0) rotate(" +
                                    g.rot.toFixed(2) + "deg)";
                                    } else if (g.el.style.transform) {
                                    g.el.style.transform = "";
                                    }
                                    }
                                    requestAnimationFrame(stepSpring);
                                    }

                                    requestAnimationFrame(stepSpring);
                                    }

                                    /* --------------------------------------------------------------------------
                                    6. LƯỚI KHÔNG–THỜI GIAN EINSTEIN 2D CANVAS (THUYẾT TƯƠNG ĐỐI RỘNG 1916)
                                    -------------------------------------------------------------------------- */
                                    function initSpacetimeGrid() {
                                    var canvas = document.getElementById("spacetimeCanvas");
                                    if (!canvas) return;
                                    var ctx = canvas.getContext("2d");

                                    var wellX = canvas.width * 0.5;
                                    var wellY = canvas.height * 0.5;
                                    var targetX = wellX;
                                    var targetY = wellY;
                                    var wellMass = 36;

                                    canvas.addEventListener("mousemove", function (e) {
                                    var rect = canvas.getBoundingClientRect();
                                    targetX = ((e.clientX - rect.left) / rect.width) * canvas.width;
                                    targetY = ((e.clientY - rect.top) / rect.height) * canvas.height;
                                    wellMass = 54;
                                    });

                                    canvas.addEventListener("mouseleave", function () {
                                    targetX = canvas.width * 0.5;
                                    targetY = canvas.height * 0.5;
                                    wellMass = 36;
                                    });

                                    function warpPoint(x, y) {
                                    var dx = x - wellX;
                                    var dy = y - wellY;
                                    var d = Math.hypot(dx, dy);
                                    var pull = (wellMass * 26) / (d + 36);
                                    var ratio = Math.min(0.68, pull / Math.max(1, d));
                                    return {
                                    x: x - dx * ratio,
                                    y: y - dy * ratio
                                    };
                                    }

                                    function renderGrid() {
                                    wellX += (targetX - wellX) * 0.14;
                                    wellY += (targetY - wellY) * 0.14;

                                    var W = canvas.width;
                                    var H = canvas.height;
                                    ctx.clearRect(0, 0, W, H);
                                    ctx.fillStyle = "#101010";
                                    ctx.fillRect(0, 0, W, H);

                                    var cols = 16;
                                    var rows = 10;
                                    ctx.strokeStyle = "rgba(255, 255, 255, 0.32)";
                                    ctx.lineWidth = 1;

                                    for (var r = 0; r <= rows; r++) { ctx.beginPath(); for (var c=0; c <=cols; c++) {
                                        var p=warpPoint((c / cols) * W, (r / rows) * H); if (c===0) ctx.moveTo(p.x,
                                        p.y); else ctx.lineTo(p.x, p.y); } ctx.stroke(); } for (var c2=0; c2 <=cols;
                                        c2++) { ctx.beginPath(); for (var r2=0; r2 <=rows; r2++) { var p2=warpPoint((c2
                                        / cols) * W, (r2 / rows) * H); if (r2===0) ctx.moveTo(p2.x, p2.y); else
                                        ctx.lineTo(p2.x, p2.y); } ctx.stroke(); } // Khối hấp dẫn trung tâm
    ctx.fillStyle="#E63B2E" ; ctx.beginPath(); ctx.arc(wellX, wellY, 6, 0, Math.PI *
                                        2); ctx.fill(); requestAnimationFrame(renderGrid); }
                                        requestAnimationFrame(renderGrid); } /*
                                        -------------------------------------------------------------------------- 7.
                                        CỤM KIỂM TRA NHẬN THỨC: 4 CÂU TỰ KIỂM TRA (MT1–MT3) & 3 CÂU QUIZ NHANH
                                        -------------------------------------------------------------------------- */
                                        function initAssessmentAndQuizzes() { var
                                        selfCheckList=document.getElementById("selfCheckList"); var
                                        selfCheckSummary=document.getElementById("selfCheckSummary"); var
                                        btnGradeSC=document.getElementById("btnGradeSelfCheck"); var
                                        btnResetSC=document.getElementById("btnResetSelfCheck"); var
                                        quizList=document.getElementById("quizList"); var
                                        quizSummary=document.getElementById("quizSummary"); var
                                        btnGradeQuiz=document.getElementById("btnGradeQuiz"); var
                                        btnResetQuiz=document.getElementById("btnResetQuiz"); if (!selfCheckList ||
                                        !quizList) return; // 7A. Render 4 câu Tự Kiểm Tra
    var scHTML="" ; for (var i=0;
                                        i < DATA.selfCheckQuestions.length; i++) { var q=DATA.selfCheckQuestions[i];
                                        scHTML +='<div class="assess-item" id="wrap-' + q.id + '">' ; scHTML
                                        +='<div class="assess-item__q">' + q.question + "</div>" ; scHTML
                                        +='<div class="lab-options">' ; for (var j=0; j < q.options.length; j++) { var
                                        opt=q.options[j]; scHTML +='<label><input type="radio" name="' + q.id
                                        + '" value="' + opt.val + '" /> ' + opt.text + "</label>" ; } scHTML +="</div>"
                                        ; scHTML +='<div class="lab-feedback" id="fb-' + q.id + '"></div>' ; scHTML
                                        +="</div>" ; } selfCheckList.innerHTML=scHTML;
                                        btnGradeSC.addEventListener("click", function () { var missing=[]; var score=0;
                                        for (var i=0; i < DATA.selfCheckQuestions.length; i++) { var
                                        q=DATA.selfCheckQuestions[i]; var
                                        picked=document.querySelector('input[name="' + q.id + '" ]:checked'); var
                                        fb=document.getElementById("fb-" + q.id); if (!picked) { missing.push("Câu " + (i + 1));
          fb.className = " lab-feedback is-shown is-empty";
                                        fb.innerHTML="<strong>[CHƯA CHỌN]:</strong> Bạn chưa chọn đáp án cho câu hỏi này."
                                        ; } else if (picked.value===q.correct) { score++;
                                        fb.className="lab-feedback is-shown is-correct" ;
                                        fb.innerHTML="<strong>[ĐÚNG]:</strong> " + q.explanation; } else {
                                        fb.className="lab-feedback is-shown is-wrong" ;
                                        fb.innerHTML="<strong>[CHƯA ĐÚNG]:</strong> " + q.hint; } } if (missing.length>
                                        0) {
                                        selfCheckSummary.className = "lab-feedback is-shown is-empty";
                                        selfCheckSummary.innerHTML =
                                        "<strong>[CẢNH BÁO CÒN TRỐNG]:</strong> Bạn còn chưa chọn đáp án ở: <strong>" +
                                            missing.join(", ") +
                                            "</strong>. Hãy hoàn thành đủ cả 4 câu!";
                                        } else if (score === DATA.selfCheckQuestions.length) {
                                        selfCheckSummary.className = "lab-feedback is-shown is-correct";
                                        selfCheckSummary.innerHTML =
                                        "<strong>[XUẤT SẮC — " +
                                            score +
                                            "/4 CÂU ĐÚNG]:</strong> Bạn đã nắm vững toàn bộ 3 mục tiêu bài học (MT1, MT2, MT3) của Chuyên đề Bài 1!";
                                        } else {
                                        selfCheckSummary.className = "lab-feedback is-shown is-wrong";
                                        selfCheckSummary.innerHTML =
                                        "<strong>[KẾT QUẢ: " +
                                            score +
                                            "/4 CÂU ĐÚNG]:</strong> Hãy đọc kỹ gợi ý kiến thức màu đỏ ở các câu chưa đúng và thử chọn lại!";
                                        }
                                        });

                                        btnResetSC.addEventListener("click", function () {
                                        for (var i = 0; i < DATA.selfCheckQuestions.length; i++) { var
                                            q=DATA.selfCheckQuestions[i]; var
                                            radios=document.querySelectorAll('input[name="' + q.id + '" ]'); for (var
                                            j=0; j < radios.length; j++) radios[j].checked=false; var
                                            fb=document.getElementById("fb-" + q.id); fb.className="lab-feedback" ;
                                            fb.innerHTML="" ; } selfCheckSummary.className="lab-feedback" ;
                                            selfCheckSummary.innerHTML="" ; }); // 7B. Render 3 câu Quiz (gồm Quiz 3 chọn ảnh chân dung Michael Faraday)
    var qzHTML="" ; for (var k=0; k <
                                            DATA.quickQuizzes.length; k++) { var qz=DATA.quickQuizzes[k]; qzHTML
                                            +='<div class="assess-item" id="wrap-' + qz.id + '">' ; qzHTML
                                            +='<div class="assess-item__q">' + qz.question + "</div>" ; if
                                            (qz.type==="portrait" ) { qzHTML +='<div class="quiz-portraits-grid">' ; for
                                            (var m=0; m < qz.options.length; m++) { var pOpt=qz.options[m]; qzHTML
                                            +='<label class="quiz-portrait-option" data-quiz="' + qz.id + '">'
                                            + '<input type="radio" name="' + qz.id + '" value="' + pOpt.val + '" />'
                                            + '<img src="' + pOpt.img + '" alt="' + pOpt.label + '" />'
                                            + "<span><strong>" + pOpt.label + "</strong></span>" + "</label>" ; } qzHTML
                                            +="</div>" ; } else { qzHTML +='<div class="lab-options">' ; for (var n=0; n
                                            < qz.options.length; n++) { var tOpt=qz.options[n]; qzHTML
                                            +='<label><input type="radio" name="' + qz.id + '" value="' + tOpt.val
                                            + '" /> ' + tOpt.text + "</label>" ; } qzHTML +="</div>" ; } qzHTML
                                            +='<div class="lab-feedback" id="fb-' + qz.id + '"></div>' ; qzHTML
                                            +="</div>" ; } quizList.innerHTML=qzHTML; // Highlight thẻ ảnh khi chọn ở Quiz 3
    var
                                            portraitLabels=quizList.querySelectorAll(".quiz-portrait-option"); for (var
                                            p=0; p < portraitLabels.length; p++) {
                                            portraitLabels[p].addEventListener("click", function () { for (var qIdx=0;
                                            qIdx < portraitLabels.length; qIdx++) {
                                            portraitLabels[qIdx].classList.remove("is-picked"); }
                                            this.classList.add("is-picked"); }); }
                                            btnGradeQuiz.addEventListener("click", function () { var missing=[]; var
                                            score=0; for (var i=0; i < DATA.quickQuizzes.length; i++) { var
                                            qz=DATA.quickQuizzes[i]; var
                                            picked=document.querySelector('input[name="' + qz.id + '" ]:checked'); var
                                            fb=document.getElementById("fb-" + qz.id); if (!picked) { missing.push("Quiz 0" + (i + 1)); fb.className="lab-feedback is-shown is-empty" ;
                                            fb.innerHTML="<strong>[CHƯA CHỌN]:</strong> Vui lòng chọn một phương án cho câu Quiz này."
                                            ; } else if (picked.value===qz.correct) { score++;
                                            fb.className="lab-feedback is-shown is-correct" ;
                                            fb.innerHTML="<strong>[CHÍNH XÁC]:</strong> " + qz.explanation; } else {
                                            fb.className="lab-feedback is-shown is-wrong" ;
                                            fb.innerHTML="<strong>[CHƯA ĐÚNG]:</strong> " + qz.hint; } } if
                                            (missing.length> 0) {
                                            quizSummary.className = "lab-feedback is-shown is-empty";
                                            quizSummary.innerHTML =
                                            "<strong>[CHƯA HOÀN THÀNH]:</strong> Bạn chưa chọn đáp án ở: <strong>" +
                                                missing.join(", ") + "</strong>.";
                                            } else if (score === DATA.quickQuizzes.length) {
                                            quizSummary.className = "lab-feedback is-shown is-correct";
                                            quizSummary.innerHTML =
                                            "<strong>[TUYỆT ĐỐI 3/3 QUIZ]:</strong> Chúc mừng bạn đã trả lời chính xác cả 3 câu Quiz (Huygens, Popov và chân dung Michael Faraday)!";
                                            } else {
                                            quizSummary.className = "lab-feedback is-shown is-wrong";
                                            quizSummary.innerHTML =
                                            "<strong>[ĐIỂM QUIZ: " +
                                                score +
                                                "/3]:</strong> Xem gợi ý dưới câu sai và chọn lại để đạt 3/3 nhé!";
                                            }
                                            });

                                            btnResetQuiz.addEventListener("click", function () {
                                            for (var i = 0; i < DATA.quickQuizzes.length; i++) { var
                                                qz=DATA.quickQuizzes[i]; var
                                                radios=document.querySelectorAll('input[name="' + qz.id + '" ]'); for
                                                (var j=0; j < radios.length; j++) radios[j].checked=false; var
                                                fb=document.getElementById("fb-" + qz.id); fb.className="lab-feedback" ;
                                                fb.innerHTML="" ; } for (var pIdx=0; pIdx < portraitLabels.length;
                                                pIdx++) { portraitLabels[pIdx].classList.remove("is-picked"); }
                                                quizSummary.className="lab-feedback" ; quizSummary.innerHTML="" ; }); }
                                                /*
                                                --------------------------------------------------------------------------
                                                8. MATTER.JS SANDBOX (.field CLICK-CLACK, PHẢN TRỌNG LỰC & POSTER
                                                HANDOFF)
                                                --------------------------------------------------------------------------
                                                */ function initMatterField() { var
                                                fieldEl=document.getElementById("matterField"); var
                                                bodiesContainer=document.getElementById("fieldBodies"); var
                                                promptEl=document.getElementById("fieldPrompt"); var
                                                diag1=document.getElementById("fieldDiag1"); var
                                                diag2=document.getElementById("fieldDiag2"); var
                                                gravStatus=document.getElementById("fieldGravityStatus"); if (!fieldEl
                                                || !window.Matter) return; var Engine=Matter.Engine; var
                                                World=Matter.World; var Bodies=Matter.Bodies; var Body=Matter.Body; var
                                                engine=Engine.create(); engine.gravity.y=1.0; var walls=[]; var
                                                items=[]; // [{ body, el, w, h }]
    var MAX_BODIES=30; var
                                                posterDropped=false; function updateFieldGeometry() { var
                                                rect=fieldEl.getBoundingClientRect(); var W=rect.width || 1200; var
                                                H=rect.height || 680; // Tính độ dài và góc 2 đường chéo nét đứt bằng Math.hypot và Math.atan2
    var diagLen=Math.hypot(W, H); var
                                                angleDeg=(Math.atan2(H, W) * 180) / Math.PI; if (diag1 && diag2) {
                                                diag1.style.width=diagLen + "px" ; diag1.style.marginLeft=-diagLen * 0.5
                                                + "px" ; diag1.style.transform="rotate(" + angleDeg.toFixed(2) + "deg)"
                                                ; diag2.style.width=diagLen + "px" ; diag2.style.marginLeft=-diagLen *
                                                0.5 + "px" ; diag2.style.transform="rotate(" + (-angleDeg).toFixed(2)
                                                + "deg)" ; } // Cập nhật 4 tường chắn Matter.js
    if (walls.length> 0) {
                                                World.remove(engine.world, walls);
                                                }
                                                var thickness = 80;
                                                walls = [
                                                Bodies.rectangle(W / 2, H + thickness / 2, W + 200, thickness, {
                                                isStatic: true }),
                                                Bodies.rectangle(W / 2, -thickness * 2, W + 200, thickness, { isStatic:
                                                true }),
                                                Bodies.rectangle(-thickness / 2, H / 2, thickness, H * 2, { isStatic:
                                                true }),
                                                Bodies.rectangle(W + thickness / 2, H / 2, thickness, H * 2, { isStatic:
                                                true })
                                                ];
                                                World.add(engine.world, walls);
                                                }

                                                updateFieldGeometry();
                                                window.addEventListener("resize", updateFieldGeometry);

                                                function getUnitS() {
                                                var vw = document.documentElement.clientWidth || window.innerWidth;
                                                return vw / 1440;
                                                }

                                                function spawnFormulaChip(x, y, customSpec) {
                                                var s = getUnitS();
                                                var spec =
                                                customSpec ||
                                                DATA.matterCatalog[Math.floor(Math.random() *
                                                DATA.matterCatalog.length)];

                                                // Giới hạn tối đa 30 vật thể để giữ 120–240fps
                                                if (items.length >= MAX_BODIES) {
                                                var oldest = items.shift();
                                                World.remove(engine.world, oldest.body);
                                                if (oldest.el && oldest.el.parentNode) {
                                                oldest.el.parentNode.removeChild(oldest.el);
                                                }
                                                }

                                                var body, w, h, classMod = "";
                                                var commonOpts = {
                                                restitution: 0.58,
                                                friction: 0.18,
                                                frictionAir: 0.012,
                                                angle: (Math.random() - 0.5) * 0.45
                                                };

                                                if (spec.shape === "circle") {
                                                var rad = (spec.r || 45) * s;
                                                w = rad * 2;
                                                h = rad * 2;
                                                body = Bodies.circle(x, y, rad, commonOpts);
                                                classMod = "matter-chip--circle";
                                                } else if (spec.shape === "hex") {
                                                var hRad = (spec.r || 48) * s;
                                                w = hRad * 2;
                                                h = hRad * 2;
                                                body = Bodies.polygon(x, y, 6, hRad, commonOpts);
                                                classMod = "matter-chip--hex";
                                                } else {
                                                w = (spec.w || 145) * s;
                                                h = (spec.h || 52) * s;
                                                body = Bodies.rectangle(x, y, w, h, commonOpts);
                                                if (spec.isPoster) classMod = "matter-chip--poster";
                                                }

                                                Body.setVelocity(body, {
                                                x: (Math.random() - 0.5) * 5,
                                                y: -1.5 + Math.random() * 2
                                                });
                                                Body.setAngularVelocity(body, (Math.random() - 0.5) * 0.08);

                                                World.add(engine.world, body);

                                                var el = document.createElement("div");
                                                el.className = "matter-chip " + classMod;
                                                el.style.width = w.toFixed(1) + "px";
                                                el.style.height = h.toFixed(1) + "px";
                                                el.innerHTML =
                                                '<span class="matter-chip__tag">' +
                                                    spec.tag +
                                                    "</span>" +
                                                '<span class="matter-chip__formula">' +
                                                    spec.formula +
                                                    "</span>";

                                                bodiesContainer.appendChild(el);
                                                items.push({ body: body, el: el, w: w, h: h });
                                                }

                                                // Thả sẵn 5 chip công thức ban đầu
                                                setTimeout(function () {
                                                var rect = fieldEl.getBoundingClientRect();
                                                var W = rect.width || 1000;
                                                for (var i = 0; i < 5; i++) { spawnFormulaChip(W * (0.25 + i * 0.12), 60
                                                    + i * 18, DATA.matterCatalog[i]); } }, 400); // Click chuột thả công thức
    fieldEl.addEventListener("click", function (e) { var
                                                    rect=fieldEl.getBoundingClientRect(); var cx=e.clientX - rect.left;
                                                    var cy=e.clientY - rect.top; if (promptEl)
                                                    promptEl.classList.add("is-hidden"); spawnFormulaChip(cx, cy); });
                                                    // Bàn giao tấm .poster thu nhỏ (250/1440) rơi xuống sàn .field
                                                    window.__dropPosterIntoField=function () { if (posterDropped)
                                                    return; posterDropped=true; var
                                                    rect=fieldEl.getBoundingClientRect(); var W=rect.width || 1000;
                                                    spawnFormulaChip(W * 0.5, 45, { shape: "rect" , w: 250, h: 112,
                                                    tag: "TUYÊN NGÔN NHÓM 1 // VẬT LÍ 10" ,
                                                    formula: "VẬT LÍ HỌC LÀ HÀNH TRÌNH (0)" , isPoster: true }); }; // Vòng lặp cập nhật Matter.js + Phản trọng lực khi cuộn nhanh
    var
                                                    lastTick=performance.now(); function updateMatter(now) { var
                                                    dt=Math.min(32, now - lastTick); lastTick=now; var
                                                    vel=Math.abs(window.__lenisVelocity || 0); if (vel> 18) {
                                                    engine.gravity.y = -0.2;
                                                    if (gravStatus) {
                                                    gravStatus.textContent = "PHẢN TRỌNG LỰC KÍCH HOẠT: g = -0.20 (VẬT THỂ LƠ LỬNG)";
                                                    gravStatus.style.color = "#E63B2E";
                                                    }
                                                    } else {
                                                    engine.gravity.y = 1.0;
                                                    if (gravStatus) {
                                                    gravStatus.textContent = "TRỌNG TRƯỜNG: g = +1.00 (CUỘN NHANH ĐỂ ĐẢO PHẢN TRỌNG LỰC -0.20)";
                                                    gravStatus.style.color = "";
                                                    }
                                                    }

                                                    Engine.update(engine, dt || 16.67);

                                                    for (var i = 0; i < items.length; i++) { var it=items[i]; var
                                                        pos=it.body.position; var ang=it.body.angle; var tx=pos.x - it.w
                                                        * 0.5; var ty=pos.y - it.h * 0.5;
                                                        it.el.style.transform="translate3d(" + tx.toFixed(1) + "px," +
                                                        ty.toFixed(1) + "px,0) rotate(" + ang.toFixed(3) + "rad)" ; }
                                                        requestAnimationFrame(updateMatter); }
                                                        requestAnimationFrame(updateMatter); } /*
                                                        --------------------------------------------------------------------------
                                                        KHỞI CHẠY TOÀN BỘ BỘ MÁY VẬT LÍ
                                                        --------------------------------------------------------------------------
                                                        */ window.PHYSICS_ENGINE={ initAll: function () {
                                                        initOrbitalClocks(); initPisaLab(); initFaradayLab();
                                                        initPlanckLab(); initPosterMagnet(); initSpacetimeGrid();
                                                        initAssessmentAndQuizzes(); initMatterField(); } }; })();
