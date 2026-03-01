<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Luna — Bot do Discord</title>
<link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@300;400;600&display=swap" rel="stylesheet">
<style>
  :root {
    --purple: #8B5CF6;
    --purple-dark: #6D28D9;
    --purple-light: #A78BFA;
    --neon: #C084FC;
    --cyan: #67E8F9;
    --bg: #050508;
    --surface: #0D0D1A;
    --text: #E2D9F3;
    --muted: #6B5A8A;
  }

  * { margin: 0; padding: 0; box-sizing: border-box; }

  html { scroll-behavior: smooth; }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: 'Rajdhani', sans-serif;
    overflow-x: hidden;
    cursor: default;
  }

  /* GRID BG */
  body::before {
    content: '';
    position: fixed;
    inset: 0;
    background-image:
      linear-gradient(rgba(139,92,246,0.04) 1px, transparent 1px),
      linear-gradient(90deg, rgba(139,92,246,0.04) 1px, transparent 1px);
    background-size: 60px 60px;
    pointer-events: none;
    z-index: 0;
  }

  /* NOISE TEXTURE */
  body::after {
    content: '';
    position: fixed;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.03'/%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 0;
    opacity: 0.4;
  }

  /* GLOW ORBS */
  .orb {
    position: fixed;
    border-radius: 50%;
    filter: blur(120px);
    pointer-events: none;
    z-index: 0;
  }
  .orb-1 {
    width: 600px; height: 600px;
    background: radial-gradient(circle, rgba(109,40,217,0.25) 0%, transparent 70%);
    top: -200px; left: -200px;
    animation: orb-float 10s ease-in-out infinite;
  }
  .orb-2 {
    width: 400px; height: 400px;
    background: radial-gradient(circle, rgba(192,132,252,0.15) 0%, transparent 70%);
    bottom: 100px; right: -100px;
    animation: orb-float 14s ease-in-out infinite reverse;
  }
  .orb-3 {
    width: 300px; height: 300px;
    background: radial-gradient(circle, rgba(103,232,249,0.08) 0%, transparent 70%);
    top: 50%; left: 50%;
    transform: translate(-50%, -50%);
    animation: orb-float 18s ease-in-out infinite;
  }
  @keyframes orb-float {
    0%, 100% { transform: translate(0,0); }
    33% { transform: translate(30px, -30px); }
    66% { transform: translate(-20px, 20px); }
  }

  /* LAYOUT */
  section { position: relative; z-index: 1; }

  /* NAV */
  nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px 60px;
    background: rgba(5,5,8,0.7);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(139,92,246,0.15);
  }
  .nav-logo {
    font-family: 'Orbitron', sans-serif;
    font-size: 1.4rem;
    font-weight: 900;
    letter-spacing: 4px;
    background: linear-gradient(135deg, var(--neon), var(--cyan));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    text-decoration: none;
  }
  .nav-logo span { color: var(--muted); }
  .nav-links { display: flex; gap: 40px; }
  .nav-links a {
    color: var(--muted);
    text-decoration: none;
    font-size: 0.95rem;
    letter-spacing: 2px;
    text-transform: uppercase;
    transition: color 0.3s;
  }
  .nav-links a:hover { color: var(--neon); }
  .nav-btn {
    background: transparent;
    border: 1px solid var(--purple);
    color: var(--neon);
    padding: 10px 28px;
    font-family: 'Orbitron', sans-serif;
    font-size: 0.75rem;
    letter-spacing: 2px;
    cursor: pointer;
    text-decoration: none;
    transition: all 0.3s;
    clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
  }
  .nav-btn:hover {
    background: var(--purple);
    color: white;
    box-shadow: 0 0 20px rgba(139,92,246,0.4);
  }

  /* HERO */
  .hero {
    min-height: 100vh;
    display: grid;
    grid-template-columns: 1fr 1fr;
    align-items: center;
    padding: 120px 60px 60px;
    gap: 60px;
    max-width: 1300px;
    margin: 0 auto;
  }
  .hero-text { animation: fade-up 1s ease forwards; opacity: 0; }
  @keyframes fade-up {
    from { opacity: 0; transform: translateY(40px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .hero-tag {
    display: inline-block;
    background: rgba(139,92,246,0.15);
    border: 1px solid rgba(139,92,246,0.3);
    color: var(--neon);
    padding: 6px 18px;
    font-size: 0.75rem;
    letter-spacing: 3px;
    text-transform: uppercase;
    margin-bottom: 24px;
    clip-path: polygon(6px 0%, 100% 0%, calc(100% - 6px) 100%, 0% 100%);
  }
  .hero h1 {
    font-family: 'Orbitron', sans-serif;
    font-size: clamp(4rem, 8vw, 7rem);
    font-weight: 900;
    line-height: 0.95;
    letter-spacing: -2px;
    margin-bottom: 20px;
  }
  .hero h1 .name {
    display: block;
    background: linear-gradient(135deg, #ffffff 0%, #d8b4fe 40%, var(--neon) 70%, var(--cyan) 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    filter: drop-shadow(0 0 40px rgba(192,132,252,0.6));
    text-shadow: none;
  }
  .hero h1 .sub {
    display: block;
    font-size: 0.22em;
    letter-spacing: 8px;
    color: var(--muted);
    -webkit-text-fill-color: var(--muted);
    background: none;
    margin-top: 14px;
    font-weight: 400;
  }
  .hero-desc {
    font-size: 1.15rem;
    color: rgba(226,217,243,0.6);
    line-height: 1.7;
    max-width: 480px;
    margin-bottom: 40px;
    letter-spacing: 0.5px;
  }
  .hero-btns { display: flex; gap: 16px; flex-wrap: wrap; }
  .btn-primary {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    background: linear-gradient(135deg, var(--purple-dark), var(--purple));
    color: white;
    padding: 16px 36px;
    font-family: 'Orbitron', sans-serif;
    font-size: 0.8rem;
    letter-spacing: 2px;
    text-decoration: none;
    clip-path: polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%);
    transition: all 0.3s;
    box-shadow: 0 0 30px rgba(109,40,217,0.4);
  }
  .btn-primary:hover {
    box-shadow: 0 0 60px rgba(139,92,246,0.6);
    transform: translateY(-2px);
  }
  .btn-secondary {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    border: 1px solid rgba(139,92,246,0.4);
    color: var(--text);
    padding: 16px 36px;
    font-family: 'Orbitron', sans-serif;
    font-size: 0.8rem;
    letter-spacing: 2px;
    text-decoration: none;
    clip-path: polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%);
    transition: all 0.3s;
    background: rgba(139,92,246,0.05);
  }
  .btn-secondary:hover {
    border-color: var(--neon);
    color: var(--neon);
    background: rgba(139,92,246,0.1);
  }

  /* HERO IMAGE */
  .hero-visual {
    display: flex;
    justify-content: center;
    align-items: center;
    animation: fade-up 1s ease 0.3s forwards;
    opacity: 0;
  }
  .avatar-wrap {
    position: relative;
    width: 400px;
    height: 480px;
  }
  .avatar-ring {
    position: absolute;
    inset: -20px;
    border: 1px solid rgba(139,92,246,0.25);
    animation: spin 20s linear infinite;
    clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  }
  .avatar-ring::before {
    content: '';
    position: absolute;
    top: -3px; left: 50%;
    width: 6px; height: 6px;
    background: var(--neon);
    border-radius: 50%;
    box-shadow: 0 0 10px var(--neon), 0 0 20px var(--neon);
    transform: translateX(-50%);
  }
  .avatar-ring-2 {
    position: absolute;
    inset: -50px;
    border: 1px dashed rgba(139,92,246,0.1);
    animation: spin 35s linear infinite reverse;
    clip-path: polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%);
  }
  @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
  .avatar-glow {
    position: absolute;
    inset: -40px;
    background: radial-gradient(ellipse at 50% 60%, rgba(109,40,217,0.35) 0%, transparent 65%);
    animation: pulse 3s ease-in-out infinite;
    z-index: 0;
  }
  @keyframes pulse {
    0%, 100% { opacity: 0.5; transform: scale(1); }
    50% { opacity: 1; transform: scale(1.05); }
  }
  .avatar-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center top;
    position: relative;
    z-index: 2;
    filter: saturate(1.3) contrast(1.05);
    clip-path: polygon(0 0, 100% 0, 100% 85%, 85% 100%, 0 100%);
    border-left: 2px solid rgba(139,92,246,0.5);
    border-top: 2px solid rgba(192,132,252,0.4);
  }
  /* Neon corner accents */
  .avatar-wrap::before {
    content: '';
    position: absolute;
    top: 0; right: 0;
    width: 40px; height: 40px;
    border-top: 2px solid var(--neon);
    border-right: 2px solid var(--neon);
    z-index: 5;
    box-shadow: 4px -4px 12px rgba(192,132,252,0.4);
  }
  .avatar-wrap::after {
    content: '';
    position: absolute;
    bottom: 0; left: 0;
    width: 40px; height: 40px;
    border-bottom: 2px solid var(--purple);
    border-left: 2px solid var(--purple);
    z-index: 5;
    box-shadow: -4px 4px 12px rgba(109,40,217,0.4);
  }
  .avatar-hex {
    position: absolute;
    bottom: 20px; right: -10px;
    background: rgba(5,5,8,0.95);
    border: 1px solid rgba(139,92,246,0.5);
    border-left: 2px solid var(--neon);
    padding: 10px 18px;
    z-index: 5;
    clip-path: polygon(0 0, 100% 0, calc(100% - 6px) 100%, 6px 100%);
  }
  .avatar-hex span {
    display: block;
    font-family: 'Orbitron', sans-serif;
    font-size: 0.6rem;
    letter-spacing: 2px;
    color: var(--neon);
  }
  .avatar-hex small { color: var(--muted); font-size: 0.65rem; letter-spacing: 1px; }
  .online-dot {
    display: inline-block;
    width: 6px; height: 6px;
    background: #4ade80;
    border-radius: 50%;
    margin-right: 5px;
    box-shadow: 0 0 8px #4ade80;
    animation: blink 2s infinite;
  }
  @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0.4} }

  /* STATS BAR */
  .stats-bar {
    border-top: 1px solid rgba(139,92,246,0.1);
    border-bottom: 1px solid rgba(139,92,246,0.1);
    background: rgba(13,13,26,0.5);
    padding: 30px 60px;
    display: flex;
    justify-content: center;
    gap: 80px;
    position: relative;
    z-index: 1;
    backdrop-filter: blur(10px);
    animation: fade-up 1s ease 0.6s forwards;
    opacity: 0;
  }
  .stat { text-align: center; }
  .stat-num {
    font-family: 'Orbitron', sans-serif;
    font-size: 2rem;
    font-weight: 900;
    background: linear-gradient(135deg, white, var(--neon));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .stat-label {
    font-size: 0.75rem;
    letter-spacing: 2px;
    color: var(--muted);
    text-transform: uppercase;
    margin-top: 4px;
  }
  .stat-divider {
    width: 1px;
    background: rgba(139,92,246,0.2);
    align-self: stretch;
  }

  /* COMMANDS */
  .commands-section {
    padding: 100px 60px;
    max-width: 1200px;
    margin: 0 auto;
  }
  .section-header { text-align: center; margin-bottom: 60px; }
  .section-tag {
    display: inline-block;
    color: var(--neon);
    font-size: 0.75rem;
    letter-spacing: 4px;
    text-transform: uppercase;
    margin-bottom: 16px;
  }
  .section-title {
    font-family: 'Orbitron', sans-serif;
    font-size: clamp(1.8rem, 4vw, 3rem);
    font-weight: 700;
    color: white;
  }
  .section-title span {
    background: linear-gradient(135deg, var(--neon), var(--cyan));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  .commands-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 20px;
  }
  .cmd-card {
    background: rgba(13,13,26,0.8);
    border: 1px solid rgba(139,92,246,0.15);
    padding: 28px;
    position: relative;
    overflow: hidden;
    transition: all 0.3s;
    clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px));
  }
  .cmd-card::before {
    content: '';
    position: absolute;
    top: 0; left: 0; right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--purple), transparent);
    opacity: 0;
    transition: opacity 0.3s;
  }
  .cmd-card:hover {
    border-color: rgba(139,92,246,0.4);
    background: rgba(13,13,26,1);
    transform: translateY(-4px);
    box-shadow: 0 20px 40px rgba(0,0,0,0.3), 0 0 30px rgba(139,92,246,0.1);
  }
  .cmd-card:hover::before { opacity: 1; }
  .cmd-corner {
    position: absolute;
    top: 0; right: 0;
    width: 20px; height: 20px;
    border-left: 1px solid rgba(139,92,246,0.3);
    border-bottom: 1px solid rgba(139,92,246,0.3);
  }
  .cmd-icon {
    width: 44px; height: 44px;
    background: rgba(109,40,217,0.2);
    border: 1px solid rgba(139,92,246,0.3);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.3rem;
    margin-bottom: 16px;
  }
  .cmd-name {
    font-family: 'Orbitron', sans-serif;
    font-size: 1rem;
    color: var(--neon);
    margin-bottom: 8px;
    letter-spacing: 1px;
  }
  .cmd-slash {
    color: rgba(139,92,246,0.5);
    margin-right: 2px;
  }
  .cmd-desc {
    font-size: 0.9rem;
    color: rgba(226,217,243,0.5);
    line-height: 1.6;
    letter-spacing: 0.3px;
  }

  /* ADD BOT SECTION */
  .add-section {
    padding: 100px 60px;
    text-align: center;
    position: relative;
    overflow: hidden;
  }
  .add-section::before {
    content: '';
    position: absolute;
    inset: 0;
    background: radial-gradient(ellipse at center, rgba(109,40,217,0.15) 0%, transparent 70%);
  }
  .add-card {
    position: relative;
    z-index: 1;
    max-width: 700px;
    margin: 0 auto;
    background: rgba(13,13,26,0.8);
    border: 1px solid rgba(139,92,246,0.2);
    padding: 60px;
    backdrop-filter: blur(20px);
    clip-path: polygon(20px 0%, 100% 0%, 100% calc(100% - 20px), calc(100% - 20px) 100%, 0% 100%, 0% 20px);
  }
  .add-card-icon {
    width: 80px; height: 80px;
    background: linear-gradient(135deg, var(--purple-dark), var(--purple));
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    margin: 0 auto 30px;
    box-shadow: 0 0 40px rgba(109,40,217,0.5);
    animation: pulse 3s ease-in-out infinite;
  }
  .add-card h2 {
    font-family: 'Orbitron', sans-serif;
    font-size: 2rem;
    color: white;
    margin-bottom: 16px;
    letter-spacing: 2px;
  }
  .add-card p {
    color: rgba(226,217,243,0.5);
    font-size: 1rem;
    line-height: 1.7;
    margin-bottom: 40px;
    max-width: 500px;
    margin-left: auto;
    margin-right: auto;
  }
  .btn-add {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    background: linear-gradient(135deg, var(--purple-dark), var(--neon));
    color: white;
    padding: 18px 48px;
    font-family: 'Orbitron', sans-serif;
    font-size: 0.9rem;
    letter-spacing: 3px;
    text-decoration: none;
    clip-path: polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%);
    transition: all 0.4s;
    box-shadow: 0 0 40px rgba(109,40,217,0.5);
    font-weight: 700;
  }
  .btn-add:hover {
    box-shadow: 0 0 80px rgba(139,92,246,0.7), 0 0 120px rgba(192,132,252,0.3);
    transform: scale(1.05);
  }
  .btn-add svg {
    width: 20px; height: 20px; fill: white;
  }

  /* FEATURE STRIP */
  .features {
    padding: 80px 60px;
    max-width: 1200px;
    margin: 0 auto;
  }
  .features-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2px;
    background: rgba(139,92,246,0.1);
    border: 1px solid rgba(139,92,246,0.1);
  }
  .feat {
    background: var(--bg);
    padding: 40px 30px;
    text-align: center;
    transition: background 0.3s;
  }
  .feat:hover { background: rgba(13,13,26,0.9); }
  .feat-icon { font-size: 2rem; margin-bottom: 16px; }
  .feat-title {
    font-family: 'Orbitron', sans-serif;
    font-size: 0.85rem;
    color: white;
    letter-spacing: 2px;
    margin-bottom: 10px;
  }
  .feat-desc {
    font-size: 0.85rem;
    color: var(--muted);
    line-height: 1.6;
  }

  /* FOOTER */
  footer {
    border-top: 1px solid rgba(139,92,246,0.1);
    padding: 40px 60px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    position: relative;
    z-index: 1;
  }
  .footer-logo {
    font-family: 'Orbitron', sans-serif;
    font-size: 1.2rem;
    font-weight: 900;
    background: linear-gradient(135deg, var(--neon), var(--cyan));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
  .footer-text { color: var(--muted); font-size: 0.85rem; letter-spacing: 1px; }

  /* SCANLINE EFFECT */
  .scanlines {
    position: fixed;
    inset: 0;
    background: repeating-linear-gradient(
      0deg,
      transparent,
      transparent 2px,
      rgba(0,0,0,0.03) 2px,
      rgba(0,0,0,0.03) 4px
    );
    pointer-events: none;
    z-index: 999;
  }

  /* RESPONSIVE */
  @media (max-width: 900px) {
    nav { padding: 16px 24px; }
    .nav-links { display: none; }
    .hero { grid-template-columns: 1fr; padding: 100px 24px 60px; text-align: center; }
    .hero-visual { order: -1; }
    .avatar-wrap { width: 280px; height: 340px; }
    .hero-desc { margin: 0 auto 32px; }
    .hero-btns { justify-content: center; }
    .stats-bar { padding: 24px; gap: 30px; flex-wrap: wrap; }
    .commands-section, .add-section, .features { padding: 60px 24px; }
    .add-card { padding: 40px 24px; }
    .features-grid { grid-template-columns: 1fr; }
    footer { flex-direction: column; gap: 16px; text-align: center; padding: 30px 24px; }
  }
</style>
</head>
<body>

<div class="scanlines"></div>
<div class="orb orb-1"></div>
<div class="orb orb-2"></div>
<div class="orb orb-3"></div>

<!-- NAV -->
<nav>
  <a href="#" class="nav-logo">🌙 LUNA</a>
  <div class="nav-links">
    <a href="#commands">Comandos</a>
    <a href="#features">Features</a>
    <a href="#add">Adicionar</a>
  </div>
  <a href="https://discord.com/oauth2/authorize?client_id=1477404523596087316&permissions=8866461766385655&integration_type=0&scope=bot+applications.commands" target="_blank" class="nav-btn">+ ADD BOT</a>
</nav>

<!-- HERO -->
<section>
  <div class="hero">
    <div class="hero-text">
      <div class="hero-tag">🌙 discord bot</div>
      <h1>
        <span class="name">LUNA</span>
        <span class="sub">ATITUDE · ECONOMIA · CAOS</span>
      </h1>
      <p class="hero-desc">
        Uma bot que não tem papas na língua. Ela faz o que você pede, zoar você no processo é bônus. Sistema de economia, loja e atitude de sobra.
      </p>
      <div class="hero-btns">
        <a href="https://discord.com/oauth2/authorize?client_id=1477404523596087316&permissions=8866461766385655&integration_type=0&scope=bot+applications.commands" target="_blank" class="btn-primary">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.101 18.079.11 18.1.128 18.11a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>
          Adicionar ao Discord
        </a>
        <a href="#commands" class="btn-secondary">Ver Comandos</a>
      </div>
    </div>
    <div class="hero-visual">
      <div class="avatar-wrap">
        <div class="avatar-ring"></div>
        <div class="avatar-ring-2"></div>
        <div class="avatar-glow"></div>
        <img src="https://cdn.discordapp.com/attachments/1454656715588108299/1477744217282580554/0beaeee1cca344c0b0bc7c4810f7358c.png?ex=69a5e00c&is=69a48e8c&hm=cf7f107bb867c7888c2655374a62356fde6eddc579e32e0937a6b78a2c2e673a" alt="Luna" class="avatar-img">
        <div class="avatar-hex">
          <span><span class="online-dot"></span>ONLINE</span>
          <small>LUNA BOT v1.0</small>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- STATS -->
<div class="stats-bar">
  <div class="stat">
    <div class="stat-num">6</div>
    <div class="stat-label">Comandos</div>
  </div>
  <div class="stat-divider"></div>
  <div class="stat">
    <div class="stat-num">3</div>
    <div class="stat-label">Itens na loja</div>
  </div>
  <div class="stat-divider"></div>
  <div class="stat">
    <div class="stat-num">∞</div>
    <div class="stat-label">Atitude</div>
  </div>
  <div class="stat-divider"></div>
  <div class="stat">
    <div class="stat-num">24/7</div>
    <div class="stat-label">Online</div>
  </div>
</div>

<!-- COMMANDS -->
<section id="commands" class="commands-section">
  <div class="section-header">
    <div class="section-tag">// comandos</div>
    <h2 class="section-title">O que a <span>Luna</span> faz</h2>
  </div>
  <div class="commands-grid">

    <div class="cmd-card">
      <div class="cmd-corner"></div>
      <div class="cmd-icon">🌙</div>
      <div class="cmd-name"><span class="cmd-slash">/</span>luna</div>
      <div class="cmd-desc">Fala direto com a Luna. Ela responde — sem enrolação, sem filtro e com atitude própria. você foi avisado.</div>
    </div>

    <div class="cmd-card">
      <div class="cmd-corner"></div>
      <div class="cmd-icon">💰</div>
      <div class="cmd-name"><span class="cmd-slash">/</span>daily</div>
      <div class="cmd-desc">Pega sua esmola diária de 250 moedas. Todo dia. Sem frescura.</div>
    </div>

    <div class="cmd-card">
      <div class="cmd-corner"></div>
      <div class="cmd-icon">👤</div>
      <div class="cmd-name"><span class="cmd-slash">/</span>perfil</div>
      <div class="cmd-desc">Vê seu perfil ou de outro usuário. Moedas, inventário e tudo mais.</div>
    </div>

    <div class="cmd-card">
      <div class="cmd-corner"></div>
      <div class="cmd-icon">🛍️</div>
      <div class="cmd-name"><span class="cmd-slash">/</span>loja</div>
      <div class="cmd-desc">Gasta suas moedas em itens exclusivos com botões interativos. Tem cargo VIP, anel e café frio.</div>
    </div>

    <div class="cmd-card">
      <div class="cmd-corner"></div>
      <div class="cmd-icon">🏆</div>
      <div class="cmd-name"><span class="cmd-slash">/</span>rank</div>
      <div class="cmd-desc">Top 5 mais ricos do servidor. Será que você tá no ranking?</div>
    </div>

    <div class="cmd-card">
      <div class="cmd-corner"></div>
      <div class="cmd-icon">❓</div>
      <div class="cmd-name"><span class="cmd-slash">/</span>help</div>
      <div class="cmd-desc">Lista todos os comandos disponíveis. Caso você tenha esquecido.</div>
    </div>

  </div>
</section>

<!-- FEATURES -->
<section id="features" class="features">
  <div class="section-header">
    <div class="section-tag">// features</div>
    <h2 class="section-title">Por que a <span>Luna</span>?</h2>
  </div>
  <div class="features-grid">
    <div class="feat">
      <div class="feat-icon">🌙</div>
      <div class="feat-title">PERSONALIDADE PRÓPRIA</div>
      <div class="feat-desc">Ela responde, ela zoa, ela tem opinião. Não é uma bot qualquer, é a Luna.</div>
    </div>
    <div class="feat">
      <div class="feat-icon">💎</div>
      <div class="feat-title">SISTEMA DE ECONOMIA</div>
      <div class="feat-desc">Moedas, inventário, loja com botões e ranking dos mais ricos. tenta chegar no topo.</div>
    </div>
    <div class="feat">
      <div class="feat-icon">⚡</div>
      <div class="feat-title">SLASH COMMANDS</div>
      <div class="feat-desc">Rápida, moderna e funciona de verdade. diferente de você às 3 da manhã.</div>
    </div>
  </div>
</section>

<!-- ADD BOT -->
<section id="add" class="add-section">
  <div class="add-card">
    <div class="add-card-icon">🌙</div>
    <h2>Adicionar a Luna</h2>
    <p>Bota ela no seu servidor e vê o que acontece. é de graça, demora dois segundos e ela provavelmente vai te zoar logo de cara.</p>
    <a href="https://discord.com/oauth2/authorize?client_id=1477404523596087316&permissions=8866461766385655&integration_type=0&scope=bot+applications.commands" target="_blank" class="btn-add">
      <svg viewBox="0 0 24 24"><path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057.101 18.079.11 18.1.128 18.11a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03z"/></svg>
      ADICIONAR AO DISCORD
    </a>
  </div>
</section>

<!-- FOOTER -->
<footer>
  <div class="footer-logo">🌙 LUNA</div>
  <div class="footer-text">feita com atitude. 2025.</div>
</footer>

<script>
  // Staggered card animations on scroll
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        entry.target.style.animation = `fade-up 0.6s ease ${i * 0.1}s forwards`;
        entry.target.style.opacity = '0';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.cmd-card, .feat').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
  });
</script>
</body>
</html>
