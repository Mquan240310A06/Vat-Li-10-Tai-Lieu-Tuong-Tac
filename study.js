/* ==========================================================================
   FORMAT // OBYS-INSPIRED 60FPS GEOMETRIC VERTEX MORPHING & PHYSICS ENGINE
   Morphs a 64-vertex polar spline continuously between:
   00: Chamfered Octagon -> 01: Celestial Circle -> 02: Vertical Gravity Tower
   -> 03: Horizontal Waveguide -> 04: Quantum Relativistic Star/Prism
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* --------------------------------------------------------------------------
     1. TACTILE WEB AUDIO ("Click... Clack...")
     -------------------------------------------------------------------------- */
  let soundOn = false;
  let audioCtx = null;

  function playTick(freq = 960, dur = 0.016) {
    if (!soundOn) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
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
  let loadVal = 0;
  const loadTimer = setInterval(() => {
    loadVal += Math.floor(Math.random() * 22) + 12;
    if (loadVal >= 100) {
      loadVal = 100;
      clearInterval(loadTimer);
      setTimeout(() => preloader.classList.add('done'), 220);
    }
    preCount.textContent = String(loadVal).padStart(3, '0') + '%';
  }, 40);

  const clockReadout = document.getElementById('clockReadout');
  setInterval(() => {
    clockReadout.textContent = new Date().toTimeString().split(' ')[0];
  }, 1000);

  /* --------------------------------------------------------------------------
     3. 64-VERTEX MATHEMATICAL SHAPE MORPHING ENGINE
     -------------------------------------------------------------------------- */
  const NUM_PTS = 64;
  const CX = 300;
  const CY = 300;

  // Blend weights controlled smoothly by GSAP
  const morphWeights = {
    octagon: 1,
    circle: 0,
    vertical: 0,
    horizontal: 0,
    quantum: 0
  };

  let currentTargetShape = 'octagon';
  let timePhase = 0;

  // Compute exact (x, y) on each archetype at angle theta [0..2PI]
  function getArchetypePoint(shape, theta, time) {
    const cos = Math.cos(theta);
    const sin = Math.sin(theta);

    if (shape === 'circle') {
      const r = 215;
      return { x: CX + r * cos, y: CY + r * sin };
    }

    if (shape === 'octagon') {
      // Chamfered Swiss Octagon
      const r = 210 / (Math.max(Math.abs(cos), Math.abs(sin), (Math.abs(cos) + Math.abs(sin)) * 0.76));
      return { x: CX + r * cos, y: CY + r * sin };
    }

    if (shape === 'vertical') {
      // Tall Vertical Pisa Gravity Pillar (w: 115, h: 245)
      const hw = 112;
      const hh = 242;
      const rx = Math.abs(cos) > 0.0001 ? hw / Math.abs(cos) : 9999;
      const ry = Math.abs(sin) > 0.0001 ? hh / Math.abs(sin) : 9999;
      const r = Math.min(rx, ry);
      return { x: CX + r * cos, y: CY + r * sin };
    }

    if (shape === 'horizontal') {
      // Wide Horizontal Waveguide (w: 252, h: 105) with dynamic sine ripple
      const hw = 252;
      const hh = 104;
      const rx = Math.abs(cos) > 0.0001 ? hw / Math.abs(cos) : 9999;
      const ry = Math.abs(sin) > 0.0001 ? hh / Math.abs(sin) : 9999;
      const r = Math.min(rx, ry);
      const x = CX + r * cos;
      const waveOffset = Math.sin(cos * 4 + time * 3.5) * 10 * Math.abs(sin);
      const y = CY + r * sin + waveOffset;
      return { x, y };
    }

    if (shape === 'quantum') {
      // Relativistic Quantum Prism / 3-lobed Star with high-frequency harmonic
      const baseR = 175 + 52 * Math.cos(3 * theta - time * 1.6) + 14 * Math.sin(9 * theta + time * 4);
      return { x: CX + baseR * cos, y: CY + baseR * sin };
    }

    return { x: CX + 200 * cos, y: CY + 200 * sin };
  }

  function pointsToSvgPath(pts) {
    if (!pts.length) return '';
    let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)} `;
    for (let i = 1; i < pts.length; i++) {
      d += `L ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)} `;
    }
    return d + 'Z';
  }

  const morphMainPath = document.getElementById('morphMainPath');
  const morphGhostPath = document.getElementById('morphGhostPath');
  const morphCorePath = document.getElementById('morphCorePath');
  const activeShapeBadge = document.getElementById('activeShapeBadge');
  const morphRatioEl = document.getElementById('morphRatio');
  const topDimText = document.getElementById('topDimText');

  const shapeMeta = {
    octagon:    { badge: 'SHAPE // ⬡ OCTAGON',    ratio: 'RATIO: 1 : 1 (CHAMFER)', dim: 'FMT 00 // MANIFESTO' },
    circle:     { badge: 'SHAPE // ○ HÌNH TRÒN',  ratio: 'RATIO: R = 215PX (360°)', dim: 'FMT 01 // QUỸ ĐẠO CỔ ĐẠI' },
    vertical:   { badge: 'SHAPE // ▯ TRỤC DỌC',   ratio: 'RATIO: 1 : 2.2 (GRAVITY)', dim: 'FMT 02 // THÁP RƠI TỰ DO' },
    horizontal: { badge: 'SHAPE // ▭ TRỤC NGANG', ratio: 'RATIO: 2.4 : 1 (WAVE)',   dim: 'FMT 03 // SÓNG ĐIỆN TỪ' },
    quantum:    { badge: 'SHAPE // △ LƯỢNG TỬ',   ratio: 'RATIO: HARMONIC (E=hf)',  dim: 'FMT 04 // LĂNG KÍNH LƯỢNG TỬ' }
  };

  function morphToShape(targetShape, elastic = false) {
    if (!shapeMeta[targetShape]) return;
    currentTargetShape = targetShape;

    // Update UI badges & dock buttons
    activeShapeBadge.textContent = shapeMeta[targetShape].badge;
    morphRatioEl.textContent = shapeMeta[targetShape].ratio;
    topDimText.textContent = shapeMeta[targetShape].dim;

    document.querySelectorAll('.dock-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-force-shape') === targetShape);
    });

    playTick(1100, 0.02);

    if (typeof gsap !== 'undefined') {
      gsap.to(morphWeights, {
        octagon:    targetShape === 'octagon' ? 1 : 0,
        circle:     targetShape === 'circle' ? 1 : 0,
        vertical:   targetShape === 'vertical' ? 1 : 0,
        horizontal: targetShape === 'horizontal' ? 1 : 0,
        quantum:    targetShape === 'quantum' ? 1 : 0,
        duration: elastic ? 1.15 : 0.85,
        ease: elastic ? 'elastic.out(1, 0.55)' : 'power3.inOut'
      });
    } else {
      Object.keys(morphWeights).forEach(k => (morphWeights[k] = k === targetShape ? 1 : 0));
    }
  }

  // Dock button clicks (Manual Elastic Morph!)
  document.querySelectorAll('.dock-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sh = btn.getAttribute('data-force-shape');
      morphToShape(sh, true);
    });
  });

  /* --------------------------------------------------------------------------
     4. LIVE PHYSICS SIMULATION INSIDE THE MORPHING PORTAL
     -------------------------------------------------------------------------- */
  const pCanvas = document.getElementById('morphPhysicsCanvas');
  const pCtx = pCanvas.getContext('2d');

  // Interactive Physics States
  let heliocentricMode = false; // false = Earth center, true = Sun center
  let airResistance = false;
  let photonFreqFactor = 1.3;
  let mouseInPortal = { x: 300, y: 300, active: false };

  // Two Pisa Spheres for Vertical Mode (10KG & 1KG)
  const pisaBalls = [
    { label: '10 KG', x: -45, y: -180, vy: 0, r: 24, mass: 10, color: '#ff3b00' },
    { label: '1 KG',  x: 45,  y: -180, vy: 0, r: 14, mass: 1,  color: '#111111' }
  ];

  function resetPisaDrop() {
    pisaBalls[0].y = -185; pisaBalls[0].vy = 0;
    pisaBalls[1].y = -185; pisaBalls[1].vy = 0;
    playTick(1280, 0.025);
  }

  // Ambient quantum/field particles
  const particles = Array.from({ length: 28 }, (_, i) => ({
    angle: (i / 28) * Math.PI * 2,
    orbitR: 60 + (i % 3) * 48,
    speed: (0.012 + (i % 4) * 0.005) * (i % 2 === 0 ? 1 : -1),
    size: 3 + (i % 3) * 2
  }));

  const morphHolder = document.getElementById('morphInteractiveArea');
  morphHolder.addEventListener('mousemove', (e) => {
    const rect = pCanvas.getBoundingClientRect();
    mouseInPortal.x = e.clientX - rect.left;
    mouseInPortal.y = e.clientY - rect.top;
    mouseInPortal.active = true;
  });
  morphHolder.addEventListener('mouseleave', () => (mouseInPortal.active = false));

  // Clicking the morph portal triggers context-sensitive physics action
  morphHolder.addEventListener('click', () => {
    if (currentTargetShape === 'circle') {
      setCosmoMode(!heliocentricMode);
    } else if (currentTargetShape === 'vertical') {
      resetPisaDrop();
    } else {
      // Elastic pulse on click
      if (typeof gsap !== 'undefined') {
        gsap.fromTo('#morphSvg', { scale: 0.92 }, { scale: 1, duration: 0.7, ease: 'elastic.out(1.2, 0.4)' });
      }
      playTick(1350, 0.025);
    }
  });

  function renderMorphLoop() {
    timePhase += 0.025;

    // 1. Interpolate 64 SVG vertices based on active morphWeights
    const mainPts = [];
    const ghostPts = [];
    const corePts = [];

    for (let i = 0; i < NUM_PTS; i++) {
      const theta = (i / NUM_PTS) * Math.PI * 2 - Math.PI / 2;
      let x = 0, y = 0;

      for (const shapeKey of Object.keys(morphWeights)) {
        const w = morphWeights[shapeKey];
        if (w > 0.001) {
          const pt = getArchetypePoint(shapeKey, theta, timePhase);
          x += pt.x * w;
          y += pt.y * w;
        }
      }

      mainPts.push({ x, y });

      // Ghost echo path (slightly expanded & phase-lagged)
      const scaleGhost = 1.06 + 0.02 * Math.sin(timePhase * 2 + i * 0.3);
      ghostPts.push({
        x: CX + (x - CX) * scaleGhost,
        y: CY + (y - CY) * scaleGhost
      });

      // Core path (inner scaled morph)
      const scaleCore = 0.28 + 0.03 * Math.cos(timePhase * 3);
      corePts.push({
        x: CX + (x - CX) * scaleCore,
        y: CY + (y - CY) * scaleCore
      });
    }

    morphMainPath.setAttribute('d', pointsToSvgPath(mainPts));
    morphGhostPath.setAttribute('d', pointsToSvgPath(ghostPts));
    morphCorePath.setAttribute('d', pointsToSvgPath(corePts));

    // 2. Render live Canvas physics synchronized with the morphed shape
    const cw = (pCanvas.width = pCanvas.clientWidth || 500);
    const ch = (pCanvas.height = pCanvas.clientHeight || 500);
    const cx = cw / 2;
    const cy = ch / 2;
    const scaleFactor = Math.min(cw, ch) / 600;

    pCtx.clearRect(0, 0, cw, ch);
    pCtx.save();
    pCtx.translate(cx, cy);
    pCtx.scale(scaleFactor, scaleFactor);

    const fgColor = getComputedStyle(document.body).getPropertyValue('--fg').trim() || '#111';

    // A. CIRCLE MODE: Geocentric / Heliocentric Orbits
    if (morphWeights.circle > 0.1 || morphWeights.octagon > 0.1) {
      const alpha = Math.max(morphWeights.circle, morphWeights.octagon);
      pCtx.globalAlpha = alpha;

      // Center body (Earth or Sun)
      pCtx.beginPath();
      pCtx.arc(0, 0, 34, 0, Math.PI * 2);
      pCtx.fillStyle = heliocentricMode ? '#ff3b00' : fgColor;
      pCtx.fill();

      pCtx.fillStyle = '#ffffff';
      pCtx.font = '700 11px "JetBrains Mono", monospace';
      pCtx.textAlign = 'center';
      pCtx.textBaseline = 'middle';
      pCtx.fillText(heliocentricMode ? 'MẶT TRỜI' : 'TRÁI ĐẤT', 0, 0);

      // Orbiting bodies
      particles.forEach((p) => {
        p.angle += p.speed;
        const px = Math.cos(p.angle) * p.orbitR;
        const py = Math.sin(p.angle) * p.orbitR;
        pCtx.beginPath();
        pCtx.arc(px, py, p.size, 0, Math.PI * 2);
        pCtx.fillStyle = p.size > 5 ? '#ff3b00' : fgColor;
        pCtx.fill();
      });
    }

    // B. VERTICAL MODE: Galileo Pisa Free-Fall Tower (10KG vs 1KG)
    if (morphWeights.vertical > 0.08) {
      pCtx.globalAlpha = morphWeights.vertical;
      const floorY = 225;

      pisaBalls.forEach((b) => {
        const drag = airResistance ? (b.mass === 1 ? 0.14 : 0.01) : 0;
        b.vy += 0.42 * (1 - drag);
        b.y += b.vy;

        if (b.y + b.r > floorY) {
          b.y = floorY - b.r;
          b.vy = -b.vy * 0.62;
          if (Math.abs(b.vy) < 1.2) {
            // Auto re-drop after resting briefly
            setTimeout(() => {
              if (Math.abs(b.vy) < 1.5) { b.y = -185; b.vy = 0; }
            }, 900);
          }
        }

        pCtx.beginPath();
        pCtx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        pCtx.fillStyle = b.color === '#111111' ? fgColor : b.color;
        pCtx.fill();

        pCtx.fillStyle = '#ffffff';
        pCtx.font = '700 11px "JetBrains Mono", monospace';
        pCtx.textAlign = 'center';
        pCtx.textBaseline = 'middle';
        pCtx.fillText(b.label, b.x, b.y);
      });
    }

    // C. HORIZONTAL MODE: Transverse Electromagnetic Wave (E x B)
    if (morphWeights.horizontal > 0.08) {
      pCtx.globalAlpha = morphWeights.horizontal;
      pCtx.beginPath();
      pCtx.strokeStyle = '#ff3b00';
      pCtx.lineWidth = 3;
      for (let x = -230; x <= 230; x += 6) {
        const y = Math.sin(x * 0.035 - timePhase * 4) * 65;
        if (x === -230) pCtx.moveTo(x, y);
        else pCtx.lineTo(x, y);
      }
      pCtx.stroke();

      // Secondary Magnetic Field Wave (B-field)
      pCtx.beginPath();
      pCtx.strokeStyle = fgColor;
      pCtx.lineWidth = 1.5;
      for (let x = -230; x <= 230; x += 6) {
        const y = Math.cos(x * 0.035 - timePhase * 4) * 35;
        if (x === -230) pCtx.moveTo(x, y);
        else pCtx.lineTo(x, y);
      }
      pCtx.stroke();
    }

    // D. QUANTUM MODE: Spacetime Lattice & Photon Wave Packet (E = hf)
    if (morphWeights.quantum > 0.08) {
      pCtx.globalAlpha = morphWeights.quantum;
      pCtx.beginPath();
      pCtx.strokeStyle = '#ff3b00';
      pCtx.lineWidth = 2.5;
      for (let x = -200; x <= 200; x += 4) {
        const env = Math.exp(-Math.pow(x / 95, 2));
        const y = Math.sin(x * 0.08 * photonFreqFactor - timePhase * 5 * photonFreqFactor) * 85 * env;
        if (x === -200) pCtx.moveTo(x, y);
        else pCtx.lineTo(x, y);
      }
      pCtx.stroke();
    }

    pCtx.restore();
    requestAnimationFrame(renderMorphLoop);
  }

  renderMorphLoop();

  /* --------------------------------------------------------------------------
     5. LENIS SMOOTH SCROLL + VELOCITY-MORPHING TYPOGRAPHY + GSAP TRIGGERS
     -------------------------------------------------------------------------- */
  const hasGSAP = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
  if (hasGSAP) gsap.registerPlugin(ScrollTrigger);

  let lenis = null;
  const velReadout = document.getElementById('velReadout');
  const velocityTitles = document.querySelectorAll('.velocity-title');

  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.12, smoothWheel: true });

    if (hasGSAP) {
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      function raf(t) { lenis.raf(t); requestAnimationFrame(raf); }
      requestAnimationFrame(raf);
    }

    // Dynamic Typography Skew & Stretch based on Scroll Velocity
    lenis.on('scroll', (e) => {
      const v = e.velocity;
      velReadout.textContent = `v = ${Math.round(Math.abs(v * 55))} px/s`;
      const clampSkew = Math.max(-8, Math.min(8, v * 0.35));
      const clampScaleY = 1 + Math.min(0.12, Math.abs(v) * 0.004);
      velocityTitles.forEach((el) => {
        el.style.transform = `skewX(${clampSkew.toFixed(2)}deg) scaleY(${clampScaleY.toFixed(3)})`;
      });
    });
  }

  // Trigger Shape + Theme Morphing as each Chapter enters the viewport
  const chapters = Array.from(document.querySelectorAll('.stream-section'));
  let activeChIdx = 0;
  const scrollFill = document.getElementById('scrollFill');

  window.addEventListener('scroll', () => {
    const st = window.scrollY;
    const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    scrollFill.style.width = `${Math.min(100, (st / maxS) * 100)}%`;

    const triggerLine = st + window.innerHeight * 0.45;
    chapters.forEach((ch, idx) => {
      const top = ch.offsetTop;
      const bottom = top + ch.offsetHeight;
      if (triggerLine >= top && triggerLine < bottom && activeChIdx !== idx) {
        activeChIdx = idx;
        const targetShape = ch.getAttribute('data-shape');
        const targetTheme = ch.getAttribute('data-theme');
        document.body.setAttribute('data-theme', targetTheme || 'paper');
        morphToShape(targetShape, false);
      }
    });
  }, { passive: true });

  function scrollToChapter(idx) {
    const target = Math.max(0, Math.min(chapters.length - 1, idx));
    const el = chapters[target];
    if (!el) return;
    playTick(1120, 0.02);
    if (lenis) lenis.scrollTo(el, { offset: -48 });
    else el.scrollIntoView({ behavior: 'smooth' });
  }

  document.getElementById('btnPrev').addEventListener('click', () => scrollToChapter(activeChIdx - 1));
  document.getElementById('btnNext').addEventListener('click', () => scrollToChapter(activeChIdx + 1));

  /* --------------------------------------------------------------------------
     6. INTERACTIVE CONTROLS IN CHAPTERS 01, 02, 04
     -------------------------------------------------------------------------- */
  const btnGeo = document.getElementById('btnGeo');
  const btnHelio = document.getElementById('btnHelio');
  const cosmoCompareBox = document.getElementById('cosmoCompareBox');

  function setCosmoMode(isHelio) {
    heliocentricMode = isHelio;
    btnGeo.classList.toggle('active', !isHelio);
    btnHelio.classList.toggle('active', isHelio);
    cosmoCompareBox.innerHTML = isHelio
      ? '<p><strong>Trạng thái hiện tại: NHẬT TÂM (Copernicus &amp; Galileo).</strong> Mặt Trời nằm ở tâm khối tròn bên trái, Trái Đất và các hành tinh quay xung quanh — được chứng minh qua quan sát kính thiên văn.</p>'
      : '<p><strong>Trạng thái hiện tại: ĐỊA TÂM (Aristotle &amp; Ptolemy).</strong> Trái Đất đứng yên ở tâm khối tròn. Nhược điểm: Thiếu thí nghiệm kiểm chứng, chỉ dựa vào trực giác chủ quan.</p>';
    playTick(1050, 0.02);
  }

  btnGeo.addEventListener('click', () => { morphToShape('circle', true); setCosmoMode(false); });
  btnHelio.addEventListener('click', () => { morphToShape('circle', true); setCosmoMode(true); });

  document.getElementById('btnTriggerDrop').addEventListener('click', () => {
    morphToShape('vertical', true);
    resetPisaDrop();
  });

  const btnToggleAir = document.getElementById('btnToggleAir');
  btnToggleAir.addEventListener('click', () => {
    airResistance = !airResistance;
    btnToggleAir.classList.toggle('active', airResistance);
    btnToggleAir.textContent = `SỨC CẢN KHÔNG KHÍ: ${airResistance ? 'BẬT (VẬT NHẸ RƠI CHẬM)' : 'TẮT (CHÂN KHÔNG)'}`;
    resetPisaDrop();
  });

  const photonSlider = document.getElementById('photonSlider');
  const freqOut = document.getElementById('freqOut');
  const energyOut = document.getElementById('energyOut');
  if (photonSlider) {
    photonSlider.addEventListener('input', () => {
      const f = parseInt(photonSlider.value, 10);
      freqOut.textContent = `${f} THz`;
      energyOut.textContent = `${(6.626 * f * 1e-3).toFixed(2)} × 10⁻¹⁹ J`;
      photonFreqFactor = f / 500;
    });
  }

  /* --------------------------------------------------------------------------
     7. OBYS MODE TOGGLES ([N] NOTES, [E] ELI6, [S] SOUND) & KEYBOARD
     -------------------------------------------------------------------------- */
  const btnNotes = document.getElementById('btnNotes');
  const btnEli6 = document.getElementById('btnEli6');
  const btnSound = document.getElementById('btnSound');

  function toggleNotes() {
    const on = document.body.getAttribute('data-notes') === 'on';
    document.body.setAttribute('data-notes', on ? 'off' : 'on');
    btnNotes.classList.toggle('active', !on);
    playTick(950, 0.02);
  }
  function toggleEli6() {
    const on = document.body.getAttribute('data-eli6') === 'on';
    document.body.setAttribute('data-eli6', on ? 'off' : 'on');
    btnEli6.classList.toggle('active', !on);
    playTick(1220, 0.02);
  }
  function toggleSound() {
    soundOn = !soundOn;
    btnSound.classList.toggle('active', soundOn);
    btnSound.textContent = `[S] SOUND: ${soundOn ? 'ON' : 'OFF'}`;
    if (soundOn) playTick(1350, 0.025);
  }

  btnNotes.addEventListener('click', toggleNotes);
  btnEli6.addEventListener('click', toggleEli6);
  btnSound.addEventListener('click', toggleSound);

  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    if (e.key === 'Enter' || e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToChapter(activeChIdx + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToChapter(activeChIdx - 1);
    } else if (e.key.toLowerCase() === 'n') toggleNotes();
    else if (e.key.toLowerCase() === 'e') toggleEli6();
    else if (e.key.toLowerCase() === 's') toggleSound();
  });

  /* --------------------------------------------------------------------------
     8. CUSTOM CURSOR & VERIFICATION QUIZ
     -------------------------------------------------------------------------- */
  const cDot = document.getElementById('cDot');
  const cPill = document.getElementById('cPill');
  const cText = document.getElementById('cText');
  window.addEventListener('mousemove', (e) => {
    cDot.style.left = `${e.clientX}px`; cDot.style.top = `${e.clientY}px`;
    cPill.style.left = `${e.clientX}px`; cPill.style.top = `${e.clientY}px`;
  });
  document.querySelectorAll('[data-cursor]').forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cPill.classList.add('active');
      cText.textContent = el.getAttribute('data-cursor');
    });
    el.addEventListener('mouseleave', () => cPill.classList.remove('active'));
  });

  const quizData = [
    {
      q: '01 // Nhà bác học nào đã dùng thí nghiệm tại tháp nghiêng Pisa bác bỏ quan niệm của Aristotle và khai sinh phương pháp thực nghiệm?',
      opts: ['Archimedes', 'Galileo Galilei', 'Isaac Newton', 'Max Planck'],
      ans: 1,
      exp: 'Galileo Galilei (1564–1642) là người mở đầu phương pháp thực nghiệm trong Vật lí.'
    },
    {
      q: '02 // Khám phá về Cảm ứng điện từ (Faraday) và trường điện từ (Maxwell) là nền tảng trực tiếp của cuộc Cách mạng Công nghiệp nào?',
      opts: ['CMCN 1.0', 'CMCN 2.0', 'CMCN 3.0', 'CMCN 4.0'],
      ans: 1,
      exp: 'CMCN 2.0 (cuối thế kỷ XIX) gắn liền với máy phát điện, động cơ điện và điện khí hóa.'
    },
    {
      q: '03 // Năm 1900, Max Planck mở đầu cho Vật lí hiện đại khi đề xuất thuyết nào?',
      opts: ['Thuyết Địa tâm', 'Vạn vật hấp dẫn', 'Thuyết lượng tử năng lượng (ε = h·f)', 'Động cơ hơi nước'],
      ans: 2,
      exp: 'Max Planck đề xuất năng lượng bức xạ phát ra theo từng lượng rời rạc gọi là lượng tử năng lượng.'
    },
    {
      q: '04 // Hai trụ cột lớn nhất của Vật lí hiện đại (từ thế kỷ XX đến nay) là gì?',
      opts: ['Tĩnh học và Quang hình học', 'Thuyết tương đối và Cơ học lượng tử', 'Nhiệt học và Thủy tĩnh học', 'Triết học tự nhiên và Địa tâm'],
      ans: 1,
      exp: 'Thuyết tương đối (Einstein) và Cơ học lượng tử (Planck, Bohr...) là hai trụ cột của Vật lí hiện đại.'
    }
  ];

  const quizList = document.getElementById('quizList');
  const quizScoreText = document.getElementById('quizScoreText');
  let score = 0;

  function renderQuiz() {
    score = 0;
    quizScoreText.textContent = `0 / ${quizData.length}`;
    quizList.innerHTML = '';

    quizData.forEach((item) => {
      const box = document.createElement('div'); box.className = 'q-box';
      const title = document.createElement('div'); title.className = 'q-title'; title.textContent = item.q;
      const opts = document.createElement('div'); opts.className = 'q-opts';
      const exp = document.createElement('div'); exp.className = 'q-exp'; exp.textContent = `→ GIẢI THÍCH: ${item.exp}`;

      item.opts.forEach((txt, idx) => {
        const b = document.createElement('button'); b.className = 'q-opt'; b.textContent = txt;
        b.addEventListener('click', () => {
          opts.querySelectorAll('.q-opt').forEach(btn => (btn.disabled = true));
          if (idx === item.ans) {
            b.classList.add('correct'); score++;
            quizScoreText.textContent = `${score} / ${quizData.length}`;
            playTick(1400, 0.025);
          } else {
            b.classList.add('wrong');
            opts.children[item.ans].classList.add('correct');
            playTick(320, 0.04);
          }
          exp.classList.add('show');
        });
        opts.appendChild(b);
      });

      box.appendChild(title); box.appendChild(opts); box.appendChild(exp);
      quizList.appendChild(box);
    });
  }

  renderQuiz();
  document.getElementById('btnResetQuiz').addEventListener('click', () => {
    renderQuiz();
    playTick(1000, 0.02);
  });

});
