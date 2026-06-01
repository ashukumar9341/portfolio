import { useState, useEffect, useRef, useCallback } from "react";

// ── Fonts & global styles injected once ──────────────────────────────────────
const GlobalStyles = () => (
    <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Syne:wght@400;500;600;700;800&family=JetBrains+Mono:wght@300;400;500&display=swap');
 
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
 
    :root {
      --bg: #030712;
      --bg2: #0a0f1e;
      --bg3: #0f1629;
      --surface: rgba(15,22,41,0.7);
      --surface2: rgba(255,255,255,0.04);
      --border: rgba(255,255,255,0.08);
      --border2: rgba(255,255,255,0.15);
      --text: #f0f4ff;
      --text2: #8892b0;
      --text3: #4a5568;
      --accent: #6366f1;
      --accent2: #8b5cf6;
      --accent3: #06b6d4;
      --accent4: #f59e0b;
      --glow: rgba(99,102,241,0.4);
      --glow2: rgba(6,182,212,0.3);
      --font-head: 'Syne', sans-serif;
      --font-body: 'Space Grotesk', sans-serif;
      --font-mono: 'JetBrains Mono', monospace;
    }
 
    html { scroll-behavior: smooth; }
 
    body {
      background: var(--bg);
      color: var(--text);
      font-family: var(--font-body);
      overflow-x: hidden;
      cursor: none;
    }
 
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: var(--bg); }
    ::-webkit-scrollbar-thumb { background: var(--accent); border-radius: 2px; }
 
    ::selection { background: rgba(99,102,241,0.3); color: var(--text); }
 
    /* Custom cursor */
    .cursor-dot {
      width: 8px; height: 8px;
      background: var(--accent);
      border-radius: 50%;
      position: fixed;
      top: 0; left: 0;
      pointer-events: none;
      z-index: 9999;
      transition: transform 0.1s ease;
      mix-blend-mode: difference;
    }
    .cursor-ring {
      width: 32px; height: 32px;
      border: 1px solid rgba(99,102,241,0.5);
      border-radius: 50%;
      position: fixed;
      top: 0; left: 0;
      pointer-events: none;
      z-index: 9998;
      transition: transform 0.15s ease, width 0.2s, height 0.2s, opacity 0.2s;
    }
 
    /* Progress bar */
    .scroll-progress {
      position: fixed; top: 0; left: 0;
      height: 2px;
      background: linear-gradient(90deg, var(--accent), var(--accent3));
      z-index: 9997;
      transition: width 0.1s;
    }
 
    /* Navbar */
    .navbar {
      position: fixed; top: 0; left: 0; right: 0;
      z-index: 1000;
      padding: 1rem 2rem;
      display: flex; align-items: center; justify-content: space-between;
      transition: background 0.3s, backdrop-filter 0.3s, border-bottom 0.3s;
    }
    .navbar.scrolled {
      background: rgba(3,7,18,0.8);
      backdrop-filter: blur(20px);
      border-bottom: 1px solid var(--border);
    }
    .nav-logo {
      font-family: var(--font-head);
      font-size: 1.5rem;
      font-weight: 800;
      background: linear-gradient(135deg, var(--accent), var(--accent3));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      cursor: pointer;
    }
    .nav-links {
      display: flex; gap: 2rem; list-style: none;
    }
    .nav-links a {
      color: var(--text2);
      text-decoration: none;
      font-size: 0.875rem;
      font-weight: 500;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      transition: color 0.2s;
      cursor: pointer;
      position: relative;
    }
    .nav-links a::after {
      content: '';
      position: absolute; bottom: -4px; left: 0;
      width: 0; height: 1px;
      background: var(--accent);
      transition: width 0.3s;
    }
    .nav-links a:hover, .nav-links a.active { color: var(--text); }
    .nav-links a:hover::after, .nav-links a.active::after { width: 100%; }
    .nav-theme-btn {
      width: 40px; height: 40px;
      border: 1px solid var(--border2);
      border-radius: 50%;
      background: var(--surface2);
      color: var(--text2);
      cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.1rem;
      transition: all 0.2s;
      backdrop-filter: blur(10px);
    }
    .nav-theme-btn:hover { border-color: var(--accent); color: var(--accent); }
    .nav-mobile-toggle { display: none; }
 
    /* Hero */
    .hero {
      min-height: 100vh;
      display: flex; align-items: center; justify-content: center;
      position: relative;
      overflow: hidden;
      padding: 6rem 2rem 2rem;
    }
    .hero-canvas {
      position: absolute; inset: 0;
      pointer-events: none;
    }
    .aurora {
      position: absolute; inset: 0;
      background:
        radial-gradient(ellipse 80% 50% at 20% 50%, rgba(99,102,241,0.15) 0%, transparent 60%),
        radial-gradient(ellipse 60% 40% at 80% 30%, rgba(139,92,246,0.12) 0%, transparent 60%),
        radial-gradient(ellipse 50% 60% at 60% 80%, rgba(6,182,212,0.1) 0%, transparent 60%);
      animation: aurora-shift 8s ease-in-out infinite alternate;
    }
    @keyframes aurora-shift {
      0% { opacity: 0.6; transform: scale(1) rotate(0deg); }
      50% { opacity: 1; transform: scale(1.05) rotate(1deg); }
      100% { opacity: 0.7; transform: scale(0.98) rotate(-1deg); }
    }
    .grid-bg {
      position: absolute; inset: 0;
      background-image:
        linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
      background-size: 60px 60px;
      mask-image: radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%);
    }
    .hero-content {
      position: relative; z-index: 10;
      max-width: 1200px; width: 100%;
      display: grid; grid-template-columns: 1fr 1fr;
      gap: 4rem; align-items: center;
    }
    .hero-tag {
      display: inline-flex; align-items: center; gap: 0.5rem;
      background: rgba(99,102,241,0.1);
      border: 1px solid rgba(99,102,241,0.3);
      border-radius: 100px;
      padding: 0.375rem 1rem;
      font-size: 0.75rem;
      font-family: var(--font-mono);
      color: var(--accent);
      letter-spacing: 0.1em;
      text-transform: uppercase;
      margin-bottom: 1.5rem;
    }
    .hero-tag::before {
      content: '';
      width: 6px; height: 6px;
      background: var(--accent3);
      border-radius: 50%;
      animation: pulse-dot 2s ease-in-out infinite;
    }
    @keyframes pulse-dot {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.5; transform: scale(1.3); }
    }
    .hero-name {
      font-family: var(--font-head);
      font-size: clamp(3rem, 7vw, 5.5rem);
      font-weight: 800;
      line-height: 1;
      letter-spacing: -0.02em;
      margin-bottom: 0.5rem;
    }
    .hero-name span {
      background: linear-gradient(135deg, #fff 0%, var(--accent) 50%, var(--accent3) 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .hero-title {
      font-family: var(--font-mono);
      font-size: clamp(1rem, 2vw, 1.25rem);
      color: var(--accent3);
      margin-bottom: 1.5rem;
      height: 2rem;
      display: flex; align-items: center; gap: 0.25rem;
    }
    .hero-title .cursor-blink {
      display: inline-block;
      width: 2px; height: 1.2em;
      background: var(--accent3);
      animation: blink 1s step-end infinite;
    }
    @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
    .hero-desc {
      color: var(--text2);
      font-size: 1.0625rem;
      line-height: 1.8;
      max-width: 480px;
      margin-bottom: 2.5rem;
    }
    .hero-btns {
      display: flex; flex-wrap: wrap; gap: 1rem; margin-bottom: 2.5rem;
    }
    .btn-primary {
      padding: 0.75rem 2rem;
      background: linear-gradient(135deg, var(--accent), var(--accent2));
      border: none;
      border-radius: 8px;
      color: #fff;
      font-family: var(--font-body);
      font-size: 0.9375rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
      position: relative;
      overflow: hidden;
      text-decoration: none;
      display: inline-flex; align-items: center; gap: 0.5rem;
    }
    .btn-primary::before {
      content: '';
      position: absolute; inset: 0;
      background: linear-gradient(135deg, transparent, rgba(255,255,255,0.15), transparent);
      transform: translateX(-100%) skewX(-15deg);
      transition: transform 0.5s;
    }
    .btn-primary:hover::before { transform: translateX(200%) skewX(-15deg); }
    .btn-primary:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(99,102,241,0.4); }
    .btn-outline {
      padding: 0.75rem 2rem;
      background: transparent;
      border: 1px solid var(--border2);
      border-radius: 8px;
      color: var(--text);
      font-family: var(--font-body);
      font-size: 0.9375rem;
      font-weight: 500;
      cursor: pointer;
      transition: all 0.3s;
      text-decoration: none;
      display: inline-flex; align-items: center; gap: 0.5rem;
      backdrop-filter: blur(10px);
    }
    .btn-outline:hover {
      border-color: var(--accent);
      color: var(--accent);
      background: rgba(99,102,241,0.05);
      transform: translateY(-2px);
    }
    .hero-socials {
      display: flex; gap: 0.75rem;
    }
    .social-icon {
      width: 42px; height: 42px;
      border: 1px solid var(--border);
      border-radius: 10px;
      background: var(--surface2);
      backdrop-filter: blur(10px);
      display: flex; align-items: center; justify-content: center;
      color: var(--text2);
      text-decoration: none;
      font-size: 1rem;
      transition: all 0.3s;
      cursor: pointer;
    }
    .social-icon:hover {
      border-color: var(--accent);
      color: var(--accent);
      transform: translateY(-3px);
      box-shadow: 0 8px 20px rgba(99,102,241,0.3);
    }
 
    /* Profile image */
    .hero-img-wrap {
      position: relative;
      display: flex; align-items: center; justify-content: center;
    }
    .hero-img-ring {
      width: min(400px, 90%);
      aspect-ratio: 1;
      position: relative;
    }
    .hero-img-ring::before {
      content: '';
      position: absolute; inset: -3px;
      border-radius: 50%;
      background: conic-gradient(from 0deg, var(--accent), var(--accent3), var(--accent2), var(--accent));
      animation: spin 4s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
    .hero-img-ring::after {
      content: '';
      position: absolute; inset: 3px;
      border-radius: 50%;
      background: var(--bg);
    }
    .hero-img-inner {
      position: absolute; inset: 8px;
      border-radius: 50%;
      overflow: hidden;
      z-index: 1;
      background: linear-gradient(135deg, var(--bg2), var(--bg3));
      display: flex; align-items: center; justify-content: center;
      font-size: clamp(4rem, 10vw, 7rem);
    }
    .float-badge {
      position: absolute;
      background: rgba(10,15,30,0.9);
      border: 1px solid var(--border2);
      border-radius: 12px;
      padding: 0.75rem 1rem;
      backdrop-filter: blur(20px);
      z-index: 10;
      white-space: nowrap;
      display: flex; align-items: center; gap: 0.5rem;
    }
    .float-badge .badge-icon { font-size: 1.25rem; }
    .float-badge .badge-text { font-size: 0.8125rem; color: var(--text2); }
    .float-badge .badge-val { font-size: 0.9375rem; font-weight: 600; color: var(--text); }
    .badge-top-right { top: 5%; right: -5%; animation: float1 3s ease-in-out infinite; }
    .badge-bottom-left { bottom: 10%; left: -8%; animation: float2 3.5s ease-in-out infinite; }
    @keyframes float1 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
    @keyframes float2 { 0%,100%{transform:translateY(0)} 50%{transform:translateY(10px)} }
 
    /* Scroll indicator */
    .scroll-indicator {
      position: absolute; bottom: 2rem; left: 50%;
      transform: translateX(-50%);
      display: flex; flex-direction: column; align-items: center; gap: 0.5rem;
      z-index: 10;
    }
    .scroll-mouse {
      width: 24px; height: 38px;
      border: 2px solid rgba(255,255,255,0.2);
      border-radius: 12px;
      position: relative;
    }
    .scroll-wheel {
      width: 4px; height: 8px;
      background: var(--accent);
      border-radius: 2px;
      position: absolute; top: 5px; left: 50%;
      transform: translateX(-50%);
      animation: scroll-down 2s ease-in-out infinite;
    }
    @keyframes scroll-down {
      0% { opacity: 1; transform: translateX(-50%) translateY(0); }
      100% { opacity: 0; transform: translateX(-50%) translateY(14px); }
    }
    .scroll-text {
      font-size: 0.6875rem;
      color: var(--text3);
      letter-spacing: 0.15em;
      text-transform: uppercase;
      font-family: var(--font-mono);
    }
 
    /* Section */
    .section {
      padding: 6rem 2rem;
      max-width: 1200px;
      margin: 0 auto;
    }
    .section-label {
      font-family: var(--font-mono);
      font-size: 0.75rem;
      color: var(--accent);
      letter-spacing: 0.15em;
      text-transform: uppercase;
      margin-bottom: 0.75rem;
      display: flex; align-items: center; gap: 0.75rem;
    }
    .section-label::before {
      content: '';
      width: 2rem; height: 1px;
      background: var(--accent);
    }
    .section-title {
      font-family: var(--font-head);
      font-size: clamp(2rem, 4vw, 3rem);
      font-weight: 800;
      line-height: 1.1;
      margin-bottom: 1rem;
      letter-spacing: -0.02em;
    }
    .section-title span {
      background: linear-gradient(135deg, var(--accent), var(--accent3));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .section-sub {
      color: var(--text2);
      font-size: 1.0625rem;
      line-height: 1.8;
      max-width: 560px;
      margin-bottom: 3rem;
    }
 
    /* Glass card */
    .glass-card {
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 16px;
      backdrop-filter: blur(20px);
      transition: border-color 0.3s, transform 0.3s, box-shadow 0.3s;
    }
    .glass-card:hover {
      border-color: var(--border2);
      transform: translateY(-4px);
      box-shadow: 0 20px 60px rgba(0,0,0,0.4);
    }
 
    /* About */
    .about-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 4rem; align-items: start; }
    .about-img-block {
      position: relative;
    }
    .about-img-block .big-letter {
      font-family: var(--font-head);
      font-size: clamp(8rem, 20vw, 14rem);
      font-weight: 800;
      color: rgba(99,102,241,0.06);
      line-height: 1;
      position: absolute;
      top: -2rem; right: -2rem;
      pointer-events: none;
      user-select: none;
    }
    .stat-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 1rem; margin-top: 2rem; }
    .stat-card {
      text-align: center;
      padding: 1.5rem 1rem;
    }
    .stat-num {
      font-family: var(--font-head);
      font-size: 2.5rem;
      font-weight: 800;
      background: linear-gradient(135deg, var(--accent), var(--accent3));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .stat-label { font-size: 0.8125rem; color: var(--text2); margin-top: 0.25rem; line-height: 1.4; }
    .about-text h3 {
      font-family: var(--font-head);
      font-size: 1.5rem;
      font-weight: 700;
      margin-bottom: 1rem;
    }
    .about-text p { color: var(--text2); line-height: 1.9; margin-bottom: 1rem; font-size: 1rem; }
    .highlight-text { color: var(--accent); font-weight: 600; }
    .about-pills { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 1.5rem; }
    .pill {
      padding: 0.375rem 0.875rem;
      background: rgba(99,102,241,0.08);
      border: 1px solid rgba(99,102,241,0.2);
      border-radius: 100px;
      font-size: 0.8125rem;
      color: var(--accent);
      font-family: var(--font-mono);
    }
 
    /* Skills */
    .skills-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 1.25rem; }
    .skill-card {
      padding: 1.75rem 1.25rem;
      text-align: center;
      position: relative;
      overflow: hidden;
      cursor: default;
    }
    .skill-card::before {
      content: '';
      position: absolute; inset: 0;
      background: linear-gradient(135deg, transparent, rgba(99,102,241,0.05));
      opacity: 0;
      transition: opacity 0.3s;
    }
    .skill-card:hover::before { opacity: 1; }
    .skill-card:hover .skill-icon { transform: scale(1.15) translateY(-4px); }
    .skill-icon { font-size: 2.5rem; margin-bottom: 0.75rem; display: block; transition: transform 0.3s; }
    .skill-name { font-weight: 600; font-size: 0.9375rem; margin-bottom: 0.75rem; }
    .skill-bar-wrap {
      height: 4px;
      background: rgba(255,255,255,0.06);
      border-radius: 2px;
      overflow: hidden;
    }
    .skill-bar {
      height: 100%;
      border-radius: 2px;
      background: linear-gradient(90deg, var(--accent), var(--accent3));
      transform-origin: left;
      transform: scaleX(0);
      transition: transform 1s cubic-bezier(0.4,0,0.2,1);
    }
    .skill-bar.animate { transform: scaleX(1); }
    .skill-pct { font-family: var(--font-mono); font-size: 0.75rem; color: var(--text3); margin-top: 0.5rem; }
 
    /* Projects */
    .projects-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 2rem; }
    .project-card {
      border-radius: 16px;
      overflow: hidden;
      position: relative;
      cursor: pointer;
    }
    .project-card:hover .project-img { transform: scale(1.05); }
    .project-card:hover .project-overlay { opacity: 1; }
    .project-img-wrap {
      height: 200px;
      overflow: hidden;
      position: relative;
    }
    .project-img {
      width: 100%; height: 100%;
      object-fit: cover;
      transition: transform 0.5s ease;
      display: flex; align-items: center; justify-content: center;
      font-size: 4rem;
    }
    .project-overlay {
      position: absolute; inset: 0;
      background: rgba(99,102,241,0.2);
      backdrop-filter: blur(2px);
      opacity: 0;
      transition: opacity 0.3s;
      display: flex; align-items: center; justify-content: center;
    }
    .project-body { padding: 1.5rem; }
    .project-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 1rem; }
    .project-tag {
      padding: 0.25rem 0.625rem;
      background: rgba(6,182,212,0.1);
      border: 1px solid rgba(6,182,212,0.2);
      border-radius: 4px;
      font-size: 0.75rem;
      color: var(--accent3);
      font-family: var(--font-mono);
    }
    .project-title { font-family: var(--font-head); font-size: 1.1875rem; font-weight: 700; margin-bottom: 0.625rem; }
    .project-desc { color: var(--text2); font-size: 0.9rem; line-height: 1.7; margin-bottom: 1.25rem; }
    .project-links { display: flex; gap: 0.75rem; }
    .project-link {
      padding: 0.5rem 1rem;
      border-radius: 6px;
      font-size: 0.875rem;
      font-weight: 500;
      cursor: pointer;
      text-decoration: none;
      transition: all 0.2s;
      display: inline-flex; align-items: center; gap: 0.375rem;
    }
    .project-link.primary {
      background: linear-gradient(135deg, var(--accent), var(--accent2));
      color: #fff;
      border: none;
    }
    .project-link.primary:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(99,102,241,0.4); }
    .project-link.ghost {
      background: transparent;
      border: 1px solid var(--border2);
      color: var(--text2);
    }
    .project-link.ghost:hover { border-color: var(--accent); color: var(--accent); }
 
    /* Certifications */
    .certs-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1.5rem; }
    .cert-card {
      padding: 1.75rem;
      display: flex; flex-direction: column; gap: 1rem;
      position: relative;
      overflow: hidden;
    }
    .cert-card::after {
      content: '';
      position: absolute; top: 0; left: 0;
      width: 100%; height: 3px;
      background: linear-gradient(90deg, var(--accent), var(--accent3));
    }
    .cert-badge { font-size: 2rem; }
    .cert-name { font-family: var(--font-head); font-size: 1.0625rem; font-weight: 700; }
    .cert-issuer { font-size: 0.875rem; color: var(--accent); font-weight: 500; }
    .cert-date { font-family: var(--font-mono); font-size: 0.75rem; color: var(--text3); }
    .cert-upload {
      margin-top: auto;
      padding: 0.625rem 1rem;
      background: rgba(99,102,241,0.08);
      border: 1px dashed rgba(99,102,241,0.3);
      border-radius: 8px;
      text-align: center;
      font-size: 0.8125rem;
      color: var(--text2);
      cursor: pointer;
      transition: all 0.2s;
    }
    .cert-upload:hover { border-color: var(--accent); color: var(--accent); background: rgba(99,102,241,0.12); }
    .cert-img-preview {
      width: 100%; height: 120px;
      object-fit: cover;
      border-radius: 8px;
      cursor: pointer;
      transition: transform 0.3s;
    }
    .cert-img-preview:hover { transform: scale(1.02); }
 
    /* Lightbox */
    .lightbox {
      position: fixed; inset: 0;
      background: rgba(0,0,0,0.9);
      backdrop-filter: blur(20px);
      z-index: 10000;
      display: flex; align-items: center; justify-content: center;
      padding: 2rem;
    }
    .lightbox img {
      max-width: 90vw;
      max-height: 85vh;
      object-fit: contain;
      border-radius: 12px;
    }
    .lightbox-close {
      position: absolute; top: 2rem; right: 2rem;
      width: 48px; height: 48px;
      background: rgba(255,255,255,0.1);
      border: 1px solid var(--border2);
      border-radius: 50%;
      color: #fff;
      font-size: 1.25rem;
      cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      transition: background 0.2s;
    }
    .lightbox-close:hover { background: rgba(255,255,255,0.2); }
 
    /* Education Timeline */
    .timeline { position: relative; padding-left: 2rem; }
    .timeline::before {
      content: '';
      position: absolute; left: 0; top: 0; bottom: 0;
      width: 1px;
      background: linear-gradient(to bottom, transparent, var(--accent), transparent);
    }
    .timeline-item {
      position: relative;
      padding: 1.75rem;
      margin-bottom: 1.5rem;
    }
    .timeline-item::before {
      content: '';
      position: absolute; left: -2rem; top: 2rem;
      width: 10px; height: 10px;
      background: var(--accent);
      border-radius: 50%;
      box-shadow: 0 0 0 4px rgba(99,102,241,0.2);
      transform: translateX(-4.5px);
    }
    .timeline-date {
      font-family: var(--font-mono);
      font-size: 0.75rem;
      color: var(--accent);
      letter-spacing: 0.1em;
      margin-bottom: 0.5rem;
    }
    .timeline-title { font-family: var(--font-head); font-size: 1.125rem; font-weight: 700; margin-bottom: 0.25rem; }
    .timeline-sub { color: var(--accent3); font-size: 0.9375rem; font-weight: 500; margin-bottom: 0.75rem; }
    .timeline-desc { color: var(--text2); font-size: 0.9375rem; line-height: 1.7; }
 
    /* Contact */
    .contact-grid { display: grid; grid-template-columns: 1fr 1.4fr; gap: 4rem; }
    .contact-info h3 { font-family: var(--font-head); font-size: 1.5rem; font-weight: 700; margin-bottom: 1rem; }
    .contact-info p { color: var(--text2); line-height: 1.9; margin-bottom: 2rem; }
    .contact-links { display: flex; flex-direction: column; gap: 1rem; }
    .contact-link {
      display: flex; align-items: center; gap: 1rem;
      padding: 1rem 1.25rem;
      text-decoration: none;
      color: var(--text);
      transition: all 0.3s;
    }
    .contact-link:hover { border-color: var(--accent); transform: translateX(4px); }
    .contact-link-icon {
      width: 40px; height: 40px;
      background: rgba(99,102,241,0.1);
      border-radius: 10px;
      display: flex; align-items: center; justify-content: center;
      font-size: 1.125rem;
      flex-shrink: 0;
    }
    .contact-link-text { font-size: 0.9375rem; }
    .contact-link-label { font-size: 0.75rem; color: var(--text3); }
 
    /* Form */
    .form-group { margin-bottom: 1.25rem; }
    .form-label { display: block; font-size: 0.8125rem; font-weight: 500; color: var(--text2); margin-bottom: 0.5rem; letter-spacing: 0.05em; }
    .form-input, .form-textarea {
      width: 100%;
      padding: 0.875rem 1rem;
      background: rgba(255,255,255,0.04);
      border: 1px solid var(--border);
      border-radius: 10px;
      color: var(--text);
      font-family: var(--font-body);
      font-size: 0.9375rem;
      transition: border-color 0.2s, background 0.2s;
      outline: none;
    }
    .form-input:focus, .form-textarea:focus {
      border-color: var(--accent);
      background: rgba(99,102,241,0.05);
    }
    .form-textarea { resize: vertical; min-height: 130px; }
    .btn-submit {
      width: 100%;
      padding: 0.875rem;
      background: linear-gradient(135deg, var(--accent), var(--accent2));
      border: none;
      border-radius: 10px;
      color: #fff;
      font-family: var(--font-body);
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.3s;
      display: flex; align-items: center; justify-content: center; gap: 0.5rem;
      position: relative;
      overflow: hidden;
    }
    .btn-submit::before {
      content: '';
      position: absolute; inset: 0;
      background: linear-gradient(135deg, transparent, rgba(255,255,255,0.15), transparent);
      transform: translateX(-100%) skewX(-15deg);
      transition: transform 0.6s;
    }
    .btn-submit:hover::before { transform: translateX(200%) skewX(-15deg); }
    .btn-submit:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(99,102,241,0.4); }
    .btn-submit:disabled { opacity: 0.6; cursor: not-allowed; transform: none; }
 
    /* Footer */
    .footer {
      border-top: 1px solid var(--border);
      padding: 3rem 2rem 2rem;
      text-align: center;
    }
    .footer-logo {
      font-family: var(--font-head);
      font-size: 2rem;
      font-weight: 800;
      background: linear-gradient(135deg, var(--accent), var(--accent3));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin-bottom: 1.5rem;
    }
    .footer-socials { display: flex; justify-content: center; gap: 1rem; margin-bottom: 2rem; }
    .footer-copy { font-size: 0.875rem; color: var(--text3); }
    .back-top {
      width: 48px; height: 48px;
      background: linear-gradient(135deg, var(--accent), var(--accent2));
      border-radius: 12px;
      border: none;
      color: #fff;
      font-size: 1.1rem;
      cursor: pointer;
      display: flex; align-items: center; justify-content: center;
      margin: 2rem auto 0;
      transition: all 0.3s;
    }
    .back-top:hover { transform: translateY(-4px); box-shadow: 0 10px 25px rgba(99,102,241,0.4); }
 
    /* Loading screen */
    .loading-screen {
      position: fixed; inset: 0;
      background: var(--bg);
      z-index: 99999;
      display: flex; align-items: center; justify-content: center; flex-direction: column;
      gap: 1.5rem;
      transition: opacity 0.6s, visibility 0.6s;
    }
    .loading-screen.hidden { opacity: 0; visibility: hidden; }
    .loading-logo {
      font-family: var(--font-head);
      font-size: 4rem;
      font-weight: 800;
      background: linear-gradient(135deg, var(--accent), var(--accent3));
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    .loading-bar-wrap {
      width: 200px; height: 2px;
      background: rgba(255,255,255,0.08);
      border-radius: 1px;
      overflow: hidden;
    }
    .loading-bar {
      height: 100%;
      background: linear-gradient(90deg, var(--accent), var(--accent3));
      animation: load-progress 1.8s ease-in-out forwards;
    }
    @keyframes load-progress { 0%{width:0%} 100%{width:100%} }
    .loading-text { font-family: var(--font-mono); font-size: 0.75rem; color: var(--text3); letter-spacing: 0.2em; text-transform: uppercase; }
 
    /* Light theme */
    body.light {
      --bg: #f8faff;
      --bg2: #f0f4ff;
      --bg3: #e8eeff;
      --surface: rgba(240,244,255,0.7);
      --surface2: rgba(0,0,0,0.03);
      --border: rgba(0,0,0,0.08);
      --border2: rgba(0,0,0,0.15);
      --text: #0a0f1e;
      --text2: #4a5568;
      --text3: #9aa5b4;
    }
 
    /* Responsive */
    @media (max-width: 900px) {
      .hero-content { grid-template-columns: 1fr; text-align: center; gap: 3rem; }
      .hero-img-wrap { order: -1; }
      .hero-btns { justify-content: center; }
      .hero-socials { justify-content: center; }
      .about-grid { grid-template-columns: 1fr; gap: 2rem; }
      .contact-grid { grid-template-columns: 1fr; gap: 2rem; }
    }
    @media (max-width: 640px) {
      .nav-links { display: none; }
      .nav-mobile-toggle { display: flex; }
      .stat-grid { grid-template-columns: repeat(3,1fr); }
      .hero-name { font-size: 2.5rem; }
      .projects-grid { grid-template-columns: 1fr; }
      .skills-grid { grid-template-columns: repeat(3,1fr); }
    }
 
    /* Particles canvas */
    #particle-canvas {
      position: absolute; inset: 0;
      pointer-events: none;
    }
 
    /* Floating shapes */
    .floating-shape {
      position: absolute;
      border: 1px solid rgba(99,102,241,0.15);
      border-radius: 50%;
      pointer-events: none;
    }
    .shape-1 { width: 300px; height: 300px; top: 10%; right: -5%; animation: float-shape 6s ease-in-out infinite; }
    .shape-2 { width: 150px; height: 150px; bottom: 20%; left: 5%; animation: float-shape 8s ease-in-out infinite reverse; }
    .shape-3 { width: 80px; height: 80px; top: 50%; right: 15%; animation: float-shape 5s ease-in-out infinite 2s; border-radius: 12px; }
    @keyframes float-shape { 0%,100%{transform:translateY(0) rotate(0)} 50%{transform:translateY(-20px) rotate(10deg)} }
 
    /* Section fade-in */
    .fade-in-section { opacity: 0; transform: translateY(30px); transition: opacity 0.7s ease, transform 0.7s ease; }
    .fade-in-section.visible { opacity: 1; transform: translateY(0); }
 
    /* Mouse glow */
    .mouse-glow {
      position: fixed;
      width: 400px; height: 400px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%);
      pointer-events: none;
      z-index: 0;
      transform: translate(-50%, -50%);
      transition: left 0.15s ease, top 0.15s ease;
    }
  `}</style>
);

// ── Typing animation hook ──────────────────────────────────────────────────
function useTyping(phrases) {
    const [text, setText] = useState("");
    const [phraseIdx, setPhraseIdx] = useState(0);
    const [charIdx, setCharIdx] = useState(0);
    const [deleting, setDeleting] = useState(false);
    useEffect(() => {
        const phrase = phrases[phraseIdx];
        const delay = deleting ? 60 : charIdx === phrase.length ? 1800 : 80;
        const t = setTimeout(() => {
            if (!deleting) {
                if (charIdx < phrase.length) { setText(phrase.slice(0, charIdx + 1)); setCharIdx(c => c + 1); }
                else setDeleting(true);
            } else {
                if (charIdx > 0) { setText(phrase.slice(0, charIdx - 1)); setCharIdx(c => c - 1); }
                else { setDeleting(false); setPhraseIdx(i => (i + 1) % phrases.length); }
            }
        }, delay);
        return () => clearTimeout(t);
    }, [text, phraseIdx, charIdx, deleting, phrases]);
    return text;
}

// ── Counter animation hook ─────────────────────────────────────────────────
function useCounter(target, duration = 1500, trigger = true) {
    const [val, setVal] = useState(0);
    useEffect(() => {
        if (!trigger) return;
        let start = null;
        const step = ts => {
            if (!start) start = ts;
            const p = Math.min((ts - start) / duration, 1);
            setVal(Math.floor(p * target));
            if (p < 1) requestAnimationFrame(step);
            else setVal(target);
        };
        requestAnimationFrame(step);
    }, [target, duration, trigger]);
    return val;
}

// ── Intersection observer hook ──────────────────────────────────────────────
function useInView(threshold = 0.15) {
    const ref = useRef();
    const [inView, setInView] = useState(false);
    useEffect(() => {
        const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } }, { threshold });
        if (ref.current) obs.observe(ref.current);
        return () => obs.disconnect();
    }, [threshold]);
    return [ref, inView];
}

// ── Particle canvas ─────────────────────────────────────────────────────────
function ParticleCanvas() {
    const canvasRef = useRef();
    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");
        let W = canvas.width = canvas.offsetWidth;
        let H = canvas.height = canvas.offsetHeight;
        const particles = Array.from({ length: 80 }, () => ({
            x: Math.random() * W, y: Math.random() * H,
            vx: (Math.random() - 0.5) * 0.3, vy: (Math.random() - 0.5) * 0.3,
            r: Math.random() * 2 + 0.5,
            a: Math.random()
        }));
        let raf;
        const draw = () => {
            ctx.clearRect(0, 0, W, H);
            particles.forEach(p => {
                p.x += p.vx; p.y += p.vy;
                if (p.x < 0 || p.x > W) p.vx *= -1;
                if (p.y < 0 || p.y > H) p.vy *= -1;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(99,102,241,${p.a * 0.5})`;
                ctx.fill();
            });
            particles.forEach((a, i) => particles.slice(i + 1).forEach(b => {
                const d = Math.hypot(a.x - b.x, a.y - b.y);
                if (d < 120) {
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
                    ctx.strokeStyle = `rgba(99,102,241,${(1 - d / 120) * 0.12})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }));
            raf = requestAnimationFrame(draw);
        };
        draw();
        const resize = () => { W = canvas.width = canvas.offsetWidth; H = canvas.height = canvas.offsetHeight; };
        window.addEventListener("resize", resize);
        return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", resize); };
    }, []);
    return <canvas ref={canvasRef} id="particle-canvas" style={{ width: "100%", height: "100%" }} />;
}

// ── Projects data ──────────────────────────────────────────────────────────
const PROJECTS = [
    { emoji: "🐔", title: "Poultry Feed Business Website", desc: "A fully responsive business website for a poultry feed company with product catalog, contact forms, and SEO optimization.", tags: ["HTML", "CSS", "JavaScript"], github: "#", demo: "#" },
    { emoji: "🛒", title: "E-Commerce Frontend", desc: "A sleek e-commerce UI with product listings, cart functionality, search filters, and smooth checkout flow.", tags: ["React", "Tailwind CSS", "Context API"], github: "#", demo: "#" },
    { emoji: "🌤️", title: "Weather App", desc: "Real-time weather dashboard with 5-day forecast, geolocation support, animated weather icons, and dark mode.", tags: ["React", "OpenWeather API", "CSS"], github: "#", demo: "#" },
    { emoji: "💼", title: "Portfolio Website", desc: "This very portfolio — a futuristic, award-worthy personal site showcasing projects and skills with premium animations.", tags: ["React", "Framer Motion", "Tailwind"], github: "#", demo: "#" },
    { emoji: "✅", title: "Task Manager App", desc: "A productivity app with drag-and-drop tasks, categories, priorities, deadlines, and local storage persistence.", tags: ["React", "DnD", "localStorage"], github: "#", demo: "#" },
];

// ── Skills data ─────────────────────────────────────────────────────────────
const SKILLS = [
    { icon: "🌐", name: "HTML", level: 90 },
    { icon: "🎨", name: "CSS", level: 85 },
    { icon: "⚡", name: "JavaScript", level: 80 },
    { icon: "⚛️", name: "React", level: 78 },
    { icon: "💨", name: "Tailwind CSS", level: 82 },

    { icon: "☕", name: "Java", level: 80 },
    { icon: "🧩", name: "Servlet", level: 75 },
    { icon: "📄", name: "JSP", level: 75 },
    { icon: "🌱", name: "Spring", level: 75 },
    { icon: "🍃", name: "Spring Boot", level: 75 },
    { icon: "🗄️", name: "Hibernate", level: 70 },
    { icon: "📦", name: "Maven", level: 70 },

    { icon: "🔧", name: "Git", level: 75 },
    { icon: "🐙", name: "GitHub", level: 75 },
    { icon: "🧠", name: "DSA", level: 65 }
];

// ── Certifications data ─────────────────────────────────────────────────────
const CERTS_DATA = [
    {
        name: "Red Hat Certified",
        image: "/images/ashu.jpeg",
        id: 1
    },
    {
        name: "Oracle Cloud Infrastructure Certified",
        image: "/images/oracle.jpeg",
        id: 2
    }
];

// ═══════════════════════════════════════════════════════════════════
//   MAIN APP
// ═══════════════════════════════════════════════════════════════════
export default function App() {
    const [loaded, setLoaded] = useState(false);
    const [dark, setDark] = useState(true);
    const [scrollY, setScrollY] = useState(0);
    const [mousePos, setMousePos] = useState({ x: -999, y: -999 });
    const [ringPos, setRingPos] = useState({ x: -999, y: -999 });
    const [activeNav, setActiveNav] = useState("home");
    const [certImgs, setCertImgs] = useState({});
    const [lightboxSrc, setLightboxSrc] = useState(null);
    const [formState, setFormState] = useState({ name: "", email: "", subject: "", message: "" });
    const [sending, setSending] = useState(false);
    const [sent, setSent] = useState(false);

    // Stats counters
    const [statsRef, statsVisible] = useInView(0.3);
    const projectsCount = useCounter(5, 1200, statsVisible);
    const certsCount = useCounter(4, 1200, statsVisible);
    const techCount = useCounter(9, 1200, statsVisible);

    const typedText = useTyping(["Frontend Developer", "React Enthusiast", "UI/UX Learner", "Creative Coder"]);

    // Loading screen
    useEffect(() => { const t = setTimeout(() => setLoaded(true), 2200); return () => clearTimeout(t); }, []);

    // Theme
    useEffect(() => { document.body.className = dark ? "" : "light"; }, [dark]);

    // Scroll
    useEffect(() => {
        const onScroll = () => {
            setScrollY(window.scrollY);
            const sections = ["home", "about", "skills", "projects", "certifications", "education", "experience", "contact"];
            for (const s of sections) {
                const el = document.getElementById(s);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top <= 100 && rect.bottom > 100) { setActiveNav(s); break; }
                }
            }
        };
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Cursor & mouse glow
    useEffect(() => {
        const dot = document.querySelector(".cursor-dot");
        const ring = document.querySelector(".cursor-ring");
        const glow = document.querySelector(".mouse-glow");
        let ringX = -999, ringY = -999;
        let raf;
        const move = e => {
            const x = e.clientX, y = e.clientY;
            if (dot) { dot.style.transform = `translate(${x - 4}px, ${y - 4}px)`; }
            if (glow) { glow.style.left = x + "px"; glow.style.top = y + "px"; }
            setMousePos({ x, y });
        };
        const lerp = () => {
            ringX += (mousePos.x - ringX) * 0.12;
            ringY += (mousePos.y - ringY) * 0.12;
            if (ring) ring.style.transform = `translate(${ringX - 16}px, ${ringY - 16}px)`;
            raf = requestAnimationFrame(lerp);
        };
        window.addEventListener("mousemove", move);
        lerp();
        return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
    }, [mousePos]);

    // Section fade-in observer
    useEffect(() => {
        const els = document.querySelectorAll(".fade-in-section");
        const obs = new IntersectionObserver(entries => {
            entries.forEach(e => { if (e.isIntersecting) e.target.classList.add("visible"); });
        }, { threshold: 0.1 });
        els.forEach(el => obs.observe(el));
        return () => obs.disconnect();
    }, [loaded]);

    // Skill bars
    useEffect(() => {
        if (!loaded) return;
        const obs = new IntersectionObserver(entries => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.querySelectorAll(".skill-bar").forEach(b => b.classList.add("animate"));
                }
            });
        }, { threshold: 0.2 });
        const el = document.getElementById("skills");
        if (el) obs.observe(el);
        return () => obs.disconnect();
    }, [loaded]);

    const scrollTo = id => { document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }); };
    const scrollPct = Math.min(100, (scrollY / (document.body.scrollHeight - window.innerHeight || 1)) * 100);

    const handleCertUpload = (id, e) => {
        const file = e.target.files?.[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        setCertImgs(prev => ({ ...prev, [id]: url }));
    };

    const handleSubmit = e => {
        e.preventDefault();
        setSending(true);
        setTimeout(() => { setSending(false); setSent(true); setFormState({ name: "", email: "", subject: "", message: "" }); }, 1800);
    };

    return (
        <>
            <GlobalStyles />

            {/* Loading */}
            <div className={`loading-screen${loaded ? " hidden" : ""}`}>
                <div className="loading-logo">A.</div>
                <div className="loading-bar-wrap"><div className="loading-bar" /></div>
                <div className="loading-text">Initializing portfolio...</div>
            </div>

            {/* Custom cursor */}
            <div className="cursor-dot" />
            <div className="cursor-ring" />
            <div className="mouse-glow" />

            {/* Scroll progress */}
            <div className="scroll-progress" style={{ width: `${scrollPct}%` }} />

            {/* Navbar */}
            <nav className={`navbar${scrollY > 60 ? " scrolled" : ""}`}>
                <div className="nav-logo" onClick={() => scrollTo("home")}>Ashu.</div>
                <ul className="nav-links">
                    {["home", "about", "skills", "projects", "certifications", "education", "contact"].map(s => (
                        <li key={s}><a className={activeNav === s ? "active" : ""} onClick={() => scrollTo(s)}>{s.charAt(0).toUpperCase() + s.slice(1)}</a></li>
                    ))}
                </ul>
                <button className="nav-theme-btn" onClick={() => setDark(d => !d)} title="Toggle theme">
                    {dark ? "☀️" : "🌙"}
                </button>
            </nav>

            {/* ── HERO ──────────────────────────────────────────────────────── */}
            <section id="home" className="hero">
                <canvas className="hero-canvas" style={{ position: "absolute", inset: 0 }}><ParticleCanvas /></canvas>
                <div className="aurora" />
                <div className="grid-bg" />
                <div className="floating-shape shape-1" />
                <div className="floating-shape shape-2" />
                <div className="floating-shape shape-3" />
                <ParticleCanvas />

                <div className="hero-content">
                    <div>
                        <div className="hero-tag">Available for Opportunities</div>
                        <h1 className="hero-name">Hi, I'm<br /><span>Ashu</span></h1>
                        <div className="hero-title">
                            <span>{typedText}</span>
                            <span className="cursor-blink" />
                        </div>
                        <p className="hero-desc">
                            A passionate <span className="highlight-text">Frontend Developer</span> crafting pixel-perfect, performant, and delightful user experiences. I love turning ideas into elegant, interactive web applications.
                        </p>
                        <div className="hero-btns">
                            <button className="btn-primary" onClick={() => scrollTo("projects")}>
                                🚀 View Projects
                            </button>
                            <a className="btn-outline" href="#" download>
                                📄 Download Resume
                            </a>
                            <button className="btn-outline" onClick={() => scrollTo("contact")}>
                                💬 Contact Me
                            </button>
                        </div>
                        <div className="hero-socials">
                            {[
                                { icon: "💼", label: "LinkedIn", url: "#" },
                                { icon: "🐙", label: "GitHub", url: "#" },
                                { icon: "🐦", label: "Twitter", url: "#" },
                                { icon: "📧", label: "Email", url: "mailto:ashu@example.com" },
                            ].map(s => (
                                <a key={s.label} href={s.url} className="social-icon" title={s.label}>{s.icon}</a>
                            ))}
                        </div>
                    </div>

                    <div className="hero-img-wrap">
                        <div className="hero-img-ring">
                            <div className="hero-img-inner">👨‍💻</div>
                        </div>
                        <div className="float-badge badge-top-right glass-card">
                            <span className="badge-icon">⚡</span>
                            <div><div className="badge-val">React Dev</div><div className="badge-text">Frontend Stack</div></div>
                        </div>
                        <div className="float-badge badge-bottom-left glass-card">
                            <span className="badge-icon">🎯</span>
                            <div><div className="badge-val">Open to Work</div><div className="badge-text">Full-time / Intern</div></div>
                        </div>
                    </div>
                </div>

                <div className="scroll-indicator">
                    <div className="scroll-mouse"><div className="scroll-wheel" /></div>
                    <span className="scroll-text">Scroll</span>
                </div>
            </section>

            {/* ── ABOUT ─────────────────────────────────────────────────────── */}
            <section id="about" style={{ padding: "6rem 2rem", background: "linear-gradient(180deg, var(--bg) 0%, var(--bg2) 100%)" }}>
                <div style={{ maxWidth: 1200, margin: "0 auto" }} className="fade-in-section">
                    <div className="section-label">Who I Am</div>
                    <h2 className="section-title">About <span>Me</span></h2>
                    <div className="about-grid">
                        <div className="about-img-block">
                            <div className="big-letter">A</div>
                            <div ref={statsRef} className="stat-grid">
                                {[
                                    { num: projectsCount, label: "Projects\nCompleted", suffix: "+" },
                                    { num: certsCount, label: "Certifications\nEarned", suffix: "+" },
                                    { num: techCount, label: "Technologies\nLearned", suffix: "+" },
                                ].map(s => (
                                    <div key={s.label} className="stat-card glass-card">
                                        <div className="stat-num">{s.num}{s.suffix}</div>
                                        <div className="stat-label">{s.label}</div>
                                    </div>
                                ))}
                            </div>
                            <div className="glass-card" style={{ padding: "1.5rem", marginTop: "1.5rem" }}>
                                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.75rem", color: "var(--accent)", marginBottom: "0.75rem" }}>// current_status.js</div>
                                <div style={{ fontFamily: "var(--font-mono)", fontSize: "0.8125rem", color: "var(--text2)", lineHeight: 1.8 }}>
                                    <span style={{ color: "var(--accent3)" }}>const</span> ashu = {"{"}<br />
                                    &nbsp;&nbsp;<span style={{ color: "var(--accent4)" }}>role</span>: <span style={{ color: "#a8ff78" }}>"Frontend Dev"</span>,<br />
                                    &nbsp;&nbsp;<span style={{ color: "var(--accent4)" }}>status</span>: <span style={{ color: "#a8ff78" }}>"Fresher 🎓"</span>,<br />
                                    &nbsp;&nbsp;<span style={{ color: "var(--accent4)" }}>looking</span>: <span style={{ color: "#a8ff78" }}>"Opportunities"</span><br />
                                    {"}"}
                                </div>
                            </div>
                        </div>

                        <div className="about-text">
                            <h3>Crafting Digital Experiences with <span style={{ color: "var(--accent)" }}>Code & Creativity</span></h3>
                            <p>
                                Hello! I'm <span className="highlight-text">Ashu</span>, a fresher Frontend Developer with a deep passion for building beautiful, functional, and user-centric web experiences. I specialize in turning complex problems into simple, elegant solutions.
                            </p>
                            <p>
                                My journey in tech started with curiosity — picking apart websites to understand how they worked. Today, I build them with clean code, modern frameworks, and a keen eye for design details.
                            </p>
                            <p>
                                I'm actively seeking opportunities where I can <span className="highlight-text">grow, contribute, and make an impact</span> — whether as an intern or entry-level developer. I bring enthusiasm, dedication, and a strong willingness to learn to every project I touch.
                            </p>
                            <p><strong>Career Objective:</strong> To secure a dynamic frontend developer role where I can leverage my skills in React, JavaScript, and modern CSS to build exceptional user interfaces, while continuously growing as a developer in a collaborative team environment.</p>
                            <div className="about-pills">
                                {["Problem Solver", "Fast Learner", "Team Player", "Detail Oriented", "Creative Thinker"].map(t => (
                                    <span key={t} className="pill">{t}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── SKILLS ────────────────────────────────────────────────────── */}
            <section id="skills" style={{ padding: "6rem 2rem" }}>
                <div style={{ maxWidth: 1200, margin: "0 auto" }} className="fade-in-section">
                    <div className="section-label">What I Know</div>
                    <h2 className="section-title">My <span>Skills</span></h2>
                    <p className="section-sub">A collection of technologies and tools I've mastered on my journey to becoming a proficient frontend developer.</p>
                    <div className="skills-grid">
                        {SKILLS.map((skill, i) => (
                            <div key={skill.name} className="glass-card skill-card" style={{ animationDelay: `${i * 0.07}s` }}>
                                <span className="skill-icon">{skill.icon}</span>
                                <div className="skill-name">{skill.name}</div>
                                <div className="skill-bar-wrap">
                                    <div className="skill-bar" style={{ "--target": skill.level / 100, transitionDelay: `${i * 0.08}s` }} data-width={skill.level} />
                                </div>
                                <div className="skill-pct">{skill.level}%</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── PROJECTS ──────────────────────────────────────────────────── */}
            <section id="projects" style={{ padding: "6rem 2rem", background: "linear-gradient(180deg, var(--bg) 0%, var(--bg2) 100%)" }}>
                <div style={{ maxWidth: 1200, margin: "0 auto" }} className="fade-in-section">
                    <div className="section-label">What I've Built</div>
                    <h2 className="section-title">Featured <span>Projects</span></h2>
                    <p className="section-sub">A showcase of my best work — from business websites to interactive apps, each built with care and attention to detail.</p>
                    <div className="projects-grid">
                        {PROJECTS.map((p, i) => (
                            <div key={p.title} className="glass-card project-card" style={{ animationDelay: `${i * 0.1}s` }}>
                                <div className="project-img-wrap">
                                    <div className="project-img" style={{
                                        background: `linear-gradient(135deg, hsl(${i * 60},40%,15%) 0%, hsl(${i * 60 + 30},40%,10%) 100%)`,
                                        fontSize: "5rem"
                                    }}>{p.emoji}</div>
                                    <div className="project-overlay">
                                        <span style={{ fontSize: "2rem" }}>👁️</span>
                                    </div>
                                </div>
                                <div className="project-body">
                                    <div className="project-tags">
                                        {p.tags.map(t => <span key={t} className="project-tag">{t}</span>)}
                                    </div>
                                    <div className="project-title">{p.title}</div>
                                    <div className="project-desc">{p.desc}</div>
                                    <div className="project-links">
                                        <a href={p.github} className="project-link ghost">🐙 GitHub</a>
                                        <a href={p.demo} className="project-link primary">🚀 Live Demo</a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CERTIFICATIONS ─────────────────────────────────────────────── */}
            <section id="certifications" style={{ padding: "6rem 2rem" }}>
                <div style={{ maxWidth: 1200, margin: "0 auto" }} className="fade-in-section">
                    <div className="section-label">Achievements</div>
                    <h2 className="section-title">My <span>Certifications</span></h2>
                    <p className="section-sub">Verified credentials and certifications that demonstrate my commitment to continuous learning and skill development.</p>
                    <div className="certs-grid">
                        {CERTS_DATA.map(cert => (
                            <div key={cert.id} className="glass-card cert-card">
                                <div className="cert-badge">{cert.badge}</div>
                                <div>
                                    <div className="cert-name">{cert.name}</div>
                                    <div className="cert-issuer">{cert.issuer}</div>
                                    <div className="cert-date">📅 {cert.date}</div>
                                </div>
                                {certImgs[cert.id] ? (
                                    <img
                                        src={certImgs[cert.id]}
                                        alt={cert.name}
                                        className="cert-img-preview"
                                        onClick={() => setLightboxSrc(certImgs[cert.id])}
                                    />
                                ) : (
                                    <label className="cert-upload">
                                        📎 Upload Certificate
                                        <input type="file" accept="image/*" style={{ display: "none" }} onChange={e => handleCertUpload(cert.id, e)} />
                                    </label>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Lightbox */}
            {lightboxSrc && (
                <div className="lightbox" onClick={() => setLightboxSrc(null)}>
                    <button className="lightbox-close" onClick={() => setLightboxSrc(null)}>✕</button>
                    <img src={lightboxSrc} alt="Certificate" onClick={e => e.stopPropagation()} />
                </div>
            )}

            {/* ── EDUCATION ─────────────────────────────────────────────────── */}
            <section id="education" style={{ padding: "6rem 2rem", background: "linear-gradient(180deg, var(--bg) 0%, var(--bg2) 100%)" }}>
                <div style={{ maxWidth: 1200, margin: "0 auto" }} className="fade-in-section">
                    <div className="section-label">Academic Journey</div>
                    <h2 className="section-title">My <span>Education</span></h2>
                    <p className="section-sub">The academic foundation that shaped my technical thinking and problem-solving abilities.</p>
                    <div style={{ maxWidth: 720 }}>
                        <div className="timeline">
                            {[
                                { date: "2021 – Present", title: "Bachelor of Technology", sub: "Computer Science & Engineering", place: "Your University Name", desc: "Pursuing B.Tech in CSE with focus on Data Structures, Algorithms, Web Development, and Software Engineering. Active member of the coding club." },
                                { date: "2019 – 2021", title: "Class XII (Higher Secondary)", sub: "Science — PCM + Computer Science", place: "Your School Name", desc: "Scored 85% in board examinations. Developed strong fundamentals in mathematics and first exposure to programming with Python & C++." },
                                { date: "2017 – 2019", title: "Class X (Secondary)", sub: "General Studies", place: "Your School Name", desc: "Scored 90% in board examinations. Discovered interest in technology and computers." },
                            ].map((item, i) => (
                                <div key={i} className="glass-card timeline-item">
                                    <div className="timeline-date">{item.date}</div>
                                    <div className="timeline-title">{item.title}</div>
                                    <div className="timeline-sub">{item.sub}</div>
                                    <div style={{ fontSize: "0.8125rem", color: "var(--accent3)", marginBottom: "0.5rem" }}>🏛 {item.place}</div>
                                    <div className="timeline-desc">{item.desc}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── EXPERIENCE ────────────────────────────────────────────────── */}
            <section id="experience" style={{ padding: "6rem 2rem" }}>
                <div style={{ maxWidth: 1200, margin: "0 auto" }} className="fade-in-section">
                    <div className="section-label">Work History</div>
                    <h2 className="section-title">Experience & <span>Training</span></h2>
                    <p className="section-sub">While I'm a fresher, I've actively built practical experience through training programs and personal projects.</p>
                    <div style={{ maxWidth: 720 }}>
                        <div className="timeline">
                            {[
                                { date: "Available From 2025", title: "Frontend Developer Intern", sub: "Open to Opportunities", place: "Any Company", desc: "Actively looking for internship opportunities where I can contribute to real-world projects, collaborate with experienced developers, and grow my skills in a professional environment.", emoji: "🚀" },
                                { date: "2024", title: "Web Development Training", sub: "Self-Paced Learning Program", place: "Online Platforms", desc: "Completed comprehensive training in modern web development covering HTML5, CSS3, JavaScript ES6+, React.js, and various web APIs through platforms like freeCodeCamp, Udemy, and YouTube.", emoji: "🎓" },
                                { date: "2023", title: "Open Source Contributions", sub: "Community Projects", place: "GitHub", desc: "Participated in Hacktoberfest and contributed to open-source projects, improving documentation, fixing UI bugs, and adding small features to community repositories.", emoji: "🐙" },
                            ].map((item, i) => (
                                <div key={i} className="glass-card timeline-item">
                                    <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                                        <span>{item.emoji}</span>
                                        <div className="timeline-date">{item.date}</div>
                                    </div>
                                    <div className="timeline-title">{item.title}</div>
                                    <div className="timeline-sub">{item.sub}</div>
                                    <div style={{ fontSize: "0.8125rem", color: "var(--accent3)", marginBottom: "0.5rem" }}>📍 {item.place}</div>
                                    <div className="timeline-desc">{item.desc}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── CONTACT ───────────────────────────────────────────────────── */}
            <section id="contact" style={{ padding: "6rem 2rem", background: "linear-gradient(180deg, var(--bg) 0%, var(--bg2) 100%)" }}>
                <div style={{ maxWidth: 1200, margin: "0 auto" }} className="fade-in-section">
                    <div className="section-label">Get In Touch</div>
                    <h2 className="section-title">Let's <span>Connect</span></h2>
                    <div className="contact-grid">
                        <div className="contact-info">
                            <h3>Ready to collaborate or hire?</h3>
                            <p>I'm actively looking for frontend developer opportunities — internships, freelance projects, or entry-level roles. Drop me a message and let's talk!</p>
                            <div className="contact-links">
                                {[
                                    { icon: "📧", label: "Email", val: "ashu@example.com", href: "mailto:ashu@example.com" },
                                    { icon: "💼", label: "LinkedIn", val: "linkedin.com/in/ashu", href: "#" },
                                    { icon: "🐙", label: "GitHub", val: "github.com/ashu", href: "#" },
                                    { icon: "📍", label: "Location", val: "India (Remote-friendly)", href: "#" },
                                ].map(c => (
                                    <a key={c.label} href={c.href} className="glass-card contact-link">
                                        <div className="contact-link-icon">{c.icon}</div>
                                        <div>
                                            <div className="contact-link-label">{c.label}</div>
                                            <div className="contact-link-text">{c.val}</div>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div className="glass-card" style={{ padding: "2rem" }}>
                            {sent ? (
                                <div style={{ textAlign: "center", padding: "3rem 1rem" }}>
                                    <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>✅</div>
                                    <h3 style={{ fontFamily: "var(--font-head)", fontSize: "1.5rem", marginBottom: "0.75rem" }}>Message Sent!</h3>
                                    <p style={{ color: "var(--text2)" }}>Thanks for reaching out. I'll get back to you as soon as possible!</p>
                                    <button className="btn-primary" style={{ marginTop: "1.5rem" }} onClick={() => setSent(false)}>Send Another</button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit}>
                                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                                        <div className="form-group">
                                            <label className="form-label">Name</label>
                                            <input className="form-input" placeholder="Your name" value={formState.name} onChange={e => setFormState(s => ({ ...s, name: e.target.value }))} required />
                                        </div>
                                        <div className="form-group">
                                            <label className="form-label">Email</label>
                                            <input className="form-input" type="email" placeholder="your@email.com" value={formState.email} onChange={e => setFormState(s => ({ ...s, email: e.target.value }))} required />
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Subject</label>
                                        <input className="form-input" placeholder="What's this about?" value={formState.subject} onChange={e => setFormState(s => ({ ...s, subject: e.target.value }))} required />
                                    </div>
                                    <div className="form-group">
                                        <label className="form-label">Message</label>
                                        <textarea className="form-textarea" placeholder="Tell me about your project, opportunity, or just say hello..." value={formState.message} onChange={e => setFormState(s => ({ ...s, message: e.target.value }))} required />
                                    </div>
                                    <button type="submit" className="btn-submit" disabled={sending}>
                                        {sending ? "⏳ Sending..." : "🚀 Send Message"}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── FOOTER ────────────────────────────────────────────────────── */}
            <footer className="footer">
                <div className="footer-logo">Ashu.</div>
                <div className="footer-socials">
                    {[
                        { icon: "💼", url: "#" }, { icon: "🐙", url: "#" },
                        { icon: "🐦", url: "#" }, { icon: "📧", url: "mailto:ashu@example.com" },
                    ].map((s, i) => (
                        <a key={i} href={s.url} className="social-icon">{s.icon}</a>
                    ))}
                </div>
                <p className="footer-copy">Designed & Built with ❤️ by <strong>Ashu</strong> · © {new Date().getFullYear()} · All rights reserved</p>
                <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} title="Back to top">↑</button>
            </footer>
        </>
    );
}
