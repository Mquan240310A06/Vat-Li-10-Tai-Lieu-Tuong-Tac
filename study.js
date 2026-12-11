/* ==========================================================================
   FORMAT // VẬT LÍ 10 — INTERACTIVE STUDY ENGINE (NHÓM 1)
   Features: Lenis Smooth Scroll, Hybrid [Enter] Navigation, Web Audio Click/Clack,
             Notes Mode, ELI6 Mode, Matter.js Physics Lab, Quantum Spacetime Canvas
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. WEB AUDIO SYNTHESIZER ("Click... Clack..." Obys tactile sound)
     -------------------------------------------------------------------------- */
  let soundEnabled = false;
  let audioCtx = null;

  function playMechanicalTick(freq = 900, duration = 0.018) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
      // Ignore audio autoplay locks
    }
  }

  /* --------------------------------------------------------------------------
     2. PRELOADER
     -------------------------------------------------------------------------- */
  const preloader = document.getElementById('preloader');
  const preloaderCount = document.getElementById('preloaderCount');
  let loadPct = 0;

  const loadTimer = setInterval(() => {
    loadPct += Math.floor(Math.random() * 18) + 9;
    if (loadPct >= 100) {
      loadPct = 100;
      clearInterval(loadTimer);
      setTimeout(() => {
        preloader.classList.add('hidden');
      }, 250);
    }
    preloaderCount.textContent = String(loadPct).padStart(3, '0') + '%';
  }, 45);

  /* --------------------------------------------------------------------------
     3. LENIS SMOOTH SCROLL & TELEMETRY HUD
     -------------------------------------------------------------------------- */
  const sections = Array.from(document.querySelectorAll('.format-section'));
  const scrollVelocityEl = document.getElementById('scrollVelocity');
  const sectionCounterEl = document.getElementById('sectionCounter');
  const progressBar = document.getElementById('progressBar');
  let currentSectionIndex = 0;

  let lenis = null;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    lenis.on('scroll', (e) => {
      const v = Math.abs(e.velocity * 60).toFixed(2);
      scrollVelocityEl.textContent = `v = ${v} px/s`;
    });
  }

  function updateScrollHUD() {
    const scrollTop = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100));
    progressBar.style.width = `${pct}%`;

    // Detect active section
    const midScreen = scrollTop + window.innerHeight * 0.4;
    sections.forEach((sec, idx) => {
      const top = sec.offsetTop;
      const bottom = top + sec.offsetHeight;
      if (midScreen >= top && midScreen < bottom) {
        if (currentSectionIndex !== idx) {
          currentSectionIndex = idx;
          sectionCounterEl.textContent = `0${idx + 1} / 0${sections.length}`;
          playMechanicalTick(720, 0.015);
        }
      }
    });
  }

  window.addEventListener('scroll', updateScrollHUD, { passive: true });

  function scrollToSection(index) {
    const targetIdx = Math.max(0, Math.min(sections.length - 1, index));
    const targetEl = sections[targetIdx];
    if (!targetEl) return;
    playMechanicalTick(1100, 0.025);
    if (lenis) {
      lenis.scrollTo(targetEl, { offset: -54 });
    } else {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  }

  /* --------------------------------------------------------------------------
     4. OBYS MODE TOGGLES ([N] Notes, [E] ELI6, [S] Sound, [G] Grid, [Enter])
     -------------------------------------------------------------------------- */
  const btnNotes = document.getElementById('btnNotes');
  const btnEli6 = document.getElementById('btnEli6');
  const btnSound = document.getElementById('btnSound');
  const btnGrid = document.getElementById('btnGrid');
  const btnCloseDrawer = document.getElementById('btnCloseDrawer');
  const drawerOverlay = document.getElementById('drawerOverlay');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');

  function toggleNotes() {
    const isOn = document.body.getAttribute('data-notes') === 'on';
    document.body.setAttribute('data-notes', isOn ? 'off' : 'on');
    btnNotes.classList.toggle('active', !isOn);
    playMechanicalTick(950, 0.02);
  }

  function toggleEli6() {
    const isOn = document.body.getAttribute('data-eli6') === 'on';
    document.body.setAttribute('data-eli6', isOn ? 'off' : 'on');
    btnEli6.classList.toggle('active', !isOn);
    playMechanicalTick(1200, 0.025);
  }

  function toggleSound() {
    soundEnabled = !soundEnabled;
    btnSound.classList.toggle('active', soundEnabled);
    btnSound.innerHTML = `<span class="indicator"></span> [S] SOUND: ${soundEnabled ? 'ON' : 'OFF'}`;
    if (soundEnabled) playMechanicalTick(1300, 0.03);
  }

  function toggleDrawer(forceState) {
    const willOpen = typeof forceState === 'boolean' ? forceState : !drawerOverlay.classList.contains('open');
    drawerOverlay.classList.toggle('open', willOpen);
    playMechanicalTick(800, 0.02);
  }

  btnNotes.addEventListener('click', toggleNotes);
  btnEli6.addEventListener('click', toggleEli6);
  btnSound.addEventListener('click', toggleSound);
  btnGrid.addEventListener('click', () => toggleDrawer());
  btnCloseDrawer.addEventListener('click', () => toggleDrawer(false));

  document.querySelectorAll('.drawer-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      e.preventDefault();
      const idx = parseInt(card.getAttribute('data-sec'), 10);
      toggleDrawer(false);
      scrollToSection(idx);
    });
  });

  btnPrev.addEventListener('click', () => scrollToSection(currentSectionIndex - 1));
  btnNext.addEventListener('click', () => scrollToSection(currentSectionIndex + 1));

  // Keyboard shortcuts (Hybrid Scroll + Presenter Enter)
  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;

    if (e.key === 'Enter' || e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToSection(currentSectionIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToSection(currentSectionIndex - 1);
    } else if (e.key.toLowerCase() === 'n') {
      toggleNotes();
    } else if (e.key.toLowerCase() === 'e') {
      toggleEli6();
    } else if (e.key.toLowerCase() === 's') {
      toggleSound();
    } else if (e.key.toLowerCase() === 'g') {
      toggleDrawer();
    } else if (e.key === 'Escape') {
      toggleDrawer(false);
    }
  });

  /* --------------------------------------------------------------------------
     5. CUSTOM CURSOR
     -------------------------------------------------------------------------- */
  const cursorDot = document.getElementById('cursorDot');
  const cursorRing = document.getElementById('cursorRing');
  const cursorLabel = document.getElementById('cursorLabel');

  window.addEventListener('mousemove', (e) => {
    cursorDot.style.left = `${e.clientX}px`;
    cursorDot.style.top = `${e.clientY}px`;
    cursorRing.style.left = `${e.clientX}px`;
    cursorRing.style.top = `${e.clientY}px`;
  });

  document.querySelectorAll('[data-cursor]').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cursorRing.classList.add('expanded');
      cursorLabel.textContent = el.getAttribute('data-cursor');
    });
    el.addEventListener('mouseleave', () => {
      cursorRing.classList.remove('expanded');
      cursorLabel.textContent = '';
    });
  });

  /* --------------------------------------------------------------------------
     6. INTERACTIVE 01: ARISTOTLE VS GALILEO COMPARISON
     -------------------------------------------------------------------------- */
  const thinkData = {
    aristotle: {
      fallTitle: '"Vật nặng rơi nhanh hơn vật nhẹ"',
      fallDesc: 'Aristotle cho rằng vật nặng gấp 10 lần sẽ rơi nhanh gấp 10 lần vì nó có khuynh hướng quay về tâm vũ trụ mạnh hơn.',
      forceTitle: '"Phải có lực tác dụng vật mới chuyển động"',
      forceDesc: 'Ngừng đẩy xe thì xe dừng lại — nên ông kết luận lực là nguyên nhân duy trì chuyển động (chưa biết đến ma sát và quán tính).',
      cosmoTitle: '"Thuyết Địa Tâm (Trái Đất là trung tâm)"',
      cosmoDesc: 'Ptolemy và Aristotle tin rằng Trái Đất đứng yên ở tâm vũ trụ, còn Mặt Trời và các hành tinh quay xung quanh.'
    },
    galileo: {
      fallTitle: '"Mọi vật rơi tự do với cùng gia tốc g"',
      fallDesc: 'Galileo chứng minh bằng thực nghiệm: nếu loại bỏ sức cản không khí, viên đạn chì và chiếc lông vũ rơi chạm đất cùng một lúc!',
      forceTitle: '"Chuyển động thẳng đều không cần lực duy trì"',
      forceDesc: 'Theo quán tính (Định luật I Newton & Galileo), lực không phải để duy trì chuyển động mà là nguyên nhân làm biến đổi vận tốc (gây ra gia tốc).',
      cosmoTitle: '"Thuyết Nhật Tâm (Mặt Trời là trung tâm Hệ)"',
      cosmoDesc: 'Copernicus đề xuất và Galileo dùng kính thiên văn quan sát vệ tinh Sao Mộc để chứng minh Trái Đất quay quanh Mặt Trời.'
    }
  };

  document.querySelectorAll('[data-think]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('[data-think]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const mode = btn.getAttribute('data-think');
      const d = thinkData[mode];
      document.getElementById('thFallTitle').textContent = d.fallTitle;
      document.getElementById('thFallDesc').textContent = d.fallDesc;
      document.getElementById('thForceTitle').textContent = d.forceTitle;
      document.getElementById('thForceDesc').textContent = d.forceDesc;
      document.getElementById('thCosmoTitle').textContent = d.cosmoTitle;
      document.getElementById('thCosmoDesc').textContent = d.cosmoDesc;
      playMechanicalTick(1050, 0.02);
    });
  });

  /* --------------------------------------------------------------------------
     7. INTERACTIVE 02: MATTER.JS 2D PHYSICS SANDBOX (GALILEO & NEWTON LAB)
     -------------------------------------------------------------------------- */
  const matterContainer = document.getElementById('matterContainer');
  let airResistanceOn = false;

  if (typeof Matter !== 'undefined' && matterContainer) {
    const { Engine, Render, Runner, Bodies, Composite, Mouse, MouseConstraint, Body } = Matter;
    const engine = Engine.create();
    const width = matterContainer.clientWidth || 560;
    const height = 340;

    const render = Render.create({
      element: matterContainer,
      engine: engine,
      options: {
        width: width,
        height: height,
        wireframes: false,
        background: 'transparent'
      }
    });

    // Walls
    const wallOpts = { isStatic: true, render: { fillStyle: '#262626' } };
    const ground = Bodies.rectangle(width / 2, height - 10, width, 20, wallOpts);
    const ceiling = Bodies.rectangle(width / 2, -10, width, 20, wallOpts);
    const leftWall = Bodies.rectangle(-10, height / 2, 20, height, wallOpts);
    const rightWall = Bodies.rectangle(width + 10, height / 2, 20, height, wallOpts);

    // Physics objects: Heavy Sphere (10kg) vs Light Sphere (1kg) & Geometric blocks
    const heavyBall = Bodies.circle(width * 0.35, 60, 34, {
      restitution: 0.65,
      frictionAir: 0.001,
      render: { fillStyle: '#ff3b00' }
    });

    const lightBall = Bodies.circle(width * 0.65, 60, 16, {
      restitution: 0.65,
      frictionAir: 0.001,
      render: { fillStyle: '#f2efe9' }
    });

    const block1 = Bodies.rectangle(width * 0.5, 160, 80, 36, {
      restitution: 0.5,
      frictionAir: 0.001,
      render: { fillStyle: '#333333', strokeStyle: '#f2efe9', lineWidth: 1 }
    });

    const triangle = Bodies.polygon(width * 0.25, 180, 3, 32, {
      restitution: 0.6,
      frictionAir: 0.001,
      render: { fillStyle: '#525252' }
    });

    Composite.add(engine.world, [ground, ceiling, leftWall, rightWall, heavyBall, lightBall, block1, triangle]);

    // Mouse drag interaction
    const mouse = Mouse.create(render.canvas);
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.2,
        render: { visible: false }
      }
    });
    Composite.add(engine.world, mouseConstraint);
    render.mouse = mouse;

    Render.run(render);
    const runner = Runner.create();
    Runner.run(runner, engine);

    // Custom overlay labels on Matter canvas
    Events_afterRender(render, heavyBall, lightBall);

    function Events_afterRender(renderObj, heavy, light) {
      Matter.Events.on(renderObj, 'afterRender', () => {
        const ctx = renderObj.context;
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        ctx.fillStyle = '#ffffff';
        ctx.fillText('10 KG', heavy.position.x, heavy.position.y);

        ctx.fillStyle = '#0c0c0c';
        ctx.fillText('1KG', light.position.x, light.position.y);
      });
    }

    // Gravity controls
    const gravityReadout = document.getElementById('gravityReadout');
    document.querySelectorAll('[data-gravity]').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('[data-gravity]').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const gScale = parseFloat(btn.getAttribute('data-gravity'));
        engine.gravity.y = gScale;
        if (gScale === 1) gravityReadout.textContent = 'g = 9.8 m/s² (TRÁI ĐẤT)';
        else if (gScale === 0.16) gravityReadout.textContent = 'g = 1.6 m/s² (MẶT TRĂNG)';
        else gravityReadout.textContent = 'g = 0.0 m/s² (KHÔNG TRỌNG LỰC)';
        playMechanicalTick(900, 0.02);
      });
    });

    // Drop pair simultaneously (Galileo's Pisa Tower demonstration)
    document.getElementById('btnDropPair').addEventListener('click', () => {
      Body.setPosition(heavyBall, { x: width * 0.35, y: 45 });
      Body.setVelocity(heavyBall, { x: 0, y: 0 });
      Body.setPosition(lightBall, { x: width * 0.65, y: 45 });
      Body.setVelocity(lightBall, { x: 0, y: 0 });
      playMechanicalTick(1250, 0.025);
    });

    // Toggle Air Resistance (Vacuum vs Atmosphere)
    const btnAirToggle = document.getElementById('btnAirToggle');
    btnAirToggle.addEventListener('click', () => {
      airResistanceOn = !airResistanceOn;
      heavyBall.frictionAir = airResistanceOn ? 0.004 : 0.0005;
      lightBall.frictionAir = airResistanceOn ? 0.065 : 0.0005; // Light object slowed by air
      btnAirToggle.textContent = `SỨC CẢN KHÍ: ${airResistanceOn ? 'BẬT (KHÍ QUYỂN)' : 'TẮT (CHÂN KHÔNG)'}`;
      btnAirToggle.classList.toggle('active', airResistanceOn);
      playMechanicalTick(1000, 0.02);
    });
  }

  /* --------------------------------------------------------------------------
     8. INTERACTIVE 03: QUANTUM ENERGY & SPACETIME FIELD CANVAS
     -------------------------------------------------------------------------- */
  const freqSlider = document.getElementById('freqSlider');
  const freqVal = document.getElementById('freqVal');
  const energyVal = document.getElementById('energyVal');
  let photonFreqFactor = 1.0;

  if (freqSlider) {
    freqSlider.addEventListener('input', () => {
      const f = parseInt(freqSlider.value, 10); // THz
      freqVal.textContent = `${f} THz`;
      // Planck constant h = 6.626e-34 J.s -> E = 6.626e-34 * f * 1e12
      const E = (6.626 * f * 1e-3).toFixed(2);
      energyVal.textContent = `${E} × 10⁻¹⁹ J`;
      photonFreqFactor = f / 500;
    });
  }

  const qCanvas = document.getElementById('quantumCanvas');
  if (qCanvas) {
    const ctx = qCanvas.getContext('2d');
    let cw = (qCanvas.width = qCanvas.clientWidth || 640);
    let ch = (qCanvas.height = qCanvas.clientHeight || 380);
    let mousePos = { x: cw / 2, y: ch / 2, active: false };
    let tick = 0;

    qCanvas.addEventListener('mousemove', (e) => {
      const rect = qCanvas.getBoundingClientRect();
      mousePos.x = e.clientX - rect.left;
      mousePos.y = e.clientY - rect.top;
      mousePos.active = true;
    });

    qCanvas.addEventListener('mouseleave', () => {
      mousePos.active = false;
    });

    function drawSpacetime() {
      ctx.clearRect(0, 0, cw, ch);
      tick += 0.035 * photonFreqFactor;

      const spacing = 28;
      ctx.strokeStyle = 'rgba(242, 239, 233, 0.16)';
      ctx.lineWidth = 1;

      // Warped Spacetime Grid (General Relativity)
      for (let x = 0; x <= cw; x += spacing) {
        ctx.beginPath();
        for (let y = 0; y <= ch; y += 10) {
          const dx = x - mousePos.x;
          const dy = y - mousePos.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const pull = mousePos.active ? Math.max(0, (130 - dist) / 130) : 0;
          const wx = x - dx * pull * 0.42;
          const wy = y - dy * pull * 0.42;
          if (y === 0) ctx.moveTo(wx, wy);
          else ctx.lineTo(wx, wy);
        }
        ctx.stroke();
      }

      for (let y = 0; y <= ch; y += spacing) {
        ctx.beginPath();
        for (let x = 0; x <= cw; x += 10) {
          const dx = x - mousePos.x;
          const dy = y - mousePos.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const pull = mousePos.active ? Math.max(0, (130 - dist) / 130) : 0;
          const wx = x - dx * pull * 0.42;
          const wy = y - dy * pull * 0.42;
          if (x === 0) ctx.moveTo(wx, wy);
          else ctx.lineTo(wx, wy);
        }
        ctx.stroke();
      }

      // Quantum Wave-Particle Packet (E = hf)
      ctx.beginPath();
      ctx.strokeStyle = '#ff3b00';
      ctx.lineWidth = 2;
      for (let x = 0; x < cw; x += 3) {
        const envelope = Math.exp(-Math.pow((x - cw / 2) / 140, 2));
        const y = ch / 2 + Math.sin(x * 0.04 * photonFreqFactor - tick * 3) * 65 * envelope;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      requestAnimationFrame(drawSpacetime);
    }

    drawSpacetime();
  }

  /* --------------------------------------------------------------------------
     9. INTERACTIVE QUIZ (SECTION 06)
     -------------------------------------------------------------------------- */
  const quizQuestions = [
    {
      q: '01. Ai được mệnh danh là "Cha đẻ của phương pháp thực nghiệm" trong Vật lí học?',
      options: ['Aristotle', 'Galileo Galilei', 'Isaac Newton', 'Albert Einstein'],
      answer: 1,
      explain: 'Galileo Galilei (1564–1642) là người tiên phong dùng thí nghiệm (như tại tháp nghiêng Pisa) để kiểm chứng giả thuyết thay vì chỉ suy luận triết học.'
    },
    {
      q: '02. Cuộc Cách mạng Công nghiệp lần thứ hai (cuối thế kỷ XIX) gắn liền với thành tựu vật lí nào?',
      options: ['Nhiệt động lực học & máy hơi nước', 'Cảm ứng điện từ & Điện từ học (Faraday, Maxwell)', 'Vật lí bán dẫn & tia Laser', 'Cơ học cổ điển của Newton'],
      answer: 1,
      explain: 'Khám phá về cảm ứng điện từ của Faraday và lý thuyết trường điện từ của Maxwell đã mở đường cho máy phát điện, động cơ điện và điện khí hóa (CMCN 2.0).'
    },
    {
      q: '03. Năm 1900, nhà bác học nào đã đề xuất thuyết lượng tử năng lượng (E = hf), mở đầu cho Vật lí hiện đại?',
      options: ['Max Planck', 'James Watt', 'Michael Faraday', 'Niels Bohr'],
      answer: 0,
      explain: 'Max Planck đề xuất năng lượng bức xạ không liên tục mà phát ra theo từng lượng nhỏ rời rạc gọi là lượng tử năng lượng.'
    },
    {
      q: '04. Hạn chế lớn nhất của các nhà triết học tự nhiên thời kỳ Tiền Vật lí (585 TCN – 1600) là gì?',
      options: [
        'Không quan sát các hiện tượng tự nhiên',
        'Chưa biết sử dụng toán học cơ bản',
        'Chỉ dựa vào quan sát trực quan và suy luận chủ quan, thiếu thí nghiệm kiểm chứng',
        'Chỉ nghiên cứu về điện từ mà bỏ qua cơ học'
      ],
      answer: 2,
      explain: 'Thời kỳ Tiền Vật lí chưa có phương pháp thực nghiệm để kiểm tra lại các suy luận, dẫn đến những kết luận sai lầm kéo dài hàng thế kỷ.'
    }
  ];

  const quizContainer = document.getElementById('quizContainer');
  const quizScoreEl = document.getElementById('quizScore');
  const btnResetQuiz = document.getElementById('btnResetQuiz');
  let score = 0;

  function renderQuiz() {
    score = 0;
    quizScoreEl.textContent = `0 / ${quizQuestions.length}`;
    quizContainer.innerHTML = '';

    quizQuestions.forEach((item, qIdx) => {
      const card = document.createElement('div');
      card.className = 'quiz-card';

      const title = document.createElement('div');
      title.className = 'quiz-q';
      title.textContent = item.q;

      const optsGrid = document.createElement('div');
      optsGrid.className = 'quiz-options';

      const explain = document.createElement('div');
      explain.className = 'quiz-explain';
      explain.textContent = `// GIẢI THÍCH: ${item.explain}`;

      item.options.forEach((optText, oIdx) => {
        const btn = document.createElement('button');
        btn.className = 'quiz-opt';
        btn.textContent = optText;
        btn.addEventListener('click', () => {
          // Disable all buttons in this card
          optsGrid.querySelectorAll('.quiz-opt').forEach(b => (b.disabled = true));
          if (oIdx === item.answer) {
            btn.classList.add('correct');
            score++;
            quizScoreEl.textContent = `${score} / ${quizQuestions.length}`;
            playMechanicalTick(1400, 0.03);
          } else {
            btn.classList.add('wrong');
            optsGrid.children[item.answer].classList.add('correct');
            playMechanicalTick(320, 0.04);
          }
          explain.classList.add('visible');
        });
        optsGrid.appendChild(btn);
      });

      card.appendChild(title);
      card.appendChild(optsGrid);
      card.appendChild(explain);
      quizContainer.appendChild(card);
    });
  }

  renderQuiz();
  btnResetQuiz.addEventListener('click', () => {
    renderQuiz();
    playMechanicalTick(1000, 0.02);
  });

});
