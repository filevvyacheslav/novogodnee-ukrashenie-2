(() => {
  'use strict';

  /**
   * Central configuration for the interactive New Year branch, ornaments, and localized snow.
   * Tune scroll reactivity, spring/pendulum physics, ornament positions, and snow behavior here.
   */
  const CONFIG = {
    scroll: {
      minDelta: 1,            // Ignore sub-pixel scroll noise (px)
      maxDelta: 115,          // Clamp per-event scroll impulse so fast flings stay graceful (px)
      impulseScale: 0.54,     // Global strength multiplier for scroll impulses
    },

    branch: {
      stiffness: 78,          // Elastic spring stiffness (higher = snappier rebound)
      damping: 5.4,           // Spring damping (higher = settles faster)
      maxAngleDeg: 5.8,       // Max upward clockwise rotation around right center (deg)
      minAngleDeg: -2.8,      // Max downward rebound angle (deg)
      maxVelocity: 78,        // Clamp angular velocity (deg/s)
      scrollDownKick: 1.0,    // Upward clockwise kick factor when scrolling down
      scrollUpKick: 0.65,     // Upward clockwise kick factor when scrolling up
      restAngleEps: 0.06,     // Sleep threshold for angle (deg, sub-pixel at rest)
      restVelEps: 0.18,       // Sleep threshold for angular velocity (deg/s)
    },

    // Positions (relative to branch width/height) and distinct pendulum physics for each ornament.
    // Top ribbon edges are tucked 15-25px+ behind the spruce foliage (z-index: 1 under branch z-index: 2).
    balls: {
      smallest: {
        leftPct: 22,          // Horizontal anchor along branch width (%)
        topPct: 26,           // Ribbon top tucked behind left snowy needles (%)
        widthPct: 17.5,       // Ornament width relative to branch width (%)
        stiffness: 40,        // Lightest -> fastest, crispest swing
        damping: 2.65,        // Quicker decay
        impulseScale: 1.48,   // Stronger reaction to scroll impulses
        branchCoupling: 0.28, // Torque coupling from branch acceleration
        phaseBias: 1.12,      // Slight rhythm offset for organic feel
        maxAngleDeg: 18,      // Clamp swing angle (deg)
        maxVelocity: 135,     // Clamp angular velocity (deg/s)
      },
      large: {
        leftPct: 50,          // Centered under the main snowy bough (%)
        topPct: 38,           // Ribbon top tucked deep behind central bough (%)
        widthPct: 27.5,       // Largest hero ornament with 3 red tanks (%)
        stiffness: 17,        // Heaviest -> slower, smoother swing
        damping: 1.75,        // Lingers slightly longer before coming to rest
        impulseScale: 0.72,   // Higher inertia -> smoother initial displacement
        branchCoupling: 0.15, // Subtler coupling from branch acceleration
        phaseBias: 0.92,      // Distinct phase from smaller ornaments
        maxAngleDeg: 13.5,    // Clamp swing angle (deg)
        maxVelocity: 82,      // Clamp angular velocity (deg/s)
      },
      medium: {
        leftPct: 81,          // Right bough near viewport edge (%)
        topPct: 27,           // Ribbon top tucked behind right foliage (%)
        widthPct: 19.5,       // Medium ornament with white vertical tank (%)
        stiffness: 27,        // Moderate pendulum frequency
        damping: 2.15,        // Moderate decay
        impulseScale: 1.12,   // Balanced impulse response
        branchCoupling: 0.22, // Moderate coupling from branch acceleration
        phaseBias: 1.04,      // Distinct phase
        maxAngleDeg: 15.5,    // Clamp swing angle (deg)
        maxVelocity: 108,     // Clamp angular velocity (deg/s)
      },
    },

    snow: {
      sprites: [
        'assets/snowflake-1.webp',
        'assets/snowflake-2.webp',
        'assets/snowflake-3.webp',
      ],
      cooldownMs: 150,          // Cooldown between bursts during continuous scroll (120-180ms)
      minScrollDelta: 3,        // Minimum scroll delta (px) to shed snow
      burstMin: 36,             // Minimum particles shed per shake (desktop/tablet)
      burstMax: 60,             // Maximum particles shed per shake (desktop/tablet)
      maxParticles: 480,        // Hard cap for smooth performance (desktop/tablet)
      mobileBreakpoint: 767,    // Viewport width (px) considered mobile
      mobileDensityScale: 0.25, // Keeps mobile snow at 9-15 particles/burst (max 120)
      flakeRatio: 0.55,         // Share of sliced icy snowflake sprites vs fine snow grains
      flakeSizeMin: 5,          // Half-sized snowflake sprites: 5-14px
      flakeSizeMax: 14,
      grainSizeMin: 2,          // Fine white & ice-blue snow grains: 2-4px
      grainSizeMax: 4,
      grainColors: [
        'rgba(255, 255, 255, 0.96)',
        'rgba(218, 240, 255, 0.93)',
        'rgba(176, 219, 248, 0.88)',
        'rgba(135, 196, 238, 0.82)',
      ],
      grainStrokeColor: 'rgba(98, 165, 214, 0.45)',
      scatterVxMin: -42,        // Initial horizontal shake-off scatter (px/s)
      scatterVxMax: 24,
      initialVyMin: 6,          // Detachment downward velocity (px/s)
      initialVyMax: 42,
      gravityMin: 58,           // Gentle snow gravity (px/s^2)
      gravityMax: 96,
      maxFallSpeedMin: 95,      // Terminal fall speed (px/s)
      maxFallSpeedMax: 165,
      airDrag: 1.75,            // Dampens initial scatter into soft snow drift (1/s)
      swayAmpMin: 12,           // Horizontal sinusoidal flutter (px/s)
      swayAmpMax: 30,
      swayFreqMin: 1.5,         // Flutter angular frequency (rad/s)
      swayFreqMax: 3.2,
      rotSpeedMin: -2.4,        // Snowflake spin speed (rad/s)
      rotSpeedMax: 2.4,
      fallDistanceMin: 250,     // Particles fade out 250-450px below the branch
      fallDistanceMax: 450,
      fadeStartProgress: 0.62,  // Progress (0..1) where smooth fade-out begins
      // Lower foliage contour of spruce-branch.webp: [normalizedX, normalizedY]
      branchContour: [
        [0.06, 0.36],
        [0.18, 0.46],
        [0.32, 0.56],
        [0.48, 0.68],
        [0.64, 0.80],
        [0.78, 0.78],
        [0.94, 0.64],
      ],
    },

    interaction: {
      enabled: true,
      hitRadiusScale: 0.56,     // Hit circle radius relative to ornament width (glass sphere)
      cooldownMs: 180,          // Min interval between repeated brush impulses on the same ball (ms)
      hoverImpulseMin: 46,      // Gentle brush angular kick (deg/s)
      hoverImpulseMax: 92,      // Fast swipe angular kick (deg/s)
      tapImpulse: 68,           // Direct click / finger tap angular kick (deg/s)
      speedForMaxPxPerSec: 900, // Pointer speed (px/s) reaching hoverImpulseMax
      retriggerSpeedPxPerSec: 240, // Swipe speed to re-kick while staying over a ball
      branchTugScale: 0.22,     // Subtle upward tug transmitted to the spruce branch
      shedSnowOnTouch: true,    // Shed a light pinch of localized snow when a ball is bumped
      touchSnowIntensity: 0.25,
    },

    timing: {
      maxDeltaTime: 0.05,       // Clamp rAF dt (s) to prevent jumps after tab switch
    },
  };

  window.NY_DECOR_CONFIG = CONFIG;

  const decorEl = document.getElementById('nyDecor');
  const pivotEl = document.getElementById('nyBranchPivot');
  const branchImgEl = document.getElementById('nyBranchImg');
  const canvasEl = document.getElementById('nySnowCanvas');

  if (!decorEl || !pivotEl || !branchImgEl || !canvasEl) return;

  const ctx = canvasEl.getContext('2d', { alpha: true });
  if (!ctx) return;

  const clamp = (val, min, max) => (val < min ? min : val > max ? max : val);
  const rand = (min, max) => min + Math.random() * (max - min);

  // Apply ornament layout positions from CONFIG so all key geometry lives in CONFIG
  const ornamentEls = Array.from(pivotEl.querySelectorAll('.ny-ornament[data-ball]'));
  const balls = ornamentEls
    .map((el) => {
      const id = el.getAttribute('data-ball');
      const cfg = CONFIG.balls[id];
      if (!cfg) return null;

      el.style.setProperty('--ball-left', `${cfg.leftPct}%`);
      el.style.setProperty('--ball-top', `${cfg.topPct}%`);
      el.style.setProperty('--ball-width', `${cfg.widthPct}%`);

      return {
        id,
        el,
        cfg,
        worldAngle: 0, // World angle relative to vertical (0 = straight down)
        velocity: 0,
        pointerInside: false,
        lastTouchTime: -Infinity,
      };
    })
    .filter(Boolean);

  // Branch spring state (clockwise positive = branch lifts upward)
  const branchState = {
    angle: 0,
    velocity: 0,
    accel: 0,
  };

  // Localized snow particle state
  const particles = [];
  const spriteImages = [];
  let spritesLoaded = false;

  function preloadSnowSprites() {
    if (spritesLoaded) return;
    spritesLoaded = true;
    for (const src of CONFIG.snow.sprites) {
      const img = new Image();
      img.decoding = 'async';
      img.src = src;
      spriteImages.push(img);
    }
  }

  // Viewport-sized HiDPI canvas management
  let viewportW = window.innerWidth;
  let viewportH = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let resizeRafId = 0;
  let decorHitZone = { left: 0, top: 0, bottom: 0 };

  function updateDecorHitZone() {
    const r = decorEl.getBoundingClientRect();
    const pad = 48;
    decorHitZone = {
      left: r.left - pad,
      top: r.top - pad,
      bottom: r.bottom + pad,
    };
  }

  function resizeCanvas() {
    viewportW = window.innerWidth;
    viewportH = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvasEl.width = Math.max(1, Math.round(viewportW * dpr));
    canvasEl.height = Math.max(1, Math.round(viewportH * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    updateDecorHitZone();
  }

  function onResize() {
    if (resizeRafId) return;
    resizeRafId = window.requestAnimationFrame(() => {
      resizeRafId = 0;
      resizeCanvas();
    });
  }

  // Interpolate the underside foliage curve of the spruce branch at normalized x (0..1)
  function sampleBranchContourY(u) {
    const pts = CONFIG.snow.branchContour;
    if (u <= pts[0][0]) return pts[0][1];
    const last = pts[pts.length - 1];
    if (u >= last[0]) return last[1];

    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i];
      const [x1, y1] = pts[i + 1];
      if (u >= x0 && u <= x1) {
        const t = (u - x0) / (x1 - x0);
        return y0 + (y1 - y0) * t;
      }
    }
    return 0.6;
  }

  // Spawn a dense localized snow burst strictly beneath the spruce branch
  let lastSnowBurstTime = -Infinity;

  function spawnSnowBurst(intensity01) {
    const now = performance.now();
    if (now - lastSnowBurstTime < CONFIG.snow.cooldownMs) return;

    const rect = branchImgEl.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;

    lastSnowBurstTime = now;
    preloadSnowSprites();

    const sCfg = CONFIG.snow;
    const densityScale = viewportW <= sCfg.mobileBreakpoint ? sCfg.mobileDensityScale : 1;
    const rawCount = sCfg.burstMin + (sCfg.burstMax - sCfg.burstMin) * intensity01;
    const count = Math.max(1, Math.round(rawCount * densityScale));
    const maxParticles = Math.max(1, Math.round(sCfg.maxParticles * densityScale));
    const available = maxParticles - particles.length;
    const toSpawn = Math.min(count, available);
    if (toSpawn <= 0) return;

    // Scale spawn jitter slightly with branch size so snow hugs the needles cleanly
    const scaleFactor = clamp(rect.width / 520, 0.55, 1.45);

    for (let i = 0; i < toSpawn; i++) {
      const u = rand(0.05, 0.96);
      const contourY = sampleBranchContourY(u);
      const x = rect.left + u * rect.width + rand(-4, 4);
      const y = rect.top + contourY * rect.height + rand(-10, 8) * scaleFactor;

      // Skip particles that would spawn off-screen to the right (when branch is tucked on mobile)
      if (x > viewportW + 8) continue;

      const isFlake = Math.random() < sCfg.flakeRatio;
      const size = isFlake
        ? rand(sCfg.flakeSizeMin, sCfg.flakeSizeMax)
        : rand(sCfg.grainSizeMin, sCfg.grainSizeMax);

      const spriteIndex = isFlake
        ? Math.floor(Math.random() * spriteImages.length)
        : -1;

      const colorIndex = Math.floor(Math.random() * sCfg.grainColors.length);

      particles.push({
        x,
        y,
        startY: y,
        vx: rand(sCfg.scatterVxMin, sCfg.scatterVxMax) * (0.65 + intensity01 * 0.6),
        vy: rand(sCfg.initialVyMin, sCfg.initialVyMax),
        gravity: rand(sCfg.gravityMin, sCfg.gravityMax),
        maxFallSpeed: rand(sCfg.maxFallSpeedMin, sCfg.maxFallSpeedMax),
        swayAmp: rand(sCfg.swayAmpMin, sCfg.swayAmpMax),
        swayFreq: rand(sCfg.swayFreqMin, sCfg.swayFreqMax),
        swayPhase: rand(0, Math.PI * 2),
        age: 0,
        rotation: rand(0, Math.PI * 2),
        rotSpeed: rand(sCfg.rotSpeedMin, sCfg.rotSpeedMax),
        size,
        isFlake,
        spriteIndex,
        color: sCfg.grainColors[colorIndex],
        baseAlpha: isFlake ? rand(0.76, 0.98) : rand(0.62, 0.92),
        maxFallDistance: rand(sCfg.fallDistanceMin, sCfg.fallDistanceMax),
      });
    }
  }

  // Animation loop with smart idle sleep (0% CPU when resting)
  let rafId = 0;
  let lastFrameTime = 0;
  let isRunning = false;

  function applyTransforms() {
    pivotEl.style.transform = `rotate(${branchState.angle.toFixed(3)}deg)`;
    for (const ball of balls) {
      // Local angle cancels parent rotation so gravity keeps ornaments vertical at rest
      const localAngle = clamp(
        ball.worldAngle - branchState.angle,
        -ball.cfg.maxAngleDeg,
        ball.cfg.maxAngleDeg
      );
      ball.el.style.transform = `rotate(${localAngle.toFixed(3)}deg)`;
    }
  }

  function resetToRest() {
    branchState.angle = 0;
    branchState.velocity = 0;
    branchState.accel = 0;
    pivotEl.style.transform = 'rotate(0deg)';

    for (const ball of balls) {
      ball.worldAngle = 0;
      ball.velocity = 0;
      ball.el.style.transform = 'rotate(0deg)';
    }

    particles.length = 0;
    ctx.clearRect(0, 0, viewportW, viewportH);
  }

  function stopLoop() {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
    isRunning = false;
  }

  function startLoop() {
    if (isRunning || isReducedMotion) return;
    isRunning = true;
    lastFrameTime = performance.now();
    rafId = window.requestAnimationFrame(tick);
  }

  function stepPhysics(dt) {
    const bCfg = CONFIG.branch;

    // 1. Elastic branch spring around right center
    const prevBranchAccel =
      -bCfg.stiffness * branchState.angle - bCfg.damping * branchState.velocity;
    branchState.accel = prevBranchAccel;
    branchState.velocity = clamp(
      branchState.velocity + branchState.accel * dt,
      -bCfg.maxVelocity,
      bCfg.maxVelocity
    );
    branchState.angle = clamp(
      branchState.angle + branchState.velocity * dt,
      bCfg.minAngleDeg,
      bCfg.maxAngleDeg
    );

    // Prevent sticky velocity at angle bounds
    if (
      (branchState.angle === bCfg.maxAngleDeg && branchState.velocity > 0) ||
      (branchState.angle === bCfg.minAngleDeg && branchState.velocity < 0)
    ) {
      branchState.velocity *= 0.3;
    }

    let anyActive =
      Math.abs(branchState.angle) > bCfg.restAngleEps ||
      Math.abs(branchState.velocity) > bCfg.restVelEps;

    // 2. Independent damped pendulums for the 3 hanging ornaments
    for (const ball of balls) {
      const cfg = ball.cfg;
      const restoringAccel = -cfg.stiffness * ball.worldAngle - cfg.damping * ball.velocity;
      const coupledAccel = -branchState.accel * cfg.branchCoupling;
      ball.velocity = clamp(
        ball.velocity + (restoringAccel + coupledAccel) * dt,
        -cfg.maxVelocity,
        cfg.maxVelocity
      );
      ball.worldAngle = clamp(
        ball.worldAngle + ball.velocity * dt,
        -cfg.maxAngleDeg,
        cfg.maxAngleDeg
      );

      if (
        Math.abs(ball.worldAngle) > bCfg.restAngleEps ||
        Math.abs(ball.velocity) > bCfg.restVelEps
      ) {
        anyActive = true;
      }
    }

    return anyActive;
  }

  function stepAndDrawSnow(dt) {
    ctx.clearRect(0, 0, viewportW, viewportH);
    if (particles.length === 0) return false;

    const sCfg = CONFIG.snow;
    const dragFactor = Math.exp(-sCfg.airDrag * dt);
    const fadeStart = sCfg.fadeStartProgress;
    const fadeSpan = Math.max(0.01, 1 - fadeStart);

    for (let i = particles.length - 1; i >= 0; i--) {
      const p = particles[i];
      p.age += dt;
      p.vx *= dragFactor;
      p.vy = Math.min(p.maxFallSpeed, p.vy + p.gravity * dt);

      const swayVx = Math.sin(p.age * p.swayFreq + p.swayPhase) * p.swayAmp;
      p.x += (p.vx + swayVx) * dt;
      p.y += p.vy * dt;
      p.rotation += p.rotSpeed * dt;

      const traveled = p.y - p.startY;
      if (traveled >= p.maxFallDistance || p.y > viewportH + 24 || p.x < -24) {
        particles.splice(i, 1);
        continue;
      }

      const progress = Math.max(0, traveled / p.maxFallDistance);
      let fade = 1;
      if (progress > fadeStart) {
        const t = clamp((progress - fadeStart) / fadeSpan, 0, 1);
        // Smooth cubic ease-out dissolution
        fade = 1 - t * t * (3 - 2 * t);
      }

      const alpha = p.baseAlpha * fade;
      if (alpha <= 0.005) continue;

      const img = p.isFlake ? spriteImages[p.spriteIndex] : null;
      if (p.isFlake && img && img.complete && img.naturalWidth > 0) {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        const half = p.size * 0.5;
        ctx.drawImage(img, -half, -half, p.size, p.size);
        ctx.restore();
      } else {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
        ctx.lineWidth = 0.6;
        ctx.strokeStyle = sCfg.grainStrokeColor;
        ctx.stroke();
        ctx.restore();
      }
    }

    return particles.length > 0;
  }

  function tick(now) {
    rafId = 0;
    const dt = Math.min(Math.max((now - lastFrameTime) / 1000, 0.001), CONFIG.timing.maxDeltaTime);
    lastFrameTime = now;

    const physicsActive = stepPhysics(dt);
    applyTransforms();
    const snowActive = stepAndDrawSnow(dt);

    if (physicsActive || snowActive) {
      rafId = window.requestAnimationFrame(tick);
    } else {
      // Snap cleanly to zero and enter 0% CPU idle sleep
      branchState.angle = 0;
      branchState.velocity = 0;
      branchState.accel = 0;
      for (const ball of balls) {
        ball.worldAngle = 0;
        ball.velocity = 0;
      }
      applyTransforms();
      ctx.clearRect(0, 0, viewportW, viewportH);
      isRunning = false;
    }
  }

  // Passive scroll listener computing clamped scroll impulse
  let lastScrollY = window.scrollY || window.pageYOffset || 0;

  function onScroll() {
    if (isReducedMotion) return;

    const currentY = window.scrollY || window.pageYOffset || 0;
    const rawDelta = currentY - lastScrollY;
    lastScrollY = currentY;

    const absRaw = Math.abs(rawDelta);
    if (absRaw < CONFIG.scroll.minDelta) return;

    const clampedAbs = Math.min(absRaw, CONFIG.scroll.maxDelta);
    const direction = rawDelta > 0 ? 1 : -1;
    const intensity01 = clampedAbs / CONFIG.scroll.maxDelta;
    const baseImpulse = clampedAbs * CONFIG.scroll.impulseScale;

    // Kick the spruce branch upward (clockwise positive around right center)
    const kickFactor =
      direction > 0 ? CONFIG.branch.scrollDownKick : CONFIG.branch.scrollUpKick;
    branchState.velocity = clamp(
      branchState.velocity + baseImpulse * kickFactor * 0.95,
      -CONFIG.branch.maxVelocity,
      CONFIG.branch.maxVelocity
    );

    // Kick each hanging ornament laterally with its individual inertia and natural rhythm
    for (const ball of balls) {
      const cfg = ball.cfg;
      const lateralKick = direction * baseImpulse * cfg.impulseScale * cfg.phaseBias * 1.45;
      ball.velocity = clamp(
        ball.velocity + lateralKick,
        -cfg.maxVelocity,
        cfg.maxVelocity
      );
    }

    // Shed a localized burst of icy snowflakes and snow powder from under the branch
    if (absRaw >= CONFIG.snow.minScrollDelta) {
      spawnSnowBurst(intensity01);
    }

    startLoop();
  }

  // Passive mouse & touch hit-testing on the 3 ornament spheres (decor stays pointer-events: none)
  let lastPointerX = null;
  let lastPointerY = null;
  let lastPointerTime = 0;

  function getBallSphere(ball) {
    const rect = ball.el.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return null;
    const baseW = ball.el.offsetWidth || rect.width;
    const radius = baseW * CONFIG.interaction.hitRadiusScale;
    return {
      cx: rect.left + rect.width * 0.5,
      cy: rect.bottom - baseW * 0.5,
      r: radius,
    };
  }

  function kickBallFromPointer(ball, angularDir, strengthDegPerSec, now) {
    const cfg = ball.cfg;
    const iCfg = CONFIG.interaction;
    ball.lastTouchTime = now;

    const kick = angularDir * strengthDegPerSec * cfg.impulseScale;
    ball.velocity = clamp(
      ball.velocity + kick,
      -cfg.maxVelocity,
      cfg.maxVelocity
    );

    // Subtle upward spring tug on the spruce branch so the ornament feels physically attached
    if (iCfg.branchTugScale > 0) {
      const tug = Math.abs(strengthDegPerSec) * iCfg.branchTugScale;
      branchState.velocity = clamp(
        branchState.velocity + tug,
        -CONFIG.branch.maxVelocity,
        CONFIG.branch.maxVelocity
      );
    }

    if (iCfg.shedSnowOnTouch) {
      spawnSnowBurst(iCfg.touchSnowIntensity);
    }

    startLoop();
  }

  function handlePointerInteraction(clientX, clientY, isTap) {
    const iCfg = CONFIG.interaction;
    if (!iCfg.enabled || isReducedMotion) return;

    const now = performance.now();
    let dx = 0;
    let dy = 0;
    let speed = 0;

    if (lastPointerX !== null && !isTap) {
      dx = clientX - lastPointerX;
      dy = clientY - lastPointerY;
      const dtSec = Math.max((now - lastPointerTime) / 1000, 0.004);
      speed = Math.hypot(dx, dy) / dtSec;
    }
    lastPointerX = clientX;
    lastPointerY = clientY;
    lastPointerTime = now;

    // Fast spatial rejection: 0 DOM reads while pointer is away from the right-center decor
    if (
      clientX < decorHitZone.left ||
      clientY < decorHitZone.top ||
      clientY > decorHitZone.bottom
    ) {
      for (const ball of balls) {
        ball.pointerInside = false;
      }
      return;
    }

    for (const ball of balls) {
      const sphere = getBallSphere(ball);
      if (!sphere) continue;

      const ox = clientX - sphere.cx;
      const oy = clientY - sphere.cy;
      const inside = ox * ox + oy * oy <= sphere.r * sphere.r;
      const wasInside = ball.pointerInside;
      ball.pointerInside = inside;

      if (!inside) continue;

      const cooledDown = now - ball.lastTouchTime >= iCfg.cooldownMs;
      const shouldKick =
        isTap ||
        (!wasInside && cooledDown) ||
        (wasInside && cooledDown && speed >= iCfg.retriggerSpeedPxPerSec);

      if (!shouldKick) continue;

      // Positive CSS rotate swings the bottom of the ball LEFT; negative swings it RIGHT
      let angularDir;
      if (!isTap && Math.abs(dx) >= 2) {
        angularDir = dx > 0 ? -1 : 1;
      } else if (Math.abs(ox) >= 3) {
        angularDir = ox < 0 ? -1 : 1;
      } else {
        angularDir = ball.worldAngle >= 0 ? -1 : 1;
      }

      let strength;
      if (isTap) {
        strength = iCfg.tapImpulse;
      } else {
        const speed01 = clamp(speed / iCfg.speedForMaxPxPerSec, 0, 1);
        strength =
          iCfg.hoverImpulseMin +
          (iCfg.hoverImpulseMax - iCfg.hoverImpulseMin) * speed01;
      }

      kickBallFromPointer(ball, angularDir, strength, now);
    }
  }

  function onPointerMove(event) {
    handlePointerInteraction(event.clientX, event.clientY, false);
  }

  function onPointerDown(event) {
    handlePointerInteraction(event.clientX, event.clientY, true);
  }

  function resetPointerState() {
    lastPointerX = null;
    lastPointerY = null;
    for (const ball of balls) {
      ball.pointerInside = false;
    }
  }

  // Respect prefers-reduced-motion: reduce (initial & live updates)
  const reducedMotionQuery =
    window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  let isReducedMotion = reducedMotionQuery ? reducedMotionQuery.matches : false;

  function handleReducedMotionChange(event) {
    isReducedMotion = event.matches;
    if (isReducedMotion) {
      stopLoop();
      resetToRest();
    } else {
      lastScrollY = window.scrollY || window.pageYOffset || 0;
      resizeCanvas();
    }
  }

  if (reducedMotionQuery) {
    if (typeof reducedMotionQuery.addEventListener === 'function') {
      reducedMotionQuery.addEventListener('change', handleReducedMotionChange);
    } else if (typeof reducedMotionQuery.addListener === 'function') {
      reducedMotionQuery.addListener(handleReducedMotionChange);
    }
  }

  // Initialize
  resizeCanvas();
  if (!isReducedMotion) {
    preloadSnowSprites();
  }

  branchImgEl.addEventListener('load', updateDecorHitZone, { once: true });
  window.addEventListener('load', updateDecorHitZone, { once: true });
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onResize, { passive: true });
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  window.addEventListener('pointerdown', onPointerDown, { passive: true });
  window.addEventListener('pointercancel', resetPointerState, { passive: true });
  document.documentElement.addEventListener('pointerleave', resetPointerState, { passive: true });
  window.addEventListener('blur', resetPointerState);
})();
