/* ==========================================================================
   FORMAT // OBYS EDITORIAL ENGINE FOR VẬT LÍ 10 (NHÓM 1)
   Includes: GSAP ScrollTrigger Kinetic Type & Pinned Horizontal Scroll,
             Full-Screen Matter.js Typography Gravity Arena,
             Rotating SVG Geocentric/Heliocentric Orbit,
             Full-Viewport Spacetime Curvature Canvas
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. TACTILE WEB AUDIO ("Click... Clack...")
     -------------------------------------------------------------------------- */
  let soundOn = false;
  let audioCtx = null;

  function playClickClack(freq = 950, dur = 0.016) {
    if (!soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.09, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch (e) {}
  }

  /* --------------------------------------------------------------------------
     2. PRELOADER & LIVE CLOCK
     -------------------------------------------------------------------------- */
  const preloader = document.getElementById('preloader');
  const preCount = document.getElementById('preCount');
  let pct = 0;
  const preTimer = setInterval(() => {
    pct += Math.floor(Math.random() * 22) + 11;
    if (pct >= 100) {
      pct = 100;
      clearInterval(preTimer);
      setTimeout(() => preloader.classList.add('done'), 220);
    }
    preCount.textContent = String(pct).padStart(3, '0');
  }, 40);

  const liveClock = document.getElementById('liveClock');
  setInterval(() => {
    const now = new Date();
    liveClock.textContent = now.toTimeString().split(' ')[0];
  }, 1000);

  /* --------------------------------------------------------------------------
     3. LENIS SMOOTH SCROLL + GSAP SCROLLTRIGGER INTEGRATION
     -------------------------------------------------------------------------- */
  const hasGSAP = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
  if (hasGSAP) {
    gsap.registerPlugin(ScrollTrigger);
  }

  let lenis = null;
  const velocityTag = document.getElementById('velocityTag');

  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.15,
      smoothWheel: true
    });

    if (hasGSAP) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    } else {
      function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);
    }

    lenis.on('scroll', (e) => {
      const v = Math.round(Math.abs(e.velocity * 55));
      velocityTag.textContent = `v = ${v} px/s`;
    });
  }

  /* --------------------------------------------------------------------------
     4. GSAP SCROLLTRIGGER ANIMATIONS (KINETIC TYPE, ORBIT, HORIZONTAL PIN)
     -------------------------------------------------------------------------- */
  if (hasGSAP) {
    // 4.1 Cover Kinetic Typography Parallax Split
    document.querySelectorAll('.giant-word[data-speed]').forEach((word) => {
      const speed = parseFloat(word.getAttribute('data-speed'));
      gsap.to(word, {
        x: speed,
        ease: 'none',
        scrollTrigger: {
          trigger: '#sec-intro',
          start: 'top top',
          end: 'bottom top',
          scrub: true
        }
      });
    });

    // 4.2 Format 01: Circle Orbit Rotation on Scroll
    gsap.to('#rotatingRings', {
      rotation: 360,
      transformOrigin: '300px 300px',
      ease: 'none',
      scrollTrigger: {
        trigger: '#sec-circle',
        start: 'top bottom',
        end: 'bottom top',
        scrub: 1
      }
    });

    // 4.3 Format 03: Pinned Horizontal Scroll across 4 Industrial Revolutions
    const hTrack = document.getElementById('hTrack');
    const hSection = document.getElementById('sec-horizontal');
    if (hTrack && hSection) {
      gsap.to(hTrack, {
        xPercent: -75, // Move 3 panels left out of 4 (400vw -> -300vw)
        ease: 'none',
        scrollTrigger: {
          trigger: hSection,
          pin: true,
          scrub: 1,
          end: () => '+=' + (window.innerWidth * 2.8)
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
     5. SECTION TRACKING & HYBRID [ENTER] NAVIGATION
     -------------------------------------------------------------------------- */
  const mainSections = [
    document.getElementById('sec-intro'),
    document.getElementById('sec-circle'),
    document.getElementById('sec-vertical'),
    document.getElementById('sec-horizontal'),
    document.getElementById('sec-quantum'),
    document.getElementById('sec-quiz')
  ].filter(Boolean);

  let currentSecIdx = 0;
  const activeFormatTag = document.getElementById('activeFormatTag');
  const scrollFill = document.getElementById('scrollFill');

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollFill.style.width = `${Math.min(100, (scrollTop / maxScroll) * 100)}%`;

    const mid = scrollTop + window.innerHeight * 0.45;
    mainSections.forEach((sec, idx) => {
      const top = sec.offsetTop;
      const bottom = top + sec.offsetHeight;
      if (mid >= top && mid < bottom && currentSecIdx !== idx) {
        currentSecIdx = idx;
        activeFormatTag.textContent = sec.getAttribute('data-format') || `FMT // 0${idx}`;
        playClickClack(780, 0.014);
      }
    });
  }, { passive: true });

  function goToSection(idx) {
    const targetIdx = Math.max(0, Math.min(mainSections.length - 1, idx));
    const el = mainSections[targetIdx];
    if (!el) return;
    playClickClack(1150, 0.02);
    if (lenis) {
      lenis.scrollTo(el, { offset: -48 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }

  document.getElementById('btnPrevSec').addEventListener('click', () => goToSection(currentSecIdx - 1));
  document.getElementById('btnNextSec').addEventListener('click', () => goToSection(currentSecIdx + 1));

  /* --------------------------------------------------------------------------
     6. OBYS MODE TOGGLES ([N] NOTES, [E] ELI6, [S] SOUND)
     -------------------------------------------------------------------------- */
  const btnNotes = document.getElementById('btnNotes');
  const btnEli6 = document.getElementById('btnEli6');
  const btnSound = document.getElementById('btnSound');

  function toggleNotes() {
    const isOn = document.body.getAttribute('data-notes') === 'on';
    document.body.setAttribute('data-notes', isOn ? 'off' : 'on');
    btnNotes.classList.toggle('active', !isOn);
    playClickClack(980, 0.02);
  }

  function toggleEli6() {
    const isOn = document.body.getAttribute('data-eli6') === 'on';
    document.body.setAttribute('data-eli6', isOn ? 'off' : 'on');
    btnEli6.classList.toggle('active', !isOn);
    playClickClack(1250, 0.022);
  }

  function toggleSound() {
    soundOn = !soundOn;
    btnSound.classList.toggle('active', soundOn);
    btnSound.textContent = `[S] SOUND: ${soundOn ? 'ON' : 'OFF'}`;
    if (soundOn) playClickClack(1350, 0.025);
  }

  btnNotes.addEventListener('click', toggleNotes);
  btnEli6.addEventListener('click', toggleEli6);
  btnSound.addEventListener('click', toggleSound);

  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (e.key === 'Enter' || e.key === 'ArrowRight') {
      e.preventDefault();
      goToSection(currentSecIdx + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToSection(currentSecIdx - 1);
    } else if (e.key.toLowerCase() === 'n') toggleNotes();
    else if (e.key.toLowerCase() === 'e') toggleEli6();
    else if (e.key.toLowerCase() === 's') toggleSound();
  });

  /* --------------------------------------------------------------------------
     7. CUSTOM PILL CURSOR
     -------------------------------------------------------------------------- */
  const cDot = document.getElementById('cDot');
  const cPill = document.getElementById('cPill');
  const cText = document.getElementById('cText');

  window.addEventListener('mousemove', (e) => {
    cDot.style.left = `${e.clientX}px`;
    cDot.style.top = `${e.clientY}px`;
    cPill.style.left = `${e.clientX}px`;
    cPill.style.top = `${e.clientY}px`;
  });

  document.querySelectorAll('[data-cursor]').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cPill.classList.add('active');
      cText.textContent = el.getAttribute('data-cursor');
    });
    el.addEventListener('mouseleave', () => {
      cPill.classList.remove('active');
    });
  });

  /* --------------------------------------------------------------------------
     8. FORMAT 01: INTERACTIVE CIRCLE (GEOCENTRIC VS HELIOCENTRIC)
     -------------------------------------------------------------------------- */
  const cosmoModes = {
    geocentric: {
      title: 'TRÁI ĐẤT',
      sub: '(ĐỊA TÂM)',
      coreColor: '#111111',
      f1: '<strong>Quan niệm cũ:</strong> Vật nặng rơi nhanh hơn vật nhẹ (Aristotle).',
      f2: '<strong>Quan niệm cũ:</strong> Phải có lực tác dụng liên tục vật mới duy trì chuyển động.',
      f3: '<strong>Mô hình:</strong> Trái Đất đứng yên ở tâm vũ trụ, Mặt Trời quay quanh Trái Đất.'
    },
    heliocentric: {
      title: 'MẶT TRỜI',
      sub: '(NHẬT TÂM)',
      coreColor: '#ff3b00',
      f1: '<strong>Thực nghiệm (Galileo):</strong> Mọi vật rơi tự do với cùng gia tốc g như nhau.',
      f2: '<strong>Quán tính:</strong> Vật tự duy trì chuyển động thẳng đều khi không có lực tác dụng.',
      f3: '<strong>Mô hình đúng:</strong> Trái Đất và các hành tinh quay quanh Mặt Trời.'
    }
  };

  let currentCosmo = 'geocentric';
  function applyCosmo(mode) {
    currentCosmo = mode;
    const d = cosmoModes[mode];
    document.querySelectorAll('[data-cosmo]').forEach((b) => {
      b.classList.toggle('active', b.getAttribute('data-cosmo') === mode);
    });
    document.getElementById('coreTitle').textContent = d.title;
    document.getElementById('coreSub').textContent = d.sub;
    document.getElementById('coreCircle').style.fill = d.coreColor;
    document.getElementById('cosmoFact1').innerHTML = d.f1;
    document.getElementById('cosmoFact2').innerHTML = d.f2;
    document.getElementById('cosmoFact3').innerHTML = d.f3;
    playClickClack(1080, 0.02);
  }

  document.querySelectorAll('[data-cosmo]').forEach((btn) => {
    btn.addEventListener('click', () => applyCosmo(btn.getAttribute('data-cosmo')));
  });

  document.getElementById('orbitSvg').addEventListener('click', () => {
    applyCosmo(currentCosmo === 'geocentric' ? 'heliocentric' : 'geocentric');
  });

  /* --------------------------------------------------------------------------
     9. FORMAT 02: FULL-SCREEN MATTER.JS TYPOGRAPHIC GRAVITY ARENA
     -------------------------------------------------------------------------- */
  const stageEl = document.getElementById('fullPhysicsStage');
  if (typeof Matter !== 'undefined' && stageEl) {
    const { Engine, Render, Runner, Bodies, Composite, Mouse, MouseConstraint, Body, Events } = Matter;
    const engine = Engine.create();
    const w = stageEl.clientWidth || window.innerWidth;
    const h = stageEl.clientHeight || 520;

    const render = Render.create({
      element: stageEl,
      engine: engine,
      options: {
        width: w,
        height: h,
        wireframes: false,
        background: 'transparent'
      }
    });

    // Arena Walls
    const wallStyle = { isStatic: true, render: { fillStyle: '#111111' } };
    const floor = Bodies.rectangle(w / 2, h + 20, w * 2, 60, wallStyle);
    const ceil = Bodies.rectangle(w / 2, -40, w * 2, 60, wallStyle);
    const leftW = Bodies.rectangle(-30, h / 2, 60, h * 2, wallStyle);
    const rightW = Bodies.rectangle(w + 30, h / 2, 60, h * 2, wallStyle);

    // Create Custom Labeled Physics Blocks & Spheres
    const labeledBodies = [];

    function makeBlock(x, y, bw, bh, label, bg, fg) {
      const b = Bodies.rectangle(x, y, bw, bh, {
        restitution: 0.55,
        frictionAir: 0.002,
        chamfer: { radius: 4 },
        render: { fillStyle: bg, strokeStyle: '#111111', lineWidth: 2 }
      });
      b.customLabel = label;
      b.customFg = fg;
      b.customFont = '800 22px "Syne", sans-serif';
      labeledBodies.push(b);
      return b;
    }

    function makeBall(x, y, r, label, bg, fg) {
      const b = Bodies.circle(x, y, r, {
        restitution: 0.72,
        frictionAir: 0.001,
        render: { fillStyle: bg, strokeStyle: '#111111', lineWidth: 2 }
      });
      b.customLabel = label;
      b.customFg = fg;
      b.customFont = '700 15px "JetBrains Mono", monospace';
      labeledBodies.push(b);
      return b;
    }

    const bNewton = makeBlock(w * 0.25, 80, 210, 68, 'NEWTON', '#111111', '#e6e3dd');
    const bGalileo = makeBlock(w * 0.5, 120, 220, 68, 'GALILEO', '#ff3b00', '#ffffff');
    const bFormula = makeBlock(w * 0.72, 90, 190, 64, 'F = m · a', '#dcd8d0', '#111111');
    const bGravity = makeBlock(w * 0.38, 190, 210, 58, 'g = 9.8 m/s²', '#111111', '#ff3b00');

    const heavySphere = makeBall(w * 0.35, 50, 54, '10 KG', '#ff3b00', '#ffffff');
    const lightSphere = makeBall(w * 0.65, 50, 28, '1 KG', '#111111', '#ffffff');

    Composite.add(engine.world, [
      floor, ceil, leftW, rightW,
      bNewton, bGalileo, bFormula, bGravity,
      heavySphere, lightSphere
    ]);

    // Mouse Drag (with Wheel Event Unbound so page scrolling NEVER gets stuck!)
    const mouse = Mouse.create(render.canvas);
    mouse.element.removeEventListener('mousewheel', mouse.mousewheel);
    mouse.element.removeEventListener('DOMMouseScroll', mouse.mousewheel);
    mouse.element.removeEventListener('wheel', mouse.mousewheel);

    const mouseConstraint = MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: { stiffness: 0.2, render: { visible: false } }
    });
    Composite.add(engine.world, mouseConstraint);

    // Draw Typography directly onto Physics Bodies
    Events.on(render, 'afterRender', () => {
      const ctx = render.context;
      labeledBodies.forEach((b) => {
        ctx.save();
        ctx.translate(b.position.x, b.position.y);
        ctx.rotate(b.angle);
        ctx.font = b.customFont;
        ctx.fillStyle = b.customFg;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(b.customLabel, 0, 0);
        ctx.restore();
      });
    });

    Render.run(render);
    Runner.run(Runner.create(), engine);

    // Gravity Switch Buttons
    document.querySelectorAll('[data-g]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-g]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        engine.gravity.y = parseFloat(btn.getAttribute('data-g'));
        playClickClack(920, 0.02);
      });
    });

    // Simultaneous Pisa Tower Drop
    document.getElementById('btnPisaDrop').addEventListener('click', () => {
      engine.gravity.y = 1;
      Body.setPosition(heavySphere, { x: w * 0.4, y: 60 });
      Body.setVelocity(heavySphere, { x: 0, y: 0 });
      Body.setPosition(lightSphere, { x: w * 0.6, y: 60 });
      Body.setVelocity(lightSphere, { x: 0, y: 0 });
      playClickClack(1300, 0.025);
    });
  }

  /* --------------------------------------------------------------------------
     10. FORMAT 04: FULL-VIEWPORT SPACETIME & QUANTUM FIELD CANVAS
     -------------------------------------------------------------------------- */
  const qCanvas = document.getElementById('fullQuantumCanvas');
  const qFreqRange = document.getElementById('qFreqRange');
  const qFreqLabel = document.getElementById('qFreqLabel');
  const qEnergyLabel = document.getElementById('qEnergyLabel');
  let freqMultiplier = 1.2;

  if (qFreqRange) {
    qFreqRange.addEventListener('input', () => {
      const f = parseInt(qFreqRange.value, 10);
      qFreqLabel.textContent = `${f} THz`;
      const eVal = (6.626 * f * 1e-3).toFixed(2);
      qEnergyLabel.textContent = `${eVal} × 10⁻¹⁹ J`;
      freqMultiplier = f / 500;
    });
  }

  if (qCanvas) {
    const ctx = qCanvas.getContext('2d');
    let cw = (qCanvas.width = qCanvas.parentElement.clientWidth || window.innerWidth);
    let ch = (qCanvas.height = qCanvas.parentElement.clientHeight || window.innerHeight);
    let mPos = { x: cw / 2, y: ch / 2, active: false };
    let phase = 0;

    window.addEventListener('resize', () => {
      cw = qCanvas.width = qCanvas.parentElement.clientWidth || window.innerWidth;
      ch = qCanvas.height = qCanvas.parentElement.clientHeight || window.innerHeight;
    });

    qCanvas.parentElement.addEventListener('mousemove', (e) => {
      const r = qCanvas.getBoundingClientRect();
      mPos.x = e.clientX - r.left;
      mPos.y = e.clientY - r.top;
      mPos.active = true;
    });

    function renderQuantumGrid() {
      ctx.clearRect(0, 0, cw, ch);
      phase += 0.04 * freqMultiplier;

      const step = 42;
      ctx.strokeStyle = 'rgba(242, 239, 233, 0.14)';
      ctx.lineWidth = 1;

      // Spacetime Curvature Grid
      for (let x = 0; x <= cw; x += step) {
        ctx.beginPath();
        for (let y = 0; y <= ch; y += 16) {
          const dx = x - mPos.x;
          const dy = y - mPos.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          const pull = mPos.active ? Math.max(0, (220 - d) / 220) : 0;
          const wx = x - dx * pull * 0.48;
          const wy = y - dy * pull * 0.48;
          if (y === 0) ctx.moveTo(wx, wy);
          else ctx.lineTo(wx, wy);
        }
        ctx.stroke();
      }

      for (let y = 0; y <= ch; y += step) {
        ctx.beginPath();
        for (let x = 0; x <= cw; x += 16) {
          const dx = x - mPos.x;
          const dy = y - mPos.y;
          const d = Math.sqrt(dx * dx + dy * dy);
          const pull = mPos.active ? Math.max(0, (220 - d) / 220) : 0;
          const wx = x - dx * pull * 0.48;
          const wy = y - dy * pull * 0.48;
          if (x === 0) ctx.moveTo(wx, wy);
          else ctx.lineTo(wx, wy);
        }
        ctx.stroke();
      }

      // Photon Wave Packet across center
      ctx.beginPath();
      ctx.strokeStyle = '#ff3b00';
      ctx.lineWidth = 2.5;
      for (let x = 0; x < cw; x += 4) {
        const env = Math.exp(-Math.pow((x - cw / 2) / (cw * 0.22), 2));
        const y = ch * 0.45 + Math.sin(x * 0.03 * freqMultiplier - phase * 2.5) * 90 * env;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      requestAnimationFrame(renderQuantumGrid);
    }

    renderQuantumGrid();
  }

  /* --------------------------------------------------------------------------
     11. FORMAT 05: SWISS SPECIFICATION TABLE QUIZ
     -------------------------------------------------------------------------- */
  const specQuestions = [
    {
      q: '01 // Nhà bác học nào đã dùng thí nghiệm tại tháp nghiêng Pisa để bác bỏ quan niệm của Aristotle và khai sinh phương pháp thực nghiệm?',
      opts: ['Archimedes', 'Galileo Galilei', 'Isaac Newton', 'Max Planck'],
      ans: 1,
      exp: 'Galileo Galilei (1564–1642) đã kiểm chứng bằng thực nghiệm rằng mọi vật rơi tự do với cùng gia tốc, mở đầu cho Vật lí thực nghiệm.'
    },
    {
      q: '02 // Khám phá về hiện tượng Cảm ứng điện từ (Faraday) và trường điện từ (Maxwell) là nền tảng trực tiếp của cuộc Cách mạng Công nghiệp nào?',
      opts: ['CMCN lần thứ nhất (1.0)', 'CMCN lần thứ hai (2.0)', 'CMCN lần thứ ba (3.0)', 'CMCN lần thứ tư (4.0)'],
      ans: 1,
      exp: 'CMCN 2.0 (cuối thế kỷ XIX) gắn liền với điện khí hóa, máy phát điện và động cơ điện dựa trên định luật Faraday & Maxwell.'
    },
    {
      q: '03 // Năm 1900, Max Planck mở đầu cho Vật lí hiện đại khi đề xuất giả thuyết nào?',
      opts: [
        'Thuyết Địa tâm',
        'Định luật vạn vật hấp dẫn',
        'Năng lượng bức xạ phát ra theo từng lượng rời rạc (Lượng tử năng lượng E = h·f)',
        'Động cơ hơi nước'
      ],
      ans: 2,
      exp: 'Thuyết lượng tử năng lượng (E = h·f) của Max Planck năm 1900 là cột mốc khai sinh Cơ học lượng tử và Vật lí hiện đại.'
    },
    {
      q: '04 // Hai trụ cột lớn nhất của Vật lí hiện đại (từ thế kỷ XX đến nay) là gì?',
      opts: [
        'Tĩnh học và Quang hình học',
        'Thuyết tương đối (Einstein) và Cơ học lượng tử (Planck, Bohr...)',
        'Nhiệt học và Thủy tĩnh học',
        'Triết học tự nhiên và Thuyết Địa tâm'
      ],
      ans: 1,
      exp: 'Thuyết tương đối nghiên cứu vũ trụ vĩ mô & vận tốc gần tốc độ ánh sáng; Cơ học lượng tử nghiên cứu thế giới vi mô của nguyên tử và hạt hạ nguyên tử.'
    }
  ];

  const specQuizList = document.getElementById('specQuizList');
  const scoreCounter = document.getElementById('scoreCounter');
  let quizScore = 0;

  function buildSpecQuiz() {
    quizScore = 0;
    scoreCounter.textContent = `0 / ${specQuestions.length}`;
    specQuizList.innerHTML = '';

    specQuestions.forEach((item) => {
      const row = document.createElement('div');
      row.className = 'spec-q-row';

      const qTitle = document.createElement('div');
      qTitle.className = 'spec-q-title';
      qTitle.textContent = item.q;

      const optsWrap = document.createElement('div');
      optsWrap.className = 'spec-q-opts';

      const expEl = document.createElement('div');
      expEl.className = 'spec-q-explain';
      expEl.textContent = `→ GIẢI THÍCH: ${item.exp}`;

      item.opts.forEach((optText, idx) => {
        const btn = document.createElement('button');
        btn.className = 'spec-opt-btn';
        btn.textContent = optText;
        btn.addEventListener('click', () => {
          optsWrap.querySelectorAll('.spec-opt-btn').forEach(b => (b.disabled = true));
          if (idx === item.ans) {
            btn.classList.add('correct');
            quizScore++;
            scoreCounter.textContent = `${quizScore} / ${specQuestions.length}`;
            playClickClack(1400, 0.025);
          } else {
            btn.classList.add('wrong');
            optsWrap.children[item.ans].classList.add('correct');
            playClickClack(320, 0.04);
          }
          expEl.classList.add('show');
        });
        optsWrap.appendChild(btn);
      });

      row.appendChild(qTitle);
      row.appendChild(optsWrap);
      row.appendChild(expEl);
      specQuizList.appendChild(row);
    });
  }

  buildSpecQuiz();
  document.getElementById('btnResetSpec').addEventListener('click', () => {
    buildSpecQuiz();
    playClickClack(1000, 0.02);
  });

});
