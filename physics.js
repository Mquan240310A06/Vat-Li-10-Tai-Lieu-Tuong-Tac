(function (window, document) {
  'use strict';

  /* ==========================================================================
   * 0. DỮ LIỆU DỰ PHÒNG AN TOÀN & HẰNG SỐ VẬT LÍ CHUẨN SI
   * ========================================================================== */
  var CONSTANTS = {
    G_EARTH: 9.81,              // Gia tốc trọng trường chuẩn (m/s^2)
    PISA_HEIGHT: 56.0,          // Độ cao Tháp nghiêng Pisa (m)
    FARADAY_RADIUS: 0.22,       // Bán kính đĩa đồng Faraday 1831 (m)
    WIEN_B: 2897771.9,          // Hằng số dịch chuyển Wien (nm·K)
    HC_EV_NM: 1239.84193,       // Tích h*c tính theo (eV·nm)
    MAX_MATTER_BODIES: 30,      // Giới hạn vật thể tối đa trong sân chơi Matter.js
    MAGNET_STIFFNESS: 0.09,     // Độ cứng lò xo hồi phục chữ từ trường
    MAGNET_DAMPING: 0.85,       // Hệ số cản dao động chữ từ trường
    MAGNET_MAX_DEG: 34          // Góc xoay tiếp tuyến cực đại (độ)
  };

  var FALLBACK_CHIPS = [
    { id: 'chip-01', formula: 'F = ma', name: 'Định luật II Newton', scientist: 'Isaac Newton', year: '1687', shape: 'rect', w: 148, h: 54, color: '#E63B2E', textColor: '#FFFFFF' },
    { id: 'chip-02', formula: 's = ½gt²', name: 'Rơi tự do Pisa', scientist: 'Galileo Galilei', year: '1589', shape: 'circle', w: 94, h: 94, color: '#141413', textColor: '#FFFFFF' },
    { id: 'chip-03', formula: 'E = hf', name: 'Lượng tử năng lượng', scientist: 'Max Planck', year: '1900', shape: 'hexagon', w: 118, h: 96, color: '#E0DDBF', textColor: '#000000' },
    { id: 'chip-04', formula: 'E = mc²', name: 'Tương đối hẹp', scientist: 'Albert Einstein', year: '1905', shape: 'rect', w: 142, h: 54, color: '#FFFFFF', textColor: '#000000' },
    { id: 'chip-05', formula: 'e_c = -dΦ/dt', name: 'Cảm ứng điện từ', scientist: 'Michael Faraday', year: '1831', shape: 'rect', w: 162, h: 54, color: '#E63B2E', textColor: '#FFFFFF' },
    { id: 'chip-06', formula: '∇×E = -∂B/∂t', name: 'Hệ phương trình trường', scientist: 'J. C. Maxwell', year: '1865', shape: 'rect', w: 168, h: 54, color: '#000000', textColor: '#FFFFFF' },
    { id: 'chip-07', formula: 'F_hd = Gm₁m₂/r²', name: 'Vạn vật hấp dẫn', scientist: 'Isaac Newton', year: '1687', shape: 'rect', w: 178, h: 54, color: '#FFFFFF', textColor: '#000000' }
  ];

  function getPhysicsData() {
    return window.PHYSICS_DATA || {};
  }

  function getMatterChips() {
    var data = getPhysicsData();
    if (data && Array.isArray(data.matterChips) && data.matterChips.length > 0) {
      return data.matterChips;
    }
    return FALLBACK_CHIPS;
  }

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  /* ==========================================================================
   * TRẠNG THÁI TOÀN CỤC CỦA ENGINE (ENGINE STATE)
   * ========================================================================== */
  var engineState = {
    initialized: false,
    scrollVelocity: 0,
    smoothedScrollVelocity: 0,
    antiGravityActive: false,
    posterDropped: false,
    activeBodiesCount: 0,
    clockTimeStr: 'ICT // 00:00:00',
    pisaState: 'idle',
    faradayRPM: 180,
    faradayB: 0.8,
    faradayEMF: 0.365,
    planckTemp: 5800,
    selfCheckScore: 0,
    quizScore: 0
  };

  /* ==========================================================================
   * 1. ĐỒNG HỒ THỜI GIAN THỰC & QUỸ ĐẠO HÀNH TINH (#orbital-clock-one, #faraday-dial)
   * ========================================================================== */
  var ClockController = (function () {
    var navReadoutEl = null;
    var posterSecEl = null;
    var hourBallEl = null;
    var minBallEl = null;
    var secBallEl = null;
    var dialBall1El = null;
    var dialBall2El = null;
    var dialBall3El = null;

    var dialAngles = [0.4, 2.35, 4.4];
    var lastFrameTime = performance.now();
    var lastSecondFormatted = -1;
    var timeFormatter = null;

    function init() {
      navReadoutEl = document.getElementById('nav-clock-readout');
      posterSecEl = document.getElementById('poster-live-sec');

      var orbitalSvg = document.getElementById('orbital-clock-one');
      if (orbitalSvg) {
        hourBallEl = orbitalSvg.querySelector('.orbital-ball--hour');
        minBallEl = orbitalSvg.querySelector('.orbital-ball--min');
        secBallEl = orbitalSvg.querySelector('.orbital-ball--sec');
      }

      var faradayDialSvg = document.getElementById('faraday-dial');
      if (faradayDialSvg) {
        dialBall1El = faradayDialSvg.querySelector('.dial-ball--1');
        dialBall2El = faradayDialSvg.querySelector('.dial-ball--2');
        dialBall3El = faradayDialSvg.querySelector('.dial-ball--3');
      }

      var tz = (getPhysicsData().meta && getPhysicsData().meta.timezone) || 'Asia/Ho_Chi_Minh';
      try {
        timeFormatter = new Intl.DateTimeFormat('en-GB', {
          timeZone: tz,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        });
      } catch (e) {
        timeFormatter = null;
      }

      update(performance.now());
    }

    function getICTParts(nowDate) {
      var ms = nowDate.getMilliseconds();
      if (timeFormatter && timeFormatter.formatToParts) {
        var parts = timeFormatter.formatToParts(nowDate);
        var h = 0, m = 0, s = 0;
        for (var i = 0; i < parts.length; i++) {
          if (parts[i].type === 'hour') h = parseInt(parts[i].value, 10) || 0;
          else if (parts[i].type === 'minute') m = parseInt(parts[i].value, 10) || 0;
          else if (parts[i].type === 'second') s = parseInt(parts[i].value, 10) || 0;
        }
        return { h: h % 24, m: m, s: s, ms: ms };
      }
      var utcMs = nowDate.getTime() + nowDate.getTimezoneOffset() * 60000;
      var ictDate = new Date(utcMs + 7 * 3600000);
      return {
        h: ictDate.getHours(),
        m: ictDate.getMinutes(),
        s: ictDate.getSeconds(),
        ms: ictDate.getMilliseconds()
      };
    }

    function pad2(n) {
      return n < 10 ? '0' + n : '' + n;
    }

    function update(nowPerf) {
      var dt = Math.min(0.1, Math.max(0.001, (nowPerf - lastFrameTime) / 1000));
      lastFrameTime = nowPerf;

      var nowDate = new Date();
      var t = getICTParts(nowDate);

      if (t.s !== lastSecondFormatted) {
        lastSecondFormatted = t.s;
        var str = 'ICT // ' + pad2(t.h) + ':' + pad2(t.m) + ':' + pad2(t.s);
        engineState.clockTimeStr = str;
        if (navReadoutEl) {
          navReadoutEl.textContent = str;
        }
        if (posterSecEl) {
          posterSecEl.textContent = 'GIÂY THỰC: ' + pad2(t.s) + 's';
        }
      }

      if (hourBallEl || minBallEl || secBallEl) {
        var exactSec = t.s + t.ms / 1000;
        var exactMin = t.m + exactSec / 60;
        var exactHour = (t.h % 12) + exactMin / 60;

        var angleSec = (exactSec / 60) * Math.PI * 2 - Math.PI / 2;
        var angleMin = (exactMin / 60) * Math.PI * 2 - Math.PI / 2;
        var angleHour = (exactHour / 12) * Math.PI * 2 - Math.PI / 2;

        var rHour = 22.0;
        var rMin = 22.0;
        var rSec = 32.5;

        var diffHM = Math.atan2(Math.sin(angleHour - angleMin), Math.cos(angleHour - angleMin));
        var absDiff = Math.abs(diffHM);
        var collisionThreshold = 0.45;
        if (absDiff < collisionThreshold) {
          var pushFactor = Math.cos((absDiff / collisionThreshold) * (Math.PI / 2));
          rHour = 22.0 - 3.2 * pushFactor;
          rMin = 22.0 + 3.2 * pushFactor;
        }

        if (hourBallEl) {
          hourBallEl.setAttribute('cx', (34 + rHour * Math.cos(angleHour)).toFixed(2));
          hourBallEl.setAttribute('cy', (34 + rHour * Math.sin(angleHour)).toFixed(2));
        }
        if (minBallEl) {
          minBallEl.setAttribute('cx', (34 + rMin * Math.cos(angleMin)).toFixed(2));
          minBallEl.setAttribute('cy', (34 + rMin * Math.sin(angleMin)).toFixed(2));
        }
        if (secBallEl) {
          secBallEl.setAttribute('cx', (34 + rSec * Math.cos(angleSec)).toFixed(2));
          secBallEl.setAttribute('cy', (34 + rSec * Math.sin(angleSec)).toFixed(2));
        }
      }

      if (dialBall1El || dialBall2El || dialBall3El) {
        var scrollBoost = 1 + Math.min(6.5, Math.abs(engineState.smoothedScrollVelocity) * 0.14);
        var rpmBoost = 0.45 + (engineState.faradayRPM / 180) * 0.65;
        var speedMult = scrollBoost * rpmBoost;

        dialAngles[0] = (dialAngles[0] + dt * 0.65 * speedMult) % (Math.PI * 2);
        dialAngles[1] = (dialAngles[1] - dt * 0.92 * speedMult) % (Math.PI * 2);
        dialAngles[2] = (dialAngles[2] + dt * 1.38 * speedMult) % (Math.PI * 2);

        if (dialBall1El) {
          dialBall1El.setAttribute('cx', (250 + 236 * Math.cos(dialAngles[0])).toFixed(2));
          dialBall1El.setAttribute('cy', (250 + 236 * Math.sin(dialAngles[0])).toFixed(2));
        }
        if (dialBall2El) {
          dialBall2El.setAttribute('cx', (250 + 188 * Math.cos(dialAngles[1])).toFixed(2));
          dialBall2El.setAttribute('cy', (250 + 188 * Math.sin(dialAngles[1])).toFixed(2));
        }
        if (dialBall3El) {
          dialBall3El.setAttribute('cx', (250 + 136 * Math.cos(dialAngles[2])).toFixed(2));
          dialBall3El.setAttribute('cy', (250 + 136 * Math.sin(dialAngles[2])).toFixed(2));
        }
      }
    }

    return {
      init: init,
      update: update
    };
  })();

  /* ==========================================================================
   * 2. TRẠM THỰC HÀNH 1: THÁP NGHIÊNG PISA h = 56m (#lab-pisa)
   * ========================================================================== */
  var PisaLab = (function () {
    var containerEl, badgeEl, canvasEl, ctx;
    var maReadEl, taReadEl, mbReadEl, tbReadEl, dtReadEl;
    var hypSelectEl, envSelectEl, massAInputEl, maLabelEl, massBInputEl, mbLabelEl;
    var dropBtnEl, resetBtnEl, feedbackEl;

    var state = {
      running: false,
      completed: false,
      env: 'vacuum',
      massA: 2,
      massB: 25,
      yA: 0,
      yB: 0,
      tA: 0,
      tB: 0,
      finalTA: 3.38,
      finalTB: 3.38,
      elapsed: 0,
      lastTick: 0
    };

    function computeFallDuration(mass, env) {
      var h = CONSTANTS.PISA_HEIGHT; // 56m
      var g = CONSTANTS.G_EARTH;     // 9.81 m/s^2
      if (env === 'vacuum') {
        return Math.sqrt((2 * h) / g); // 3.379 s
      }
      var dragCoeff = 0.0046 / Math.pow(Math.max(0.5, mass), 0.38);
      var vt = Math.sqrt(g / dragCoeff);
      var ratio = (g * h) / (vt * vt);
      var coshVal = Math.exp(ratio);
      var acoshVal = Math.log(coshVal + Math.sqrt(Math.max(0, coshVal * coshVal - 1)));
      return (vt / g) * acoshVal;
    }

    function computePositionAtTime(t, mass, env, totalT) {
      if (t >= totalT) return CONSTANTS.PISA_HEIGHT;
      if (env === 'vacuum') {
        return 0.5 * CONSTANTS.G_EARTH * t * t;
      }
      var frac = t / totalT;
      return CONSTANTS.PISA_HEIGHT * Math.pow(frac, 1.96);
    }

    function setBadge(text, statusType) {
      if (!badgeEl) return;
      badgeEl.textContent = text;
      badgeEl.classList.remove('is-idle', 'is-empty', 'is-wrong', 'is-correct', 'is-running');
      if (statusType) badgeEl.classList.add('is-' + statusType);
    }

    function setFeedback(html, statusType) {
      if (!feedbackEl) return;
      feedbackEl.innerHTML = html;
      feedbackEl.classList.remove('is-empty', 'is-wrong', 'is-correct', 'is-idle');
      feedbackEl.classList.add('is-visible');
      if (statusType) feedbackEl.classList.add('is-' + statusType);
    }

    function updateReadouts(liveTA, liveTB, showFinal) {
      if (maLabelEl) maLabelEl.textContent = state.massA + ' kg';
      if (mbLabelEl) mbLabelEl.textContent = state.massB + ' kg';
      if (maReadEl) maReadEl.textContent = state.massA + ' kg';
      if (mbReadEl) mbReadEl.textContent = state.massB + ' kg';

      if (showFinal || state.running || state.completed) {
        var taVal = state.completed ? state.finalTA : liveTA;
        var tbVal = state.completed ? state.finalTB : liveTB;
        var dtVal = Math.abs(taVal - tbVal);
        if (taReadEl) taReadEl.textContent = taVal.toFixed(2) + ' s';
        if (tbReadEl) tbReadEl.textContent = tbVal.toFixed(2) + ' s';
        if (dtReadEl) dtReadEl.textContent = dtVal.toFixed(3) + ' s';
      } else {
        var previewTA = computeFallDuration(state.massA, state.env);
        var previewTB = computeFallDuration(state.massB, state.env);
        var previewDT = Math.abs(previewTA - previewTB);
        if (taReadEl) taReadEl.textContent = previewTA.toFixed(2) + ' s';
        if (tbReadEl) tbReadEl.textContent = previewTB.toFixed(2) + ' s';
        if (dtReadEl) dtReadEl.textContent = previewDT.toFixed(3) + ' s';
      }
    }

    function evaluateHypothesisAfterDrop() {
      var hyp = hypSelectEl ? hypSelectEl.value : '';
      var env = state.env;
      var dt = Math.abs(state.finalTA - state.finalTB);
      var envName = env === 'vacuum' ? 'Chân không lí tưởng' : 'Không khí thực tế (có lực cản)';
      var heavy = Math.max(state.massA, state.massB);
      var light = Math.min(state.massA, state.massB);

      if (!hyp) {
        setBadge('THIẾU GIẢ THUYẾT', 'empty');
        setFeedback(
          '<strong>[TRẠNG THÁI RỖNG — CHƯA CHỌN GIẢ THUYẾT]:</strong> Hãy chọn một giả thuyết dự đoán trước khi thả hai quả cầu để đối chiếu kết quả thực nghiệm.',
          'empty'
        );
        return;
      }

      if (hyp === 'aristotle') {
        setBadge('SAI GIẢ THUYẾT — XEM GỢI Ý', 'wrong');
        setFeedback(
          '<strong>[PHẢN BÁC QUAN ĐIỂM ARISTOTLE]:</strong> Aristotle suy luận rằng vật nặng (' +
            heavy + ' kg) phải rơi nhanh gấp ' + (heavy / Math.max(1, light)).toFixed(1) +
            ' lần vật nhẹ (' + light + ' kg). Thực nghiệm tại h = 56 m (' + envName + ') cho thấy: ' +
            '<strong>t<sub>A</sub> = ' + state.finalTA.toFixed(2) + ' s</strong>, <strong>t<sub>B</sub> = ' +
            state.finalTB.toFixed(2) + ' s</strong> (Δt = ' + dt.toFixed(3) + ' s). ' +
            '<em>Gợi ý:</em> Hãy chọn giả thuyết của Galileo phù hợp với môi trường thí nghiệm hiện tại.',
          'wrong'
        );
        return;
      }

      if (hyp === 'galileo_vac') {
        if (env === 'vacuum') {
          setBadge('KIỂM CHỨNG ĐÚNG', 'correct');
          setFeedback(
            '<strong>[CHÍNH XÁC — ĐỊNH LUẬT RƠI TỰ DO GALILEO]:</strong> Khi loại bỏ sức cản không khí, mọi vật không phân biệt khối lượng (' +
              state.massA + ' kg hay ' + state.massB + ' kg) đều rơi với cùng gia tốc trọng trường <strong>g = 9,81 m/s²</strong>. ' +
              'Thời gian rơi từ độ cao h = 56 m là <strong>t = √(2h/g) ≈ 3,38 s</strong> (Δt = 0,000 s).',
            'correct'
          );
        } else {
          setBadge('CẦN LƯU Ý MÔI TRƯỜNG', 'wrong');
          setFeedback(
            '<strong>[GỢI Ý ĐIỀU CHỈNH]:</strong> Bạn chọn giả thuyết <em>"Trong chân không rơi bằng nhau tuyệt đối"</em> nhưng buồng thí nghiệm đang đặt ở chế độ <strong>Không khí thực tế</strong> (xuất hiện độ lệch Δt = ' +
              dt.toFixed(3) + ' s do lực cản khí động). Hãy chuyển môi trường sang <strong>Chân không</strong> hoặc đổi sang giả thuyết Galileo trong không khí.',
            'wrong'
          );
        }
        return;
      }

      if (hyp === 'galileo_air') {
        if (env === 'air') {
          setBadge('KIỂM CHỨNG ĐÚNG', 'correct');
          setFeedback(
            '<strong>[CHÍNH XÁC — PHÂN TÍCH LỰC CẢN KHÍ ĐỘNG]:</strong> Galileo chứng minh trong không khí, hai quả cầu chạm đất gần như cùng lúc (t<sub>A</sub> = ' +
              state.finalTA.toFixed(2) + ' s, t<sub>B</sub> = ' + state.finalTB.toFixed(2) +
              ' s); độ chênh lệch rất nhỏ <strong>Δt = ' + dt.toFixed(3) + ' s</strong> hoàn toàn do lực cản không khí chứ không phải do trọng lượng tỉ lệ thuận tốc độ rơi như Aristotle lầm tưởng.',
            'correct'
          );
        } else {
          setBadge('CẦN LƯU Ý MÔI TRƯỜNG', 'wrong');
          setFeedback(
            '<strong>[GỢI Ý ĐIỀU CHỈNH]:</strong> Bạn chọn giả thuyết về lực cản không khí nhưng buồng thí nghiệm đang ở chế độ <strong>Chân không</strong> (Δt = 0,000 s). Hãy chuyển môi trường sang <strong>Không khí thực tế</strong> để quan sát độ lệch Δt.',
            'wrong'
          );
        }
      }
    }

    function drawCanvas() {
      if (!ctx || !canvasEl) return;
      var W = canvasEl.width;
      var H = canvasEl.height;
      ctx.clearRect(0, 0, W, H);

      ctx.fillStyle = '#EAE4D7';
      ctx.fillRect(0, 0, W, H);

      var topY = 34;
      var bottomY = H - 30;
      var fallSpanPx = bottomY - topY;

      ctx.strokeStyle = 'rgba(20, 20, 19, 0.14)';
      ctx.lineWidth = 1;
      ctx.font = '600 10px "Be Vietnam Pro", sans-serif';
      ctx.fillStyle = '#5A5852';

      var marks = [56, 42, 28, 14, 0];
      for (var i = 0; i < marks.length; i++) {
        var mVal = marks[i];
        var ratio = (56 - mVal) / 56;
        var yPos = Math.round(topY + ratio * fallSpanPx) + 0.5;

        ctx.beginPath();
        ctx.moveTo(42, yPos);
        ctx.lineTo(W - 18, yPos);
        ctx.stroke();

        ctx.fillText(mVal + 'm', 10, yPos + 3);
      }

      // Mặt cắt Tháp nghiêng Pisa
      ctx.save();
      ctx.strokeStyle = 'rgba(20, 20, 19, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(58, bottomY);
      ctx.lineTo(72, topY);
      ctx.lineTo(106, topY);
      ctx.lineTo(92, bottomY);
      ctx.stroke();
      for (var tFloor = 1; tFloor <= 6; tFloor++) {
        var fy = topY + (fallSpanPx * tFloor) / 7;
        var offsetX = (1 - tFloor / 7) * 12;
        ctx.beginPath();
        ctx.moveTo(58 + offsetX, fy);
        ctx.lineTo(94 + offsetX, fy);
        ctx.stroke();
      }
      ctx.restore();

      if (state.env === 'air') {
        ctx.strokeStyle = 'rgba(31, 78, 121, 0.24)';
        ctx.lineWidth = 1;
        for (var a = 0; a < 10; a++) {
          var ax = 128 + ((a * 19) % 160);
          var ay = topY + ((a * 31) % Math.floor(fallSpanPx - 14));
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(ax, ay + 9);
          ctx.stroke();
        }
      }

      var xA = 166;
      var xB = 248;
      var pyA = topY + (state.yA / CONSTANTS.PISA_HEIGHT) * fallSpanPx;
      var pyB = topY + (state.yB / CONSTANTS.PISA_HEIGHT) * fallSpanPx;
      var rA = clamp(7 + Math.cbrt(state.massA) * 3.0, 9, 18);
      var rB = clamp(7 + Math.cbrt(state.massB) * 3.0, 9, 18);

      ctx.save();
      ctx.setLineDash([3, 3]);
      ctx.strokeStyle = 'rgba(20, 20, 19, 0.28)';
      ctx.beginPath();
      ctx.moveTo(xA, topY);
      ctx.lineTo(xA, bottomY);
      ctx.moveTo(xB, topY);
      ctx.lineTo(xB, bottomY);
      ctx.stroke();
      ctx.restore();

      if (state.running || state.completed) {
        ctx.strokeStyle = '#E63B2E';
        ctx.lineWidth = 1.5;
        var vLenA = Math.min(28, (state.yA / 56) * 26 + 6);
        var vLenB = Math.min(28, (state.yB / 56) * 26 + 6);
        if (state.yA < 56) {
          ctx.beginPath();
          ctx.moveTo(xA, pyA + rA);
          ctx.lineTo(xA, pyA + rA + vLenA);
          ctx.stroke();
        }
        if (state.yB < 56) {
          ctx.beginPath();
          ctx.moveTo(xB, pyB + rB);
          ctx.lineTo(xB, pyB + rB + vLenB);
          ctx.stroke();
        }
      }

      ctx.fillStyle = '#E63B2E';
      ctx.beginPath();
      ctx.arc(xA, pyA, rA, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 10px "Be Vietnam Pro", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('A', xA, pyA + 3.5);

      ctx.fillStyle = '#141413';
      ctx.beginPath();
      ctx.arc(xB, pyB, rB, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText('B', xB, pyB + 3.5);

      ctx.fillStyle = '#141413';
      ctx.font = '600 10px "Be Vietnam Pro", sans-serif';
      ctx.fillText('mA=' + state.massA + 'kg', xA, bottomY + 14);
      ctx.fillText('mB=' + state.massB + 'kg', xB, bottomY + 14);

      ctx.textAlign = 'right';
      ctx.fillStyle = '#141413';
      ctx.font = '700 10px "Be Vietnam Pro", sans-serif';
      var envLabel = state.env === 'vacuum' ? 'CHÂN KHÔNG (g = 9,81 m/s²)' : 'KHÔNG KHÍ (CÓ LỰC CẢN)';
      ctx.fillText(envLabel, W - 14, 18);
      ctx.textAlign = 'left';
    }

    function startDrop() {
      var hyp = hypSelectEl ? hypSelectEl.value : '';
      if (!hyp) {
        setBadge('THIẾU GIẢ THUYẾT', 'empty');
        setFeedback(
          '<strong>[TRẠNG THÁI RỖNG — YÊU CẦU ĐẶT GIẢ THUYẾT]:</strong> Theo quy trình phương pháp thực nghiệm Galileo, vui lòng chọn một <strong>Giả thuyết dự đoán</strong> ở ô bên trên trước khi nhấn <em>Thả hai quả cầu</em>.',
          'empty'
        );
        if (hypSelectEl) hypSelectEl.focus();
        return;
      }

      state.env = envSelectEl ? envSelectEl.value : 'vacuum';
      state.massA = massAInputEl ? parseFloat(massAInputEl.value) || 2 : 2;
      state.massB = massBInputEl ? parseFloat(massBInputEl.value) || 25 : 25;

      state.finalTA = computeFallDuration(state.massA, state.env);
      state.finalTB = computeFallDuration(state.massB, state.env);
      state.yA = 0;
      state.yB = 0;
      state.tA = 0;
      state.tB = 0;
      state.elapsed = 0;
      state.running = true;
      state.completed = false;
      state.lastTick = performance.now();
      engineState.pisaState = 'running';

      setBadge('ĐANG RƠI TỰ DO...', 'running');
      setFeedback('Đang ghi nhận tọa độ rơi y(t) và đồng hồ bấm giờ từ đỉnh tháp h = 56 m...', 'idle');
    }

    function resetLab() {
      state.running = false;
      state.completed = false;
      state.env = 'vacuum';
      state.massA = 2;
      state.massB = 25;
      state.yA = 0;
      state.yB = 0;
      state.tA = 0;
      state.tB = 0;
      state.finalTA = computeFallDuration(2, 'vacuum');
      state.finalTB = computeFallDuration(25, 'vacuum');
      engineState.pisaState = 'idle';

      if (hypSelectEl) hypSelectEl.value = '';
      if (envSelectEl) envSelectEl.value = 'vacuum';
      if (massAInputEl) massAInputEl.value = '2';
      if (massBInputEl) massBInputEl.value = '25';

      setBadge('SẴN SÀNG', 'idle');
      setFeedback(
        'Chọn giả thuyết (Aristotle hoặc Galileo), điều chỉnh khối lượng 2 quả cầu (2–50 kg) và nhấn <strong>Thả hai quả cầu &amp; Kiểm chứng</strong>.',
        'idle'
      );
      updateReadouts(0, 0, false);
      drawCanvas();
    }

    function update(nowPerf) {
      if (!state.running) return;
      var dt = Math.min(0.08, Math.max(0.001, (nowPerf - state.lastTick) / 1000));
      state.lastTick = nowPerf;

      state.elapsed += dt * 1.35;

      var maxT = Math.max(state.finalTA, state.finalTB);
      state.tA = Math.min(state.elapsed, state.finalTA);
      state.tB = Math.min(state.elapsed, state.finalTB);

      state.yA = computePositionAtTime(state.tA, state.massA, state.env, state.finalTA);
      state.yB = computePositionAtTime(state.tB, state.massB, state.env, state.finalTB);

      if (state.elapsed >= maxT) {
        state.running = false;
        state.completed = true;
        state.yA = CONSTANTS.PISA_HEIGHT;
        state.yB = CONSTANTS.PISA_HEIGHT;
        state.tA = state.finalTA;
        state.tB = state.finalTB;
        engineState.pisaState = 'completed';
        updateReadouts(state.finalTA, state.finalTB, true);
        evaluateHypothesisAfterDrop();
      } else {
        updateReadouts(state.tA, state.tB, false);
      }

      drawCanvas();
    }

    function init() {
      containerEl = document.getElementById('lab-pisa');
      if (!containerEl) return;

      badgeEl = document.getElementById('pisa-status-badge');
      canvasEl = document.getElementById('pisa-canvas');
      if (canvasEl && canvasEl.getContext) {
        ctx = canvasEl.getContext('2d');
      }

      maReadEl = document.getElementById('pisa-ma-read');
      taReadEl = document.getElementById('pisa-ta-read');
      mbReadEl = document.getElementById('pisa-mb-read');
      tbReadEl = document.getElementById('pisa-tb-read');
      dtReadEl = document.getElementById('pisa-dt-read');

      hypSelectEl = document.getElementById('pisa-hypothesis');
      envSelectEl = document.getElementById('pisa-env');
      massAInputEl = document.getElementById('pisa-mass-a');
      maLabelEl = document.getElementById('pisa-ma-label');
      massBInputEl = document.getElementById('pisa-mass-b');
      mbLabelEl = document.getElementById('pisa-mb-label');

      dropBtnEl = document.getElementById('pisa-drop-btn');
      resetBtnEl = document.getElementById('pisa-reset-btn');
      feedbackEl = document.getElementById('pisa-feedback');

      function onParamChange() {
        if (state.running) return;
        state.env = envSelectEl ? envSelectEl.value : 'vacuum';
        state.massA = massAInputEl ? parseFloat(massAInputEl.value) || 2 : 2;
        state.massB = massBInputEl ? parseFloat(massBInputEl.value) || 25 : 25;
        state.completed = false;
        state.yA = 0;
        state.yB = 0;
        state.finalTA = computeFallDuration(state.massA, state.env);
        state.finalTB = computeFallDuration(state.massB, state.env);
        updateReadouts(0, 0, false);
        drawCanvas();
      }

      if (envSelectEl) envSelectEl.addEventListener('change', onParamChange);
      if (massAInputEl) massAInputEl.addEventListener('input', onParamChange);
      if (massBInputEl) massBInputEl.addEventListener('input', onParamChange);
      if (dropBtnEl) dropBtnEl.addEventListener('click', startDrop);
      if (resetBtnEl) resetBtnEl.addEventListener('click', resetLab);

      onParamChange();
    }

    return {
      init: init,
      update: update
    };
  })();

  /* ==========================================================================
   * 3. TRẠM THỰC HÀNH 2: ĐĨA ĐỒNG FARADAY 1831 (#lab-faraday)
   * ========================================================================== */
  var FaradayLab = (function () {
    var containerEl, badgeEl, canvasEl, ctx, wheelVisualEl;
    var rpmValEl, bValEl, emfValEl;
    var hypSelectEl, rpmInputEl, bInputEl;
    var checkBtnEl, resetBtnEl, feedbackEl;

    var state = {
      rpm: 180,
      bField: 0.8,
      omega: 0,
      emfVolts: 0,
      wheelAngleDeg: 0,
      oscPhase: 0,
      lastTick: performance.now()
    };

    function computeEMF(rpm, b) {
      var omega = (2 * Math.PI * rpm) / 60;
      var r = CONSTANTS.FARADAY_RADIUS;
      var emf = 0.5 * b * omega * r * r;
      return { omega: omega, emf: emf };
    }

    function setBadge(text, statusType) {
      if (!badgeEl) return;
      badgeEl.textContent = text;
      badgeEl.classList.remove('is-idle', 'is-empty', 'is-wrong', 'is-correct');
      if (statusType) badgeEl.classList.add('is-' + statusType);
    }

    function setFeedback(html, statusType) {
      if (!feedbackEl) return;
      feedbackEl.innerHTML = html;
      feedbackEl.classList.remove('is-empty', 'is-wrong', 'is-correct', 'is-idle');
      feedbackEl.classList.add('is-visible');
      if (statusType) feedbackEl.classList.add('is-' + statusType);
    }

    function syncParameters() {
      state.rpm = rpmInputEl ? parseFloat(rpmInputEl.value) || 0 : 180;
      state.bField = bInputEl ? parseFloat(bInputEl.value) || 0 : 0.8;

      var res = computeEMF(state.rpm, state.bField);
      state.omega = res.omega;
      state.emfVolts = res.emf;

      engineState.faradayRPM = state.rpm;
      engineState.faradayB = state.bField;
      engineState.faradayEMF = state.emfVolts;

      if (rpmValEl) rpmValEl.textContent = Math.round(state.rpm) + ' RPM';
      if (bValEl) bValEl.textContent = state.bField.toFixed(2) + ' T';
      if (emfValEl) {
        emfValEl.textContent = state.emfVolts.toFixed(3) + ' V (' + (state.emfVolts * 1000).toFixed(1) + ' mV)';
      }
    }

    function checkHypothesis() {
      syncParameters();
      var hyp = hypSelectEl ? hypSelectEl.value : '';

      if (!hyp) {
        setBadge('THIẾU GIẢ THUYẾT', 'empty');
        setFeedback(
          '<strong>[TRẠNG THÁI RỖNG — CHƯA CHỌN GIẢ THUYẾT]:</strong> Vui lòng chọn một giả thuyết về điều kiện xuất hiện dòng điện cảm ứng Faraday (1831) trước khi kiểm chứng.',
          'empty'
        );
        if (hypSelectEl) hypSelectEl.focus();
        return;
      }

      if (hyp === 'static') {
        setBadge('SAI GIẢ THUYẾT — XEM GỢI Ý', 'wrong');
        setFeedback(
          '<strong>[CHƯA ĐÚNG — TỪ THÔNG TĨNH KHÔNG SINH DÒNG ĐIỆN]:</strong> Nếu đĩa đồng đứng yên (RPM = 0), không có sự cắt đường sức từ nên <strong>E<sub>c</sub> = 0,000 V</strong>. Hãy thử kéo RPM về 0 để kiểm chứng rồi chọn lại.',
          'wrong'
        );
        return;
      }

      if (hyp === 'no_b') {
        setBadge('SAI GIẢ THUYẾT — XEM GỢI Ý', 'wrong');
        setFeedback(
          '<strong>[CHƯA ĐÚNG — THIẾU TỪ TRƯỜNG B]:</strong> Khi B = 0,00 T, không có lực Lorentz tách điện tích dọc bán kính đĩa nên <strong>E<sub>c</sub> = 0,000 V</strong>. Hãy chọn giả thuyết đĩa quay cắt đường sức từ.',
          'wrong'
        );
        return;
      }

      if (hyp === 'flux_cut') {
        if (state.rpm <= 0 || state.bField <= 0) {
          setBadge('CẦN KÍCH HOẠT THÔNG SỐ', 'wrong');
          setFeedback(
            '<strong>[GIẢ THUYẾT ĐÚNG NHƯNG THÔNG SỐ ĐANG BẰNG 0]:</strong> Hãy kéo cả tốc độ quay RPM và cảm ứng từ B lớn hơn 0 rồi bấm kiểm chứng lại để quan sát suất điện động cảm ứng!',
            'wrong'
          );
          return;
        }

        setBadge('KIỂM CHỨNG ĐÚNG', 'correct');
        setFeedback(
          '<strong>[CHÍNH XÁC — ĐỊNH LUẬT CẢM ỨNG ĐIỆN TỪ FARADAY 1831]:</strong> Khi đĩa đồng R = 0,22 m quay ' +
            Math.round(state.rpm) + ' RPM (ω = ' + state.omega.toFixed(2) + ' rad/s) trong từ trường B = ' +
            state.bField.toFixed(2) + ' T, suất điện động cảm ứng thu được là <strong>E<sub>c</sub> = ½BωR² = ' +
            state.emfVolts.toFixed(3) + ' V</strong>.',
          'correct'
        );
      }
    }

    function resetLab() {
      if (hypSelectEl) hypSelectEl.value = '';
      if (rpmInputEl) rpmInputEl.value = '180';
      if (bInputEl) bInputEl.value = '0.8';
      syncParameters();

      setBadge('CHỜ KIỂM CHỨNG', 'idle');
      setFeedback(
        'Hãy chọn giả thuyết và điều chỉnh tốc độ quay RPM / từ trường B, sau đó bấm [Kiểm chứng Định luật Faraday].',
        'idle'
      );
    }

    function drawCanvas(dt) {
      if (!ctx || !canvasEl) return;
      var W = canvasEl.width;
      var H = canvasEl.height;
      ctx.clearRect(0, 0, W, H);

      ctx.fillStyle = '#141413';
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = 'rgba(243, 239, 230, 0.1)';
      ctx.lineWidth = 1;
      for (var x = 0; x <= W; x += 38) {
        ctx.beginPath();
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, H);
        ctx.stroke();
      }
      for (var y = 0; y <= H; y += 30) {
        ctx.beginPath();
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(W, y + 0.5);
        ctx.stroke();
      }

      var midY = Math.round(H * 0.58) + 0.5;
      ctx.strokeStyle = 'rgba(243, 239, 230, 0.28)';
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(W, midY);
      ctx.stroke();

      var maxEmf = 0.5 * 1.5 * ((2 * Math.PI * 600) / 60) * 0.22 * 0.22;
      var normAmp = clamp(state.emfVolts / maxEmf, 0, 1);
      var signalAmpPx = normAmp * (H * 0.36);

      state.oscPhase += dt * (1.2 + (state.rpm / 60) * 3.2);

      ctx.strokeStyle = '#E63B2E';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (var px = 0; px <= W; px += 3) {
        var k = px / 34;
        var ripple = Math.sin(k - state.oscPhase) * 0.28 + Math.cos(k * 2.1 - state.oscPhase * 1.4) * 0.1;
        var py = midY - signalAmpPx * (0.76 + ripple);
        if (px === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      ctx.fillStyle = '#F3EFE6';
      ctx.font = '700 10px "Be Vietnam Pro", sans-serif';
      ctx.fillText('FARADAY DYNAMO // R = 0,22 m', 10, 16);
      ctx.fillStyle = '#E63B2E';
      ctx.fillText('Ec = ' + state.emfVolts.toFixed(3) + ' V (' + (state.emfVolts * 1000).toFixed(1) + ' mV)', 10, H - 10);

      ctx.textAlign = 'right';
      ctx.fillStyle = 'rgba(243, 239, 230, 0.78)';
      ctx.fillText('ω = ' + state.omega.toFixed(1) + ' rad/s | B = ' + state.bField.toFixed(2) + ' T', W - 10, 16);
      ctx.textAlign = 'left';
    }

    function update(nowPerf) {
      var dt = Math.min(0.08, Math.max(0.001, (nowPerf - state.lastTick) / 1000));
      state.lastTick = nowPerf;

      if (state.rpm > 0) {
        var degPerSec = (state.rpm / 60) * 360;
        state.wheelAngleDeg = (state.wheelAngleDeg + degPerSec * dt) % 360;
        if (wheelVisualEl) {
          wheelVisualEl.style.transform = 'rotate(' + state.wheelAngleDeg.toFixed(2) + 'deg)';
        }
      }

      drawCanvas(dt);
    }

    function init() {
      containerEl = document.getElementById('lab-faraday');
      if (!containerEl) return;

      badgeEl = document.getElementById('faraday-status-badge');
      canvasEl = document.getElementById('faraday-canvas');
      if (canvasEl && canvasEl.getContext) {
        ctx = canvasEl.getContext('2d');
      }
      wheelVisualEl = document.getElementById('faraday-wheel-visual');

      rpmValEl = document.getElementById('faraday-rpm-val');
      bValEl = document.getElementById('faraday-b-val');
      emfValEl = document.getElementById('faraday-emf-val');

      hypSelectEl = document.getElementById('faraday-hypothesis');
      rpmInputEl = document.getElementById('faraday-rpm');
      bInputEl = document.getElementById('faraday-b');

      checkBtnEl = document.getElementById('faraday-check-btn');
      resetBtnEl = document.getElementById('faraday-reset-btn');
      feedbackEl = document.getElementById('faraday-feedback');

      if (rpmInputEl) rpmInputEl.addEventListener('input', syncParameters);
      if (bInputEl) bInputEl.addEventListener('input', syncParameters);
      if (checkBtnEl) checkBtnEl.addEventListener('click', checkHypothesis);
      if (resetBtnEl) resetBtnEl.addEventListener('click', resetLab);

      syncParameters();
      drawCanvas(0.016);
    }

    return {
      init: init,
      update: update
    };
  })();

  /* ==========================================================================
   * 4. TRẠM THỰC HÀNH 3: BỨC XẠ VẬT ĐEN MAX PLANCK 1900 (#lab-planck)
   * ========================================================================== */
  var PlanckLab = (function () {
    var containerEl, badgeEl, canvasEl, ctx;
    var tValEl, wienValEl, evValEl;
    var hypSelectEl, tempInputEl;
    var checkBtnEl, resetBtnEl, feedbackEl;

    var state = {
      tempK: 5800,
      lambdaMaxNm: 499.6,
      photonEv: 2.48
    };

    function planckSpectralIntensity(lambdaNm, tempK) {
      var lamUm = lambdaNm / 1000;
      var c2 = 14387.77;
      var exponent = c2 / (lamUm * tempK);
      if (exponent > 80) return 0;
      var denom = Math.pow(lamUm, 5) * (Math.exp(exponent) - 1);
      return denom > 0 ? 1 / denom : 0;
    }

    function rayleighJeansIntensity(lambdaNm, tempK, scaleFactor) {
      var lamUm = Math.max(0.12, lambdaNm / 1000);
      return scaleFactor * (tempK / 14387.77) / Math.pow(lamUm, 4);
    }

    function setBadge(text, statusType) {
      if (!badgeEl) return;
      badgeEl.textContent = text;
      badgeEl.classList.remove('is-idle', 'is-empty', 'is-wrong', 'is-correct');
      if (statusType) badgeEl.classList.add('is-' + statusType);
    }

    function setFeedback(html, statusType) {
      if (!feedbackEl) return;
      feedbackEl.innerHTML = html;
      feedbackEl.classList.remove('is-empty', 'is-wrong', 'is-correct', 'is-idle');
      feedbackEl.classList.add('is-visible');
      if (statusType) feedbackEl.classList.add('is-' + statusType);
    }

    function syncParameters() {
      state.tempK = tempInputEl ? parseFloat(tempInputEl.value) || 5800 : 5800;
      state.lambdaMaxNm = CONSTANTS.WIEN_B / state.tempK;
      state.photonEv = CONSTANTS.HC_EV_NM / state.lambdaMaxNm;

      engineState.planckTemp = state.tempK;

      if (tValEl) tValEl.textContent = Math.round(state.tempK) + ' K';
      if (wienValEl) wienValEl.textContent = Math.round(state.lambdaMaxNm) + ' nm';
      if (evValEl) evValEl.textContent = state.photonEv.toFixed(2) + ' eV';

      drawCanvas();
    }

    function checkHypothesis() {
      syncParameters();
      var hyp = hypSelectEl ? hypSelectEl.value : '';

      if (!hyp) {
        setBadge('THIẾU NHẬN ĐỊNH', 'empty');
        setFeedback(
          '<strong>[TRẠNG THÁI RỖNG — CHƯA CHỌN NHẬN ĐỊNH]:</strong> Vui lòng chọn một nhận định phân tích phổ bức xạ vật đen trước khi nhấn kiểm chứng.',
          'empty'
        );
        if (hypSelectEl) hypSelectEl.focus();
        return;
      }

      if (hyp === 'classical_ok') {
        setBadge('SAI NHẬN ĐỊNH — XEM GỢI Ý', 'wrong');
        setFeedback(
          '<strong>[BẾ TẮC CỦA VẬT LÍ CỔ ĐIỂN — TAI BIẾN CỰC TÍM]:</strong> Quan sát đường nét đứt trên đồ thị ở vùng tử ngoại (λ &lt; 400 nm): công thức Rayleigh–Jeans vọt lên vô cực — trái ngược hoàn toàn thực nghiệm! Hãy chọn nhận định về giả thuyết lượng tử của Max Planck.',
          'wrong'
        );
        return;
      }

      if (hyp === 'no_temp') {
        setBadge('SAI NHẬN ĐỊNH — XEM GỢI Ý', 'wrong');
        setFeedback(
          '<strong>[CHƯA ĐÚNG — ĐỊNH LUẬT WIEN]:</strong> Theo công thức <strong>λ<sub>max</sub> = b / T</strong>, khi tăng nhiệt độ T từ 3000 K lên 7000 K, đỉnh bức xạ dịch chuyển mạnh sang trái về phía bước sóng ngắn (từ ~966 nm xuống ~414 nm).',
          'wrong'
        );
        return;
      }

      if (hyp === 'quantum_fix') {
        setBadge('KIỂM CHỨNG ĐÚNG', 'correct');
        setFeedback(
          '<strong>[CHÍNH XÁC — THUYẾT LƯỢNG TỬ MAX PLANCK (1900)]:</strong> Giả thuyết năng lượng phát xạ gián đoạn <strong>ε = h·f</strong> giúp đường cong Planck giảm về 0 khi λ → 0, giải quyết triệt để khủng hoảng vùng tử ngoại. Tại T = ' +
            Math.round(state.tempK) + ' K, đỉnh phổ ở <strong>λ<sub>max</sub> = ' + Math.round(state.lambdaMaxNm) +
            ' nm</strong> (ε = ' + state.photonEv.toFixed(2) + ' eV).',
          'correct'
        );
      }
    }

    function resetLab() {
      if (hypSelectEl) hypSelectEl.value = '';
      if (tempInputEl) tempInputEl.value = '5800';
      syncParameters();

      setBadge('3000K–7000K', 'idle');
      setFeedback(
        'Kéo thanh trượt nhiệt độ T từ 3000 K đến 7000 K để quan sát dịch chuyển Wien (λ<sub>max</sub> = b/T) và đối chiếu hai đường cong trên đồ thị.',
        'idle'
      );
    }

    function drawCanvas() {
      if (!ctx || !canvasEl) return;
      var W = canvasEl.width;
      var H = canvasEl.height;
      ctx.clearRect(0, 0, W, H);

      ctx.fillStyle = '#EAE4D7';
      ctx.fillRect(0, 0, W, H);

      var padL = 38;
      var padR = 16;
      var padT = 24;
      var padB = 28;
      var plotW = W - padL - padR;
      var plotH = H - padT - padB;

      var minLam = 150;
      var maxLam = 2000;

      function lamToX(lam) {
        return padL + ((lam - minLam) / (maxLam - minLam)) * plotW;
      }

      var visStartX = lamToX(380);
      var visEndX = lamToX(750);
      var grad = ctx.createLinearGradient(visStartX, 0, visEndX, 0);
      grad.addColorStop(0.0, 'rgba(118, 68, 170, 0.22)');
      grad.addColorStop(0.25, 'rgba(31, 78, 121, 0.22)');
      grad.addColorStop(0.5, 'rgba(46, 107, 78, 0.22)');
      grad.addColorStop(0.75, 'rgba(212, 160, 23, 0.25)');
      grad.addColorStop(1.0, 'rgba(216, 59, 45, 0.25)');
      ctx.fillStyle = grad;
      ctx.fillRect(visStartX, padT, visEndX - visStartX, plotH);

      ctx.strokeStyle = 'rgba(20, 20, 19, 0.14)';
      ctx.lineWidth = 1;
      ctx.fillStyle = '#5A5852';
      ctx.font = '600 9px "Be Vietnam Pro", sans-serif';
      ctx.textAlign = 'center';

      var ticks = [200, 500, 1000, 1500, 2000];
      for (var i = 0; i < ticks.length; i++) {
        var tx = Math.round(lamToX(ticks[i])) + 0.5;
        ctx.beginPath();
        ctx.moveTo(tx, padT);
        ctx.lineTo(tx, padT + plotH);
        ctx.stroke();
        ctx.fillText(ticks[i] + 'nm', tx, H - 9);
      }

      var peakAtCurrentT = planckSpectralIntensity(state.lambdaMaxNm, state.tempK);
      var displayScale = Math.pow(state.tempK / 7000, 0.72) / Math.max(1e-9, peakAtCurrentT);

      ctx.save();
      ctx.beginPath();
      ctx.rect(padL, padT, plotW, plotH);
      ctx.clip();

      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = '#141413';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      var rjStarted = false;
      for (var lam1 = minLam; lam1 <= maxLam; lam1 += 12) {
        var rjVal = rayleighJeansIntensity(lam1, state.tempK, 1.0);
        var normRJ = rjVal * displayScale;
        var py1 = padT + plotH - normRJ * (plotH * 0.86);
        var px1 = lamToX(lam1);
        if (py1 < padT - 30) py1 = padT - 30;
        if (!rjStarted) {
          ctx.moveTo(px1, py1);
          rjStarted = true;
        } else {
          ctx.lineTo(px1, py1);
        }
      }
      ctx.stroke();

      ctx.setLineDash([]);
      ctx.strokeStyle = '#E63B2E';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (var lam2 = minLam; lam2 <= maxLam; lam2 += 8) {
        var pVal = planckSpectralIntensity(lam2, state.tempK);
        var normP = pVal * displayScale;
        var py2 = padT + plotH - normP * (plotH * 0.86);
        var px2 = lamToX(lam2);
        if (lam2 === minLam) ctx.moveTo(px2, py2);
        else ctx.lineTo(px2, py2);
      }
      ctx.stroke();

      var peakX = lamToX(state.lambdaMaxNm);
      var peakY = padT + plotH - peakAtCurrentT * displayScale * (plotH * 0.86);

      ctx.strokeStyle = 'rgba(230, 59, 46, 0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(peakX, peakY);
      ctx.lineTo(peakX, padT + plotH);
      ctx.stroke();

      ctx.fillStyle = '#E63B2E';
      ctx.beginPath();
      ctx.arc(peakX, peakY, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      ctx.strokeStyle = '#141413';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(padL, padT, plotW, plotH);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#141413';
      ctx.font = '700 9.5px "Be Vietnam Pro", sans-serif';
      ctx.fillText('--- CỔ ĐIỂN (TAI BIẾN CỰC TÍM)', padL + 8, padT + 13);
      ctx.fillStyle = '#E63B2E';
      ctx.fillText('─── LƯỢNG TỬ PLANCK (ε = hf)', padL + 196, padT + 13);

      var tagX = clamp(peakX + 7, padL + 6, W - 122);
      var tagY = clamp(peakY - 6, padT + 26, padT + plotH - 12);
      ctx.fillStyle = '#141413';
      ctx.font = '700 9.5px "Be Vietnam Pro", sans-serif';
      ctx.fillText('λmax = ' + Math.round(state.lambdaMaxNm) + ' nm', tagX, tagY);
    }

    function init() {
      containerEl = document.getElementById('lab-planck');
      if (!containerEl) return;

      badgeEl = document.getElementById('planck-status-badge');
      canvasEl = document.getElementById('planck-canvas');
      if (canvasEl && canvasEl.getContext) {
        ctx = canvasEl.getContext('2d');
      }

      tValEl = document.getElementById('planck-t-val');
      wienValEl = document.getElementById('planck-wien-val');
      evValEl = document.getElementById('planck-ev-val');

      hypSelectEl = document.getElementById('planck-hypothesis');
      tempInputEl = document.getElementById('planck-temp');

      checkBtnEl = document.getElementById('planck-check-btn');
      resetBtnEl = document.getElementById('planck-reset-btn');
      feedbackEl = document.getElementById('planck-feedback');

      if (tempInputEl) tempInputEl.addEventListener('input', syncParameters);
      if (checkBtnEl) checkBtnEl.addEventListener('click', checkHypothesis);
      if (resetBtnEl) resetBtnEl.addEventListener('click', resetLab);

      syncParameters();
    }

    return {
      init: init
    };
  })();

  /* ==========================================================================
   * 5. LƯỚI KHÔNG-THỜI GIAN EINSTEIN 1915 (#spacetime-canvas) & TỪ TRƯỜNG CHỮ
   * ========================================================================== */
  var SpacetimeAndMagnet = (function () {
    var stCanvas = null;
    var stCtx = null;
    var stMouse = { x: 270, y: 130, targetX: 270, targetY: 130, active: false, phase: 0 };
    var photon = { x: 0, y: 65 };

    var glyphs = [];
    var magnetPointer = { x: -9999, y: -9999, radius: 110, active: false };
    var glyphBoundsDirty = true;

    function initSpacetimeCanvas() {
      stCanvas = document.getElementById('spacetime-canvas');
      if (!stCanvas || !stCanvas.getContext) return;
      stCtx = stCanvas.getContext('2d');

      function onMove(clientX, clientY) {
        var rect = stCanvas.getBoundingClientRect();
        if (rect.width <= 0 || rect.height <= 0) return;
        stMouse.targetX = ((clientX - rect.left) / rect.width) * stCanvas.width;
        stMouse.targetY = ((clientY - rect.top) / rect.height) * stCanvas.height;
        stMouse.active = true;
      }

      stCanvas.addEventListener('mousemove', function (e) {
        onMove(e.clientX, e.clientY);
      });
      stCanvas.addEventListener('mouseleave', function () {
        stMouse.active = false;
      });
      stCanvas.addEventListener('touchmove', function (e) {
        if (e.touches && e.touches.length > 0) {
          onMove(e.touches[0].clientX, e.touches[0].clientY);
        }
      }, { passive: true });
    }

    function warpPoint(px, py, wellX, wellY) {
      var dx = px - wellX;
      var dy = py - wellY;
      var distSq = dx * dx + dy * dy;
      var softening = 1400;
      var strength = 38;
      var pull = strength / Math.sqrt(distSq + softening);
      var factor = clamp(pull, 0, 0.62);
      return {
        x: px - dx * factor,
        y: py - dy * factor
      };
    }

    function updateSpacetime(dt) {
      if (!stCtx || !stCanvas) return;
      var W = stCanvas.width;
      var H = stCanvas.height;

      stMouse.phase += dt * 1.15;
      if (!stMouse.active) {
        stMouse.targetX = W * 0.5 + Math.cos(stMouse.phase) * 95;
        stMouse.targetY = H * 0.52 + Math.sin(stMouse.phase * 1.3) * 38;
      }
      stMouse.x += (stMouse.targetX - stMouse.x) * 0.12;
      stMouse.y += (stMouse.targetY - stMouse.y) * 0.12;

      stCtx.clearRect(0, 0, W, H);
      stCtx.fillStyle = '#141413';
      stCtx.fillRect(0, 0, W, H);

      var cols = 18;
      var rows = 9;
      var stepX = W / cols;
      var stepY = H / rows;

      stCtx.strokeStyle = 'rgba(243, 239, 230, 0.22)';
      stCtx.lineWidth = 1;

      for (var r = 0; r <= rows; r++) {
        stCtx.beginPath();
        for (var c = 0; c <= cols; c++) {
          var wp = warpPoint(c * stepX, r * stepY, stMouse.x, stMouse.y);
          if (c === 0) stCtx.moveTo(wp.x, wp.y);
          else stCtx.lineTo(wp.x, wp.y);
        }
        stCtx.stroke();
      }

      for (var c2 = 0; c2 <= cols; c2++) {
        stCtx.beginPath();
        for (var r2 = 0; r2 <= rows; r2++) {
          var wp2 = warpPoint(c2 * stepX, r2 * stepY, stMouse.x, stMouse.y);
          if (r2 === 0) stCtx.moveTo(wp2.x, wp2.y);
          else stCtx.lineTo(wp2.x, wp2.y);
        }
        stCtx.stroke();
      }

      var rayBaseY = stMouse.y < H * 0.5 ? stMouse.y + 44 : stMouse.y - 44;
      rayBaseY = clamp(rayBaseY, 36, H - 36);

      stCtx.strokeStyle = '#E63B2E';
      stCtx.lineWidth = 2;
      stCtx.beginPath();
      for (var rx = 0; rx <= W; rx += 8) {
        var rayPt = warpPoint(rx, rayBaseY, stMouse.x, stMouse.y);
        if (rx === 0) stCtx.moveTo(rayPt.x, rayPt.y);
        else stCtx.lineTo(rayPt.x, rayPt.y);
      }
      stCtx.stroke();

      photon.x = (photon.x + dt * 210) % W;
      var pPos = warpPoint(photon.x, rayBaseY, stMouse.x, stMouse.y);
      stCtx.fillStyle = '#FFFFFF';
      stCtx.beginPath();
      stCtx.arc(pPos.x, pPos.y, 4, 0, Math.PI * 2);
      stCtx.fill();

      stCtx.fillStyle = '#E63B2E';
      stCtx.beginPath();
      stCtx.arc(stMouse.x, stMouse.y, 7.5, 0, Math.PI * 2);
      stCtx.fill();
      stCtx.strokeStyle = 'rgba(230, 59, 46, 0.45)';
      stCtx.lineWidth = 1.5;
      stCtx.beginPath();
      stCtx.arc(stMouse.x, stMouse.y, 16, 0, Math.PI * 2);
      stCtx.stroke();

      stCtx.fillStyle = 'rgba(243, 239, 230, 0.85)';
      stCtx.font = '700 10px "Be Vietnam Pro", sans-serif';
      stCtx.fillText('EINSTEIN 1916 // G_μν = (8πG/c⁴)T_μν', 12, 18);
      stCtx.fillStyle = '#E63B2E';
      stCtx.fillText('TIA SÁNG BỊ BẺ CONG QUANH GIẾNG HẤP DẪN', 12, H - 10);
    }

    function initMagnetTypography() {
      var posterRoot = document.getElementById('poster-typography');
      if (!posterRoot) return;

      var lines = posterRoot.querySelectorAll('.poster__say[data-magnet-line]');
      glyphs = [];

      for (var i = 0; i < lines.length; i++) {
        var lineEl = lines[i];
        if (lineEl.getAttribute('data-magnet-ready') === '1') continue;

        var rawText = lineEl.textContent || '';
        lineEl.textContent = '';
        lineEl.setAttribute('data-magnet-ready', '1');

        var tokens = rawText.split(/(\s+)/);
        for (var t = 0; t < tokens.length; t++) {
          var token = tokens[t];
          if (!token) continue;

          if (/^\s+$/.test(token)) {
            var spaceSpan = document.createElement('span');
            spaceSpan.className = 'poster__space';
            spaceSpan.textContent = ' ';
            lineEl.appendChild(spaceSpan);
          } else {
            var wordWrap = document.createElement('span');
            wordWrap.className = 'poster__word';
            wordWrap.style.display = 'inline-block';
            wordWrap.style.whiteSpace = 'nowrap';

            var chars = Array.from(token);
            for (var c = 0; c < chars.length; c++) {
              var glyphEl = document.createElement('span');
              glyphEl.className = 'poster__glyph';
              glyphEl.style.display = 'inline-block';
              glyphEl.style.willChange = 'transform';
              glyphEl.textContent = chars[c];
              wordWrap.appendChild(glyphEl);

              glyphs.push({
                el: glyphEl,
                cx: 0,
                cy: 0,
                x: 0,
                y: 0,
                vx: 0,
                vy: 0,
                rot: 0,
                vrot: 0
              });
            }
            lineEl.appendChild(wordWrap);
          }
        }
      }

      cacheGlyphCenters();

      window.addEventListener('resize', function () {
        glyphBoundsDirty = true;
      }, { passive: true });

      window.addEventListener('scroll', function () {
        glyphBoundsDirty = true;
      }, { passive: true });

      posterRoot.addEventListener('mousemove', function (e) {
        setMagnetTarget(e.clientX, e.clientY, 110);
      });
      posterRoot.addEventListener('mouseleave', function () {
        magnetPointer.active = false;
        magnetPointer.x = -9999;
        magnetPointer.y = -9999;
      });
      posterRoot.addEventListener('touchmove', function (e) {
        if (e.touches && e.touches.length > 0) {
          setMagnetTarget(e.touches[0].clientX, e.touches[0].clientY, 110);
        }
      }, { passive: true });
    }

    function cacheGlyphCenters() {
      for (var i = 0; i < glyphs.length; i++) {
        var g = glyphs[i];
        var rect = g.el.getBoundingClientRect();
        g.cx = rect.left + rect.width * 0.5 - g.x;
        g.cy = rect.top + rect.height * 0.5 - g.y;
      }
      glyphBoundsDirty = false;
    }

    function setMagnetTarget(x, y, radius) {
      if (glyphBoundsDirty) {
        cacheGlyphCenters();
      }
      if (typeof x !== 'number' || typeof y !== 'number' || (x < -1000 && y < -1000)) {
        magnetPointer.active = false;
        magnetPointer.x = -9999;
        magnetPointer.y = -9999;
        return;
      }
      magnetPointer.x = x;
      magnetPointer.y = y;
      magnetPointer.radius = typeof radius === 'number' && radius > 0 ? radius : 110;
      magnetPointer.active = true;
    }

    function updateMagnetPhysics() {
      if (glyphs.length === 0) return;

      var stiffness = CONSTANTS.MAGNET_STIFFNESS;
      var damping = CONSTANTS.MAGNET_DAMPING;
      var maxDeg = CONSTANTS.MAGNET_MAX_DEG;
      var influenceRadius = 1.75 * magnetPointer.radius;

      for (var i = 0; i < glyphs.length; i++) {
        var g = glyphs[i];
        var targetX = 0;
        var targetY = 0;
        var targetRot = 0;

        if (magnetPointer.active) {
          var dx = g.cx - magnetPointer.x;
          var dy = g.cy - magnetPointer.y;
          var dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < influenceRadius && dist > 0.001) {
            var falloff = 1 - dist / influenceRadius;
            var force = falloff * falloff * (magnetPointer.radius * 0.52);
            var nx = dx / dist;
            var ny = dy / dist;

            targetX = nx * force;
            targetY = ny * force;

            var tangentAngle = Math.atan2(nx, -ny) * (180 / Math.PI);
            targetRot = clamp(tangentAngle * falloff * 0.45, -maxDeg, maxDeg);
          }
        }

        g.vx = (g.vx + (targetX - g.x) * stiffness) * damping;
        g.vy = (g.vy + (targetY - g.y) * stiffness) * damping;
        g.vrot = (g.vrot + (targetRot - g.rot) * stiffness) * damping;

        g.x += g.vx;
        g.y += g.vy;
        g.rot = clamp(g.rot + g.vrot, -maxDeg, maxDeg);

        if (Math.abs(g.x) > 0.05 || Math.abs(g.y) > 0.05 || Math.abs(g.rot) > 0.05) {
          g.el.style.transform =
            'translate3d(' + g.x.toFixed(2) + 'px,' + g.y.toFixed(2) + 'px,0) rotate(' + g.rot.toFixed(2) + 'deg)';
        } else if (g.x !== 0 || g.y !== 0 || g.rot !== 0) {
          g.x = 0;
          g.y = 0;
          g.rot = 0;
          g.el.style.transform = 'translate3d(0px,0px,0) rotate(0deg)';
        }
      }
    }

    function init() {
      initSpacetimeCanvas();
      initMagnetTypography();
      window.__magnet = setMagnetTarget;
    }

    function update(dt) {
      updateSpacetime(dt);
      updateMagnetPhysics();
    }

    return {
      init: init,
      update: update,
      setMagnetTarget: setMagnetTarget
    };
  })();

  /* ==========================================================================
   * 6. TỰ KIỂM TRA 4 CÂU MT1–MT3 (#self-check-block) — ĐỒNG BỘ 100% VỚI HTML
   * ========================================================================== */
  var SelfCheckController = (function () {
    var scoreBadgeEl = null;
    var submitBtnEl = null;
    var resetBtnEl = null;
    var summaryEl = null;

    var RULES = {
      sc1: {
        correct: 'b',
        hint: 'Gợi ý (MT1): Aristotle chỉ dựa vào quan sát trực quan và suy luận chủ quan; còn đóng góp mang tính bước ngoặt của Galileo Galilei (1564–1642) là đưa Phương pháp Thực nghiệm (quan sát → đặt giả thuyết → thí nghiệm kiểm chứng định lượng tại Tháp Pisa) vào Vật lí.',
        explanation: 'Chính xác (MT1): Galileo Galilei đã khai sinh Vật lí thực nghiệm bằng cách lấy thí nghiệm kiểm chứng định lượng làm thước đo chân lí khoa học.'
      },
      sc2: {
        correct: 'a',
        hint: 'Gợi ý (MT2): Hãy xem lại mốc năm 1765 ở Chương 2 — ai đã cải tiến máy hơi nước dựa trên các nghiên cứu về nhiệt học, châm ngòi cho cuộc Cách mạng Công nghiệp lần thứ nhất và thúc đẩy Nhiệt động lực học?',
        explanation: 'Chính xác (MT2): Năm 1765, kĩ sư James Watt cải tiến máy hơi nước với bình ngưng tách biệt, mở đầu Cách mạng Công nghiệp lần thứ nhất và thúc đẩy Nhiệt động lực học.'
      },
      sc3: {
        correct: 'c',
        hint: 'Gợi ý (MT2): Trước sự phân kì vô hạn ở vùng tử ngoại của bức xạ vật đen (Tai biến cực tím), năm 1900 nhà vật lí Max Planck đã đưa ra giả thuyết cách mạng nào về cách phát xạ năng lượng?',
        explanation: 'Chính xác (MT2): Năm 1900, Max Planck đề xuất năng lượng bức xạ điện từ phát ra theo từng lượng tử rời rạc ε = h·f, giải quyết triệt để khủng hoảng vùng tử ngoại và khai sinh Vật lí hiện đại.'
      },
      sc4: {
        correct: 'b',
        hint: 'Gợi ý (MT3): Hãy đối chiếu 3 quy mô của Vật lí hiện đại ở Chương 5: Vi mô (10⁻¹⁸ m: hạt nhân, hạt cơ bản) — Công nghệ cao (bán dẫn, laser, vật liệu mới) — Vĩ mô (10²⁶ m: vũ trụ học, hố đen M87*).',
        explanation: 'Chính xác (MT3): Vật lí hiện đại trải rộng từ thế giới vi mô (hạt cơ bản, hạt nhân), công nghệ cao (bán dẫn, laser) đến vĩ mô (vũ trụ học và hố đen Messier 87*).'
      }
    };

    var items = [];

    function setItemVisualState(item, stateType, badgeText, feedbackHtml) {
      if (item.stateEl) {
        item.stateEl.textContent = badgeText;
        item.stateEl.classList.remove('is-idle', 'is-empty', 'is-wrong', 'is-correct');
        item.stateEl.classList.add('is-' + stateType);
      }
      if (item.feedbackEl) {
        item.feedbackEl.innerHTML = feedbackHtml;
        item.feedbackEl.classList.remove('is-idle', 'is-empty', 'is-wrong', 'is-correct');
        item.feedbackEl.classList.add('is-' + stateType);
        item.feedbackEl.hidden = !feedbackHtml;
      }
      if (item.cardEl) {
        item.cardEl.classList.remove('is-empty', 'is-wrong', 'is-correct');
        if (stateType !== 'idle') item.cardEl.classList.add('is-' + stateType);
      }
    }

    function evaluateAll() {
      var correctCount = 0;
      var emptyIndices = [];
      var wrongIndices = [];

      for (var i = 0; i < items.length; i++) {
        var item = items[i];
        var val = item.inputEl ? (item.inputEl.value || '').trim().toLowerCase() : '';
        var rule = RULES[item.key];

        if (!val) {
          emptyIndices.push(i + 1);
          setItemVisualState(
            item,
            'empty',
            'CHƯA CHỌN',
            '<strong>[CẢNH BÁO CÂU TRỐNG]:</strong> Bạn chưa chọn phương án cho Câu tự kiểm tra 0' +
              (i + 1) + '. Hãy chọn một phương án rồi nhấn kiểm tra lại.'
          );
        } else if (val === rule.correct) {
          correctCount++;
          setItemVisualState(
            item,
            'correct',
            'CHÍNH XÁC',
            '<strong>[ĐÁP ÁN ĐÚNG]:</strong> ' + rule.explanation
          );
        } else {
          wrongIndices.push(i + 1);
          setItemVisualState(
            item,
            'wrong',
            'CHƯA ĐÚNG',
            '<strong>[CHƯA CHÍNH XÁC]:</strong> ' + rule.hint
          );
        }
      }

      engineState.selfCheckScore = correctCount;
      if (scoreBadgeEl) {
        scoreBadgeEl.textContent = 'ĐIỂM: ' + correctCount + ' / 4';
      }

      if (summaryEl) {
        summaryEl.hidden = false;
        summaryEl.classList.remove('is-empty', 'is-wrong', 'is-correct');

        if (emptyIndices.length > 0) {
          summaryEl.classList.add('is-empty');
          summaryEl.innerHTML =
            '<strong>[CHƯA HOÀN TẤT]:</strong> Bạn còn bỏ trống <strong>Câu ' +
            emptyIndices.join(', ') +
            '</strong> (Hiện đạt ' + correctCount + '/4 câu). Vui lòng hoàn thành đủ 4 câu.';
        } else if (correctCount === 4) {
          summaryEl.classList.add('is-correct');
          summaryEl.innerHTML =
            '<strong>[XUẤT SẮC 4 / 4 — ĐẠT CHUẨN MT1, MT2, MT3]:</strong> Bạn đã nắm vững toàn bộ kiến thức trọng tâm Bài 1: Sơ lược về sự phát triển của Vật lí học!';
        } else {
          summaryEl.classList.add('is-wrong');
          summaryEl.innerHTML =
            '<strong>[KẾT QUẢ: ' + correctCount + ' / 4 CÂU ĐÚNG]:</strong> Hãy đọc gợi ý ở <strong>Câu ' +
            wrongIndices.join(', ') +
            '</strong> để chọn lại phương án đúng.';
        }
      }
    }

    function resetAll() {
      for (var i = 0; i < items.length; i++) {
        var item = items[i];
        if (item.inputEl) item.inputEl.value = '';
        setItemVisualState(item, 'idle', 'CHƯA CHỌN', '');
      }
      engineState.selfCheckScore = 0;
      if (scoreBadgeEl) scoreBadgeEl.textContent = 'ĐIỂM: 0 / 4';
      if (summaryEl) {
        summaryEl.innerHTML = '';
        summaryEl.hidden = true;
        summaryEl.classList.remove('is-empty', 'is-wrong', 'is-correct');
      }
    }

    function init() {
      var blockEl = document.getElementById('self-check-block');
      if (!blockEl) return;

      scoreBadgeEl = document.getElementById('sc-score-badge');
      submitBtnEl = document.getElementById('sc-submit-btn');
      resetBtnEl = document.getElementById('sc-reset-btn');
      summaryEl = document.getElementById('sc-summary');

      items = [];
      for (var i = 1; i <= 4; i++) {
        var inputEl = document.getElementById('sc' + i + '-input');
        var stateEl = document.getElementById('sc' + i + '-state');
        var feedbackEl = document.getElementById('sc' + i + '-feedback');
        var cardEl = inputEl ? inputEl.closest('.sc-card') : null;

        items.push({
          key: 'sc' + i,
          inputEl: inputEl,
          stateEl: stateEl,
          feedbackEl: feedbackEl,
          cardEl: cardEl
        });
      }

      if (submitBtnEl) submitBtnEl.addEventListener('click', evaluateAll);
      if (resetBtnEl) resetBtnEl.addEventListener('click', resetAll);
    }

    return {
      init: init
    };
  })();

  /* ==========================================================================
   * 7. 3 CÂU QUIZ NHÓM 1 (#quiz-block) — ĐỒNG BỘ 100% VỚI HTML (GỒM QUIZ ẢNH)
   * ========================================================================== */
  var QuizController = (function () {
    var scoreBadgeEl = null;
    var submitBtnEl = null;
    var resetBtnEl = null;
    var summaryEl = null;

    var QUIZ_RULES = [
      {
        name: 'quiz1',
        stateId: 'q1-state',
        feedbackId: 'q1-feedback',
        correct: 'B',
        hints: {
          A: 'Gợi ý: Isaac Newton là nhà vật lí người Anh, nổi tiếng với 3 định luật cơ học và bảo vệ thuyết hạt ánh sáng, không phải nhà vật lí Hà Lan phát minh đồng hồ quả lắc.',
          C: 'Gợi ý: Robert Hooke là nhà khoa học người Anh nổi tiếng với định luật đàn hồi Hooke và kính hiển vi.',
          D: 'Gợi ý: Blaise Pascal là nhà toán học – vật lí người Pháp nổi tiếng với nguyên lí truyền áp suất trong chất lỏng (Định luật Pascal).'
        },
        defaultHint: 'Gợi ý: Nhà vật lí người Hà Lan nào đã phát minh đồng hồ quả lắc (1656) và xây dựng Lí thuyết Sóng ánh sáng (1678)?',
        explanation: 'Chính xác! Christiaan Huygens (1629–1695), nhà vật lí người Hà Lan, đã chế tạo đồng hồ quả lắc (1656), tìm ra công thức lực hướng tâm và đề xuất Nguyên lí Huygens về sóng ánh sáng.'
      },
      {
        name: 'quiz2',
        stateId: 'q2-state',
        feedbackId: 'q2-feedback',
        correct: 'D',
        hints: {
          A: 'Gợi ý: Dmitri Mendeleev là nhà hóa học người Nga nổi tiếng với Bảng tuần hoàn các nguyên tố hóa học.',
          B: 'Gợi ý: Mikhail Lomonosov sống ở thế kỉ XVIII (1711–1765), nổi tiếng với định luật bảo toàn khối lượng, trước thời đại sóng vô tuyến.',
          C: 'Gợi ý: Igor Kurchatov là nhà vật lí hạt nhân Xô Viết thế kỉ XX.'
        },
        defaultHint: 'Gợi ý: Nhà vật lí người Nga nào đã trình diễn máy thu sóng vô tuyến điện đầu tiên ngày 7/5/1895?',
        explanation: 'Chính xác! Ngày 7/5/1895, nhà vật lí người Nga Aleksandr Stepanovich Popov (1859–1906) đã chế tạo và trình diễn thành công chiếc máy thu sóng vô tuyến đầu tiên, mở ra kỉ nguyên thông tin không dây.'
      },
      {
        name: 'quiz3',
        stateId: 'q3-state',
        feedbackId: 'q3-feedback',
        correct: 'C',
        hints: {
          A: 'Gợi ý nhận diện: Chân dung A có bộ râu quai nón dày là nhà vật lí người Scotland James Clerk Maxwell (1831–1879) — tác giả hệ 4 phương trình Maxwell.',
          B: 'Gợi ý nhận diện: Chân dung B chụp năm 1890 với hàng ria mép đặc trưng là nhà phát minh Nikola Tesla (1856–1943) — tiên phong về dòng điện xoay chiều.',
          D: 'Gợi ý nhận diện: Chân dung D là Sir Humphry Davy (1778–1829) — nhà hóa học, người thầy của Michael Faraday tại Viện Hoàng gia Anh.'
        },
        defaultHint: 'Gợi ý: Hãy quan sát bức tranh sơn dầu năm 1842 của họa sĩ Thomas Phillips vẽ nhà bác học Michael Faraday với mái tóc rẽ ngôi giữa đặc trưng.',
        explanation: 'Chính xác! Chân dung C chính là nhà bác học Michael Faraday (1791–1867) — bức tranh sơn dầu nổi tiếng do Thomas Phillips vẽ năm 1842. Ông là người khám phá hiện tượng cảm ứng điện từ (1831) và chế tạo đĩa phát điện Faraday.'
      }
    ];

    function setQuestionState(rule, stateType, badgeText, feedbackHtml) {
      var stateEl = document.getElementById(rule.stateId);
      var feedbackEl = document.getElementById(rule.feedbackId);
      if (stateEl) {
        stateEl.textContent = badgeText;
        stateEl.classList.remove('is-idle', 'is-empty', 'is-wrong', 'is-correct');
        stateEl.classList.add('is-' + stateType);
      }
      if (feedbackEl) {
        feedbackEl.innerHTML = feedbackHtml;
        feedbackEl.classList.remove('is-idle', 'is-empty', 'is-wrong', 'is-correct');
        feedbackEl.classList.add('is-' + stateType);
        feedbackEl.hidden = !feedbackHtml;
      }

      var radios = document.querySelectorAll('input[name="' + rule.name + '"]');
      for (var i = 0; i < radios.length; i++) {
        var label = radios[i].closest('label');
        if (!label) continue;
        label.classList.remove('is-selected', 'is-correct', 'is-wrong');
        if (radios[i].checked) {
          label.classList.add('is-selected');
          if (stateType === 'correct') label.classList.add('is-correct');
          else if (stateType === 'wrong') label.classList.add('is-wrong');
        }
      }
    }

    function evaluateQuiz() {
      var correctCount = 0;
      var emptyList = [];
      var wrongList = [];

      for (var i = 0; i < QUIZ_RULES.length; i++) {
        var rule = QUIZ_RULES[i];
        var checkedRadio = document.querySelector('input[name="' + rule.name + '"]:checked');
        var val = checkedRadio ? (checkedRadio.value || '').trim().toUpperCase() : '';

        if (!val) {
          emptyList.push(i + 1);
          setQuestionState(
            rule,
            'empty',
            'CHƯA CHỌN',
            '<strong>[CẢNH BÁO CÂU TRỐNG]:</strong> Bạn chưa chọn đáp án cho Quiz 0' +
              (i + 1) + '. Vui lòng chọn một trong 4 phương án A, B, C hoặc D.'
          );
        } else if (val === rule.correct) {
          correctCount++;
          setQuestionState(
            rule,
            'correct',
            'CHÍNH XÁC',
            '<strong>[ĐÁP ÁN ĐÚNG — PHƯƠNG ÁN ' + rule.correct + ']:</strong> ' + rule.explanation
          );
        } else {
          wrongList.push(i + 1);
          var specificHint = (rule.hints && rule.hints[val]) || rule.defaultHint;
          setQuestionState(
            rule,
            'wrong',
            'CHƯA ĐÚNG',
            '<strong>[PHƯƠNG ÁN ' + val + ' CHƯA ĐÚNG]:</strong> ' + specificHint
          );
        }
      }

      engineState.quizScore = correctCount;
      if (scoreBadgeEl) {
        scoreBadgeEl.textContent = 'QUIZ: ' + correctCount + ' / 3';
      }

      if (summaryEl) {
        summaryEl.hidden = false;
        summaryEl.classList.remove('is-empty', 'is-wrong', 'is-correct');

        if (emptyList.length > 0) {
          summaryEl.classList.add('is-empty');
          summaryEl.innerHTML =
            '<strong>[CÒN THIẾU CÂU TRẢ LỜI]:</strong> Bạn chưa chọn phương án cho <strong>Quiz ' +
            emptyList.join(', ') +
            '</strong>. Hãy chọn đủ 3 câu rồi nhấn chấm điểm.';
        } else if (correctCount === 3) {
          summaryEl.classList.add('is-correct');
          summaryEl.innerHTML =
            '<strong>[TUYỆT ĐỐI 3 / 3 — XUẤT SẮC]:</strong> Bạn đã trả lời chính xác cả 3 câu Quiz của Nhóm 1 (Christiaan Huygens, Aleksandr Popov và nhận diện đúng chân dung Michael Faraday)!';
        } else {
          summaryEl.classList.add('is-wrong');
          summaryEl.innerHTML =
            '<strong>[ĐẠT ' + correctCount + ' / 3 CÂU ĐÚNG]:</strong> Hãy xem gợi ý ở <strong>Quiz ' +
            wrongList.join(', ') +
            '</strong> và thử chọn lại.';
        }
      }
    }

    function resetQuiz() {
      for (var i = 0; i < QUIZ_RULES.length; i++) {
        var rule = QUIZ_RULES[i];
        var radios = document.querySelectorAll('input[name="' + rule.name + '"]');
        for (var r = 0; r < radios.length; r++) {
          radios[r].checked = false;
          var label = radios[r].closest('label');
          if (label) label.classList.remove('is-selected', 'is-correct', 'is-wrong');
        }
        setQuestionState(rule, 'idle', 'CHƯA CHỌN', '');
      }

      engineState.quizScore = 0;
      if (scoreBadgeEl) scoreBadgeEl.textContent = 'QUIZ: 0 / 3';
      if (summaryEl) {
        summaryEl.innerHTML = '';
        summaryEl.hidden = true;
        summaryEl.classList.remove('is-empty', 'is-wrong', 'is-correct');
      }
    }

    function init() {
      var blockEl = document.getElementById('quiz-block');
      if (!blockEl) return;

      scoreBadgeEl = document.getElementById('quiz-score-badge');
      submitBtnEl = document.getElementById('quiz-submit-btn');
      resetBtnEl = document.getElementById('quiz-reset-btn');
      summaryEl = document.getElementById('quiz-summary');

      for (var i = 0; i < QUIZ_RULES.length; i++) {
        (function (rule) {
          var radios = document.querySelectorAll('input[name="' + rule.name + '"]');
          for (var r = 0; r < radios.length; r++) {
            radios[r].addEventListener('change', function () {
              for (var k = 0; k < radios.length; k++) {
                var lbl = radios[k].closest('label');
                if (lbl) {
                  lbl.classList.toggle('is-selected', radios[k].checked);
                }
              }
            });
          }
        })(QUIZ_RULES[i]);
      }

      if (submitBtnEl) submitBtnEl.addEventListener('click', evaluateQuiz);
      if (resetBtnEl) resetBtnEl.addEventListener('click', resetQuiz);
    }

    return {
      init: init
    };
  })();

  /* ==========================================================================
   * 8. SÂN CHƠI VẬT LÍ MATTER.JS (#matter-field) — 21 CHIP CÔNG THỨC & TRỌNG TRƯỜNG
   * ========================================================================== */
  var MatterPlayground = (function () {
    var fieldEl = null;
    var posterProxyEl = null;
    var bodiesLayerEl = null;
    var gravityStateEl = null;
    var bodyCountEl = null;
    var burstBtnEl = null;
    var clearBtnEl = null;

    var useNativeMatter = false;
    var engine = null;
    var world = null;
    var walls = [];
    var activeItems = [];
    var posterItem = null;
    var chipCursor = 0;
    var fieldWidth = 960;
    var fieldHeight = 560;

    function createHexagonVertices(w, h) {
      var rx = w * 0.5;
      var ry = h * 0.5;
      var verts = [];
      for (var i = 0; i < 6; i++) {
        var ang = (i * Math.PI) / 3;
        verts.push({ x: rx * Math.cos(ang), y: ry * Math.sin(ang) });
      }
      return verts;
    }

    function createTriangleVertices(w, h) {
      return [
        { x: 0, y: -h * 0.52 },
        { x: w * 0.52, y: h * 0.48 },
        { x: -w * 0.52, y: h * 0.48 }
      ];
    }

    function updateHudCount() {
      var count = activeItems.length;
      engineState.activeBodiesCount = count;
      if (bodyCountEl) {
        var numStr = count < 10 ? '0' + count : '' + count;
        bodyCountEl.textContent = 'VẬT THỂ: ' + numStr + ' / ' + CONSTANTS.MAX_MATTER_BODIES;
      }
    }

    function updateGravityReadout(isAntiGravity) {
      if (!gravityStateEl) return;
      if (isAntiGravity) {
        gravityStateEl.textContent = 'TRỌNG TRƯỜNG: PHẢN TRỌNG LỰC (g = -0.2)';
        gravityStateEl.classList.add('is-antigravity');
      } else {
        gravityStateEl.textContent = 'TRỌNG TRƯỜNG: g = +1.00';
        gravityStateEl.classList.remove('is-antigravity');
      }
    }

    function buildWalls() {
      if (!fieldEl) return;
      var rect = fieldEl.getBoundingClientRect();
      fieldWidth = Math.max(300, rect.width || 960);
      fieldHeight = Math.max(400, rect.height || 560);

      if (useNativeMatter && window.Matter) {
        var Matter = window.Matter;
        if (walls.length > 0) {
          Matter.World.remove(world, walls);
        }
        var thickness = 80;
        var opts = { isStatic: true, restitution: 0.55, friction: 0.2 };
        walls = [
          Matter.Bodies.rectangle(fieldWidth * 0.5, fieldHeight + thickness * 0.5, fieldWidth + 200, thickness, opts),
          Matter.Bodies.rectangle(fieldWidth * 0.5, -thickness * 0.5, fieldWidth + 200, thickness, opts),
          Matter.Bodies.rectangle(-thickness * 0.5, fieldHeight * 0.5, thickness, fieldHeight * 2, opts),
          Matter.Bodies.rectangle(fieldWidth + thickness * 0.5, fieldHeight * 0.5, thickness, fieldHeight * 2, opts)
        ];
        Matter.World.add(world, walls);
      }
    }

    function createChipDomElement(chip) {
      var el = document.createElement('div');
      el.className = 'matter-chip matter-chip--' + (chip.shape || 'rect');
      el.style.position = 'absolute';
      el.style.left = '0px';
      el.style.top = '0px';
      el.style.width = chip.w + 'px';
      el.style.height = chip.h + 'px';
      el.style.backgroundColor = chip.color || '#141413';
      el.style.color = chip.textColor || '#FFFFFF';
      el.style.border = '1.5px solid #000000';
      el.style.display = 'flex';
      el.style.flexDirection = 'column';
      el.style.alignItems = 'center';
      el.style.justifyContent = 'center';
      el.style.padding = '4px 8px';
      el.style.boxSizing = 'border-box';
      el.style.userSelect = 'none';
      el.style.pointerEvents = 'none';
      el.style.willChange = 'transform';

      if (chip.shape === 'circle') {
        el.style.borderRadius = '50%';
      } else if (chip.shape === 'hexagon') {
        el.style.clipPath = 'polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)';
      } else if (chip.shape === 'triangle') {
        el.style.clipPath = 'polygon(50% 0%, 100% 100%, 0% 100%)';
        el.style.paddingTop = '18px';
      }

      var formulaSpan = document.createElement('span');
      formulaSpan.style.fontWeight = '700';
      formulaSpan.style.fontSize = '12px';
      formulaSpan.style.lineHeight = '1.15';
      formulaSpan.style.textAlign = 'center';
      formulaSpan.textContent = chip.formula;

      var metaSpan = document.createElement('span');
      metaSpan.style.fontSize = '9px';
      metaSpan.style.fontWeight = '600';
      metaSpan.style.opacity = '0.85';
      metaSpan.style.lineHeight = '1.1';
      metaSpan.style.marginTop = '2px';
      metaSpan.style.textAlign = 'center';
      metaSpan.textContent = chip.scientist + ' · ' + chip.year;

      el.appendChild(formulaSpan);
      el.appendChild(metaSpan);
      return el;
    }

    function removeOldestBodyIfFull() {
      if (activeItems.length < CONSTANTS.MAX_MATTER_BODIES) return;
      var oldest = activeItems.shift();
      if (!oldest) return;
      if (useNativeMatter && window.Matter && oldest.body) {
        window.Matter.World.remove(world, oldest.body);
      }
      if (oldest.domEl && oldest.domEl.parentNode) {
        oldest.domEl.parentNode.removeChild(oldest.domEl);
      }
    }

    function spawnChipAt(x, y, chipData) {
      if (!fieldEl || !bodiesLayerEl) return;
      removeOldestBodyIfFull();

      var chips = getMatterChips();
      var chip = chipData || chips[chipCursor % chips.length];
      chipCursor = (chipCursor + 1) % chips.length;

      var w = chip.w || 140;
      var h = chip.h || 54;
      var spawnX = clamp(x, w * 0.5 + 8, Math.max(w * 0.5 + 8, fieldWidth - w * 0.5 - 8));
      var spawnY = clamp(y, h * 0.5 + 8, Math.max(h * 0.5 + 8, fieldHeight - h * 0.5 - 8));

      var domEl = createChipDomElement(chip);
      bodiesLayerEl.appendChild(domEl);

      var bodyObj = null;
      var physOpts = {
        restitution: 0.58,
        friction: 0.18,
        frictionAir: 0.012,
        density: 0.0018,
        angle: (Math.random() - 0.5) * 0.35
      };

      if (useNativeMatter && window.Matter) {
        var Matter = window.Matter;
        if (chip.shape === 'circle') {
          bodyObj = Matter.Bodies.circle(spawnX, spawnY, Math.max(w, h) * 0.5, physOpts);
        } else if (chip.shape === 'hexagon') {
          bodyObj = Matter.Bodies.fromVertices(spawnX, spawnY, [createHexagonVertices(w, h)], physOpts);
        } else if (chip.shape === 'triangle') {
          bodyObj = Matter.Bodies.fromVertices(spawnX, spawnY, [createTriangleVertices(w, h)], physOpts);
        }

        if (!bodyObj) {
          bodyObj = Matter.Bodies.rectangle(spawnX, spawnY, w, h, physOpts);
        }

        Matter.Body.setVelocity(bodyObj, {
          x: (Math.random() - 0.5) * 4.5,
          y: (Math.random() - 0.3) * 2.5
        });
        Matter.Body.setAngularVelocity(bodyObj, (Math.random() - 0.5) * 0.08);
        Matter.World.add(world, bodyObj);
      } else {
        bodyObj = {
          position: { x: spawnX, y: spawnY },
          velocity: { x: (Math.random() - 0.5) * 4, y: 0 },
          angle: (Math.random() - 0.5) * 0.3,
          angularVelocity: (Math.random() - 0.5) * 0.05
        };
      }

      activeItems.push({ body: bodyObj, domEl: domEl, w: w, h: h });
      updateHudCount();
    }

    function dropPosterBody() {
      if (!posterProxyEl || !fieldEl) return;
      engineState.posterDropped = true;

      var rect = posterProxyEl.getBoundingClientRect();
      var w = Math.max(180, rect.width || 240);
      var h = Math.max(54, rect.height || 74);

      if (posterItem && useNativeMatter && window.Matter) {
        window.Matter.Body.setPosition(posterItem.body, {
          x: fieldWidth * 0.5,
          y: h * 0.65 + 12
        });
        window.Matter.Body.setVelocity(posterItem.body, {
          x: (Math.random() - 0.5) * 3,
          y: 2.5
        });
        window.Matter.Body.setAngle(posterItem.body, (Math.random() - 0.5) * 0.18);
        return;
      }

      posterProxyEl.style.position = 'absolute';
      posterProxyEl.style.left = '0px';
      posterProxyEl.style.top = '0px';
      posterProxyEl.style.margin = '0';
      posterProxyEl.style.willChange = 'transform';

      var startX = fieldWidth * 0.5;
      var startY = h * 0.65 + 14;
      var bodyObj = null;

      if (useNativeMatter && window.Matter) {
        bodyObj = window.Matter.Bodies.rectangle(startX, startY, w, h, {
          restitution: 0.45,
          friction: 0.25,
          frictionAir: 0.014,
          density: 0.0025
        });
        window.Matter.World.add(world, bodyObj);
      } else {
        bodyObj = {
          position: { x: startX, y: startY },
          velocity: { x: 0, y: 1.5 },
          angle: 0,
          angularVelocity: 0.01
        };
      }

      posterItem = { body: bodyObj, domEl: posterProxyEl, w: w, h: h };
    }

    function spawnBurst(count) {
      var n = clamp(parseInt(count, 10) || 7, 1, CONSTANTS.MAX_MATTER_BODIES);
      for (var i = 0; i < n; i++) {
        var rx = fieldWidth * (0.18 + Math.random() * 0.64);
        var ry = 36 + (i % 4) * 28;
        spawnChipAt(rx, ry);
      }
    }

    function clearField() {
      for (var i = 0; i < activeItems.length; i++) {
        var item = activeItems[i];
        if (useNativeMatter && window.Matter && item.body) {
          window.Matter.World.remove(world, item.body);
        }
        if (item.domEl && item.domEl.parentNode) {
          item.domEl.parentNode.removeChild(item.domEl);
        }
      }
      activeItems = [];
      updateHudCount();
    }

    function updateGravityFromVelocity(scrollVelocity) {
      var isAnti = Math.abs(scrollVelocity) > 18;
      var prevAnti = engineState.antiGravityActive;
      engineState.antiGravityActive = isAnti;

      if (useNativeMatter && engine) {
        engine.gravity.y = isAnti ? -0.2 : 1.0;
        engine.gravity.x = 0;

        if (isAnti && !prevAnti && window.Matter) {
          for (var i = 0; i < activeItems.length; i++) {
            var b = activeItems[i].body;
            if (b) {
              window.Matter.Body.setVelocity(b, {
                x: b.velocity.x + (Math.random() - 0.5) * 1.4,
                y: Math.min(b.velocity.y, -1.8)
              });
            }
          }
        }
      }

      if (isAnti !== prevAnti) {
        updateGravityReadout(isAnti);
      }
    }

    function syncItemDom(item) {
      if (!item || !item.body || !item.domEl) return;
      var pos = item.body.position;
      var angle = item.body.angle || 0;
      var tx = pos.x - item.w * 0.5;
      var ty = pos.y - item.h * 0.5;
      item.domEl.style.transform =
        'translate3d(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px,0) rotate(' + angle.toFixed(3) + 'rad)';
    }

    function stepFallbackPhysics(item, dt, gY) {
      var b = item.body;
      b.velocity.y += gY * 22 * dt;
      b.position.x += b.velocity.x;
      b.position.y += b.velocity.y;
      b.angle += b.angularVelocity;

      var halfW = item.w * 0.5;
      var halfH = item.h * 0.5;

      if (b.position.x < halfW) {
        b.position.x = halfW;
        b.velocity.x *= -0.6;
      } else if (b.position.x > fieldWidth - halfW) {
        b.position.x = fieldWidth - halfW;
        b.velocity.x *= -0.6;
      }

      if (b.position.y > fieldHeight - halfH) {
        b.position.y = fieldHeight - halfH;
        b.velocity.y *= -0.52;
        b.velocity.x *= 0.92;
        b.angularVelocity *= 0.85;
      } else if (b.position.y < halfH) {
        b.position.y = halfH;
        b.velocity.y *= -0.52;
      }
    }

    function update(dt) {
      if (!fieldEl) return;

      if (useNativeMatter && window.Matter && engine) {
        window.Matter.Engine.update(engine, Math.min(dt * 1000, 22));
      } else {
        var gY = engineState.antiGravityActive ? -0.2 : 1.0;
        for (var f = 0; f < activeItems.length; f++) {
          stepFallbackPhysics(activeItems[f], dt, gY);
        }
        if (posterItem) {
          stepFallbackPhysics(posterItem, dt, gY);
        }
      }

      for (var i = 0; i < activeItems.length; i++) {
        syncItemDom(activeItems[i]);
      }
      if (posterItem) {
        syncItemDom(posterItem);
      }
    }

    function init() {
      fieldEl = document.getElementById('matter-field');
      if (!fieldEl) return;

      posterProxyEl = document.getElementById('field-poster-proxy');
      bodiesLayerEl = document.getElementById('field-bodies-layer');
      gravityStateEl = document.getElementById('field-gravity-state');
      bodyCountEl = document.getElementById('field-body-count');
      burstBtnEl = document.getElementById('field-burst-btn');
      clearBtnEl = document.getElementById('field-clear-btn');

      if (window.Matter && window.Matter.Engine) {
        useNativeMatter = true;
        engine = window.Matter.Engine.create();
        world = engine.world;
        engine.gravity.y = 1.0;
        engine.gravity.scale = 0.001;
      }

      buildWalls();
      window.addEventListener('resize', buildWalls, { passive: true });
      if (typeof window.ResizeObserver !== 'undefined') {
        var ro = new window.ResizeObserver(function () {
          buildWalls();
        });
        ro.observe(fieldEl);
      }

      fieldEl.addEventListener('click', function (e) {
        if (e.target && e.target.closest('button, a, input, select')) return;
        var rect = fieldEl.getBoundingClientRect();
        spawnChipAt(e.clientX - rect.left, e.clientY - rect.top);
      });

      if (burstBtnEl) {
        burstBtnEl.addEventListener('click', function (e) {
          e.stopPropagation();
          spawnBurst(7);
        });
      }

      if (clearBtnEl) {
        clearBtnEl.addEventListener('click', function (e) {
          e.stopPropagation();
          clearField();
        });
      }

      dropPosterBody();
      spawnBurst(7);
      updateGravityReadout(false);
    }

    return {
      init: init,
      update: update,
      dropPosterBody: dropPosterBody,
      spawnBurst: spawnBurst,
      clearField: clearField,
      updateGravityFromVelocity: updateGravityFromVelocity
    };
  })();

  /* ==========================================================================
   * 9. VÒNG LẶP TRUNG TÂM 60FPS & QUẢN LÍ TỐC ĐỘ CUỘN (MASTER LOOP)
   * ========================================================================== */
  var lastLoopTime = performance.now();
  var lastRawScrollY = window.pageYOffset || 0;
  var externalScrollTimestamp = 0;

  function setScrollVelocity(v) {
    var numV = typeof v === 'number' && !isNaN(v) ? v : 0;
    engineState.scrollVelocity = numV;
    externalScrollTimestamp = performance.now();
    MatterPlayground.updateGravityFromVelocity(numV);
  }

  function masterTick(nowPerf) {
    var dt = Math.min(0.06, Math.max(0.001, (nowPerf - lastLoopTime) / 1000));
    lastLoopTime = nowPerf;

    if (nowPerf - externalScrollTimestamp > 140) {
      engineState.scrollVelocity *= 0.88;
      if (Math.abs(engineState.scrollVelocity) < 0.05) {
        engineState.scrollVelocity = 0;
      }
      MatterPlayground.updateGravityFromVelocity(engineState.scrollVelocity);
    }

    engineState.smoothedScrollVelocity +=
      (engineState.scrollVelocity - engineState.smoothedScrollVelocity) * 0.16;

    ClockController.update(nowPerf);
    PisaLab.update(nowPerf);
    FaradayLab.update(nowPerf);
    SpacetimeAndMagnet.update(dt);
    MatterPlayground.update(dt);

    window.requestAnimationFrame(masterTick);
  }

  function initNativeScrollTracker() {
    window.addEventListener('scroll', function () {
      var now = performance.now();
      if (now - externalScrollTimestamp > 80) {
        var currentY = window.pageYOffset || document.documentElement.scrollTop || 0;
        var deltaY = currentY - lastRawScrollY;
        lastRawScrollY = currentY;
        setScrollVelocity(deltaY * 0.85);
      } else {
        lastRawScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
      }
    }, { passive: true });
  }

  function initEngine() {
    if (engineState.initialized) return engineState;
    engineState.initialized = true;

    ClockController.init();
    PisaLab.init();
    FaradayLab.init();
    PlanckLab.init();
    SpacetimeAndMagnet.init();
    SelfCheckController.init();
    QuizController.init();
    MatterPlayground.init();
    initNativeScrollTracker();

    lastLoopTime = performance.now();
    window.requestAnimationFrame(masterTick);
    return engineState;
  }

  function getState() {
    return {
      initialized: engineState.initialized,
      scrollVelocity: engineState.scrollVelocity,
      antiGravityActive: engineState.antiGravityActive,
      posterDropped: engineState.posterDropped,
      activeBodiesCount: engineState.activeBodiesCount,
      maxBodies: CONSTANTS.MAX_MATTER_BODIES,
      clockTimeStr: engineState.clockTimeStr,
      pisaState: engineState.pisaState,
      faradayRPM: engineState.faradayRPM,
      faradayB: engineState.faradayB,
      faradayEMF: engineState.faradayEMF,
      planckTemp: engineState.planckTemp,
      selfCheckScore: engineState.selfCheckScore,
      quizScore: engineState.quizScore
    };
  }

  window.PHYSICS_ENGINE = {
    init: initEngine,
    setScrollVelocity: setScrollVelocity,
    dropPosterBody: function () {
      MatterPlayground.dropPosterBody();
    },
    getState: getState,
    spawnBurst: function (n) {
      MatterPlayground.spawnBurst(n);
    },
    clearField: function () {
      MatterPlayground.clearField();
    },
    updateMagnet: function (x, y, r) {
      SpacetimeAndMagnet.setMagnetTarget(x, y, r);
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEngine);
  } else {
    initEngine();
  }
})(window, document);
