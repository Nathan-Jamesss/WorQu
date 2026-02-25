<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>QuaiWork — Decentralized Freelance on Quai Network</title>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=DM+Mono:ital,wght@0,300;0,400;0,500&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400;1,600&family=DM+Sans:ital,opsz,wght@0,9..40,200;0,9..40,400;0,9..40,500;1,9..40,200&family=Orbitron:wght@400;700;900&display=swap" rel="stylesheet">

<style>
:root {
  --paper:   #f7f3ec;
  --warm:    #efe9df;
  --cream:   #faf7f2;
  --card:    #f0ebe2;
  --ink:     #1c1c2e;
  --ink2:    #4a4a6a;
  --muted:   #8a8aaa;
  --faint:   #c4bfb4;
  --blue:    #3a7bd5;
  --blue2:   #5b9ee8;
  --sky:     #ddeeff;
  --sky2:    #eef6ff;
  --blue10:  rgba(58,123,213,.10);
  --blue20:  rgba(58,123,213,.20);
  --teal:    #2a9d8f;
  --gold:    #c9973a;
  --rust:    #c75a3a;
  --line:    rgba(28,28,46,.08);
  --line2:   rgba(58,123,213,.15);
  --shadow:  rgba(28,28,46,.08);
}

*, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
html { scroll-behavior:auto; }
body {
  background: var(--paper);
  font-family: 'DM Sans', sans-serif;
  color: var(--ink);
  overflow-x: hidden;
  cursor: none;
}

/* CURSOR */
#cur { position:fixed; width:7px; height:7px; background:var(--blue); border-radius:50%; pointer-events:none; z-index:9999; top:0; left:0; transform:translate(-50%,-50%); transition:width .2s,height .2s; }
#cur2 { position:fixed; width:30px; height:30px; border:1.5px solid rgba(58,123,213,.3); border-radius:50%; pointer-events:none; z-index:9998; top:0; left:0; transform:translate(-50%,-50%); }

/* THREE.JS */
#cv { position:fixed; inset:0; z-index:0; pointer-events:none; opacity:0; transition:opacity 2s; }
#cv.show { opacity:1; }

/* GRAIN */
#grain { position:fixed; inset:0; z-index:2; pointer-events:none; opacity:.022;
  background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size:180px; }

/* BOOT */
#boot { position:fixed; inset:0; background:var(--paper); z-index:10000; display:flex; flex-direction:column; justify-content:center; padding:5vw; font-family:'DM Mono',monospace; }
.boot-bg { position:absolute; inset:0; overflow:hidden; font-size:.48rem; line-height:1.7; padding:2rem; color:rgba(58,123,213,.05); word-break:break-all; pointer-events:none; }
.boot-lines { position:relative; z-index:1; }
.bl { display:block; font-size:.62rem; letter-spacing:2px; color:var(--blue); opacity:0; line-height:2.4; transform:translateX(-6px); transition:opacity .25s,transform .25s; }
.bl.in { opacity:1; transform:translateX(0); }
.bl .d { color:var(--muted); }
.bl .w { color:var(--ink); font-weight:500; }
.bl .a { color:var(--gold); }
#bwm { position:absolute; bottom:5vw; left:50%; transform:translateX(-50%); white-space:nowrap; opacity:0; display:flex; align-items:baseline; }
.bwm-q { font-family:'Orbitron',sans-serif; font-size:clamp(3rem,9vw,7.5rem); font-weight:900; color:var(--blue); letter-spacing:2px; }
.bwm-r { font-family:'Cormorant Garamond',serif; font-size:clamp(3rem,9vw,7.5rem); font-weight:600; color:transparent; -webkit-text-stroke:1px rgba(58,123,213,.2); }
#bbar-w { position:absolute; bottom:3vw; left:5vw; right:5vw; height:1px; background:rgba(58,123,213,.1); }
#bbar { height:100%; width:0%; background:linear-gradient(90deg,var(--blue),var(--teal)); box-shadow:0 0 10px rgba(58,123,213,.25); transition:width .06s; }
#bpct { position:absolute; bottom:calc(3vw + 8px); right:5vw; font-size:.48rem; letter-spacing:3px; color:var(--muted); }

/* PROGRESS */
#prog { position:fixed; top:0; left:0; height:2px; width:0%; background:linear-gradient(90deg,var(--blue),var(--teal)); z-index:1000; pointer-events:none; box-shadow:0 0 6px rgba(58,123,213,.35); }

/* NAV */
nav { position:fixed; top:0; left:0; right:0; z-index:500; display:flex; justify-content:space-between; align-items:center; padding:1.3rem 4rem; opacity:0; }
nav::before { content:''; position:absolute; inset:0; z-index:-1; background:rgba(247,243,236,.9); backdrop-filter:blur(20px) saturate(160%); border-bottom:1px solid var(--line); }

/* LOGO */
.logo { display:inline-flex; align-items:baseline; cursor:none; position:relative; overflow:visible; }
.logo-default { display:flex; align-items:baseline; transition:opacity .3s,transform .3s; }
.logo-q { font-family:'Orbitron',sans-serif; font-size:1.25rem; font-weight:900; color:var(--blue); letter-spacing:1px; }
.logo-r { font-family:'Cormorant Garamond',serif; font-size:1.3rem; font-weight:600; color:var(--ink); letter-spacing:.5px; }
.logo-hover { position:absolute; left:0; display:flex; align-items:baseline; opacity:0; transform:translateY(8px); transition:opacity .3s,transform .3s; white-space:nowrap; pointer-events:none; gap:3px; }
.logo-hover-q { font-family:'Orbitron',sans-serif; font-size:1.15rem; font-weight:900; color:var(--blue); }
.logo-hover-w { font-family:'Cormorant Garamond',serif; font-size:1.3rem; font-weight:600; color:var(--ink); font-style:italic; }
.logo:hover .logo-default { opacity:0; transform:translateY(-8px); }
.logo:hover .logo-hover { opacity:1; transform:translateY(0); }
.nav-r { font-family:'DM Mono',monospace; font-size:.46rem; letter-spacing:3px; color:var(--muted); display:flex; align-items:center; gap:.9rem; }
.pip { width:5px; height:5px; border-radius:50%; background:var(--teal); animation:pip 2s infinite; }
@keyframes pip { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(.7)} }

/* SIDE NAV */
#snav { position:fixed; right:2.2rem; top:50%; transform:translateY(-50%); z-index:500; display:flex; flex-direction:column; gap:9px; align-items:flex-end; opacity:0; }
.snd { display:flex; align-items:center; gap:7px; cursor:pointer; }
.snd-dot { width:4px; height:4px; border-radius:50%; background:var(--faint); transition:all .4s cubic-bezier(.16,1,.3,1); }
.snd-lbl { font-family:'DM Mono',monospace; font-size:.37rem; letter-spacing:2px; color:transparent; transition:color .3s; text-transform:uppercase; }
.snd:hover .snd-dot { background:var(--blue); }
.snd.on .snd-dot { background:var(--blue); box-shadow:0 0 8px rgba(58,123,213,.45); height:16px; border-radius:2px; }
.snd:hover .snd-lbl,.snd.on .snd-lbl { color:var(--muted); }

/* TICKER */
#ticker { position:fixed; bottom:0; left:0; right:0; z-index:500; border-top:1px solid var(--line); overflow:hidden; padding:.42rem 0; background:rgba(247,243,236,.92); backdrop-filter:blur(12px); opacity:0; }
.tk { display:flex; gap:2.5rem; animation:tkroll 42s linear infinite; white-space:nowrap; }
.tk em { font-style:normal; font-family:'DM Mono',monospace; font-size:.41rem; letter-spacing:3px; text-transform:uppercase; color:var(--faint); }
.tk em b { color:var(--blue); font-weight:400; }
@keyframes tkroll { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }

/* COUNTER */
#sc { position:fixed; left:4rem; top:50%; transform:translateY(-50%); z-index:500; opacity:0; font-family:'DM Mono',monospace; }
.sc-n { font-size:2.6rem; color:var(--ink); line-height:1; font-weight:300; }
.sc-sep { width:22px; height:1px; background:var(--faint); margin:.3rem 0; }
.sc-tot { font-size:.52rem; letter-spacing:3px; color:var(--muted); }
.sc-lbl { font-size:.42rem; letter-spacing:3px; color:var(--blue); text-transform:uppercase; margin-top:.25rem; }

/* SCROLL ARCH */
#sdrv { height:900vh; position:relative; }
#stage { position:sticky; top:0; height:100vh; overflow:hidden; }

/* HERO */
#hero { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; z-index:10; text-align:center; gap:.65rem; }
.hero-side { position:absolute; top:0; bottom:0; display:flex; flex-direction:column; justify-content:center; gap:.65rem; pointer-events:none; font-family:'DM Mono',monospace; font-size:.42rem; letter-spacing:2px; line-height:2.2; color:rgba(58,123,213,.09); }
#hsl { left:2.5rem; align-items:flex-start; }
#hsr { right:2.5rem; align-items:flex-end; text-align:right; }
#htag { font-family:'DM Mono',monospace; font-size:.52rem; letter-spacing:4px; color:var(--blue); opacity:0; text-transform:uppercase; }
#htitle { opacity:0; display:flex; align-items:baseline; gap:3px; line-height:.9; }
.ht-q { font-family:'Orbitron',sans-serif; font-size:clamp(5rem,14vw,12rem); font-weight:900; color:var(--blue); letter-spacing:2px; }
.ht-r { font-family:'Cormorant Garamond',serif; font-size:clamp(5rem,14vw,12rem); font-weight:600; color:var(--ink); }
#hdesc { font-size:clamp(.72rem,1.3vw,.88rem); font-weight:300; letter-spacing:4px; text-transform:uppercase; color:var(--muted); opacity:0; max-width:500px; }
#hcue { font-family:'DM Mono',monospace; font-size:.46rem; letter-spacing:5px; color:rgba(58,123,213,.35); opacity:0; text-transform:uppercase; }
#harr { position:absolute; bottom:4rem; left:50%; transform:translateX(-50%); display:flex; flex-direction:column; align-items:center; gap:.4rem; opacity:0; animation:af 2.5s ease-in-out infinite; }
@keyframes af { 0%,100%{transform:translateX(-50%) translateY(0)} 50%{transform:translateX(-50%) translateY(-8px)} }
.al { width:1px; height:44px; background:linear-gradient(180deg,var(--blue),transparent); }
.at { font-family:'DM Mono',monospace; font-size:.38rem; letter-spacing:5px; color:var(--muted); text-transform:uppercase; }

/* 3D PERSPECTIVE WRAP */
#p3w { position:fixed; inset:0; z-index:20; pointer-events:none; perspective:950px; perspective-origin:50% 44%; }
#panels { position:absolute; inset:0; }
.panel { position:absolute; inset:0; display:flex; align-items:center; justify-content:center; padding:5.5rem 6rem 4rem 10.5rem; opacity:0; pointer-events:none; transform:translateZ(-180px) rotateX(7deg); transition:opacity .6s cubic-bezier(.16,1,.3,1),transform .8s cubic-bezier(.16,1,.3,1); }
.panel.active { opacity:1; pointer-events:all; transform:translateZ(0) rotateX(0deg); }
.panel.exit { opacity:0; transform:translateZ(110px) rotateX(-4deg) scale(1.03); transition:opacity .38s,transform .48s; }
.pi { max-width:1100px; width:100%; }

/* EYEBROW */
.eye { font-family:'DM Mono',monospace; font-size:.46rem; letter-spacing:5px; text-transform:uppercase; color:var(--blue); display:flex; align-items:center; gap:.7rem; margin-bottom:.7rem; }
.eye::before { content:''; width:16px; height:1px; background:var(--blue); flex-shrink:0; }
.eye .num { color:var(--faint); }

/* HEADINGS */
.panel h2 { font-family:'Cormorant Garamond',serif; font-size:clamp(2.2rem,4.5vw,4rem); font-weight:700; line-height:.92; color:var(--ink); margin-bottom:.9rem; letter-spacing:-.3px; }
.panel h2 .hl { color:var(--blue); font-style:italic; }
.panel h2 .ht { color:var(--teal); }
.panel h2 .ho { color:var(--gold); }
.panel .body { font-size:.83rem; line-height:1.9; color:var(--ink2); max-width:460px; font-weight:300; }

/* ANIM LINE */
.al2 { height:1px; background:linear-gradient(90deg,var(--blue),var(--teal),transparent); transform:scaleX(0); transform-origin:left; transition:transform .9s cubic-bezier(.16,1,.3,1) .12s; margin-bottom:1.4rem; }
.panel.active .al2 { transform:scaleX(1); }

/* ANIM ITEMS */
.ai { opacity:0; transform:translateY(20px); transition:opacity .6s cubic-bezier(.16,1,.3,1),transform .6s cubic-bezier(.16,1,.3,1); }
.panel.active .ai { opacity:1; transform:translateY(0); }
.ai:nth-child(1){transition-delay:.04s}.ai:nth-child(2){transition-delay:.09s}.ai:nth-child(3){transition-delay:.14s}.ai:nth-child(4){transition-delay:.19s}.ai:nth-child(5){transition-delay:.24s}.ai:nth-child(6){transition-delay:.29s}.ai:nth-child(7){transition-delay:.34s}.ai:nth-child(8){transition-delay:.39s}

/* GRIDS */
.two-c { display:grid; grid-template-columns:1fr 1fr; gap:3rem; align-items:start; }
.three-c { display:grid; grid-template-columns:repeat(3,1fr); gap:1px; margin-top:1.3rem; background:var(--line); }
.four-c { display:grid; grid-template-columns:repeat(4,1fr); gap:1px; background:var(--line); }
.two-sm { grid-template-columns:repeat(2,1fr); }

/* CARDS */
.card { background:var(--cream); border:1px solid var(--line); padding:1.5rem; transition:all .25s; position:relative; overflow:hidden; }
.card::after { content:''; position:absolute; bottom:0; left:0; right:0; height:2px; background:linear-gradient(90deg,var(--blue),var(--teal)); transform:scaleX(0); transform-origin:left; transition:transform .35s cubic-bezier(.16,1,.3,1); }
.card:hover { border-color:var(--blue10); background:var(--sky2); transform:translateY(-1px); box-shadow:0 4px 20px var(--shadow); }
.card:hover::after { transform:scaleX(1); }
.card h3 { font-family:'DM Mono',monospace; font-size:.67rem; letter-spacing:2px; color:var(--ink); margin-bottom:.45rem; text-transform:uppercase; }
.card p { font-size:.68rem; line-height:1.8; color:var(--ink2); }

/* CODE BOX */
.codebox { background:var(--warm); border:1px solid var(--line); border-left:3px solid var(--blue); padding:1.5rem; font-family:'DM Mono',monospace; font-size:.66rem; line-height:2.1; position:relative; }
.codebox::before { content:'  '; position:absolute; top:.6rem; left:.9rem; font-size:.36rem; letter-spacing:5px; color:var(--faint); }
.cb { padding-top:1rem; }
.cg { color:var(--teal); } .cb2 { color:var(--blue); } .cw { color:var(--ink); font-weight:500; } .cd { color:var(--muted); } .ca { color:var(--gold); }
.blink { display:inline-block; width:6px; height:11px; background:var(--blue); animation:blink 1s step-end infinite; vertical-align:middle; }
@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }

/* STATS */
.stat-row { display:grid; grid-template-columns:repeat(3,1fr); gap:1px; background:var(--line); margin-top:1.6rem; }
.stat { background:var(--cream); padding:1.6rem 1.2rem; text-align:center; border-top:2px solid transparent; transition:border-color .25s,background .25s; }
.stat:hover { border-top-color:var(--blue); background:var(--sky2); }
.stat-n { font-family:'Cormorant Garamond',serif; font-size:2.7rem; font-weight:700; color:var(--blue); line-height:1; }
.stat-l { font-family:'DM Mono',monospace; font-size:.41rem; letter-spacing:3px; text-transform:uppercase; color:var(--muted); margin-top:.3rem; }

/* TIMELINE */
.tl { border-left:1px solid var(--line); padding-left:1.7rem; margin-top:1.4rem; }
.ti { padding:.9rem 0 .9rem .9rem; border-bottom:1px solid rgba(28,28,46,.04); position:relative; }
.ti::before { content:''; position:absolute; left:-4px; top:1.2rem; width:7px; height:7px; border-radius:50%; background:var(--paper); border:2px solid var(--blue); }
.ti-tag { font-family:'DM Mono',monospace; font-size:.41rem; letter-spacing:3px; color:var(--blue); text-transform:uppercase; margin-bottom:.18rem; }
.ti h4 { font-family:'Cormorant Garamond',serif; font-size:1rem; color:var(--ink); margin-bottom:.2rem; font-weight:600; }
.ti p { font-size:.66rem; line-height:1.8; color:var(--ink2); }

/* TABLE */
.tbl { width:100%; border-collapse:collapse; font-size:.68rem; margin-top:1.3rem; }
.tbl th { padding:.7rem .85rem; text-align:left; border-bottom:2px solid var(--line); font-family:'DM Mono',monospace; font-size:.41rem; letter-spacing:3px; text-transform:uppercase; color:var(--muted); }
.tbl th:last-child { color:var(--blue); }
.tbl td { padding:.8rem .85rem; border-bottom:1px solid rgba(28,28,46,.05); }
.tbl tr:hover td { background:var(--sky2); }
.yes { color:var(--teal); font-weight:500; }
.no { color:var(--rust); }
.meh { color:var(--muted); }

/* FEATURE TABLE */
.ftbl { width:100%; border-collapse:collapse; font-size:.68rem; margin-top:1.3rem; }
.ftbl th { font-family:'DM Mono',monospace; font-size:.41rem; letter-spacing:3px; padding:.6rem .85rem; color:var(--muted); text-transform:uppercase; border-bottom:1px solid var(--line); text-align:left; }
.ftbl td { padding:.8rem .85rem; border-bottom:1px solid rgba(28,28,46,.04); vertical-align:top; }
.ftbl td:first-child { color:var(--blue); font-family:'DM Mono',monospace; font-size:.58rem; }
.ftbl td:last-child { color:var(--teal); font-family:'DM Mono',monospace; font-size:.58rem; }

/* ROADMAP */
.rm { display:grid; grid-template-columns:repeat(4,1fr); gap:1px; margin-top:1.4rem; background:var(--line); }
.rc { background:var(--cream); padding:1.5rem; border-top:3px solid transparent; transition:background .25s; }
.rc.now { border-top-color:var(--blue); background:var(--sky2); }
.rc:hover { background:var(--sky2); }
.rc-ph { font-family:'DM Mono',monospace; font-size:.41rem; letter-spacing:3px; text-transform:uppercase; color:var(--muted); margin-bottom:.3rem; }
.rc-t { font-family:'Cormorant Garamond',serif; font-size:1.2rem; font-weight:700; color:var(--ink); margin-bottom:.65rem; }
.rc ul { list-style:none; }
.rc li { font-size:.63rem; padding:.25rem 0; color:var(--ink2); border-bottom:1px solid rgba(28,28,46,.05); }
.rc li::before { content:'+ '; color:var(--blue); }

/* BIG QUOTE */
.bq { font-family:'Cormorant Garamond',serif; font-size:clamp(.95rem,1.65vw,1.3rem); font-style:italic; line-height:1.75; color:var(--ink); max-width:780px; margin:0 auto; padding:2rem 2.6rem; border:1px solid var(--line); background:var(--warm); position:relative; text-align:center; border-left:4px solid var(--blue); }
.bq::before { content:'\201C'; font-size:7rem; color:var(--blue); opacity:.1; position:absolute; top:-1rem; left:1.6rem; line-height:1; font-family:'Cormorant Garamond',serif; }

/* FLOW STEPS */
.flow { display:grid; grid-template-columns:repeat(4,1fr); gap:1px; background:var(--line); margin-top:1.4rem; }
.fs { background:var(--cream); padding:1.5rem; border-top:3px solid transparent; transition:all .25s; }
.fs:hover { background:var(--sky2); border-top-color:var(--blue); }
.fs-num { font-family:'Orbitron',sans-serif; font-size:1.7rem; font-weight:900; color:var(--blue); opacity:.2; margin-bottom:.7rem; }
.fs h4 { font-family:'Cormorant Garamond',serif; font-size:.95rem; color:var(--ink); margin-bottom:.4rem; font-weight:600; }
.fs p { font-size:.63rem; line-height:1.8; color:var(--ink2); }

/* USP GRID */
.usp-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:1px; background:var(--line); margin-top:1.4rem; }
.uf { background:var(--cream); padding:1.6rem; transition:all .25s; position:relative; overflow:hidden; }
.uf::before { content:''; position:absolute; top:0; left:0; width:3px; height:0%; background:linear-gradient(180deg,var(--blue),var(--teal)); transition:height .4s cubic-bezier(.16,1,.3,1); }
.uf:hover::before { height:100%; }
.uf:hover { background:var(--sky2); }
.uf h3 { font-family:'DM Mono',monospace; font-size:.67rem; letter-spacing:2px; color:var(--ink); margin-bottom:.45rem; text-transform:uppercase; }
.uf p { font-size:.68rem; line-height:1.8; color:var(--ink2); }
.uf-tag { font-family:'DM Mono',monospace; font-size:.43rem; letter-spacing:2px; color:var(--blue); text-transform:uppercase; margin-top:.55rem; display:block; }

/* FEE GRID */
.fee-grid { display:grid; grid-template-columns:repeat(3,1fr); gap:1px; margin-top:1.6rem; background:var(--line); }
.fee-box { background:var(--cream); padding:1.6rem; text-align:center; transition:background .25s; }
.fee-box:hover { background:var(--sky2); }
.fee-n { font-family:'Cormorant Garamond',serif; font-size:2.5rem; font-weight:700; line-height:1; }
.fee-l { font-family:'DM Mono',monospace; font-size:.41rem; letter-spacing:2px; text-transform:uppercase; color:var(--muted); margin-top:.3rem; }

/* PILL */
.pill { display:inline-flex; align-items:center; gap:.35rem; background:var(--warm); border:1px solid var(--line); border-radius:100px; padding:.25rem .75rem; font-family:'DM Mono',monospace; font-size:.48rem; letter-spacing:1px; color:var(--ink2); }
.pill.b { border-color:var(--blue10); color:var(--blue); background:var(--sky2); }

/* ═══════════════
   BAR CHARTS
═══════════════ */
.bar-chart { display:flex; flex-direction:column; gap:.48rem; margin-top:.9rem; }
.bar-row { display:flex; align-items:center; gap:.7rem; }
.bar-label { font-family:'DM Mono',monospace; font-size:.5rem; letter-spacing:1px; color:var(--ink2); width:88px; text-align:right; flex-shrink:0; }
.bar-track { flex:1; height:20px; background:var(--warm); border-radius:2px; overflow:hidden; position:relative; border:1px solid var(--line); }
.bar-fill { height:100%; border-radius:2px; width:0%; display:flex; align-items:center; justify-content:flex-end; padding-right:7px; transition:width 1.2s cubic-bezier(.16,1,.3,1); }
.bar-val { font-family:'DM Mono',monospace; font-size:.46rem; font-weight:600; white-space:nowrap; }

/* ═══════════════
   SVG DONUT
═══════════════ */
.pie-wrap { display:flex; gap:2.2rem; align-items:center; margin-top:1.3rem; }
.pie-svg { width:170px; height:170px; flex-shrink:0; filter:drop-shadow(0 4px 20px rgba(58,123,213,.15)); }
.pie-legend { display:flex; flex-direction:column; gap:.75rem; }
.leg { display:flex; align-items:center; gap:.6rem; font-size:.68rem; }
.leg-dot { width:8px; height:8px; border-radius:50%; flex-shrink:0; }

/* COMPARISON BARS */
.comp-bars { display:flex; flex-direction:column; gap:1.1rem; margin-top:.8rem; }
.comp-cat { }
.comp-cat-label { font-family:'DM Mono',monospace; font-size:.46rem; letter-spacing:2px; color:var(--muted); text-transform:uppercase; margin-bottom:.35rem; }
.comp-tracks { display:flex; flex-direction:column; gap:3px; }
.comp-track { display:flex; align-items:center; gap:.6rem; }
.comp-name { font-family:'DM Mono',monospace; font-size:.44rem; color:var(--muted); width:70px; text-align:right; flex-shrink:0; }
.comp-bar { height:10px; border-radius:1px; transition:width 1.1s cubic-bezier(.16,1,.3,1); width:0%; }

/* DEPTH HUD */
#dhud { position:fixed; bottom:2.7rem; left:50%; transform:translateX(-50%); z-index:500; font-family:'DM Mono',monospace; font-size:.36rem; letter-spacing:4px; color:rgba(58,123,213,.22); opacity:0; pointer-events:none; transition:opacity .5s; text-transform:uppercase; }
#dhud.on { opacity:1; }

/* BRACKETS */
.brk { position:fixed; width:34px; height:34px; z-index:550; pointer-events:none; opacity:0; transition:opacity .4s; }
.brk.on { opacity:.2; }
.brk.tl { top:5rem; left:3rem; border-top:1px solid var(--blue); border-left:1px solid var(--blue); }
.brk.tr { top:5rem; right:3rem; border-top:1px solid var(--blue); border-right:1px solid var(--blue); }
.brk.bl { bottom:2.4rem; left:3rem; border-bottom:1px solid var(--blue); border-left:1px solid var(--blue); }
.brk.br { bottom:2.4rem; right:3rem; border-bottom:1px solid var(--blue); border-right:1px solid var(--blue); }

/* SCAN LINE */
#scan { position:fixed; top:0; left:0; right:0; height:1px; background:linear-gradient(90deg,transparent,rgba(58,123,213,.25),transparent); z-index:600; pointer-events:none; opacity:0; }
#scan.on { opacity:1; animation:scandown 4s ease-in-out infinite; }
@keyframes scandown { 0%{top:0;opacity:0} 6%{opacity:.5} 94%{opacity:.5} 100%{top:100%;opacity:0} }

.tlabel { font-family:'DM Mono',monospace; font-size:.41rem; letter-spacing:2px; color:var(--muted); text-transform:uppercase; margin-bottom:.25rem; display:block; }

/* INFO BOX */
.info-box { background:var(--sky2); border:1px solid var(--blue10); border-radius:6px; padding:.9rem 1rem; }
.info-box-title { font-family:'DM Mono',monospace; font-size:.46rem; letter-spacing:2px; color:var(--blue); text-transform:uppercase; display:block; margin-bottom:.35rem; }

@media(max-width:900px){
  .two-c{grid-template-columns:1fr;gap:1.8rem}
  .three-c,.two-sm,.four-c,.rm,.flow,.usp-grid{grid-template-columns:1fr}
  nav{padding:1rem 1.5rem}
  .panel{padding:4.5rem 1.4rem 3rem 1.4rem}
  #sc{display:none}
  #hsl,#hsr{display:none}
}
</style>
</head>
<body>

<div id="cur"></div>
<div id="cur2"></div>
<canvas id="cv"></canvas>
<div id="grain"></div>
<div id="prog"></div>
<div id="dhud">/ Z_DEPTH: 0 UNITS</div>
<div class="brk tl"></div><div class="brk tr"></div><div class="brk bl"></div><div class="brk br"></div>
<div id="scan"></div>

<!-- BOOT -->
<div id="boot">
  <div class="boot-bg" id="bcode"></div>
  <div class="boot-lines">
    <span class="bl">/ initializing_quaiwork_protocol</span>
    <span class="bl">/ <span class="d">connecting to quai cyprus-1 testnet...</span></span>
    <span class="bl">/ <span class="w">JobEscrow.sol</span> <span class="d">compiling...</span></span>
    <span class="bl">/ <span class="w">WorkAgreementNFT.sol</span> <span class="d">compiling...</span></span>
    <span class="bl">/ <span class="d">pelagus wallet api</span> <span class="w">connected</span></span>
    <span class="bl">/ <span class="d">escrow cost:</span> <span class="w">$0.0008</span> <span class="a">(centralized platforms charge up to 20%)</span></span>
    <span class="bl">/ <span class="d">network tps:</span> <span class="w">50,000</span></span>
    <span class="bl">/ <span class="d">global freelance market:</span> <span class="w">$500B / yr</span></span>
    <span class="bl">/ all_systems_nominal. scroll_to_commence_pitch</span>
  </div>
  <div id="bwm"><span class="bwm-q">Q</span><span class="bwm-r">uaiWork</span></div>
  <div id="bpct">0%</div>
  <div id="bbar-w"><div id="bbar"></div></div>
</div>

<!-- NAV -->
<nav id="nav">
  <a class="logo" href="#">
    <div class="logo-default"><span class="logo-q">Q</span><span class="logo-r">uaiWork</span></div>
    <div class="logo-hover"><span class="logo-hover-q">Q</span><span class="logo-hover-w">uai&nbsp;Work</span></div>
  </a>
  <div class="nav-r">
    <div class="pip"></div>
    <span>CYPRUS-1</span>
    <span style="color:var(--faint)">|</span>
    <span>QUAI NETWORK</span>
    <span style="color:var(--faint)">|</span>
    <span>HACKATHON 2025</span>
  </div>
</nav>

<!-- COUNTER -->
<div id="sc">
  <div class="sc-n" id="scn">01</div>
  <div class="sc-sep"></div>
  <div class="sc-tot">/ 11</div>
  <div class="sc-lbl" id="scl">THE PROBLEM</div>
</div>

<!-- SIDE NAV -->
<div id="snav"></div>

<!-- TICKER -->
<div id="ticker">
  <div class="tk">
    <em>QUAIWORK <b>+</b></em><em>DECENTRALIZED FREELANCE <b>+</b></em><em>50,000 TPS <b>+</b></em><em>$0.001 ESCROW <b>+</b></em><em>NFT WORK AGREEMENTS <b>+</b></em><em>PELAGUS WALLET <b>+</b></em><em>QI ENERGY DOLLAR <b>+</b></em><em>ZERO PLATFORM FEES <b>+</b></em><em>INSTANT SETTLEMENT <b>+</b></em><em>QUAI CYPRUS-1 <b>+</b></em><em>$500B MARKET <b>+</b></em><em>PROOF OF WORK SECURITY <b>+</b></em><em>DATAHAVEN.XYZ <b>+</b></em>
    <em>QUAIWORK <b>+</b></em><em>DECENTRALIZED FREELANCE <b>+</b></em><em>50,000 TPS <b>+</b></em><em>$0.001 ESCROW <b>+</b></em><em>NFT WORK AGREEMENTS <b>+</b></em><em>PELAGUS WALLET <b>+</b></em><em>QI ENERGY DOLLAR <b>+</b></em><em>ZERO PLATFORM FEES <b>+</b></em><em>INSTANT SETTLEMENT <b>+</b></em><em>QUAI CYPRUS-1 <b>+</b></em><em>$500B MARKET <b>+</b></em><em>PROOF OF WORK SECURITY <b>+</b></em><em>DATAHAVEN.XYZ <b>+</b></em>
  </div>
</div>

<!-- SCROLL DRIVER -->
<div id="sdrv">
  <div id="stage">

    <!-- HERO -->
    <div id="hero">
      <div class="hero-side" id="hsl">
        <span>/ initializing_quaiwork_protocol</span>
        <span>/ connecting_cyprus1_testnet</span>
        <span>/ JobEscrow.sol compiled</span>
        <span>/ WorkAgreementNFT.sol compiled</span>
        <span>/ pelagus: connected</span>
        <span>/ scroll_to_commence_pitch</span>
        <span>/ initializing_quaiwork_protocol</span>
      </div>
      <div class="hero-side" id="hsr">
        <span>freelance_market: $500B / yr</span>
        <span>platform_fee: 20% industry avg</span>
        <span>quaiwork_fee: $0.001</span>
        <span>nft_agreements: permanent</span>
        <span>tps: 50,000</span>
        <span>settlement: instant</span>
        <span>freelancers_worldwide: 1.57B</span>
      </div>
      <div id="htag">/ quaiwork_protocol / sequence_initiated</div>
      <div id="htitle"><span class="ht-q">Q</span><span class="ht-r">uaiWork</span></div>
      <div id="hdesc">Decentralized Freelance &nbsp;+&nbsp; On-Chain Escrow &nbsp;+&nbsp; Quai Network</div>
      <div id="hcue">/ scroll_to_commence_pitch</div>
      <div id="harr"><div class="at">scroll</div><div class="al"></div></div>
    </div>

    <!-- PANELS -->
    <div id="p3w"><div id="panels">

      <!-- 01 PROBLEM -->
      <div class="panel" data-p="0">
        <div class="pi">
          <div class="eye ai">01 THE PROBLEM <span class="num">/ market_gap_identified</span></div>
          <div class="al2 ai"></div>
          <div class="two-c">
            <div>
              <h2 class="ai">Freelance<br>is <span class="hl">Broken</span></h2>
              <p class="body ai">The $500 billion global freelance market runs on centralized platforms that extract massive fees, hold your money for weeks, and leave you with no permanent record of your completed work. Most of that extracted value adds zero value to the actual transaction.</p>
              <div class="tl ai">
                <div class="ti"><div class="ti-tag">Problem 01</div><h4>Massive Platform Fees</h4><p>Centralized platforms take up to 20% of everything a freelancer earns. On a $500 job, $100 disappears to a middleman adding zero value to the exchange.</p></div>
                <div class="ti"><div class="ti-tag">Problem 02</div><h4>Payments Held for Weeks</h4><p>No transparent escrow. Funds held 5 to 14 days after approval. Disputes can freeze earnings indefinitely with no meaningful recourse.</p></div>
                <div class="ti"><div class="ti-tag">Problem 03</div><h4>No Proof of Work</h4><p>Completed contracts vanish. No tamper-proof history exists. Your reputation lives on a server that can delete you overnight with no appeal process.</p></div>
              </div>
            </div>
            <div>
              <div class="ai">
                <span class="tlabel">Platform fee on a $500 job (USD taken)</span>
                <div class="bar-chart" id="bc1">
                  <div class="bar-row"><span class="bar-label">Platform A</span><div class="bar-track"><div class="bar-fill" style="background:var(--rust);opacity:.8" data-width="100%"><span class="bar-val" style="color:#fff">$100 &nbsp;(20%)</span></div></div></div>
                  <div class="bar-row"><span class="bar-label">Platform B</span><div class="bar-track"><div class="bar-fill" style="background:var(--gold);opacity:.8" data-width="60%"><span class="bar-val" style="color:#fff">$60 &nbsp;(12%)</span></div></div></div>
                  <div class="bar-row"><span class="bar-label">Platform C</span><div class="bar-track"><div class="bar-fill" style="background:var(--gold);opacity:.55" data-width="40%"><span class="bar-val" style="color:#fff">$20+</span></div></div></div>
                  <div class="bar-row"><span class="bar-label">ETH dApp</span><div class="bar-track"><div class="bar-fill" style="background:var(--muted)" data-width="16%"><span class="bar-val" style="color:#fff">$8-80 gas</span></div></div></div>
                  <div class="bar-row"><span class="bar-label">QuaiWork</span><div class="bar-track"><div class="bar-fill" style="background:var(--blue)" data-width="0.08%"><span class="bar-val" style="color:var(--ink);font-size:.35rem">$0.001</span></div></div></div>
                </div>
              </div>
              <div class="stat-row ai" style="margin-top:1.4rem;">
                <div class="stat"><div class="stat-n" style="color:var(--rust)">20%</div><div class="stat-l">Avg platform fee taken</div></div>
                <div class="stat"><div class="stat-n">14</div><div class="stat-l">Days avg payment hold</div></div>
                <div class="stat" style="grid-column:span 3;border-top:2px solid var(--gold)"><div class="stat-n" style="color:var(--gold)">$500B</div><div class="stat-l">Global freelance market with zero blockchain-native players</div></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 02 SOLUTION -->
      <div class="panel" data-p="1">
        <div class="pi">
          <div class="eye ai">02 THE SOLUTION <span class="num">/ quaiwork_architecture</span></div>
          <div class="al2 ai"></div>
          <div class="two-c">
            <div>
              <h2 class="ai">Introducing<br><span class="hl">QuaiWork</span></h2>
              <p class="body ai">QuaiWork replaces the middleman with two smart contracts deployed on Quai Network. A smart contract is a program that lives on the blockchain with rules baked in. It cannot be changed, stopped, or controlled by any single person. When you send QUAI to it, it holds the funds according to those rules forever, until conditions are met.</p>
              <div class="usp-grid ai">
                <div class="uf"><h3>Smart Escrow</h3><p>Funds lock on-chain the moment a job posts. Auto-release on approval. Nobody can steal it. It is mathematically enforced by code, not trust.</p><span class="uf-tag">JobEscrow.sol</span></div>
                <div class="uf"><h3>Work NFTs</h3><p>ERC-721 minted at deal creation. Status updates to Completed on delivery. Permanent tamper-proof on-chain portfolio that cannot be deleted.</p><span class="uf-tag">WorkAgreementNFT.sol</span></div>
                <div class="uf"><h3>$0.001 Fees</h3><p>Sub-penny fees make micro-gig payments viable for the first time. Any job size works. A $5 task is no longer economically impossible to escrow.</p><span class="uf-tag">50,000 TPS</span></div>
                <div class="uf"><h3>Qi Pricing</h3><p>Every payment shown in QUAI and Qi (kWh equivalent). The energy-dollar narrative, live in every transaction. 1 Qi equals 1 kWh of real electricity.</p><span class="uf-tag">$Qi Energy Dollar</span></div>
              </div>
            </div>
            <div class="ai">
              <div class="codebox">
                <div class="cb">
                  <span class="cd">// QuaiWork deployment log</span><br>
                  <span class="cw">JobEscrow.sol</span> <span class="cd">&gt;</span> <span class="cg">DEPLOYED</span><br>
                  <span class="cw">WorkAgreementNFT.sol</span> <span class="cd">&gt;</span> <span class="cg">DEPLOYED</span><br><br>
                  <span class="cd">network:</span> <span class="cb2">quai-cyprus-1</span><br>
                  <span class="cd">deployer:</span> <span class="cw">0x3f7a...8c2d</span><br>
                  <span class="cd">gas used:</span> <span class="ca">$0.0008</span><br>
                  <span class="cd">tps:</span> <span class="cg">50,000+</span><br>
                  <span class="cd">pelagus:</span> <span class="cg">connected</span><br><br>
                  <span class="cg">&gt; JobEscrow: ready</span><br>
                  <span class="cg">&gt; NFT minter: standing by</span><br>
                  <span class="cg">&gt; Escrow rules: immutable</span><br>
                  <span class="cg">&gt; All systems nominal</span><br><br>
                  $ <span class="blink"></span>
                </div>
              </div>
              <div style="margin-top:.9rem;display:flex;flex-direction:column;gap:.45rem;">
                <div class="pill b">No company controls the funds</div>
                <div class="pill b">Smart contract rules are immutable</div>
                <div class="pill b">Escrow costs less than a tenth of a cent</div>
                <div class="pill b">Refund automatic if no hire before deadline</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 03 MARKET -->
      <div class="panel" data-p="2">
        <div class="pi">
          <div class="eye ai">03 MARKET SIZE <span class="num">/ tam_sam_som</span></div>
          <div class="al2 ai"></div>
          <h2 class="ai">Massive<br><span class="ht">Opportunity</span></h2>
          <div class="two-c">
            <div>
              <div class="pie-wrap ai">
                <svg class="pie-svg" viewBox="0 0 200 200" id="donut-svg">
                  <circle cx="100" cy="100" r="68" fill="none" stroke="var(--warm)" stroke-width="26"/>
                  <circle cx="100" cy="100" r="68" fill="none" stroke="var(--blue)" stroke-width="26" stroke-dasharray="0 427.3" stroke-dashoffset="-106.8" id="d1" style="transition:stroke-dasharray 1.3s cubic-bezier(.16,1,.3,1) .1s"/>
                  <circle cx="100" cy="100" r="68" fill="none" stroke="var(--teal)" stroke-width="26" stroke-dasharray="0 427.3" stroke-dashoffset="-106.8" id="d2" style="transition:stroke-dasharray 1.3s cubic-bezier(.16,1,.3,1) .3s"/>
                  <circle cx="100" cy="100" r="68" fill="none" stroke="var(--gold)" stroke-width="26" stroke-dasharray="0 427.3" stroke-dashoffset="-106.8" id="d3" style="transition:stroke-dasharray 1.3s cubic-bezier(.16,1,.3,1) .5s"/>
                  <text x="100" y="93" text-anchor="middle" font-family="Orbitron" font-size="17" font-weight="900" fill="var(--blue)">$500B</text>
                  <text x="100" y="110" text-anchor="middle" font-family="DM Mono" font-size="6.5" fill="var(--muted)" letter-spacing="1">TOTAL MARKET</text>
                </svg>
                <div class="pie-legend">
                  <div class="leg"><div class="leg-dot" style="background:var(--blue)"></div><span><strong style="color:var(--blue)">TAM $500B</strong> Global freelance market</span></div>
                  <div class="leg"><div class="leg-dot" style="background:var(--teal)"></div><span><strong style="color:var(--teal)">SAM $90B</strong> Crypto-native freelancers</span></div>
                  <div class="leg"><div class="leg-dot" style="background:var(--gold)"></div><span><strong style="color:var(--gold)">SOM $1.2M</strong> Year 1 GMV target</span></div>
                  <div class="leg"><div class="leg-dot" style="background:var(--faint)"></div><span style="color:var(--muted)">Adjacent Web3 markets</span></div>
                </div>
              </div>
              <div class="ai" style="margin-top:1.3rem;">
                <span class="tlabel">Freelancer population growth (billions)</span>
                <div class="bar-chart" id="bc2">
                  <div class="bar-row"><span class="bar-label">2020</span><div class="bar-track"><div class="bar-fill" style="background:var(--blue);opacity:.45" data-width="55%"><span class="bar-val" style="color:var(--ink)">1.1B</span></div></div></div>
                  <div class="bar-row"><span class="bar-label">2022</span><div class="bar-track"><div class="bar-fill" style="background:var(--blue);opacity:.65" data-width="68%"><span class="bar-val" style="color:var(--ink)">1.35B</span></div></div></div>
                  <div class="bar-row"><span class="bar-label">2024</span><div class="bar-track"><div class="bar-fill" style="background:var(--blue);opacity:.85" data-width="79%"><span class="bar-val" style="color:var(--ink)">1.57B</span></div></div></div>
                  <div class="bar-row"><span class="bar-label">2027 est</span><div class="bar-track"><div class="bar-fill" style="background:var(--blue)" data-width="100%"><span class="bar-val" style="color:#fff">2.0B+</span></div></div></div>
                </div>
              </div>
            </div>
            <div class="ai">
              <div class="stat-row" style="grid-template-columns:1fr;margin-top:0;">
                <div class="stat" style="display:flex;align-items:center;gap:1.1rem;text-align:left;padding:1.1rem 1.2rem;"><div class="stat-n" style="font-size:2.2rem;white-space:nowrap">1.57B</div><div><div class="stat-l" style="text-align:left">Freelancers worldwide</div><div style="font-size:.52rem;color:var(--muted);margin-top:.1rem;font-family:'DM Mono'">Growing 15% year over year</div></div></div>
                <div class="stat" style="display:flex;align-items:center;gap:1.1rem;text-align:left;padding:1.1rem 1.2rem;"><div class="stat-n" style="font-size:2.2rem;white-space:nowrap;color:var(--teal)">78M</div><div><div class="stat-l" style="text-align:left">US freelancers alone</div><div style="font-size:.52rem;color:var(--muted);margin-top:.1rem;font-family:'DM Mono'">36% of the US workforce</div></div></div>
                <div class="stat" style="display:flex;align-items:center;gap:1.1rem;text-align:left;padding:1.1rem 1.2rem;border-top:2px solid var(--blue);"><div class="stat-n" style="font-size:1.5rem;white-space:nowrap;color:var(--rust)">ZERO</div><div><div class="stat-l" style="text-align:left">Blockchain-native competitors</div><div style="font-size:.52rem;color:var(--muted);margin-top:.1rem;font-family:'DM Mono'">First-mover window open now</div></div></div>
                <div class="stat" style="display:flex;align-items:center;gap:1.1rem;text-align:left;padding:1.1rem 1.2rem;"><div class="stat-n" style="font-size:2.2rem;white-space:nowrap;color:var(--blue)">15%</div><div><div class="stat-l" style="text-align:left">Market growing annually</div><div style="font-size:.52rem;color:var(--muted);margin-top:.1rem;font-family:'DM Mono'">Remote work is permanent</div></div></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 04 USP -->
      <div class="panel" data-p="3">
        <div class="pi">
          <div class="eye ai">04 UNIQUE VALUE <span class="num">/ why_quaiwork_wins</span></div>
          <div class="al2 ai"></div>
          <div class="two-c">
            <div>
              <h2 class="ai">The Pitch<br>that <span class="hl">Matters</span></h2>
              <div class="bq ai" style="max-width:100%;margin-top:1rem;font-size:clamp(.78rem,1.3vw,1.05rem)">
                On Quai, we escrow funds for $0.001, release instantly, and mint a tamper-proof work agreement NFT as proof of every completed deal. This is only possible on Quai. No other chain has the throughput and fee structure to make micropayment-based gig work viable.
              </div>
              <div class="tl ai" style="margin-top:1.1rem;">
                <div class="ti"><div class="ti-tag">Key Insight 01</div><h4>Zero Platform Fees for Freelancers</h4><p>QuaiWork takes $0 from freelancer earnings. The only cost is the Quai Network transaction fee: under $0.001. Every cent earned goes directly to the worker.</p></div>
                <div class="ti"><div class="ti-tag">Key Insight 02</div><h4>Funds Protected by Math, Not Trust</h4><p>Instead of trusting a company not to freeze your account, the rules are encoded in a smart contract that no company or government can override or modify.</p></div>
                <div class="ti"><div class="ti-tag">Key Insight 03</div><h4>Verifiable Reputation That Lives Forever</h4><p>Every NFT is proof of a real job completed, paid by a real client, recorded permanently. Cannot be faked or deleted. Mathematically verified by thousands of computers simultaneously.</p></div>
              </div>
            </div>
            <div class="ai">
              <span class="tlabel">What a freelancer keeps from a $1,000 job</span>
              <div class="pie-wrap" style="margin-top:.7rem;">
                <svg viewBox="0 0 160 160" width="155" height="155" style="flex-shrink:0;filter:drop-shadow(0 3px 16px rgba(58,123,213,.15))">
                  <circle cx="80" cy="80" r="54" fill="none" stroke="var(--warm)" stroke-width="20"/>
                  <circle cx="80" cy="80" r="54" fill="none" stroke="var(--rust)" stroke-width="20" stroke-dasharray="67.9 271.7" stroke-dashoffset="-84.8"/>
                  <circle cx="80" cy="80" r="54" fill="none" stroke="var(--blue)" stroke-width="20" stroke-dasharray="271.7 67.9" stroke-dashoffset="-16.96"/>
                  <text x="80" y="74" text-anchor="middle" font-family="Orbitron" font-size="14" font-weight="900" fill="var(--blue)">$999</text>
                  <text x="80" y="88" text-anchor="middle" font-family="DM Mono" font-size="5.5" fill="var(--muted)" letter-spacing="1">KEPT</text>
                </svg>
                <div class="pie-legend" style="gap:.6rem;">
                  <div class="leg"><div class="leg-dot" style="background:var(--blue)"></div><span><strong style="color:var(--blue)">$999.999</strong> kept on QuaiWork</span></div>
                  <div class="leg"><div class="leg-dot" style="background:var(--muted);width:5px;height:5px"></div><span style="color:var(--muted)">$0.001 network fee only</span></div>
                  <div class="leg" style="margin-top:.35rem;padding-top:.55rem;border-top:1px solid var(--line)"><div class="leg-dot" style="background:var(--rust)"></div><span><strong style="color:var(--rust)">$200 taken</strong> by traditional platforms (20%)</span></div>
                  <div class="leg"><div class="leg-dot" style="background:var(--blue);opacity:.3"></div><span style="color:var(--muted)">$800 kept by freelancer</span></div>
                </div>
              </div>
              <div style="margin-top:1.2rem;">
                <span class="tlabel">Settlement time comparison</span>
                <div class="bar-chart" id="bc3">
                  <div class="bar-row"><span class="bar-label">Platform A</span><div class="bar-track"><div class="bar-fill" style="background:var(--rust);opacity:.8" data-width="100%"><span class="bar-val" style="color:#fff">5 to 14 days</span></div></div></div>
                  <div class="bar-row"><span class="bar-label">Platform B</span><div class="bar-track"><div class="bar-fill" style="background:var(--gold);opacity:.75" data-width="78%"><span class="bar-val" style="color:#fff">7 days</span></div></div></div>
                  <div class="bar-row"><span class="bar-label">ETH dApp</span><div class="bar-track"><div class="bar-fill" style="background:var(--muted)" data-width="12%"><span class="bar-val" style="color:#fff">~1 day</span></div></div></div>
                  <div class="bar-row"><span class="bar-label">QuaiWork</span><div class="bar-track"><div class="bar-fill" style="background:var(--blue)" data-width="0.5%"><span class="bar-val" style="color:var(--ink);font-size:.38rem">Instant</span></div></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 05 WHY QUAI -->
      <div class="panel" data-p="4">
        <div class="pi">
          <div class="eye ai">05 WHY QUAI NETWORK <span class="num">/ tech_differentiation</span></div>
          <div class="al2 ai"></div>
          <h2 class="ai">Only Possible<br>on <span class="hl">Quai</span></h2>
          <div class="two-c">
            <div>
              <p class="body ai">Every feature maps directly to Quai's unique technical capabilities. This is architecturally impossible on any other chain. High gas fees on other networks make small-gig escrow economically broken. A $20 job would cost $10 to $50 just in gas fees on Ethereum. Quai's sub-penny fees are the only reason this product is viable.</p>
              <table class="ftbl ai">
                <thead><tr><th>QuaiWork Feature</th><th>Why Only Quai</th><th>Quai Tech</th></tr></thead>
                <tbody>
                  <tr><td>Sub-penny escrow</td><td style="color:var(--ink2);font-size:.62rem">Gas on other chains makes small-gig escrow economically broken. Even a $3 task is viable on Quai.</td><td>50k TPS, PoW fees</td></tr>
                  <tr><td>Per-deal Work NFT</td><td style="color:var(--ink2);font-size:.62rem">Minting ERC-721 elsewhere costs $15 to $80. Quai minting is fractions of a cent, practical for every deal.</td><td>ERC-721 Cyprus-1</td></tr>
                  <tr><td>Real-time job feed</td><td style="color:var(--ink2);font-size:.62rem">50,000 TPS eliminates congestion. Live UX that rivals any Web2 platform you have used.</td><td>High-throughput subnet</td></tr>
                  <tr><td>Qi energy pricing</td><td style="color:var(--ink2);font-size:.62rem">Only Quai has a native energy-dollar. Showing payments in kWh is a narrative no other chain can replicate.</td><td>$Qi energy dollar</td></tr>
                  <tr><td>Native wallet UX</td><td style="color:var(--ink2);font-size:.62rem">window.pelagus gives first-class Quai wallet integration. No workarounds, no bridges, native experience.</td><td>Pelagus wallet API</td></tr>
                </tbody>
              </table>
            </div>
            <div class="ai">
              <span class="tlabel">Transactions per second</span>
              <div class="bar-chart" id="bc4">
                <div class="bar-row"><span class="bar-label">Bitcoin</span><div class="bar-track"><div class="bar-fill" style="background:var(--gold);opacity:.5" data-width="0.5%"><span class="bar-val" style="color:var(--ink)">7</span></div></div></div>
                <div class="bar-row"><span class="bar-label">Ethereum</span><div class="bar-track"><div class="bar-fill" style="background:var(--muted)" data-width="1%"><span class="bar-val" style="color:var(--ink)">15-30</span></div></div></div>
                <div class="bar-row"><span class="bar-label">Solana</span><div class="bar-track"><div class="bar-fill" style="background:var(--teal);opacity:.6" data-width="90%"><span class="bar-val" style="color:#fff">65,000</span></div></div></div>
                <div class="bar-row"><span class="bar-label">Quai</span><div class="bar-track"><div class="bar-fill" style="background:var(--blue)" data-width="100%"><span class="bar-val" style="color:#fff">50,000+</span></div></div></div>
              </div>
              <span class="tlabel" style="margin-top:1.4rem;display:block">Transaction cost (USD)</span>
              <div class="bar-chart" id="bc5">
                <div class="bar-row"><span class="bar-label">Ethereum</span><div class="bar-track"><div class="bar-fill" style="background:var(--rust);opacity:.8" data-width="100%"><span class="bar-val" style="color:#fff">$5 to $50</span></div></div></div>
                <div class="bar-row"><span class="bar-label">Polygon</span><div class="bar-track"><div class="bar-fill" style="background:var(--gold);opacity:.7" data-width="3%"><span class="bar-val" style="color:#fff">$0.03</span></div></div></div>
                <div class="bar-row"><span class="bar-label">Solana</span><div class="bar-track"><div class="bar-fill" style="background:var(--teal);opacity:.6" data-width="1.5%"><span class="bar-val" style="color:#fff">$0.00025</span></div></div></div>
                <div class="bar-row"><span class="bar-label">Quai</span><div class="bar-track"><div class="bar-fill" style="background:var(--blue)" data-width="0.08%"><span class="bar-val" style="color:var(--ink);font-size:.36rem">$0.001</span></div></div></div>
              </div>
              <div class="info-box" style="margin-top:1.2rem;">
                <span class="info-box-title">Quai Security Model</span>
                <span style="font-size:.66rem;color:var(--ink2);line-height:1.7;display:block">Proof-of-Work, same as Bitcoin. No single entity controls it. You cannot bribe validators. Your escrow funds are protected by math and energy, not by trusting a company.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 06 COMPETITION -->
      <div class="panel" data-p="5">
        <div class="pi">
          <div class="eye ai">06 COMPETITION <span class="num">/ competitive_matrix</span></div>
          <div class="al2 ai"></div>
          <h2 class="ai">Vs the <span class="ht">Field</span></h2>
          <div class="two-c">
            <div>
              <table class="tbl ai">
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th style="color:var(--muted)">Web2 Platforms</th>
                    <th style="color:var(--muted)">ETH dApps</th>
                    <th style="color:var(--blue)">QuaiWork</th>
                  </tr>
                </thead>
                <tbody>
                  <tr><td>Platform Fee</td><td><span class="no">Up to 20%</span></td><td><span class="meh">0% + gas</span></td><td><span class="yes">$0.00</span></td></tr>
                  <tr><td>Escrow Cost</td><td><span class="no">Opaque, captive</span></td><td><span class="no">$8 to $80 gas</span></td><td><span class="yes">$0.001</span></td></tr>
                  <tr><td>Payment Speed</td><td><span class="no">5 to 14 day hold</span></td><td><span class="meh">~1 day</span></td><td><span class="yes">Instant</span></td></tr>
                  <tr><td>Work Agreement NFT</td><td><span class="no">None</span></td><td><span class="no">Too expensive</span></td><td><span class="yes">ERC-721</span></td></tr>
                  <tr><td>Micro-gig Support</td><td><span class="no">Minimums apply</span></td><td><span class="no">Gas prohibitive</span></td><td><span class="yes">Any amount</span></td></tr>
                  <tr><td>Native Wallet</td><td><span class="no">Fiat only</span></td><td><span class="meh">MetaMask</span></td><td><span class="yes">Pelagus</span></td></tr>
                  <tr><td>Qi Energy Pricing</td><td><span class="no">None</span></td><td><span class="no">None</span></td><td><span class="yes">kWh display</span></td></tr>
                  <tr><td>On-chain Reputation</td><td><span class="no">Deletable profile</span></td><td><span class="meh">Partial</span></td><td><span class="yes">Permanent NFT</span></td></tr>
                  <tr><td>PoW Security</td><td><span class="no">None</span></td><td><span class="no">PoS only</span></td><td><span class="yes">Bitcoin-grade</span></td></tr>
                </tbody>
              </table>
            </div>
            <div class="ai">
              <span class="tlabel">Platform score by category (higher is better)</span>
              <div class="comp-bars" id="compbars">
                <div class="comp-cat">
                  <div class="comp-cat-label">Fee Efficiency</div>
                  <div class="comp-tracks">
                    <div class="comp-track"><span class="comp-name">Web2</span><div class="comp-bar" style="background:var(--rust);opacity:.7" data-w="12%"></div><span style="font-family:'DM Mono',monospace;font-size:.42rem;color:var(--muted);margin-left:6px">Low</span></div>
                    <div class="comp-track"><span class="comp-name">ETH dApp</span><div class="comp-bar" style="background:var(--muted)" data-w="40%"></div></div>
                    <div class="comp-track"><span class="comp-name">QuaiWork</span><div class="comp-bar" style="background:var(--blue)" data-w="100%"></div><span style="font-family:'DM Mono',monospace;font-size:.42rem;color:var(--blue);margin-left:6px">$0.001</span></div>
                  </div>
                </div>
                <div class="comp-cat">
                  <div class="comp-cat-label">Settlement Speed</div>
                  <div class="comp-tracks">
                    <div class="comp-track"><span class="comp-name">Web2</span><div class="comp-bar" style="background:var(--rust);opacity:.7" data-w="8%"></div></div>
                    <div class="comp-track"><span class="comp-name">ETH dApp</span><div class="comp-bar" style="background:var(--muted)" data-w="55%"></div></div>
                    <div class="comp-track"><span class="comp-name">QuaiWork</span><div class="comp-bar" style="background:var(--blue)" data-w="100%"></div><span style="font-family:'DM Mono',monospace;font-size:.42rem;color:var(--blue);margin-left:6px">Instant</span></div>
                  </div>
                </div>
                <div class="comp-cat">
                  <div class="comp-cat-label">Security Model</div>
                  <div class="comp-tracks">
                    <div class="comp-track"><span class="comp-name">Web2</span><div class="comp-bar" style="background:var(--gold);opacity:.5" data-w="30%"></div></div>
                    <div class="comp-track"><span class="comp-name">ETH dApp</span><div class="comp-bar" style="background:var(--muted)" data-w="65%"></div></div>
                    <div class="comp-track"><span class="comp-name">QuaiWork</span><div class="comp-bar" style="background:var(--blue)" data-w="100%"></div><span style="font-family:'DM Mono',monospace;font-size:.42rem;color:var(--blue);margin-left:6px">PoW + Smart Contract</span></div>
                  </div>
                </div>
                <div class="comp-cat">
                  <div class="comp-cat-label">Reputation Permanence</div>
                  <div class="comp-tracks">
                    <div class="comp-track"><span class="comp-name">Web2</span><div class="comp-bar" style="background:var(--gold);opacity:.5" data-w="35%"></div></div>
                    <div class="comp-track"><span class="comp-name">ETH dApp</span><div class="comp-bar" style="background:var(--muted)" data-w="60%"></div></div>
                    <div class="comp-track"><span class="comp-name">QuaiWork</span><div class="comp-bar" style="background:var(--blue)" data-w="100%"></div><span style="font-family:'DM Mono',monospace;font-size:.42rem;color:var(--blue);margin-left:6px">Permanent NFT</span></div>
                  </div>
                </div>
              </div>
              <div class="info-box" style="margin-top:1.2rem;border-left:3px solid var(--gold)">
                <span class="info-box-title" style="color:var(--gold)">Traditional escrow services</span>
                <span style="font-size:.64rem;color:var(--ink2);line-height:1.7;display:block">Banks charge 1 to 3%, require identity verification, can freeze accounts, only work in certain countries, and take days to settle. QuaiWork is global, permissionless, costs a fraction of a cent, settles in seconds, and cannot be frozen by any company or government.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 07 FLOW -->
      <div class="panel" data-p="6">
        <div class="pi">
          <div class="eye ai">07 HOW IT WORKS <span class="num">/ product_flow</span></div>
          <div class="al2 ai"></div>
          <h2 class="ai">The<br><span class="hl">Flow</span></h2>
          <div class="flow ai">
            <div class="fs"><div class="fs-num">01</div><h4>Client Posts a Job</h4><p>Sets budget in QUAI with Qi equivalent shown. Funds lock directly into a smart contract on submit. The money sits in a digital lockbox nobody owns. Visible to everyone on the blockchain.</p></div>
            <div class="fs"><div class="fs-num">02</div><h4>Freelancer Submits Proposal</h4><p>Browses live job feed from the contract. Submits cover letter and rate. Pelagus wallet connects via window.pelagus. One click, native Quai experience, no bridges needed.</p></div>
            <div class="fs"><div class="fs-num">03</div><h4>Client Accepts and NFT Mints</h4><p>One click triggers two things simultaneously: smart contract records the freelancer, and a Work Agreement NFT is minted to both parties. Permanent proof created instantly.</p></div>
            <div class="fs"><div class="fs-num">04</div><h4>Work Done, Payment Released</h4><p>Client clicks Release Payment. Smart contract sends QUAI directly to freelancer wallet. Instant. No hold. No fee taken. NFT status updates to Completed on-chain.</p></div>
          </div>
          <div class="two-c ai" style="margin-top:1.4rem;">
            <div>
              <span class="tlabel" style="color:var(--teal)">For Clients</span>
              <div style="display:flex;flex-direction:column;gap:.42rem;margin-top:.55rem;">
                <div class="pill b">Post job with locked escrow</div>
                <div class="pill b">Zero counterparty risk</div>
                <div class="pill b">Tamper-proof NFT receipt</div>
                <div class="pill b">Automatic refund if no hire</div>
              </div>
            </div>
            <div>
              <span class="tlabel" style="color:var(--blue)">For Freelancers</span>
              <div style="display:flex;flex-direction:column;gap:.42rem;margin-top:.55rem;">
                <div class="pill b">Zero percent taken from earnings</div>
                <div class="pill b">Instant payment on approval</div>
                <div class="pill b">NFT portfolio builds permanently</div>
                <div class="pill b">No account deletion possible</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 08 TECH -->
      <div class="panel" data-p="7">
        <div class="pi">
          <div class="eye ai">08 TECH STACK <span class="num">/ all_quai_native</span></div>
          <div class="al2 ai"></div>
          <div class="two-c">
            <div>
              <h2 class="ai">Full-Stack<br><span class="ht">Quai-Native</span></h2>
              <p class="body ai">Two Solidity smart contracts deployed on Quai Network Cyprus-1 testnet. Two Next.js web apps in one monorepo. Pelagus wallet integration. Real-time blockchain event listeners. Everything Quai-native with no bridges or workarounds required.</p>
              <div class="three-c ai">
                <div class="card"><h3>JobEscrow.sol</h3><p>Solidity on Hardhat. Per-job escrow contracts. Lock on post, release on approval, dispute freeze, auto-refund on deadline.</p></div>
                <div class="card"><h3>WorkAgreementNFT.sol</h3><p>ERC-721 on Cyprus-1. Minted at acceptance. Open to Active to Completed. Permanent on-chain history.</p></div>
                <div class="card"><h3>Next.js + quais.js</h3><p>quais.Contract for all calls. Pelagus connect. Quaiscan API for live feed. Two portals, one codebase.</p></div>
                <div class="card"><h3>Pelagus Native</h3><p>window.pelagus integration. Request accounts, sign transactions, monitor events. All Quai-native.</p></div>
                <div class="card"><h3>Event Listeners</h3><p>ProposalAccepted event triggers real-time hired notification. No polling. Pure blockchain event streaming.</p></div>
                <div class="card"><h3>Qi Energy Display</h3><p>Real-time QUAI, Qi, and kWh panel. 1 Qi equals 1 kWh of real electricity. Energy-dollar narrative visible everywhere.</p></div>
              </div>
            </div>
            <div class="ai">
              <div class="codebox">
                <div class="cb">
                  <span class="cd">// monorepo structure</span><br>
                  <span class="cb2">quaiwork/</span><br>
                  <span class="cd">&nbsp; contracts/</span><br>
                  <span class="cw">&nbsp;&nbsp; JobEscrow.sol</span><br>
                  <span class="cw">&nbsp;&nbsp; WorkAgreementNFT.sol</span><br>
                  <span class="cd">&nbsp; src/app/</span><br>
                  <span class="cg">&nbsp;&nbsp; client/</span> <span class="cd">// hiring portal</span><br>
                  <span class="cg">&nbsp;&nbsp; freelancer/</span> <span class="cd">// work portal</span><br>
                  <span class="cd">&nbsp; hooks/</span><br>
                  <span class="cw">&nbsp;&nbsp; useWallet.ts</span><br>
                  <span class="cw">&nbsp;&nbsp; useContracts.ts</span><br><br>
                  <span class="cd">// deploy to Cyprus-1</span><br>
                  <span class="cw">npx hardhat run</span> <span class="ca">deploy.js</span><br><br>
                  <span class="cg">JobEscrow:</span> <span class="cb2">0x3f7a...8c2d</span><br>
                  <span class="cg">WorkAgreementNFT:</span> <span class="cb2">0x9abc...ef12</span><br><br>
                  <span class="cd">total deploy cost:</span> <span class="cg">$0.0042</span><br>
                  <span class="ca">equivalent on Ethereum: $340+</span><br><br>
                  $ <span class="blink"></span>
                </div>
              </div>
              <div class="info-box" style="margin-top:.9rem;">
                <span class="info-box-title">Key References</span>
                <div style="display:flex;flex-direction:column;gap:.35rem;margin-top:.4rem;">
                  <span style="font-size:.62rem;color:var(--ink2);font-family:'DM Mono',monospace">docs.qu.ai/build/introduction</span>
                  <span style="font-size:.62rem;color:var(--ink2);font-family:'DM Mono',monospace">orchard.quaiscan.io</span>
                  <span style="font-size:.62rem;color:var(--ink2);font-family:'DM Mono',monospace">pelaguswallet.io</span>
                  <span style="font-size:.62rem;color:var(--ink2);font-family:'DM Mono',monospace">datahaven.xyz</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 09 REVENUE -->
      <div class="panel" data-p="8">
        <div class="pi">
          <div class="eye ai">09 BUSINESS MODEL <span class="num">/ revenue_mechanics</span></div>
          <div class="al2 ai"></div>
          <h2 class="ai">Revenue<br><span class="hl">Model</span></h2>
          <div class="two-c">
            <div>
              <div class="three-c ai">
                <div class="card"><h3>0.5% Protocol Fee</h3><p>Micro-fee on every escrow release. At Quai throughput, 0.5% on thousands of daily micro-gigs scales to sustainable revenue without burdening workers.</p></div>
                <div class="card"><h3>Premium NFT Tiers</h3><p>Verified badges, boosted listings, portfolio NFT collections. On-chain premium features with recurring protocol revenue. Pay once, own forever.</p></div>
                <div class="card"><h3>Ecosystem Grants</h3><p>First-mover on Quai grants. Building infrastructure that benefits the entire Quai economy. Aligned with network growth incentives.</p></div>
              </div>
              <div class="fee-grid ai">
                <div class="fee-box" style="border-top:3px solid var(--rust)"><div class="fee-n" style="color:var(--rust)">$100</div><div class="fee-l">Traditional platform on a $500 job (20%)</div></div>
                <div class="fee-box" style="border-top:3px solid var(--muted)"><div class="fee-n" style="color:var(--muted)">$8</div><div class="fee-l">Ethereum gas cost on same job</div></div>
                <div class="fee-box" style="border-top:3px solid var(--blue)"><div class="fee-n" style="color:var(--blue)">$0.001</div><div class="fee-l">QuaiWork total cost, same $500 job</div></div>
              </div>
            </div>
            <div class="ai">
              <span class="tlabel">GMV target projection (USD)</span>
              <div class="bar-chart" id="bc6">
                <div class="bar-row"><span class="bar-label">Year 1</span><div class="bar-track"><div class="bar-fill" style="background:var(--blue);opacity:.55" data-width="12%"><span class="bar-val" style="color:var(--ink)">$1.2M</span></div></div></div>
                <div class="bar-row"><span class="bar-label">Year 2</span><div class="bar-track"><div class="bar-fill" style="background:var(--blue);opacity:.75" data-width="50%"><span class="bar-val" style="color:#fff">$5M</span></div></div></div>
                <div class="bar-row"><span class="bar-label">Year 3</span><div class="bar-track"><div class="bar-fill" style="background:var(--blue)" data-width="100%"><span class="bar-val" style="color:#fff">$10M+</span></div></div></div>
              </div>
              <div class="info-box" style="margin-top:1.3rem;">
                <span class="info-box-title">Protocol revenue at $1M GMV</span>
                <div style="font-family:'Cormorant Garamond',serif;font-size:1.8rem;font-weight:700;color:var(--blue);margin:.2rem 0">$5,000</div>
                <span style="font-size:.65rem;color:var(--ink2);line-height:1.7;display:block">Scales automatically with Quai Network adoption. The more the ecosystem grows, the more transactions flow through QuaiWork. Zero marginal cost to scale.</span>
              </div>
              <div style="margin-top:.9rem;display:grid;grid-template-columns:1fr 1fr;gap:1px;background:var(--line);">
                <div style="background:var(--cream);padding:1.1rem;text-align:center;"><div style="font-family:'Cormorant Garamond',serif;font-size:1.9rem;font-weight:700;color:var(--blue)">8,000x</div><div style="font-family:'DM Mono',monospace;font-size:.41rem;letter-spacing:2px;text-transform:uppercase;color:var(--muted);margin-top:.2rem">Cheaper than ETH escrow</div></div>
                <div style="background:var(--cream);padding:1.1rem;text-align:center;"><div style="font-family:'Cormorant Garamond',serif;font-size:1.9rem;font-weight:700;color:var(--teal)">2</div><div style="font-family:'DM Mono',monospace;font-size:.41rem;letter-spacing:2px;text-transform:uppercase;color:var(--muted);margin-top:.2rem">Smart contracts live</div></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- 10 ROADMAP -->
      <div class="panel" data-p="9">
        <div class="pi">
          <div class="eye ai">10 ROADMAP <span class="num">/ phased_growth</span></div>
          <div class="al2 ai"></div>
          <h2 class="ai">Growth<br><span class="ht">Roadmap</span></h2>
          <div class="rm ai">
            <div class="rc now"><div class="rc-ph">Now — Hackathon</div><div class="rc-t">MVP</div><ul><li style="color:var(--teal)">JobEscrow.sol deployed</li><li style="color:var(--teal)">WorkAgreementNFT.sol deployed</li><li style="color:var(--teal)">Pelagus wallet connected</li><li style="color:var(--teal)">Job post and accept working</li><li style="color:var(--teal)">NFT mint on acceptance</li><li style="color:var(--teal)">Instant payment release</li></ul></div>
            <div class="rc"><div class="rc-ph">Q2 2025</div><div class="rc-t">Beta</div><ul><li>Dispute resolution module</li><li>Portfolio NFT profiles</li><li>Qi pricing oracle live</li><li>100 beta users target</li><li>Mobile-responsive UI</li></ul></div>
            <div class="rc"><div class="rc-ph">Q3 2025</div><div class="rc-t">Launch</div><ul><li>Reputation system on-chain</li><li>DAO governance module</li><li>$1M GMV target</li><li>Quai mainnet deployment</li><li>DataHaven integration</li></ul></div>
            <div class="rc"><div class="rc-ph">Q4 2025</div><div class="rc-t">Scale</div><ul><li>B2B enterprise contracts</li><li>Cross-chain bridge</li><li>Native governance token</li><li>$10M GMV target</li><li>Global expansion</li></ul></div>
          </div>
          <div class="stat-row ai" style="margin-top:1.3rem;">
            <div class="stat"><div class="stat-n" style="color:var(--blue)">2</div><div class="stat-l">Smart contracts live on Cyprus-1</div></div>
            <div class="stat"><div class="stat-n">8,000x</div><div class="stat-l">Cheaper than Ethereum escrow</div></div>
            <div class="stat"><div class="stat-n" style="color:var(--gold)">$500B</div><div class="stat-l">Market to decentralize</div></div>
          </div>
        </div>
      </div>

      <!-- 11 CLOSE -->
      <div class="panel" data-p="10">
        <div class="pi" style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:1.6rem;">
          <div class="eye ai" style="justify-content:center">11 THE PITCH <span class="num">/ closing_statement</span></div>
          <div class="al2 ai" style="max-width:260px;"></div>
          <h2 class="ai" style="font-size:clamp(2rem,5vw,5rem)">The Only Pitch<br>that <span class="hl">Matters</span></h2>
          <div class="bq ai">
            QuaiWork is a decentralized freelance marketplace built on Quai Network. Instead of a centralized platform taking 20% and holding your money for two weeks, a smart contract on Quai holds it for $0.001 and releases it the instant work is approved. Every deal mints a Work Agreement NFT to both parties, a permanent tamper-proof record that lives on the blockchain forever and becomes the freelancer's on-chain reputation. We built this on Quai specifically because it is the only blockchain where sub-penny fees make small gig payments economically viable.
          </div>
          <div class="codebox ai" style="max-width:490px;text-align:left;">
            <div class="cb">
              <span class="cd">// why quaiwork wins now</span><br>
              <span class="cw">quai_mainnet</span> <span class="cd">&gt;</span> <span class="cg">LIVE</span><br>
              <span class="cw">50k_tps</span> <span class="cd">&gt;</span> <span class="cg">CONFIRMED</span><br>
              <span class="cw">sub_penny_fees</span> <span class="cd">&gt;</span> <span class="cg">PERMANENT</span><br>
              <span class="cw">micropayment_gigs</span> <span class="cd">&gt;</span> <span class="cg">VIABLE NOW</span><br>
              <span class="cw">blockchain_competitors</span> <span class="cd">&gt;</span> <span class="ca">ZERO</span><br>
              <span class="cw">first_mover_window</span> <span class="cd">&gt;</span> <span class="ca">OPEN</span><br><br>
              $ build_quaiwork --deploy --now <span class="blink"></span>
            </div>
          </div>
          <div style="display:flex;gap:.8rem;flex-wrap:wrap;justify-content:center;" class="ai">
            <div class="pill b">docs.qu.ai</div>
            <div class="pill b">orchard.quaiscan.io</div>
            <div class="pill b">pelaguswallet.io</div>
            <div class="pill b">datahaven.xyz</div>
            <div class="pill b">discord.gg/quai</div>
          </div>
        </div>
      </div>

    </div></div>
  </div>
</div>

<script>
// THREE.JS — light tunnel with beige/blue tones
const cv = document.getElementById('cv');
const rdr = new THREE.WebGLRenderer({canvas:cv, alpha:true, antialias:true});
rdr.setPixelRatio(Math.min(devicePixelRatio, 2));
rdr.setSize(innerWidth, innerHeight);
rdr.setClearColor(0x000000, 0);

const sc3 = new THREE.Scene();
const cam = new THREE.PerspectiveCamera(60, innerWidth/innerHeight, .1, 2000);
cam.position.set(0, 0, 40);

// Tunnel rings — light blue/teal on cream
const rings = [];
const RC = 65, RS = 18;
for(let i=0;i<RC;i++){
  const z = -i*RS;
  const r = 9 + Math.sin(i*.45)*2.5;
  const g = new THREE.TorusGeometry(r, .035+Math.random()*.02, 4, 80);
  const colors = [0x3a7bd5, 0x2a9d8f, 0xc9973a, 0x8ab8e8];
  const col = colors[i%4];
  const m = new THREE.LineBasicMaterial({ color: col, transparent:true, opacity:.12 });
  const ring = new THREE.Mesh(g, m);
  ring.position.z = z;
  ring.rotation.x = Math.random()*.2;
  ring.rotation.y = Math.random()*.2;
  sc3.add(ring); rings.push(ring);
}

// Grid floor — warm beige lines
const grid = new THREE.GridHelper(600, 50, 0x3a7bd5, 0xefe9df);
grid.material.opacity = .06; grid.material.transparent = true;
grid.position.y = -14; sc3.add(grid);

// Particles — soft blue
const PN = 800, pa = new Float32Array(PN*3);
for(let i=0;i<PN;i++){ pa[i*3]=(Math.random()-.5)*55; pa[i*3+1]=(Math.random()-.5)*38; pa[i*3+2]=Math.random()*-RC*RS; }
const pG = new THREE.BufferGeometry(); pG.setAttribute('position', new THREE.BufferAttribute(pa,3));
const pM = new THREE.PointsMaterial({color:0x3a7bd5, size:.14, transparent:true, opacity:.3});
sc3.add(new THREE.Points(pG, pM));

// Icosahedron — light stroke
const iG = new THREE.IcosahedronGeometry(7,1);
const iE = new THREE.EdgesGeometry(iG);
const iMat = new THREE.LineBasicMaterial({color:0x3a7bd5, transparent:true, opacity:.09});
const ico = new THREE.LineSegments(iE, iMat);
sc3.add(ico);

// Floating data cubes
const cubes = [];
for(let i=0;i<22;i++){
  const s=.2+Math.random()*.45;
  const cu = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(s,s,s)),
    new THREE.LineBasicMaterial({color:Math.random()>.5?0x3a7bd5:0x2a9d8f, transparent:true, opacity:.18})
  );
  cu.position.set((Math.random()-.5)*28,(Math.random()-.5)*18,-i*RS*.9-RS);
  sc3.add(cu); cubes.push(cu);
}

let mx=0, my=0, scrollP=0;
document.addEventListener('mousemove', e=>{mx=(e.clientX/innerWidth-.5)*2; my=(e.clientY/innerHeight-.5)*2;});

let t=0;
(function loop(){
  requestAnimationFrame(loop); t+=.003;
  const depth = scrollP*RC*RS*.8;
  cam.position.z += (40-depth-cam.position.z)*.05;
  cam.position.x += (mx*3-cam.position.x)*.02;
  cam.position.y += (-my*2-cam.position.y)*.02;
  cam.lookAt(cam.position.x*.3, cam.position.y*.3, cam.position.z-80);
  ico.rotation.y+=.004; ico.rotation.x+=.002;
  ico.position.z=cam.position.z-34;
  iMat.opacity=.06+Math.sin(t)*.025;
  rings.forEach((r,i)=>{
    r.rotation.z+=.002+i*.00004;
    const dist=Math.abs(r.position.z-cam.position.z);
    r.material.opacity=Math.max(.015,.14-dist*.0035);
  });
  cubes.forEach((c,i)=>{c.rotation.x+=.007+i*.001; c.rotation.y+=.005;});
  grid.position.z=cam.position.z-160;
  rdr.render(sc3, cam);
})();

window.addEventListener('resize',()=>{cam.aspect=innerWidth/innerHeight; cam.updateProjectionMatrix(); rdr.setSize(innerWidth,innerHeight);});

// CURSOR
const cur=document.getElementById('cur'), cur2=document.getElementById('cur2');
let cx=0,cy=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{cx=e.clientX;cy=e.clientY;});
(function ca(){ requestAnimationFrame(ca); rx+=(cx-rx)*.12; ry+=(cy-ry)*.12; cur.style.left=cx+'px'; cur.style.top=cy+'px'; cur2.style.left=rx+'px'; cur2.style.top=ry+'px'; })();

// BOOT
const cTxt='struct group_info init_groups={.usage=ATOMIC_INIT(2)};struct group_info*groups_alloc(int gidsetsize){struct group_info*group_info;int nblocks;int i;nblocks=(gidsetsize+NGROUPS_PER_BLOCK-1)/NGROUPS_PER_BLOCK;nblocks=nblocks?:1;group_info=kmalloc(sizeof(*group_info)+nblocks*sizeof(gid_t*),GFP_USER);if(!group_info)return NULL;group_info->ngroups=gidsetsize;group_info->nblocks=nblocks;atomic_set(&group_info->usage,1);'.repeat(14);
document.getElementById('bcode').textContent=cTxt;

const blines=document.querySelectorAll('.bl'), bbar=document.getElementById('bbar'), bpct=document.getElementById('bpct');
const bwm=document.getElementById('bwm');
bwm.style.cssText='opacity:0;transform:translateX(-50%) translateY(16px)';
setTimeout(()=>{bwm.style.cssText='opacity:1;transform:translateX(-50%) translateY(0);transition:opacity .8s ease,transform .8s ease';},200);
bpct.style.opacity='1';

let pct=0;
const bI=setInterval(()=>{pct=Math.min(pct+Math.random()*13+4,100); bbar.style.width=pct+'%'; bpct.textContent=Math.floor(pct)+'%';},120);
blines.forEach((l,i)=>setTimeout(()=>l.classList.add('in'),200+i*100));

setTimeout(()=>{
  clearInterval(bI); bbar.style.width='100%'; bpct.textContent='100%';
  setTimeout(()=>{
    const boot=document.getElementById('boot');
    boot.style.cssText='opacity:0;transition:opacity .8s ease';
    setTimeout(()=>{
      boot.style.display='none';
      launchHero();
      document.getElementById('cv').classList.add('show');
      document.getElementById('scan').classList.add('on');
      document.querySelectorAll('.brk').forEach(b=>b.classList.add('on'));
      document.getElementById('dhud').classList.add('on');
    },820);
  },420);
},1900);

function launchHero(){
  document.getElementById('nav').style.cssText='opacity:1;transition:opacity .7s ease';
  setTimeout(()=>document.getElementById('snav').style.opacity='1',500);
  setTimeout(()=>document.getElementById('ticker').style.opacity='1',300);
  setTimeout(()=>document.getElementById('sc').style.opacity='1',600);
  ['htag','hdesc','hcue','harr'].forEach((id,i)=>{
    const el=document.getElementById(id);
    el.style.cssText='opacity:0;transform:translateY(10px)';
    setTimeout(()=>{el.style.cssText='opacity:1;transform:translateY(0);transition:opacity .75s ease,transform .75s ease';},120+i*190);
  });
  const ht=document.getElementById('htitle');
  ht.style.cssText='opacity:0;transform:translateY(55px) scale(.94)';
  setTimeout(()=>{ht.style.cssText='opacity:1;transform:translateY(0) scale(1);transition:opacity 1.1s cubic-bezier(.16,1,.3,1),transform 1.1s cubic-bezier(.16,1,.3,1)';},280);
}

// SCROLL ENGINE
const panels=document.querySelectorAll('.panel'), NP=panels.length;
const sNavEl=document.getElementById('snav'), scNum=document.getElementById('scn'), scLbl=document.getElementById('scl'), prog=document.getElementById('prog'), wrap3d=document.getElementById('p3w');

const NAMES=['The Problem','Solution','Market Size','Unique Value','Why Quai','Competition','Product Flow','Tech Stack','Business Model','Roadmap','The Pitch'];
const NUMS=['01','02','03','04','05','06','07','08','09','10','11'];

panels.forEach((_,i)=>{
  const d=document.createElement('div'); d.className='snd';
  d.innerHTML=`<span class="snd-lbl">${NAMES[i]}</span><div class="snd-dot"></div>`;
  d.onclick=()=>{const dH=document.getElementById('sdrv').offsetHeight-innerHeight; window.scrollTo({top:((i/NP)*.85+.11)*dH,behavior:'smooth'});};
  sNavEl.appendChild(d);
});
const sdots=document.querySelectorAll('.snd');

let activeP=-1, ticking=false;
const animatedPanels=new Set();

function updateScroll(){
  ticking=false;
  const dH=document.getElementById('sdrv').offsetHeight-innerHeight;
  const raw=Math.max(0,Math.min(1,window.scrollY/dH));
  scrollP=raw;
  prog.style.width=(raw*100)+'%';
  document.getElementById('dhud').textContent=`/ Z_DEPTH: ${Math.round(raw*RC*RS)} / PANEL: ${Math.max(0,Math.min(NP-1,Math.floor((raw-.11)/.85*NP)))+1} OF ${NP}`;

  const hero=document.getElementById('hero');
  if(raw<.08){hero.style.opacity='1';hero.style.transform='scale(1)';}
  else{const tp=Math.max(0,1-(raw-.08)/.1);hero.style.opacity=tp;hero.style.transform=`scale(${.87+tp*.13})`;}

  const zone=(raw-.11)/.85, frac=zone*NP, clamp=Math.max(0,Math.min(NP-1,Math.floor(frac)));

  if(zone>=0&&zone<1){
    const midTilt=Math.sin((frac-Math.floor(frac))*Math.PI)*2.2;
    wrap3d.style.transform=`perspective(950px) rotateX(${midTilt}deg)`;

    if(clamp!==activeP){
      if(activeP>=0){panels[activeP].classList.remove('active');panels[activeP].classList.add('exit');setTimeout(()=>{if(panels[activeP]){panels[activeP].classList.remove('exit');panels[activeP].querySelectorAll('.ai').forEach(el=>{el.style.opacity='0';el.style.transform='translateY(20px)';}); }},520);}
      activeP=clamp;
      panels[activeP].classList.add('active');
      scNum.textContent=NUMS[activeP]; scLbl.textContent=NAMES[activeP].toUpperCase();
      sdots.forEach((d,i)=>d.classList.toggle('on',i===activeP));
      document.querySelectorAll('.brk').forEach(b=>{b.style.opacity='.55';setTimeout(()=>b.style.opacity='.2',260);});
      // Animate charts
      setTimeout(()=>{
        animatePanelBars(panels[activeP]);
        animateCompBars(panels[activeP]);
        if(activeP===2) animateDonut();
      },180);
    }
  } else if(zone<0||zone>=1){
    if(activeP>=0){panels[activeP].classList.remove('active');activeP=-1;sdots.forEach(d=>d.classList.remove('on'));}
    wrap3d.style.transform='perspective(950px) rotateX(0deg)';
  }
}

window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(updateScroll);ticking=true;}},{passive:true});
updateScroll();
document.addEventListener('keydown',e=>{
  if(e.key==='ArrowDown'||e.key==='ArrowRight') document.querySelectorAll('.snd')[Math.min(activeP+1,NP-1)]?.click();
  if(e.key==='ArrowUp'||e.key==='ArrowLeft') document.querySelectorAll('.snd')[Math.max(activeP-1,0)]?.click();
});

// CHART ANIMATIONS
function animatePanelBars(panel){
  panel.querySelectorAll('.bar-fill').forEach((bar,i)=>{
    const target=bar.dataset.width||'0%';
    bar.style.width='0%';
    setTimeout(()=>{bar.style.transition=`width 1.1s cubic-bezier(.16,1,.3,1) ${i*.07}s`;bar.style.width=target;},40);
  });
}

function animateCompBars(panel){
  panel.querySelectorAll('.comp-bar').forEach((bar,i)=>{
    const target=bar.dataset.w||'0%';
    bar.style.width='0%';
    setTimeout(()=>{bar.style.transition=`width 1s cubic-bezier(.16,1,.3,1) ${i*.05}s`;bar.style.width=target;},40);
  });
}

function animateDonut(){
  const C=2*Math.PI*68;
  document.getElementById('d1').style.strokeDasharray=`${C*.4} ${C*.6}`;
  document.getElementById('d2').style.strokeDasharray=`${C*.2} ${C*.8}`;
  document.getElementById('d2').style.strokeDashoffset=`${-(C*.25+C*.4)}`;
  document.getElementById('d3').style.strokeDasharray=`${C*.05} ${C*.95}`;
  document.getElementById('d3').style.strokeDashoffset=`${-(C*.25+C*.4+C*.2)}`;
}
</script>
</body>
</html>
