import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/useTheme';
import birdLogo from '../assets/bird_logo.png';
import SEO from '../components/SEO';
import './Home.css';

const BirdParticleCanvas = ({ containerRef }) => {
  const canvasRef = useRef(null);
  const { theme } = useTheme();
  const themeRef = useRef(theme);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
    let animationId = 0;
    let particles = [];
    let links = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let pointer = { x: 0, y: 0, nx: 0, ny: 0, active: false };

    const img = new Image();
    img.src = birdLogo;

    const buildParticles = () => {
      if (!img.complete || img.naturalWidth === 0) return;

      const rect = container.getBoundingClientRect();
      width = Math.max(320, rect.width);
      height = Math.max(460, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetBirdW = Math.min(width * 0.78, 720);
      const targetBirdH = (targetBirdW / img.naturalWidth) * img.naturalHeight;

      const offscreen = document.createElement('canvas');
      const sampleW = Math.max(140, Math.round(targetBirdW));
      const sampleH = Math.max(110, Math.round(targetBirdH));
      offscreen.width = sampleW;
      offscreen.height = sampleH;
      const octx = offscreen.getContext('2d');
      if (!octx) return;

      octx.clearRect(0, 0, sampleW, sampleH);
      octx.drawImage(img, 0, 0, sampleW, sampleH);
      const data = octx.getImageData(0, 0, sampleW, sampleH).data;

      const step = 7;
      const nextParticles = [];

      for (let py = 0; py < sampleH; py += step) {
        for (let px = 0; px < sampleW; px += step) {
          const idx = (py * sampleW + px) * 4;
          const alpha = data[idx + 3];
          if (alpha > 95) {
            const r = data[idx];
            const g = data[idx + 1];
            const b = data[idx + 2];

            const normX = px / sampleW;
            const normY = py / sampleH;

            // Local 3D coordinates centered around bird torso
            const lx = px - sampleW * 0.5;
            const ly = py - sampleH * 0.5;

            // Wing mask: soaring wing feathers on upper-right (normX > 0.40)
            const wingReach = Math.max(0, Math.min(1, (normX - 0.4) / 0.55));
            const tailFade = Math.max(0, 1 - Math.max(0, normY - 0.68) * 2.8);
            const wingFactor = wingReach * tailFade;

            // 3D torso curvature (chest forward, feather edges tapered)
            const bodyDist = Math.hypot(normX - 0.38, normY - 0.48);
            const lz = (0.35 - bodyDist) * 70 + (Math.random() - 0.5) * 16;

            nextParticles.push({
              lx,
              ly,
              lz,
              sx: lx,
              sy: ly,
              projScale: 1,
              dispX: 0,
              dispY: 0,
              vx: 0,
              vy: 0,
              r,
              g,
              b,
              normY,
              wingFactor,
              size: Math.random() * 0.85 + 0.95,
              isNode: Math.random() < 0.16,
            });
          }
        }
      }

      // Build crisp holographic wireframe mesh edges
      const nextLinks = [];
      const maxLinkDist = step * 2.05;
      for (let i = 0; i < nextParticles.length; i += 2) {
        const a = nextParticles[i];
        let connections = 0;
        for (let j = i + 1; j < nextParticles.length && connections < 2; j++) {
          const b = nextParticles[j];
          const d = Math.hypot(a.lx - b.lx, a.ly - b.ly);
          if (d > step * 0.8 && d <= maxLinkDist) {
            nextLinks.push([i, j]);
            connections++;
          }
        }
      }

      particles = nextParticles;
      links = nextLinks;
    };

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      pointer.x = px;
      pointer.y = py;
      pointer.nx = (px / Math.max(1, width) - 0.5) * 2;
      pointer.ny = (py / Math.max(1, height) - 0.5) * 2;
      pointer.active = true;
    };

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    const renderFrame = (time) => {
      ctx.clearRect(0, 0, width, height);
      const isDark = themeRef.current === 'dark';
      const t = time * 0.001;

      const centerX = width * 0.5 + (reducedMotion ? 0 : Math.sin(t * 0.65) * 22);
      const centerY = height * 0.48 + (reducedMotion ? 0 : Math.cos(t * 1.05) * 14);

      // Smooth 3D hologram rotation + pointer tilt
      const targetYaw =
        (reducedMotion ? 0 : Math.sin(t * 0.55) * 0.28) + (pointer.active ? pointer.nx * 0.22 : 0);
      const targetPitch =
        (reducedMotion ? 0 : Math.cos(t * 0.7) * 0.11) + (pointer.active ? -pointer.ny * 0.14 : 0);
      const roll = reducedMotion ? 0 : Math.sin(t * 0.8) * 0.07;

      const cosY = Math.cos(targetYaw);
      const sinY = Math.sin(targetYaw);
      const cosP = Math.cos(targetPitch);
      const sinP = Math.sin(targetPitch);
      const cosR = Math.cos(roll);
      const sinR = Math.sin(roll);

      const fov = 860;
      const scanY = ((t * 0.35) % 1.3) - 0.15;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        // Realistic 3D wingbeat kinematics (up/down + swept 3D z-arc)
        let x = p.lx;
        let y = p.ly;
        let z = p.lz;

        if (!reducedMotion && p.wingFactor > 0.01) {
          const flapWave = Math.sin(t * 3.1 - p.wingFactor * 1.15);
          const lift = flapWave * 46 * p.wingFactor;
          const sweepZ = Math.cos(t * 3.1 - p.wingFactor * 1.15) * 65 * p.wingFactor;
          y -= lift;
          x -= Math.abs(flapWave) * 14 * p.wingFactor;
          z += sweepZ;
        }

        // 3D Roll -> Pitch -> Yaw rotation
        const x1 = x * cosR - y * sinR;
        const y1 = x * sinR + y * cosR;
        const z1 = z;

        const y2 = y1 * cosP - z1 * sinP;
        const z2 = y1 * sinP + z1 * cosP;
        const x2 = x1;

        const x3 = x2 * cosY + z2 * sinY;
        const z3 = -x2 * sinY + z2 * cosY;
        const y3 = y2;

        // Perspective projection
        const projScale = fov / Math.max(220, fov + z3);
        const targetScreenX = centerX + x3 * projScale;
        const targetScreenY = centerY + y3 * projScale;

        // Subtle interactive cursor ripple on top of 3D projection
        if (!reducedMotion && pointer.active) {
          const dx = targetScreenX + p.dispX - pointer.x;
          const dy = targetScreenY + p.dispY - pointer.y;
          const dist = Math.hypot(dx, dy);
          const radius = 85;
          if (dist > 0 && dist < radius) {
            const push = ((radius - dist) / radius) * 2.4;
            p.vx += (dx / dist) * push;
            p.vy += (dy / dist) * push;
          }
        }

        p.vx += -p.dispX * 0.08;
        p.vy += -p.dispY * 0.08;
        p.vx *= 0.82;
        p.vy *= 0.82;
        p.dispX += p.vx;
        p.dispY += p.vy;

        p.sx = targetScreenX + p.dispX;
        p.sy = targetScreenY + p.dispY;
        p.projScale = projScale;
      }

      // Draw crisp holographic wireframe mesh in deep royal blue/violet
      ctx.lineWidth = 0.7;
      ctx.strokeStyle = isDark ? 'rgba(99, 102, 241, 0.22)' : 'rgba(37, 99, 235, 0.24)';
      ctx.beginPath();
      for (let k = 0; k < links.length; k++) {
        const [ia, ib] = links[k];
        const a = particles[ia];
        const b = particles[ib];
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
      }
      ctx.stroke();

      // Draw deep, vivid, high-clarity holographic bird colors with sweeping scanline
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const scanDist = Math.abs(p.normY - scanY);
        const scanBoost = scanDist < 0.07 ? (1 - scanDist / 0.07) * 0.32 : 0;
        const depthFade = Math.max(0.65, Math.min(1.25, p.projScale));

        let pr, pg, pb, alpha;
        if (isDark) {
          // Preserve deep royal-blue / rich violet-purple feather tones instead of pale whitewash
          pr = Math.min(235, Math.max(18, Math.round(p.r * 0.92 + scanBoost * 65)));
          pg = Math.min(220, Math.max(24, Math.round(p.g * 0.88 + scanBoost * 75)));
          pb = Math.min(255, Math.max(130, Math.round(p.b * 1.08 + 20)));
          alpha = ((p.isNode ? 0.62 : 0.42) + scanBoost) * depthFade;
        } else {
          // Deep saturated cobalt / dark indigo / rich plum on light background
          pr = Math.max(12, Math.round(p.r * 0.58));
          pg = Math.max(18, Math.round(p.g * 0.52));
          pb = Math.max(95, Math.min(210, Math.round(p.b * 0.86)));
          alpha = ((p.isNode ? 0.68 : 0.48) + scanBoost * 0.65) * depthFade;
        }

        const radius = Math.max(0.85, p.size * depthFade + (scanBoost > 0.1 ? 0.45 : 0));
        ctx.fillStyle = `rgba(${pr}, ${pg}, ${pb}, ${Math.min(0.92, alpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reducedMotion) {
        animationId = window.requestAnimationFrame(renderFrame);
      }
    };

    img.onload = () => {
      buildParticles();
      if (reducedMotion) {
        renderFrame(0);
      } else {
        animationId = window.requestAnimationFrame(renderFrame);
      }
    };

    if (img.complete) {
      img.onload();
    }

    const handleResize = () => {
      buildParticles();
      if (reducedMotion) renderFrame(0);
    };

    window.addEventListener('resize', handleResize);
    container.addEventListener('mousemove', handlePointerMove);
    container.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousemove', handlePointerMove);
      container.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, [containerRef]);

  return <canvas ref={canvasRef} className="hero-bird-canvas" aria-hidden="true" />;
};

const StudioHeroBackdrop = () => (
  <div className="hero-tech-backdrop" aria-hidden="true">
    <div className="hero-spotlight"></div>
    <div className="hero-dot-matrix"></div>
    <svg
      className="hero-pcb-svg"
      viewBox="0 0 1440 900"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="pcb-multi-left-1" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="610" y2="0">
          <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.85" />
          <stop offset="35%" stopColor="#3b82f6" stopOpacity="0.62" />
          <stop offset="70%" stopColor="#8b5cf6" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ec4899" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="pcb-multi-left-2" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="590" y2="0">
          <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.85" />
          <stop offset="35%" stopColor="#ec4899" stopOpacity="0.6" />
          <stop offset="70%" stopColor="#f59e0b" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="pcb-multi-right-1" gradientUnits="userSpaceOnUse" x1="1440" y1="0" x2="830" y2="0">
          <stop offset="0%" stopColor="#10b981" stopOpacity="0.85" />
          <stop offset="35%" stopColor="#06b6d4" stopOpacity="0.62" />
          <stop offset="70%" stopColor="#6366f1" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="pcb-multi-right-2" gradientUnits="userSpaceOnUse" x1="1440" y1="0" x2="850" y2="0">
          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.85" />
          <stop offset="35%" stopColor="#ec4899" stopOpacity="0.6" />
          <stop offset="70%" stopColor="#3b82f6" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="pulse-multi-left-1" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="610" y2="0">
          <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#8b5cf6" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#ec4899" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="pulse-multi-left-2" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="590" y2="0">
          <stop offset="0%" stopColor="#a855f7" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#ec4899" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="pulse-multi-right-1" gradientUnits="userSpaceOnUse" x1="1440" y1="0" x2="830" y2="0">
          <stop offset="0%" stopColor="#34d399" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#38bdf8" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#a855f7" stopOpacity="0.05" />
        </linearGradient>
        <linearGradient id="pulse-multi-right-2" gradientUnits="userSpaceOnUse" x1="1440" y1="0" x2="850" y2="0">
          <stop offset="0%" stopColor="#fbbf24" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#ec4899" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* Left Multi-Color PCB Trace Cluster — Extended length fading inward */}
      <g strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path stroke="url(#pcb-multi-left-1)" d="M-20 170 H190 L245 225 H420 L470 275 H605" />
        <path stroke="url(#pcb-multi-left-2)" d="M-20 210 H165 L220 265 H380 L435 320 H575" />
        <path stroke="url(#pcb-multi-left-1)" d="M-20 345 H140 L195 400 H365 L415 350 H520" />
        <path stroke="url(#pcb-multi-left-2)" d="M-20 515 H175 L235 455 H405 L465 395 H590" />
        <path stroke="url(#pcb-multi-left-1)" d="M-20 560 H150 L205 505 H370 L425 560 H555" />
        <path stroke="url(#pcb-multi-left-2)" d="M-20 705 H195 L260 640 H435 L485 590 H580" />

        {/* Micro-controller Pin Package */}
        <rect x="200" y="372" width="46" height="46" rx="6" stroke="url(#pcb-multi-left-1)" strokeOpacity="0.85" />
        <rect x="210" y="382" width="26" height="26" rx="3" stroke="url(#pcb-multi-left-2)" strokeOpacity="0.65" />
        <circle cx="420" cy="225" r="4" stroke="#38bdf8" className="pcb-via" />
        <circle cx="380" cy="265" r="3.5" stroke="#a855f7" className="pcb-via" />
        <circle cx="435" cy="640" r="4" stroke="#f59e0b" className="pcb-via" />
        <circle cx="235" cy="455" r="3.5" stroke="#ec4899" className="pcb-via" />
      </g>

      {/* Slow multi-color data pulses along extended left PCB strips */}
      <path
        className="pcb-signal pcb-signal-1"
        d="M-20 170 H190 L245 225 H420 L470 275 H605"
        stroke="url(#pulse-multi-left-1)"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        className="pcb-signal pcb-signal-2"
        d="M-20 515 H175 L235 455 H405 L465 395 H590"
        stroke="url(#pulse-multi-left-2)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />

      {/* Right Multi-Color PCB Trace Cluster — Extended length fading inward */}
      <g strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
        <path stroke="url(#pcb-multi-right-1)" d="M1460 180 H1250 L1195 235 H1020 L970 285 H835" />
        <path stroke="url(#pcb-multi-right-2)" d="M1460 225 H1275 L1220 280 H1060 L1005 335 H865" />
        <path stroke="url(#pcb-multi-right-1)" d="M1460 390 H1285 L1230 445 H1065 L1015 395 H910" />
        <path stroke="url(#pcb-multi-right-2)" d="M1460 530 H1260 L1200 470 H1030 L970 410 H850" />
        <path stroke="url(#pcb-multi-right-1)" d="M1460 575 H1285 L1230 520 H1065 L1010 575 H885" />
        <path stroke="url(#pcb-multi-right-2)" d="M1460 715 H1245 L1185 655 H1010 L960 605 H860" />

        {/* Sensor / Processor Package */}
        <rect x="1194" y="422" width="46" height="46" rx="6" stroke="url(#pcb-multi-right-1)" strokeOpacity="0.85" />
        <rect x="1204" y="432" width="26" height="26" rx="3" stroke="url(#pcb-multi-right-2)" strokeOpacity="0.65" />
        <circle cx="1020" cy="235" r="4" stroke="#10b981" className="pcb-via" />
        <circle cx="1060" cy="280" r="3.5" stroke="#f59e0b" className="pcb-via" />
        <circle cx="1010" cy="655" r="4" stroke="#ec4899" className="pcb-via" />
        <circle cx="1200" cy="470" r="3.5" stroke="#38bdf8" className="pcb-via" />
      </g>

      {/* Slow multi-color data pulses along extended right PCB strips */}
      <path
        className="pcb-signal pcb-signal-3"
        d="M1460 180 H1250 L1195 235 H1020 L970 285 H835"
        stroke="url(#pulse-multi-right-1)"
        strokeWidth="2.3"
        strokeLinecap="round"
      />
      <path
        className="pcb-signal pcb-signal-4"
        d="M1460 530 H1260 L1200 470 H1030 L970 410 H850"
        stroke="url(#pulse-multi-right-2)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  </div>
);

const Home = () => {
  const [activeStemMedia, setActiveStemMedia] = useState('video');
  const [iframeDprKey, setIframeDprKey] = useState(1);
  const heroRef = useRef(null);

  useEffect(() => {
    let lastDpr = window.devicePixelRatio || 1;
    const handleResize = () => {
      const nextDpr = window.devicePixelRatio || 1;
      if (nextDpr !== lastDpr) {
        lastDpr = nextDpr;
        setIframeDprKey((k) => k + 1);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="home">
      <SEO pageKey="home" />
      <section className="hero" ref={heroRef}>
        <StudioHeroBackdrop />
        <BirdParticleCanvas containerRef={heroRef} />
        <div className="container">
          <div className="hero-content fade-in-up">
            <span className="hero-studio-eyebrow">
              Eistatech Pvt. Ltd. · Software, IoT, AI &amp; Robotics
            </span>
            <h1>
              Intelligent Software, Connected IoT &amp; Automation Engineering
            </h1>
            <p>
              Eistatech Private Limited builds custom enterprise software, GeoPunch geo-fencing workforce SaaS, smart IoT automation, AI/ML &amp; drone systems, and hands-on School IoT &amp; Robotics STEM labs across India.
            </p>
            <div className="hero-buttons">
              <Link to="/services" className="btn btn-primary hero-btn-primary">
                Explore Services
              </Link>
              <Link to="/product" className="btn btn-secondary hero-btn-secondary">
                View Products
              </Link>
            </div>

            <div className="hero-capability-strip" aria-label="Core engineering domains">
              <Link to="/services" className="capability-pill">
                <span className="cap-dot cap-blue"></span>
                Custom Software &amp; SaaS
              </Link>
              <Link to="/services" className="capability-pill">
                <span className="cap-dot cap-cyan"></span>
                IoT &amp; Smart Automation
              </Link>
              <Link to="/services" className="capability-pill">
                <span className="cap-dot cap-indigo"></span>
                AI, ML &amp; Drones
              </Link>
              <Link to="/services" className="capability-pill">
                <span className="cap-dot cap-amber"></span>
                School Robotics Labs
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* School IoT & Robotics Achievement Section */}
      <section className="school-stem-section section">
        <div className="container">
          <div className="school-stem-card fade-in-up">
            <div className="school-stem-visual">
              <div className="stem-media-tabs">
                <button
                  type="button"
                  className={`stem-media-tab ${activeStemMedia === 'video' ? 'active' : ''}`}
                  onClick={() => setActiveStemMedia('video')}
                >
                  ▶ Watch Promo Video
                </button>
                <button
                  type="button"
                  className={`stem-media-tab ${activeStemMedia === 'photo' ? 'active' : ''}`}
                  onClick={() => setActiveStemMedia('photo')}
                >
                  📸 Classroom Photo
                </button>
              </div>

              {activeStemMedia === 'video' ? (
                <div className="stem-phone-wrapper">
                  <div className="stem-phone-frame">
                    <div className="stem-phone-notch">
                      <span className="notch-speaker"></span>
                      <span className="notch-camera"></span>
                    </div>
                    <iframe
                      key={`stem-vid-${iframeDprKey}`}
                      className="stem-youtube-iframe"
                      width="100%"
                      height="100%"
                      src="https://www.youtube.com/embed/e63d2O7oPJ0?rel=0&modestbranding=1"
                      title="Eistatech School Robotics & STEM Promotion"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    ></iframe>
                  </div>
                  <div className="stem-phone-badge">
                    <span className="live-dot"></span> Live School Session
                  </div>
                </div>
              ) : (
                <div className="stem-image-frame">
                  <img
                    src="/Gallery/school_robotics.png"
                    alt="School students building IoT and robotics STEM projects with Eistatech kits"
                    className="stem-image"
                    loading="lazy"
                  />
                  <div className="stem-floating-badge">
                    <span className="stem-icon">⚡</span> In-School Practical Curriculum
                  </div>
                </div>
              )}
            </div>
            <div className="school-stem-info">
              <div className="school-label">Major Achievement</div>
              <h2>Building the Next Generation of Tech Innovators</h2>
              <p>
                We help schools bring <strong>IoT, microcontrollers, electronics, coding, and robotics</strong> into their classrooms through structured curriculum, hands-on hardware kits, and practical project-based learning.
              </p>
              <ul className="school-highlights">
                <li>🤖 <strong>Hands-on Hardware Kits:</strong> Arduino, ESP32, sensors &amp; motors tailored for school grade levels.</li>
                <li>📚 <strong>Structured School Syllabus:</strong> Interactive lessons integrated right into the academic curriculum.</li>
                <li>🏆 <strong>Future Tech Leaders:</strong> Preparing school students for national STEM and innovation expos.</li>
              </ul>
              <div className="school-actions">
                <Link to="/services" className="btn btn-primary">
                  <strong>View Training Program</strong>
                </Link>
                <button
                  className="btn btn-secondary-dark"
                  onClick={() => setActiveStemMedia(activeStemMedia === 'video' ? 'photo' : 'video')}
                >
                  {activeStemMedia === 'video' ? '📸 View Photo' : '▶ Watch Video'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Product Section - Geopunch */}
      <section className="featured-product section">
        <div className="container">
          <div className="product-showcase-card">
            <div className="product-info">
              <div className="product-label">Flagship Workforce SaaS</div>
              <h2>Geopunch: The Ultimate Employee Management App</h2>
              <p>
                Elevate your workforce efficiency with Geopunch. Track attendance with location-verified geo-fencing, manage field tasks, and streamline payroll operations with our modern mobile &amp; cloud suite.
              </p>
              <ul className="product-highlights">
                <li>✓ Real-time Geo-Fenced Location Verification</li>
                <li>✓ Automated Attendance &amp; Payroll-Ready Exports</li>
                <li>✓ Field Visit Tracking &amp; Performance Analytics</li>
              </ul>
              <Link to="/product" className="btn btn-primary pulse-btn">
                Discover Geopunch
              </Link>
            </div>
            <div className="product-visual">
              <div className="stem-phone-wrapper geopunch-phone-wrapper">
                <div className="stem-phone-frame geopunch-phone-frame">
                  <div className="stem-phone-notch">
                    <span className="notch-speaker"></span>
                    <span className="notch-camera"></span>
                  </div>
                  <iframe
                    key={`geopunch-vid-${iframeDprKey}`}
                    className="stem-youtube-iframe"
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/JpO2kFFgqFQ?rel=0&modestbranding=1"
                    title="GeoPunch Smart Geo-Fencing Attendance App Demo"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="geopunch-video-badge">
                  <span className="geopunch-dot"></span> Live GeoPunch App Demo
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Eistatech */}
      <section className="features section">
        <div className="container">
          <div className="features-header text-center">
            <span className="home-section-kicker">Why Eistatech</span>
            <h2>Built for Reliability, Hardware &amp; Scale</h2>
          </div>
          <div className="features-grid">
            <div className="feature fade-in-up">
              <div className="feature-icon-box icon-blue" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="16 18 22 12 16 6" />
                  <polyline points="8 6 2 12 8 18" />
                  <line x1="14" y1="4" x2="10" y2="20" />
                </svg>
              </div>
              <h3>Custom Engineering</h3>
              <p>
                15+ custom software and automation systems engineered end-to-end — from cloud APIs and SaaS platforms to embedded field controllers.
              </p>
            </div>
            <div className="feature fade-in-up">
              <div className="feature-icon-box icon-amber" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 10l-10-5L2 10l10 5 10-5z" />
                  <path d="M6 12v5c3 3 9 3 12 0v-5" />
                </svg>
              </div>
              <h3>STEM Education Leadership</h3>
              <p>
                Empowering 500+ students with practical IoT and robotics training embedded directly inside school academic curriculums.
              </p>
            </div>
            <div className="feature fade-in-up">
              <div className="feature-icon-box icon-emerald" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="4" y="4" width="16" height="16" rx="2" />
                  <rect x="9" y="9" width="6" height="6" />
                  <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3" />
                </svg>
              </div>
              <h3>AI, IoT &amp; Drone Innovation</h3>
              <p>
                Combining computer vision, predictive analytics, connected sensors, and autonomous robotics tailored to real operational workflows.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Cohesive Glass CTA */}
      <section className="cta-section section">
        <div className="container">
          <div className="cta-glass-card">
            <div className="cta-glass-copy">
              <h2>Ready to Automate Your Future?</h2>
              <p>
                Partner with Eistatech Private Limited for custom software, workforce SaaS, IoT automation, AI models, or turnkey school robotics labs.
              </p>
            </div>
            <div className="cta-glass-actions">
              <Link to="/contact" className="btn btn-primary hero-btn-primary">
                Contact Us Today
              </Link>
              <Link to="/services" className="btn btn-secondary hero-btn-secondary">
                Explore Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="stats section">
        <div className="container">
          <div className="stats-grid">
            <div className="stat">
              <div className="stat-number">15+</div>
              <div className="stat-label">Custom Software Projects</div>
            </div>
            <div className="stat">
              <div className="stat-number">500+</div>
              <div className="stat-label">School Students Trained</div>
            </div>
            <div className="stat">
              <div className="stat-number">98%</div>
              <div className="stat-label">Client Satisfaction</div>
            </div>
            <div className="stat">
              <div className="stat-number">20+</div>
              <div className="stat-label">Team Experts</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
