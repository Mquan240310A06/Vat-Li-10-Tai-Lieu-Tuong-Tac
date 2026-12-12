(function (window, document) {
  'use strict';

  /* ==========================================================================
   * 0. DỮ LIỆU DỰ PHÒNG AN TOÀN & HẰNG SỐ VẬT LÍ CHUẨN SI
   * ========================================================================== */
  var CONSTANTS = {
    G_EARTH: 9.8,               // Gia tốc trọng trường chuẩn (m/s^2)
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
    { id: 'chip-01', formula: 'F = ma', name: 'Định luật II Newton', scientist: 'Isaac Newton', year: '1687', shape: 'rect', w: 148, h: 54, color: '#D83B2D', textColor: '#F3EFE6' },
    { id: 'chip-02', formula: 's = ½gt²', name: 'Rơi tự do Pisa', scientist: 'Galileo Galilei', year: '1589', shape: 'circle', w: 84, h: 84, color: '#141413', textColor: '#F3EFE6' },
    { id: 'chip-03', formula: 'E = hf', name: 'Lượng tử năng lượng', scientist: 'Max Planck', year: '1900', shape: 'hexagon', w: 110, h: 72, color: '#1F4E79', textColor: '#F3EFE6' },
    { id: 'chip-04', formula: 'E = mc²', name: 'Tương đối hẹp', scientist: 'Albert Einstein', year: '1905', shape: 'rect', w: 142, h: 54, color: '#B8860B', textColor: '#141413' },
    { id: 'chip-05', formula: 'e_c = -dΦ/dt', name: 'Cảm ứng điện từ', scientist: 'Michael Faraday', year: '1831', shape: 'hexagon', w: 132, h: 74, color: '#2E6B4E', textColor: '#F3EFE6' },
    { id: 'chip-06', formula: '∇×E = -∂B/∂t', name: 'Hệ phương trình trường', scientist: 'J. C. Maxwell', year: '1865', shape: 'rect', w: 162, h: 54, color: '#141413', textColor: '#F3EFE6' },
    { id: 'chip-07', formula: 'F_hd = Gm₁m₂/r²', name: 'Vạn vật hấp dẫn', scientist: 'Isaac Newton', year: '1687', shape: 'rect', w: 168, h: 54, color: '#D83B2D', textColor: '#F3EFE6' },
    { id: 'chip-08', formula: 'λ_max·T = b', name: 'Định luật bức xạ Wien', scientist: 'Wilhelm Wien', year: '1893', shape: 'triangle', w: 108, h: 86, color: '#5B3E85', textColor: '#F3EFE6' },
    { id: 'chip-09', formula: 'c = 1/√(ε₀μ₀)', name: 'Sóng ánh sáng điện từ', scientist: 'C. Huygens / Maxwell', year: '1678', shape: 'rect', w: 158, h: 54, color: '#1F4E79', textColor: '#F3EFE6' },
    { id: 'chip-10', formula: 'ΔU = Q - A', name: 'Nguyên lí I Nhiệt động', scientist: 'Joule / Clausius', year: '1850', shape: 'hexagon', w: 126, h: 72, color: '#8C3B2B', textColor: '#F3EFE6' },
    { id: 'chip-11', formula: 'η = 1 - T₂/T₁', name: 'Chu trình nhiệt lí tưởng', scientist: 'Sadi Carnot', year: '1824', shape: 'rect', w: 152, h: 54, color: '#2E6B4E', textColor: '#F3EFE6' },
    { id: 'chip-12', formula: 'λ = h/p', name: 'Lưỡng tính sóng-hạt', scientist: 'Louis de Broglie', year: '1924', shape: 'circle', w: 86, h: 86, color: '#141413', textColor: '#F3EFE6' },
    { id: 'chip-13', formula: 'Δx·Δp ≥ ℏ/2', name: 'Hệ thức bất định', scientist: 'W. Heisenberg', year: '1927', shape: 'hexagon', w: 138, h: 74, color: '#5B3E85', textColor: '#F3EFE6' },
    { id: 'chip-14', formula: 'iℏ∂Ψ/∂t = ĤΨ', name: 'Phương trình sóng lượng tử', scientist: 'Erwin Schrödinger', year: '1926', shape: 'rect', w: 164, h: 54, color: '#1F4E79', textColor: '#F3EFE6' },
    { id: 'chip-15', formula: 'R_μν - ½Rg_μν = κT_μν', name: 'Tương đối rộng', scientist: 'Albert Einstein', year: '1915', shape: 'rect', w: 184, h: 56, color: '#B8860B', textColor: '#141413' },
    { id: 'chip-16', formula: 'f = 1/(2π√(LC))', name: 'Máy thu sóng vô tuyến', scientist: 'A. S. Popov', year: '1895', shape: 'triangle', w: 112, h: 88, color: '#D83B2D', textColor: '#F3EFE6' },
    { id: 'chip-17', formula: 'P_hơi → P_lỏng', name: 'Hóa lỏng khí Clo', scientist: 'Michael Faraday', year: '1842', shape: 'circle', w: 88, h: 88, color: '#2E6B4E', textColor: '#F3EFE6' },
    { id: 'chip-18', formula: 'P = I²R', name: 'Định luật Joule-Lenz', scientist: 'J. P. Joule', year: '1841', shape: 'rect', w: 132, h: 52, color: '#8C3B2B', textColor: '#F3EFE6' },
    { id: 'chip-19', formula: 'n₁sinθ₁ = n₂sinθ₂', name: 'Khúc xạ sóng ánh sáng', scientist: 'Christiaan Huygens', year: '1678', shape: 'hexagon', w: 140, h: 74, color: '#1F4E79', textColor: '#F3EFE6' },
    { id: 'chip-20', formula: 'W_đ = ½mv²', name: 'Động năng cơ học cổ điển', scientist: 'G. Leibniz / Coriolis', year: '1686', shape: 'triangle', w: 106, h: 84, color: '#141413', textColor: '#F3EFE6' },
    { id: 'chip-21', formula: 'E_c = ½BωR²', name: 'Máy phát đĩa Faraday', scientist: 'Michael Faraday', year: '1831', shape: 'rect', w: 152, h: 54, color: '#D83B2D', textColor: '#F3EFE6' }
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
      // Fallback UTC+7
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

      // Chỉ cập nhật DOM chuỗi văn bản khi đổi giây để tránh tạo rác bộ nhớ (Zero GC Stutter)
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

      // Quỹ đạo đồng hồ hành tinh #orbital-clock-one (tâm cx=34, cy=34)
      if (hourBallEl || minBallEl || secBallEl) {
        var exactSec = t.s + t.ms / 1000;
        var exactMin = t.m + exactSec / 60;
        var exactHour = (t.h % 12) + exactMin / 60;

        var angleSec = (exactSec / 60) * Math.PI * 2 - Math.PI / 2;
        var angleMin = (exactMin / 60) * Math.PI * 2 - Math.PI / 2;
        var angleHour = (exactHour / 12) * Math.PI * 2 - Math.PI / 2;

        // Tránh va chạm hướng tâm giữa kim giờ và kim phút (cùng bán kính cơ sở r = 22)
        var rHour = 22.0;
        var rMin = 22.0;
        var rSec = 32.5;

        var diffHM = Math.atan2(Math.sin(angleHour - angleMin), Math.cos(angleHour - angleMin));
        var absDiff = Math.abs(diffHM);
        var collisionThreshold = 0.45; // ~25.7 độ
        if (absDiff < collisionThreshold) {
          var PushFactor = Math.cos((absDiff / collisionThreshold) * (Math.PI / 2));
          rHour = 22.0 - 3.2 * PushFactor;
          rMin = 22.0 + 3.2 * PushFactor;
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

      // Quỹ đạo cảm ứng Faraday #faraday-dial (viewBox 500x500, tâm 250,250, bán kính 236 / 188 / 136)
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
      massA: 10,
      massB: 1,
      yA: 0,       // Quãng đường rơi từ đỉnh tháp (0 -> 56 m)
      yB: 0,
      vA: 0,
      vB: 0,
      tA: 0,
      tB: 0,
      finalTA: 3.38,
      finalTB: 3.38,
      elapsed: 0,
      lastTick: 0
    };

    // Tính thời gian chạm đất chính xác theo môi trường (Chân không vs Không khí có lực cản)
    function computeFallDuration(mass, env) {
      var h = CONSTANTS.PISA_HEIGHT; // 56m
      var g = CONSTANTS.G_EARTH;     // 9.8 m/s^2
      if (env === 'vacuum') {
        return Math.sqrt((2 * h) / g); // 3.380617 s
      }
      // Trong không khí: Lực cản khí động học F_c = k * A * v^2.
      // Hai quả cầu cùng chất liệu có diện tích mặt cắt A ~ m^(2/3), nên gia tốc cản a_c ~ v^2 / m^(1/3)
      var dragCoeff = 0.0046 / Math.pow(Math.max(0.5, mass), 0.38);
      var vt = Math.sqrt(g / dragCoeff); // Vận tốc giới hạn
      // Công thức giải tích chính xác: y(t) = (vt^2 / g) * ln(cosh(g * t / vt))
      // Giải ngược t từ y = h = 56m:
      var ratio = (g * h) / (vt * vt);
      var coshVal = Math.exp(ratio);
      var acoshVal = Math.log(coshVal + Math.sqrt(coshVal * coshVal - 1));
      return (vt / g) * acoshVal;
    }

    function computePositionAtTime(t, mass, env, totalT) {
      if (t >= totalT) return CONSTANTS.PISA_HEIGHT;
      var frac = t / totalT;
      if (env === 'vacuum') {
        return 0.5 * CONSTANTS.G_EARTH * t * t;
      }
      // Nội suy vật lí có xét độ trễ lực cản không khí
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
        if (dtReadEl) dtReadEl.textContent = dtVal.toFixed(2) + ' s';
      } else {
        var previewTA = computeFallDuration(state.massA, state.env);
        var previewTB = computeFallDuration(state.massB, state.env);
        var previewDT = Math.abs(previewTA - previewTB);
        if (taReadEl) taReadEl.textContent = previewTA.toFixed(2) + ' s';
        if (tbReadEl) tbReadEl.textContent = previewTB.toFixed(2) + ' s';
        if (dtReadEl) dtReadEl.textContent = previewDT.toFixed(2) + ' s';
      }
    }

    function evaluateHypothesisAfterDrop() {
      var hyp = hypSelectEl ? hypSelectEl.value : '';
      var env = state.env;
      var dt = Math.abs(state.finalTA - state.finalTB);
      var envName = env === 'vacuum' ? 'Chân không lí tưởng' : 'Không khí thực tế (có lực cản)';

      if (!hyp) {
        setBadge('THIẾU GIẢ THUYẾT', 'empty');
        setFeedback(
          '<strong>[TRẠNG THÁI RỖNG — CHƯA CHỌN GIẢ THUYẾT]:</strong> Trong 5 bước của <em>phương pháp thực nghiệm Galileo</em> (Quan sát → Xác định vấn đề → <strong>Đặt giả thuyết</strong> → Thí nghiệm kiểm chứng → Kết luận), bạn cần chọn một giả thuyết ở mục trên trước khi đối chiếu kết quả rơi!',
          'empty'
        );
        return;
      }

      if (hyp === 'aristotle') {
        setBadge('SAI GIẢ THUYẾT — XEM GỢI Ý', 'wrong');
        setFeedback(
          '<strong>[PHẢN BÁC QUAN ĐIỂM ARISTOTLE]:</strong> Aristotle suy luận thuần túy rằng vật nặng (' +
            state.massA + ' kg) phải rơi nhanh gấp ' + (state.massA / state.massB).toFixed(1) +
            ' lần vật nhẹ (' + state.massB + ' kg). Thực nghiệm tại độ cao h = 56 m (' + envName + ') cho thấy: ' +
            '<strong>t<sub>A</sub> = ' + state.finalTA.toFixed(2) + ' s</strong>, <strong>t<sub>B</sub> = ' +
            state.finalTB.toFixed(2) + ' s</strong> (Δt = ' + dt.toFixed(2) + ' s). ' +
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
              state.massA + ' kg hay ' + state.massB + ' kg) đều rơi với cùng gia tốc trọng trường <strong>g = 9,8 m/s²</strong>. ' +
              'Thời gian rơi từ độ cao h = 56 m là <strong>t = √(2h/g) = 3,38 s</strong> (Δt = 0,00 s). Đây chính là bước ngoặt khai sinh Vật lí thực nghiệm!',
            'correct'
          );
        } else {
          setBadge('CẦN LƯU Ý MÔI TRƯỜNG', 'wrong');
          setFeedback(
            '<strong>[GỢI Ý ĐIỀU CHỈNH]:</strong> Bạn chọn giả thuyết <em>"Chân không rơi bằng nhau tuyệt đối"</em> nhưng buồng thí nghiệm đang đặt ở chế độ <strong>Không khí thực tế</strong> (xuất hiện độ lệch nhỏ Δt = ' +
              dt.toFixed(2) + ' s do sức cản không khí). ' +
              '<em>Gợi ý:</em> Hãy chuyển môi trường sang <strong>Chân không</strong> hoặc đổi sang giả thuyết Galileo trong không khí.',
            'wrong'
          );
        }
        return;
      }

      if (hyp === 'galileo_air') {
        if (env === 'air') {
          setBadge('KIỂM CHỨNG ĐÚNG', 'correct');
          setFeedback(
            '<strong>[CHÍNH XÁC — PHÂN TÍCH LỰC CẢN KHÍ ĐỘNG]:</strong> Galileo chỉ ra rằng trong không khí, hai vật rơi gần như chạm đất cùng lúc (t<sub>A</sub> = ' +
              state.finalTA.toFixed(2) + ' s, t<sub>B</sub> = ' + state.finalTB.toFixed(2) +
              ' s); độ chênh lệch rất nhỏ <strong>Δt = ' + dt.toFixed(2) + ' s</strong> hoàn toàn do lực cản không khí chứ không phải bản chất khối lượng quyết định tốc độ rơi như Aristotle lầm tưởng.',
            'correct'
          );
        } else {
          setBadge('CẦN LƯU Ý MÔI TRƯỜNG', 'wrong');
          setFeedback(
            '<strong>[GỢI Ý ĐIỀU CHỈNH]:</strong> Bạn chọn giả thuyết phân tích lực cản không khí nhưng buồng thí nghiệm đang ở chế độ <strong>Chân không</strong> (Δt = 0,00 s tuyệt đối). ' +
              '<em>Gợi ý:</em> Hãy chuyển môi trường sang <strong>Không khí thực tế</strong> để quan sát độ lệch Δt nhỏ do sức cản khí quyển.',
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

      // Nền bản vẽ kỹ thuật
      ctx.fillStyle = '#EAE4D7';
      ctx.fillRect(0, 0, W, H);

      var topY = 34;
      var bottomY = H - 30;
      var fallSpanPx = bottomY - topY;

      // Vẽ hệ lưới độ cao 56m -> 0m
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

      // Vẽ kiến trúc mặt cắt Tháp nghiêng Pisa cách điệu bên trái
      ctx.save();
      ctx.strokeStyle = 'rgba(20, 20, 19, 0.35)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(58, bottomY);
      ctx.lineTo(72, topY);
      ctx.lineTo(106, topY);
      ctx.lineTo(92, bottomY);
      ctx.stroke();
      // Các tầng ban công tháp
      for (var tFloor = 1; tFloor <= 6; tFloor++) {
        var fy = topY + (fallSpanPx * tFloor) / 7;
        var offsetX = (1 - tFloor / 7) * 12;
        ctx.beginPath();
        ctx.moveTo(58 + offsetX, fy);
        ctx.lineTo(94 + offsetX, fy);
        ctx.stroke();
      }
      ctx.restore();

      // Nếu môi trường là không khí, vẽ các vệt phân tử khí quyển
      if (state.env === 'air') {
        ctx.strokeStyle = 'rgba(31, 78, 121, 0.22)';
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

      // Tọa độ hai quả cầu A và B
      var xA = 166;
      var xB = 248;
      var pyA = topY + (state.yA / CONSTANTS.PISA_HEIGHT) * fallSpanPx;
      var pyB = topY + (state.yB / CONSTANTS.PISA_HEIGHT) * fallSpanPx;
      var rA = clamp(7 + Math.cbrt(state.massA) * 3.6, 9, 17);
      var rB = clamp(7 + Math.cbrt(state.massB) * 3.6, 8, 16);

      // Đường dẫn rơi đứt nét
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

      // Vẽ vector vận tốc tức thời khi đang rơi
      if (state.running || state.completed) {
        ctx.strokeStyle = '#D83B2D';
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

      // Quả cầu A (Đỏ Vermilion)
      ctx.fillStyle = '#D83B2D';
      ctx.beginPath();
      ctx.arc(xA, pyA, rA, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#F3EFE6';
      ctx.font = '700 10px "Be Vietnam Pro", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('A', xA, pyA + 3.5);

      // Quả cầu B (Đen Graphite)
      ctx.fillStyle = '#141413';
      ctx.beginPath();
      ctx.arc(xB, pyB, rB, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#F3EFE6';
      ctx.fillText('B', xB, pyB + 3.5);

      // Nhãn khối lượng và thời gian dưới chân cột rơi
      ctx.fillStyle = '#141413';
      ctx.font = '600 10px "Be Vietnam Pro", sans-serif';
      ctx.fillText('mA=' + state.massA + 'kg', xA, bottomY + 14);
      ctx.fillText('mB=' + state.massB + 'kg', xB, bottomY + 14);

      // Nhãn trạng thái môi trường góc trên
      ctx.textAlign = 'right';
      ctx.fillStyle = '#141413';
      ctx.font = '700 10px "Be Vietnam Pro", sans-serif';
      var envLabel = state.env === 'vacuum' ? 'MÔI TRƯỜNG: CHÂN KHÔNG (g = 9,8 m/s²)' : 'MÔI TRƯỜNG: KHÔNG KHÍ (CÓ LỰC CẢN)';
      ctx.fillText(envLabel, W - 14, 18);
      ctx.textAlign = 'left';
    }

    function startDrop() {
      var hyp = hypSelectEl ? hypSelectEl.value : '';
      // Kiểm tra trạng thái Rỗng (chưa chọn giả thuyết)
      if (!hyp) {
        setBadge('THIẾU GIẢ THUYẾT', 'empty');
        setFeedback(
          '<strong>[TRẠNG THÁI RỖNG — YÊU CẦU ĐẶT GIẢ THUYẾT]:</strong> Theo đúng quy trình 5 bước của phương pháp thực nghiệm Galileo, vui lòng chọn một <strong>Giả thuyết dự đoán</strong> ở ô bên trên trước khi nhấn <em>Thả hai quả cầu</em>.',
          'empty'
        );
        if (hypSelectEl) hypSelectEl.focus();
        return;
      }

      state.env = envSelectEl ? envSelectEl.value : 'vacuum';
      state.massA = massAInputEl ? parseFloat(massAInputEl.value) || 10 : 10;
      state.massB = massBInputEl ? parseFloat(massBInputEl.value) || 1 : 1;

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
      setFeedback('Đang ghi nhận tọa độ rơi y(t) và đồng hồ bấm giờ độ chính xác 0,01 giây từ đỉnh tháp h = 56 m...', 'idle');
    }

    function resetLab() {
      state.running = false;
      state.completed = false;
      state.env = 'vacuum';
      state.massA = 10;
      state.massB = 1;
      state.yA = 0;
      state.yB = 0;
      state.tA = 0;
      state.tB = 0;
      state.finalTA = computeFallDuration(10, 'vacuum');
      state.finalTB = computeFallDuration(1, 'vacuum');
      engineState.pisaState = 'idle';

      if (hypSelectEl) hypSelectEl.value = '';
      if (envSelectEl) envSelectEl.value = 'vacuum';
      if (massAInputEl) massAInputEl.value = '10';
      if (massBInputEl) massBInputEl.value = '1';

      setBadge('SẴN SÀNG THÍ NGHIỆM', 'idle');
      setFeedback(
        'Chọn giả thuyết (Aristotle hoặc Galileo), điều chỉnh khối lượng m<sub>A</sub>, m<sub>B</sub> và nhấn <strong>Thả hai quả cầu</strong> để kiểm chứng bằng thực nghiệm.',
        'idle'
      );
      updateReadouts(0, 0, false);
      drawCanvas();
    }

    function update(nowPerf) {
      if (!state.running) return;
      var dt = Math.min(0.08, Math.max(0.001, (nowPerf - state.lastTick) / 1000));
      state.lastTick = nowPerf;

      // Tốc độ thời gian thực 1.35x để trải nghiệm trực quan sắc nét trong ~2.5s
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
        state.massA = massAInputEl ? parseFloat(massAInputEl.value) || 10 : 10;
        state.massB = massBInputEl ? parseFloat(massBInputEl.value) || 1 : 1;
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
      var r = CONSTANTS.FARADAY_RADIUS; // 0.22 m
      var emf = 0.5 * b * omega * r * r; // E_c = 0.5 * B * omega * R^2
      return {
        omega: omega,
        emf: emf
      };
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

      // Trạng thái 0: Rỗng
      if (!hyp) {
        setBadge('THIẾU GIẢ THUYẾT', 'empty');
        setFeedback(
          '<strong>[TRẠNG THÁI RỖNG — CHƯA CHỌN GIẢ THUYẾT]:</strong> Vui lòng chọn một giả thuyết về điều kiện xuất hiện dòng điện cảm ứng của Faraday (1831) trước khi nhấn <em>Kiểm chứng giả thuyết</em>.',
          'empty'
        );
        if (hypSelectEl) hypSelectEl.focus();
        return;
      }

      // Trạng thái 1: Sai có gợi ý
      if (hyp === 'static') {
        setBadge('SAI GIẢ THUYẾT — XEM GỢI Ý', 'wrong');
        setFeedback(
          '<strong>[CHƯA ĐÚNG — TỪ THÔNG TĨNH KHÔNG SINH DÒNG ĐIỆN]:</strong> Nếu chỉ đặt đĩa đồng đứng yên (RPM = 0) trong từ trường mạnh, từ thông qua đĩa không biến thiên nên <strong>E<sub>c</sub> = 0,000 V</strong>. ' +
            '<em>Gợi ý:</em> Hãy thử kéo thanh tốc độ quay về <strong>0 RPM</strong> để quan sát vạch dao động kí nằm ngang, sau đó chọn giả thuyết về sự biến thiên từ thông.',
          'wrong'
        );
        return;
      }

      if (hyp === 'no_b') {
        setBadge('SAI GIẢ THUYẾT — XEM GỢI Ý', 'wrong');
        setFeedback(
          '<strong>[CHƯA ĐÚNG — THIẾU TỪ TRƯỜNG B]:</strong> Khi quay đĩa đồng cực nhanh nhưng không có từ trường (B = 0,00 T), không có lực Lorentz tác dụng lên electron tự do nên <strong>E<sub>c</sub> = 0,000 V</strong>. ' +
            '<em>Gợi ý:</em> Hãy kéo thanh cảm ứng từ B về <strong>0,00 T</strong> để kiểm chứng, rồi chọn giả thuyết cắt đường sức từ.',
          'wrong'
        );
        return;
      }

      // Trạng thái 2: Đúng có giải thích
      if (hyp === 'flux_cut') {
        if (state.rpm <= 0 || state.bField <= 0) {
          setBadge('CẦN KÍCH HOẠT THÔNG SỐ', 'wrong');
          setFeedback(
            '<strong>[GIẢ THUYẾT ĐÚNG NHƯNG THÔNG SỐ ĐANG BẰNG 0]:</strong> Bạn đã chọn đúng giả thuyết của Faraday, nhưng hiện tại <strong>RPM = ' +
              state.rpm + '</strong> hoặc <strong>B = ' + state.bField.toFixed(2) + ' T</strong> nên E<sub>c</sub> = 0 V. ' +
              'Hãy kéo cả hai thanh trượt lớn hơn 0 và nhấn kiểm chứng lại để thu nhận suất điện động cảm ứng!',
            'wrong'
          );
          return;
        }

        setBadge('KIỂM CHỨNG ĐÚNG', 'correct');
        setFeedback(
          '<strong>[CHÍNH XÁC — ĐỊNH LUẬT CẢM ỨNG ĐIỆN TỪ FARADAY 1831]:</strong> Khi đĩa đồng bán kính R = 0,22 m quay với tốc độ ' +
            Math.round(state.rpm) + ' RPM (ω = ' + state.omega.toFixed(2) + ' rad/s) cắt qua từ trường B = ' +
            state.bField.toFixed(2) + ' T, giữa tâm và vành đĩa xuất hiện suất điện động cảm ứng <strong>E<sub>c</sub> = ½BωR² = ' +
            state.emfVolts.toFixed(3) + ' V</strong>. Phát minh máy phát điện đầu tiên này đã đặt nền móng cho mạng lưới điện năng của cuộc Cách mạng công nghiệp lần thứ hai!',
          'correct'
        );
      }
    }

    function resetLab() {
      if (hypSelectEl) hypSelectEl.value = '';
      if (rpmInputEl) rpmInputEl.value = '180';
      if (bInputEl) bInputEl.value = '0.8';
      syncParameters();

      setBadge('SẴN SÀNG ĐO ĐẠC', 'idle');
      setFeedback(
        'Điều chỉnh tốc độ quay đĩa đồng (RPM) và cảm ứng từ (B), quan sát sóng suất điện động E<sub>c</sub> = ½BωR² và kiểm chứng giả thuyết Faraday 1831.',
        'idle'
      );
    }

    function drawCanvas(dt) {
      if (!ctx || !canvasEl) return;
      var W = canvasEl.width;
      var H = canvasEl.height;
      ctx.clearRect(0, 0, W, H);

      // Nền dao động kí công nghiệp
      ctx.fillStyle = '#141413';
      ctx.fillRect(0, 0, W, H);

      // Lưới tọa độ Oscilloscope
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

      // Trục 0V giữa màn hình
      var midY = Math.round(H * 0.55) + 0.5;
      ctx.strokeStyle = 'rgba(243, 239, 230, 0.28)';
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(W, midY);
      ctx.stroke();

      // Đường chuẩn DC EMF và sóng điều hòa chổi quét cổ góp
      var maxEmf = 0.5 * 1.5 * ((2 * Math.PI * 600) / 60) * 0.22 * 0.22; // ~1.14 V
      var normAmp = clamp(state.emfVolts / maxEmf, 0, 1);
      var signalAmpPx = normAmp * (H * 0.36);

      state.oscPhase += dt * (1.2 + (state.rpm / 60) * 3.2);

      // Vẽ đường tín hiệu cảm ứng
      ctx.strokeStyle = '#D83B2D';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      for (var px = 0; px <= W; px += 3) {
        var k = px / 34;
        var ripple = Math.sin(k - state.oscPhase) * 0.35 + Math.cos(k * 2.1 - state.oscPhase * 1.4) * 0.12;
        var py = midY - signalAmpPx * (0.72 + ripple);
        if (px === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Thông số trực tiếp trên màn hình dao động kí
      ctx.fillStyle = '#F3EFE6';
      ctx.font = '700 10px "Be Vietnam Pro", sans-serif';
      ctx.fillText('FARADAY DYNAMO // R = 0,22 m', 10, 16);
      ctx.fillStyle = '#D83B2D';
      ctx.fillText('Ec = ' + state.emfVolts.toFixed(3) + ' V (' + (state.emfVolts * 1000).toFixed(1) + ' mV)', 10, H - 10);

      ctx.textAlign = 'right';
      ctx.fillStyle = 'rgba(243, 239, 230, 0.78)';
      ctx.fillText('ω = ' + state.omega.toFixed(1) + ' rad/s | B = ' + state.bField.toFixed(2) + ' T', W - 10, 16);
      ctx.textAlign = 'left';
    }

    function update(nowPerf) {
      var dt = Math.min(0.08, Math.max(0.001, (nowPerf - state.lastTick) / 1000));
      state.lastTick = nowPerf;

      // Xoay đĩa đồng Faraday thật (#faraday-wheel-visual) theo RPM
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
      // Công thức phân bố Planck chuẩn hóa để vẽ đồ thị phổ bức xạ vật đen
      var lamUm = lambdaNm / 1000; // đổi sang micromet
      var c2 = 14387.77;           // h*c/k_B tính theo (um * K)
      var exponent = c2 / (lamUm * tempK);
      if (exponent > 80) return 0;
      var denom = Math.pow(lamUm, 5) * (Math.exp(exponent) - 1);
      return denom > 0 ? 1 / denom : 0;
    }

    function rayleighJeansIntensity(lambdaNm, tempK, scaleFactor) {
      // Định luật cổ điển Rayleigh-Jeans: I ~ T / lambda^4 (Thảm họa cực tím khi lambda -> 0)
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

      // Trạng thái 0: Rỗng
      if (!hyp) {
        setBadge('THIẾU GIẢ THUYẾT', 'empty');
        setFeedback(
          '<strong>[TRẠNG THÁI RỖNG — CHƯA CHỌN GIẢ THUYẾT]:</strong> Vui lòng chọn một giả thuyết giải thích phổ bức xạ vật đen ở mục trên trước khi nhấn <em>Đối chiếu phổ bức xạ</em>.',
          'empty'
        );
        if (hypSelectEl) hypSelectEl.focus();
        return;
      }

      // Trạng thái 1: Sai có gợi ý
      if (hyp === 'classical_ok') {
        setBadge('SAI GIẢ THUYẾT — XEM GỢI Ý', 'wrong');
        setFeedback(
          '<strong>[BẾ TẮC CỦA VẬT LÍ CỔ ĐIỂN — THẢM HỌA CỰC TÍM]:</strong> Quan sát đường nét đứt trên đồ thị: công thức cổ điển Rayleigh–Jeans coi năng lượng bức xạ là liên tục nên khi bước sóng tiến về vùng tử ngoại (λ &lt; 400 nm), cường độ lí thuyết vọt lên vô cực — trái ngược hoàn toàn với thực nghiệm! ' +
            '<em>Gợi ý:</em> Hãy chọn giả thuyết lượng tử năng lượng của Max Planck (1900).',
          'wrong'
        );
        return;
      }

      if (hyp === 'no_temp') {
        setBadge('SAI GIẢ THUYẾT — XEM GỢI Ý', 'wrong');
        setFeedback(
          '<strong>[CHƯA ĐÚNG — VI PHẠM ĐỊNH LUẬT DỊCH CHUYỂN WIEN]:</strong> Thực nghiệm chứng minh đỉnh phổ bức xạ phụ thuộc chặt chẽ vào nhiệt độ tuyệt đối theo hệ thức <strong>λ<sub>max</sub> = b / T</strong>. Khi tăng T từ 3000 K lên 7000 K, λ<sub>max</sub> dịch chuyển từ vùng hồng ngoại (966 nm) sang vùng tử ngoại/tím (414 nm).',
          'wrong'
        );
        return;
      }

      // Trạng thái 2: Đúng có giải thích
      if (hyp === 'quantum_fix') {
        setBadge('KIỂM CHỨNG ĐÚNG', 'correct');
        setFeedback(
          '<strong>[CHÍNH XÁC — THuyết LƯỢNG TỬ NĂNG LƯỢNG MAX PLANCK (1900)]:</strong> Để giải quyết sự bế tắc của Vật lí cổ điển ("Thảm họa cực tím"), năm 1900 Max Planck đề xuất năng lượng bức xạ điện từ không phát ra liên tục mà theo từng lượng nhỏ gián đoạn gọi là <strong>lượng tử năng lượng ε = hf = hc/λ</strong>. ' +
            'Tại T = ' + Math.round(state.tempK) + ' K, đỉnh phổ thực nghiệm nằm tại <strong>λ<sub>max</sub> = ' +
            Math.round(state.lambdaMaxNm) + ' nm</strong> ứng với photon <strong>ε = ' + state.photonEv.toFixed(2) +
            ' eV</strong>, mở đường trực tiếp cho Vật lí hiện đại!',
          'correct'
        );
      }
    }

    function resetLab() {
      if (hypSelectEl) hypSelectEl.value = '';
      if (tempInputEl) tempInputEl.value = '5800';
      syncParameters();

      setBadge('PHỔ LƯỢNG TỬ', 'idle');
      setFeedback(
        'Thay đổi nhiệt độ tuyệt đối T (3000 K – 7000 K) để so sánh đường cong cổ điển Rayleigh–Jeans (nét đứt) với đường cong lượng tử Planck (nét liền).',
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

      var minLam = 150;  // 150 nm (UV)
      var maxLam = 2000; // 2000 nm (IR)

      function lamToX(lam) {
        return padL + ((lam - minLam) / (maxLam - minLam)) * plotW;
      }

      // Vẽ dải quang phổ khả kiến (380 nm - 750 nm)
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

      // Lưới trục bước sóng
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

      // Chuẩn hóa chiều cao theo đỉnh thực tại T hiện tại để luôn rõ hình dạng đường cong,
      // kết hợp hệ số phóng đại theo nhiệt độ để thấy rõ cường độ tăng khi T tăng
      var peakAtCurrentT = planckSpectralIntensity(state.lambdaMaxNm, state.tempK);
      var peakAt7000K = planckSpectralIntensity(CONSTANTS.WIEN_B / 7000, 7000);
      var displayScale = Math.pow(state.tempK / 7000, 0.72) / Math.max(1e-9, peakAtCurrentT);
      void peakAt7000K;

      // 1. Vẽ đường cổ điển Rayleigh-Jeans (nét đứt - Thảm họa cực tím)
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

      // 2. Vẽ đường cong lượng tử Planck 1900 (nét liền đỏ Vermilion)
      ctx.setLineDash([]);
      ctx.strokeStyle = '#D83B2D';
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

      // Đánh dấu đỉnh bức xạ Wien (lambda_max)
      var peakX = lamToX(state.lambdaMaxNm);
      var peakY = padT + plotH - peakAtCurrentT * displayScale * (plotH * 0.86);

      ctx.strokeStyle = 'rgba(216, 59, 45, 0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(peakX, peakY);
      ctx.lineTo(peakX, padT + plotH);
      ctx.stroke();

      ctx.fillStyle = '#D83B2D';
      ctx.beginPath();
      ctx.arc(peakX, peakY, 4.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Khung viền trục đồ thị
      ctx.strokeStyle = '#141413';
      ctx.lineWidth = 1.2;
      ctx.strokeRect(padL, padT, plotW, plotH);

      // Chú thích trực tiếp trên đồ thị
      ctx.textAlign = 'left';
      ctx.fillStyle = '#141413';
      ctx.font = '700 9.5px "Be Vietnam Pro", sans-serif';
      ctx.fillText('--- CỔ ĐIỂN (THẢM HỌA CỰC TÍM)', padL + 8, padT + 13);
      ctx.fillStyle = '#D83B2D';
      ctx.fillText('─── LƯỢNG TỬ PLANCK (E = hf)', padL + 196, padT + 13);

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

    // Cấu trúc lưu trữ các ký tự Poster Từ trường (Zero GC allocation trong rAF)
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
      var softening = 1400; // Tránh kì dị tại tâm hố hấp dẫn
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

      // Vẽ các đường lưới ngang bị uốn cong theo metric g_μν
      for (var r = 0; r <= rows; r++) {
        stCtx.beginPath();
        for (var c = 0; c <= cols; c++) {
          var wp = warpPoint(c * stepX, r * stepY, stMouse.x, stMouse.y);
          if (c === 0) stCtx.moveTo(wp.x, wp.y);
          else stCtx.lineTo(wp.x, wp.y);
        }
        stCtx.stroke();
      }

      // Vẽ các đường lưới dọc bị uốn cong
      for (var c2 = 0; c2 <= cols; c2++) {
        stCtx.beginPath();
        for (var r2 = 0; r2 <= rows; r2++) {
          var wp2 = warpPoint(c2 * stepX, r2 * stepY, stMouse.x, stMouse.y);
          if (r2 === 0) stCtx.moveTo(wp2.x, wp2.y);
          else stCtx.lineTo(wp2.x, wp2.y);
        }
        stCtx.stroke();
      }

      // Vẽ tia sáng bị bẻ cong (Thấu kính hấp dẫn Einstein 1915 / Eddington 1919)
      var rayBaseY = stMouse.y < H * 0.5 ? stMouse.y + 44 : stMouse.y - 44;
      rayBaseY = clamp(rayBaseY, 36, H - 36);

      stCtx.strokeStyle = '#D83B2D';
      stCtx.lineWidth = 2;
      stCtx.beginPath();
      for (var rx = 0; rx <= W; rx += 8) {
        var rayPt = warpPoint(rx, rayBaseY, stMouse.x, stMouse.y);
        if (rx === 0) stCtx.moveTo(rayPt.x, rayPt.y);
        else stCtx.lineTo(rayPt.x, rayPt.y);
      }
      stCtx.stroke();

      // Hạt photon chuyển động dọc theo đường trắc địa (geodesic)
      photon.x = (photon.x + dt * 210) % W;
      var pPos = warpPoint(photon.x, rayBaseY, stMouse.x, stMouse.y);
      stCtx.fillStyle = '#F3EFE6';
      stCtx.beginPath();
      stCtx.arc(pPos.x, pPos.y, 4, 0, Math.PI * 2);
      stCtx.fill();

      // Khối lượng gây biến dạng không-thời gian tại tâm giếng hấp dẫn
      stCtx.fillStyle = '#D83B2D';
      stCtx.beginPath();
      stCtx.arc(stMouse.x, stMouse.y, 7.5, 0, Math.PI * 2);
      stCtx.fill();
      stCtx.strokeStyle = 'rgba(216, 59, 45, 0.45)';
      stCtx.lineWidth = 1.5;
      stCtx.beginPath();
      stCtx.arc(stMouse.x, stMouse.y, 16, 0, Math.PI * 2);
      stCtx.stroke();

      // Nhãn thuyết tương đối rộng
      stCtx.fillStyle = 'rgba(243, 239, 230, 0.82)';
      stCtx.font = '700 10px "Be Vietnam Pro", sans-serif';
      stCtx.fillText('EINSTEIN 1915 // R_μν - ½Rg_μν = (8πG/c⁴)T_μν', 12, 18);
      stCtx.fillStyle = '#D83B2D';
      stCtx.fillText('TIA SÁNG BỊ BẺ CONG QUANH HỐ HẤP DẪN', 12, H - 10);
    }

    // Khởi tạo tách ký tự Poster Từ Trường (#poster-typography .poster__say[data-magnet-line])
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

        // Tách theo từ và khoảng trắng để không bao giờ vỡ dòng giữa một từ tiếng Việt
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
        // Trừ đi độ dịch chuyển hiện tại để lấy vị trí cân bằng gốc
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

      var stiffness = CONSTANTS.MAGNET_STIFFNESS; // 0.09
      var damping = CONSTANTS.MAGNET_DAMPING;     // 0.85
      var maxDeg = CONSTANTS.MAGNET_MAX_DEG;      // ±34 deg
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

            // Góc xoay tiếp tuyến đường sức từ giới hạn trong ±34deg
            var tangentAngle = Math.atan2(nx, -ny) * (180 / Math.PI);
            targetRot = clamp(tangentAngle * falloff * 0.45, -maxDeg, maxDeg);
          }
        }

        // Phương trình lò xo có cản (Spring-Damper Oscillator)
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
      // Gắn hàm toàn cục theo đúng hợp đồng window.__magnet(x, y, radius)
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
   * 6. TỰ KIỂM TRA 4 CÂU MT1–MT3 (#self-check-block) — ĐỦ 4 TRẠNG THÁI
   * ========================================================================== */
  var SelfCheckController = (function () {
    var scoreBadgeEl = null;
    var submitBtnEl = null;
    var resetBtnEl = null;
    var summaryEl = null;

    var DEFAULT_RULES = {
      sc1: {
        correct: 'b',
        hint: 'Gợi ý (MT1): Hãy nhớ lại đối tượng nghiên cứu cốt lõi của Vật lí học gồm các dạng vận động của vật chất (hạt, trường) và năng lượng, không phải cấu tạo phân tử hóa học hay tế bào sinh học.',
        explanation: 'Chính xác (MT1): Vật lí học nghiên cứu các dạng vận động tổng quát nhất của vật chất và năng lượng trên mọi quy mô từ hạ nguyên tử đến vũ trụ.'
      },
      sc2: {
        correct: 'a',
        hint: 'Gợi ý (MT2): Hãy đối chiếu 5 bước trong phương pháp thực nghiệm do Galileo Galilei xác lập tại Tháp nghiêng Pisa: Quan sát → Xác định vấn đề → Đặt giả thuyết → Thí nghiệm kiểm chứng → Kết luận.',
        explanation: 'Chính xác (MT2): Galileo Galilei đã thay thế lối suy luận triết học thuần túy của Aristotle bằng quy trình thực nghiệm 5 bước chuẩn mực, khai sinh Vật lí thực nghiệm.'
      },
      sc3: {
        correct: 'c',
        hint: 'Gợi ý (MT2): Hãy xem lại lịch sử 3 cuộc Cách mạng công nghiệp: lần 1 gắn với máy hơi nước (James Watt), lần 2 gắn với điện khí hóa (Faraday - Maxwell), và lần 3 gắn với bán dẫn & vi mạch lượng tử.',
        explanation: 'Chính xác (MT2): Nhiệt động lực học thúc đẩy Cách mạng công nghiệp lần 1; Điện từ học Faraday–Maxwell mở đường cho lần 2; và Vật lí lượng tử – bán dẫn dẫn dắt lần 3 & 4.'
      },
      sc4: {
        correct: 'b',
        hint: 'Gợi ý (MT3): Cuối thế kỉ XIX, Vật lí cổ điển bế tắc trước sự phân bố năng lượng bức xạ vật đen ở vùng bước sóng ngắn ("Thảm họa cực tím"), buộc Max Planck (1900) phải đưa ra thuyết lượng tử năng lượng.',
        explanation: 'Chính xác (MT3): Thuyết lượng tử năng lượng của Max Planck (1900) và Thuyết tương đối của Albert Einstein (1905, 1915) đã giải quyết khủng hoảng của Vật lí cổ điển và mở ra Vật lí hiện đại.'
      }
    };

    var items = [];

    function getRuleFor(key, index) {
      var data = getPhysicsData();
      var base = DEFAULT_RULES[key];
      if (data && Array.isArray(data.selfChecks) && data.selfChecks[index]) {
        var custom = data.selfChecks[index];
        return {
          correct: (custom.correct || base.correct).toLowerCase(),
          hint: custom.hint || base.hint,
          explanation: custom.explanation || base.explanation
        };
      }
      return base;
    }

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
        var rule = getRuleFor(item.key, i);

        if (!val) {
          // Trạng thái 1: Rỗng
          emptyIndices.push(i + 1);
          setItemVisualState(
            item,
            'empty',
            'CHƯA CHỌN',
            '<strong>[CẢNH BÁO CÂU TRỐNG]:</strong> Bạn chưa chọn phương án cho câu tự kiểm tra số ' +
              (i + 1) + '. Hãy chọn phương án A, B hoặc C để hệ thống đối chiếu kiến thức.'
          );
        } else if (val === rule.correct) {
          // Trạng thái 3: Đúng có giải thích
          correctCount++;
          setItemVisualState(
            item,
            'correct',
            'CHÍNH XÁC',
            '<strong>[ĐÁP ÁN ĐÚNG]:</strong> ' + rule.explanation
          );
        } else {
          // Trạng thái 2: Sai có gợi ý
          wrongIndices.push(i + 1);
          setItemVisualState(
            item,
            'wrong',
            'CHƯA ĐÚNG — XEM GỢI Ý',
            '<strong>[CHƯA CHÍNH XÁC]:</strong> ' + rule.hint
          );
        }
      }

      engineState.selfCheckScore = correctCount;
      if (scoreBadgeEl) {
        scoreBadgeEl.textContent = correctCount + ' / 4 ĐÚNG';
      }

      if (summaryEl) {
        summaryEl.hidden = false;
        summaryEl.classList.remove('is-empty', 'is-wrong', 'is-correct');

        if (emptyIndices.length > 0) {
          summaryEl.classList.add('is-empty');
          summaryEl.innerHTML =
            '<strong>[TRẠNG THÁI CHƯA HOÀN TẤT]:</strong> Bạn còn bỏ trống <strong>Câu ' +
            emptyIndices.join(', ') +
            '</strong> (Hiện đạt ' + correctCount + '/4 câu). Vui lòng chọn đủ tất cả 4 câu và nhấn kiểm tra lại.';
        } else if (correctCount === 4) {
          summaryEl.classList.add('is-correct');
          summaryEl.innerHTML =
            '<strong>[HOÀN THÀNH XUẤT SẮC 4/4 — ĐẠT CHUẨN MT1, MT2, MT3]:</strong> Bạn đã nắm vững toàn bộ tiến trình lịch sử Vật lí học, phương pháp thực nghiệm Galileo, vai trò của Vật lí trong các cuộc Cách mạng công nghiệp và bước ngoặt ra đời Vật lí hiện đại.';
        } else {
          summaryEl.classList.add('is-wrong');
          summaryEl.innerHTML =
            '<strong>[KẾT QUẢ: ' + correctCount + '/4 CÂU ĐÚNG]:</strong> Hãy đọc kĩ phần gợi ý ở <strong>Câu ' +
            wrongIndices.join(', ') +
            '</strong> để điều chỉnh lại phương án và đối chiếu một lần nữa.';
        }
      }
    }

    function resetAll() {
      for (var i = 0; i < items.length; i++) {
        var item = items[i];
        if (item.inputEl) item.inputEl.value = '';
        setItemVisualState(item, 'idle', 'CHƯA KIỂM TRA', '');
      }
      engineState.selfCheckScore = 0;
      if (scoreBadgeEl) scoreBadgeEl.textContent = '0 / 4 ĐÚNG';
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
        var cardEl = inputEl ? inputEl.closest('.sc-card, .self-check__item, article, div') : null;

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
   * 7. 3 CÂU QUIZ NHÓM 1 (#quiz-block) — ĐỦ 4 TRẠNG THÁI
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
          A: 'Gợi ý: Isaac Newton là tác giả của Thuyết hạt ánh sáng (Corpuscular Theory) chứ không phải người xây dựng thuyết sóng ánh sáng năm 1678.',
          C: 'Gợi ý: Galileo Galilei chế tạo kính thiên văn khúc xạ và nghiên cứu cơ học rơi tự do, chưa đề xuất nguyên lí sóng ánh sáng.',
          D: 'Gợi ý: James Clerk Maxwell thống nhất điện từ trường năm 1865 (thế kỉ XIX), còn thuyết sóng ánh sáng cơ học được đề xuất từ năm 1678.'
        },
        defaultHint: 'Gợi ý: Nhà vật lí người Hà Lan nào đã công bố nguyên lí tâm sóng thứ cấp (Nguyên lí Huygens) vào năm 1678?',
        explanation: 'Chính xác! Christiaan Huygens (1629–1695) đã xây dựng Thuyết sóng ánh sáng vào năm 1678 (xuất bản trong "Traité de la Lumière" năm 1690), giải thích thành công hiện tượng phản xạ và khúc xạ ánh sáng.'
      },
      {
        name: 'quiz2',
        stateId: 'q2-state',
        feedbackId: 'q2-feedback',
        correct: 'D',
        hints: {
          A: 'Gợi ý: Heinrich Hertz là người đầu tiên tạo ra sóng điện từ trong phòng thí nghiệm năm 1887, nhưng chưa chế tạo máy thu sóng vô tuyến thông tin thực tế năm 1895.',
          B: 'Gợi ý: Guglielmo Marconi phát triển hệ thống điện báo vô tuyến thương mại xuyên Đại Tây Dương sau đó, còn chiếc máy thu sóng vô tuyến đầu tiên được trình diễn ngày 7/5/1895 tại Nga.',
          C: 'Gợi ý: Nikola Tesla nghiên cứu dòng điện xoay chiều và cuộn cảm cao tần, không phải tác giả trình diễn máy thu sóng vô tuyến đầu tiên ngày 7/5/1895.'
        },
        defaultHint: 'Gợi ý: Nhà vật lí người Nga nào đã trình diễn máy thu sóng vô tuyến đầu tiên vào ngày 7/5/1895 và truyền bản tin vô tuyến đầu tiên năm 1896?',
        explanation: 'Chính xác! Aleksandr Stepanovich Popov (1859–1906) đã chế tạo và trình diễn thành công máy thu sóng vô tuyến đầu tiên vào ngày 7/5/1895 tại Saint Petersburg, mở ra kỉ nguyên thông tin liên lạc không dây.'
      },
      {
        name: 'quiz3',
        stateId: 'q3-state',
        feedbackId: 'q3-feedback',
        correct: 'C',
        hints: {
          A: 'Gợi ý: James Watt hoàn thiện máy hơi nước năm 1765 khởi đầu Cách mạng công nghiệp lần thứ nhất, không phải người hóa lỏng khí Clo.',
          B: 'Gợi ý: Étienne Lenoir chế tạo động cơ đốt trong chạy khí đốt năm 1860, không phải nhà bác học nghiên cứu hóa lỏng khí Clo.',
          D: 'Gợi ý: Rudolf Diesel phát minh động cơ Diesel năm 1897, không phải người thực hiện thí nghiệm hóa lỏng khí Clo và Amoniac.'
        },
        defaultHint: 'Gợi ý: Ngoài việc khám phá cảm ứng điện từ (1831), nhà bác học người Anh nào còn nén và làm lạnh thành công khí Clo cùng nhiều chất khí khác thành chất lỏng (1823–1842)?',
        explanation: 'Chính xác! Michael Faraday (1791–1867) không chỉ phát hiện hiện tượng cảm ứng điện từ mà còn là người tiên phong hóa lỏng khí Clo (và nhiều khí như NH₃, CO₂, SO₂) bằng phương pháp nén áp suất cao kết hợp làm lạnh sâu (1823–1842), đặt nền móng cho kĩ thuật làm lạnh công nghiệp.'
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
        var label = radios[i].closest('label, .quiz-option');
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
          // Trạng thái 1: Rỗng
          emptyList.push(i + 1);
          setQuestionState(
            rule,
            'empty',
            'CHƯA CHỌN',
            '<strong>[CẢNH BÁO CÂU TRỐNG]:</strong> Bạn chưa chọn đáp án cho Câu hỏi ' +
              (i + 1) + '. Vui lòng tích chọn một trong 4 phương án A, B, C hoặc D.'
          );
        } else if (val === rule.correct) {
          // Trạng thái 3: Đúng có giải thích
          correctCount++;
          setQuestionState(
            rule,
            'correct',
            'CHÍNH XÁC',
            '<strong>[ĐÁP ÁN ĐÚNG — PHƯƠNG ÁN ' + rule.correct + ']:</strong> ' + rule.explanation
          );
        } else {
          // Trạng thái 2: Sai có gợi ý riêng theo từng phương án nhiễu
          wrongList.push(i + 1);
          var specificHint = (rule.hints && rule.hints[val]) || rule.defaultHint;
          setQuestionState(
            rule,
            'wrong',
            'CHƯA ĐÚNG — XEM GỢI Ý',
            '<strong>[PHƯƠNG ÁN ' + val + ' CHƯA ĐÚNG]:</strong> ' + specificHint
          );
        }
      }

      engineState.quizScore = correctCount;
      if (scoreBadgeEl) {
        scoreBadgeEl.textContent = correctCount + ' / 3 ĐÚNG';
      }

      if (summaryEl) {
        summaryEl.hidden = false;
        summaryEl.classList.remove('is-empty', 'is-wrong', 'is-correct');

        if (emptyList.length > 0) {
          summaryEl.classList.add('is-empty');
          summaryEl.innerHTML =
            '<strong>[CÒN THIẾU CÂU TRẢ LỜI]:</strong> Bạn chưa chọn phương án cho <strong>Câu ' +
            emptyList.join(', ') +
            '</strong>. Hãy hoàn thành tất cả 3 câu trắc nghiệm Nhóm 1 để nhận đánh giá tổng kết.';
        } else if (correctCount === 3) {
          summaryEl.classList.add('is-correct');
          summaryEl.innerHTML =
            '<strong>[TUYỆT ĐỐI 3 / 3 — NHÓM 1 HOÀN THÀNH XUẤT SẮC]:</strong> Bạn đã xác định chính xác ba cột mốc lịch sử trọng đại: Thuyết sóng ánh sáng của <em>Christiaan Huygens (1678)</em>, Máy thu sóng vô tuyến đầu tiên của <em>Aleksandr Popov (1895)</em> và thành tựu hóa lỏng khí Clo của <em>Michael Faraday (1842)</em>!';
        } else {
          summaryEl.classList.add('is-wrong');
          summaryEl.innerHTML =
            '<strong>[ĐẠT ' + correctCount + ' / 3 CÂU ĐÚNG]:</strong> Hãy xem kĩ gợi ý lịch sử ở <strong>Câu ' +
            wrongList.join(', ') +
            '</strong> và chọn lại phương án chính xác.';
        }
      }
    }

    function resetQuiz() {
      for (var i = 0; i < QUIZ_RULES.length; i++) {
        var rule = QUIZ_RULES[i];
        var radios = document.querySelectorAll('input[name="' + rule.name + '"]');
        for (var r = 0; r < radios.length; r++) {
          radios[r].checked = false;
          var label = radios[r].closest('label, .quiz-option');
          if (label) label.classList.remove('is-selected', 'is-correct', 'is-wrong');
        }
        setQuestionState(rule, 'idle', 'CHƯA TRẢ LỜI', '');
      }

      engineState.quizScore = 0;
      if (scoreBadgeEl) scoreBadgeEl.textContent = '0 / 3 ĐÚNG';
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

      // Highlight phương án ngay khi học sinh click chọn radio
      for (var i = 0; i < QUIZ_RULES.length; i++) {
        (function (rule) {
          var radios = document.querySelectorAll('input[name="' + rule.name + '"]');
          for (var r = 0; r < radios.length; r++) {
            radios[r].addEventListener('change', function () {
              for (var k = 0; k < radios.length; k++) {
                var lbl = radios[k].closest('label, .quiz-option');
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
    var activeItems = []; // Mảng chứa tối đa 30 vật thể { body, domEl, w, h, isPoster }
    var posterItem = null;
    var chipCursor = 0;
    var fieldWidth = 960;
    var fieldHeight = 460;

    function createHexagonVertices(w, h) {
      var rx = w * 0.5;
      var ry = h * 0.5;
      var verts = [];
      for (var i = 0; i < 6; i++) {
        var ang = (i * Math.PI) / 3;
        verts.push({
          x: rx * Math.cos(ang),
          y: ry * Math.sin(ang)
        });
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
        gravityStateEl.textContent = 'TRỌNG TRƯỜNG: PHẢN TRỌNG LỰC (g = -0.2G)';
        gravityStateEl.classList.add('is-antigravity');
      } else {
        gravityStateEl.textContent = 'TRỌNG TRƯỜNG: CHUẨN TRÁI ĐẤT (g = 1.0G)';
        gravityStateEl.classList.remove('is-antigravity');
      }
    }

    function buildWalls() {
      if (!fieldEl) return;
      var rect = fieldEl.getBoundingClientRect();
      fieldWidth = Math.max(320, rect.width || 960);
      fieldHeight = Math.max(280, rect.height || 460);

      if (useNativeMatter && window.Matter) {
        var Matter = window.Matter;
        if (walls.length > 0) {
          Matter.World.remove(world, walls);
        }
        var thickness = 80;
        var opts = { isStatic: true, restitution: 0.55, friction: 0.2 };
        walls = [
          // Sàn dưới
          Matter.Bodies.rectangle(fieldWidth * 0.5, fieldHeight + thickness * 0.5, fieldWidth + 200, thickness, opts),
          // Trần trên (giữ vật thể không bay mất khi phản trọng lực g = -0.2)
          Matter.Bodies.rectangle(fieldWidth * 0.5, -thickness * 0.5, fieldWidth + 200, thickness, opts),
          // Tường trái
          Matter.Bodies.rectangle(-thickness * 0.5, fieldHeight * 0.5, thickness, fieldHeight * 2, opts),
          // Tường phải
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
      el.style.color = chip.textColor || '#F3EFE6';
      el.style.border = '1.5px solid #141413';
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
      } else {
        el.style.borderRadius = '2px';
      }

      var formulaSpan = document.createElement('span');
      formulaSpan.className = 'matter-chip__formula';
      formulaSpan.style.fontWeight = '800';
      formulaSpan.style.fontSize = '12px';
      formulaSpan.style.lineHeight = '1.15';
      formulaSpan.style.letterSpacing = '-0.02em';
      formulaSpan.style.textAlign = 'center';
      formulaSpan.textContent = chip.formula;

      var metaSpan = document.createElement('span');
      metaSpan.className = 'matter-chip__meta';
      metaSpan.style.fontSize = '9px';
      metaSpan.style.fontWeight = '600';
      metaSpan.style.opacity = '0.86';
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
      var spawnX = clamp(x, w * 0.5 + 8, fieldWidth - w * 0.5 - 8);
      var spawnY = clamp(y, h * 0.5 + 8, fieldHeight - h * 0.5 - 8);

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
          var hexVerts = createHexagonVertices(w, h);
          bodyObj = Matter.Bodies.fromVertices(spawnX, spawnY, [hexVerts], physOpts);
        } else if (chip.shape === 'triangle') {
          var triVerts = createTriangleVertices(w, h);
          bodyObj = Matter.Bodies.fromVertices(spawnX, spawnY, [triVerts], physOpts);
        }

        // Fallback an toàn nếu Matter.Bodies.fromVertices trả về null khi thiếu poly-decomp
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
        // Fallback rigid-body nhẹ nếu Matter.js không tải được
        bodyObj = {
          position: { x: spawnX, y: spawnY },
          velocity: { x: (Math.random() - 0.5) * 4, y: 0 },
          angle: (Math.random() - 0.5) * 0.3,
          angularVelocity: (Math.random() - 0.5) * 0.05
        };
      }

      activeItems.push({
        body: bodyObj,
        domEl: domEl,
        w: w,
        h: h
      });

      updateHudCount();
    }

    function dropPosterBody() {
      if (!posterProxyEl || !fieldEl) return;
      engineState.posterDropped = true;

      var rect = posterProxyEl.getBoundingClientRect();
      var w = Math.max(160, rect.width || 240);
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

      posterItem = {
        body: bodyObj,
        domEl: posterProxyEl,
        w: w,
        h: h
      };
    }

    function spawnBurst(count) {
      var n = clamp(parseInt(count, 10) || 6, 1, CONSTANTS.MAX_MATTER_BODIES);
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

        // Tạo xung lực nhẹ hướng lên khi vừa chuyển sang phản trọng lực để đánh thức các vật đang nằm nghỉ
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

      // Click vào sân chơi #matter-field để thả chip công thức tại đúng tọa độ chuột
      fieldEl.addEventListener('click', function (e) {
        if (e.target && e.target.closest('button, a, input, select')) return;
        var rect = fieldEl.getBoundingClientRect();
        var clickX = e.clientX - rect.left;
        var clickY = e.clientY - rect.top;
        spawnChipAt(clickX, clickY);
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

      // Khởi tạo sẵn 7 chip định luật tiêu biểu khi mở trang và kích hoạt khối Poster Proxy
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

    // Nếu không có Lenis gọi setScrollVelocity trong 140ms qua, tự suy giảm mượt về 0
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
      // Chỉ tự tính velocity khi app.js không vừa truyền vào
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

  /* ==========================================================================
   * 10. XUẤT API TOÀN CỤC window.PHYSICS_ENGINE & TỰ ĐỘNG KHỞI CHẠY AN TOÀN
   * ========================================================================== */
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