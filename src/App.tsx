import { useEffect } from 'react';
import * as THREE from 'three';

export default function App() {
  useEffect(() => {
    // THREE.JS — neon green tunnel
    const cv = document.getElementById('cv') as HTMLCanvasElement;
    if (!cv) return;
    
    const rdr = new THREE.WebGLRenderer({canvas:cv, alpha:true, antialias:true});
    rdr.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    rdr.setSize(window.innerWidth, window.innerHeight);
    rdr.setClearColor(0x000000, 0);

    const sc3 = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(60, window.innerWidth/window.innerHeight, .1, 2000);
    cam.position.set(0, 0, 40);

    // Tunnel rings — neon green
    const rings: THREE.Mesh[] = [];
    const RC = 65, RS = 18;
    for(let i=0;i<RC;i++){
      const z = -i*RS;
      const r = 9 + Math.sin(i*.45)*2.5;
      const g = new THREE.TorusGeometry(r, .035+Math.random()*.02, 4, 80);
      const colors = [0x39ff14, 0x00ff00, 0x32cd32, 0x00cc00];
      const col = colors[i%4];
      const m = new THREE.LineBasicMaterial({ color: col, transparent:true, opacity:.15 });
      const ring = new THREE.Mesh(g, m);
      ring.position.z = z;
      ring.rotation.x = Math.random()*.2;
      ring.rotation.y = Math.random()*.2;
      sc3.add(ring); rings.push(ring);
    }

    // Grid floor — dark matrix
    const grid = new THREE.GridHelper(600, 50, 0x39ff14, 0x111111);
    (grid.material as THREE.Material).opacity = .08; 
    (grid.material as THREE.Material).transparent = true;
    grid.position.y = -14; sc3.add(grid);

    // Particles — neon green
    const PN = 800, pa = new Float32Array(PN*3);
    for(let i=0;i<PN;i++){ pa[i*3]=(Math.random()-.5)*55; pa[i*3+1]=(Math.random()-.5)*38; pa[i*3+2]=Math.random()*-RC*RS; }
    const pG = new THREE.BufferGeometry(); pG.setAttribute('position', new THREE.BufferAttribute(pa,3));
    const pM = new THREE.PointsMaterial({color:0x39ff14, size:.18, transparent:true, opacity:.4});
    sc3.add(new THREE.Points(pG, pM));

    // Icosahedron — neon stroke
    const iG = new THREE.IcosahedronGeometry(7,1);
    const iE = new THREE.EdgesGeometry(iG);
    const iMat = new THREE.LineBasicMaterial({color:0x39ff14, transparent:true, opacity:.15});
    const ico = new THREE.LineSegments(iE, iMat);
    sc3.add(ico);

    // Floating data cubes
    const cubes: THREE.LineSegments[] = [];
    for(let i=0;i<22;i++){
      const s=.2+Math.random()*.45;
      const cu = new THREE.LineSegments(
        new THREE.EdgesGeometry(new THREE.BoxGeometry(s,s,s)),
        new THREE.LineBasicMaterial({color:Math.random()>.5?0x39ff14:0x00ff00, transparent:true, opacity:.25})
      );
      cu.position.set((Math.random()-.5)*28,(Math.random()-.5)*18,-i*RS*.9-RS);
      sc3.add(cu); cubes.push(cu);
    }

    let mx=0, my=0, scrollP=0;
    const onMouseMove = (e: MouseEvent) => {mx=(e.clientX/window.innerWidth-.5)*2; my=(e.clientY/window.innerHeight-.5)*2;};
    document.addEventListener('mousemove', onMouseMove);

    let t=0;
    let animId: number;
    function loop(){
      animId = requestAnimationFrame(loop); t+=.003;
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
        (r.material as THREE.Material).opacity=Math.max(.015,.14-dist*.0035);
      });
      cubes.forEach((c,i)=>{c.rotation.x+=.007+i*.001; c.rotation.y+=.005;});
      grid.position.z=cam.position.z-160;
      rdr.render(sc3, cam);
    }
    loop();

    const onResize = ()=>{cam.aspect=window.innerWidth/window.innerHeight; cam.updateProjectionMatrix(); rdr.setSize(window.innerWidth,window.innerHeight);};
    window.addEventListener('resize', onResize);

    // CURSOR
    const cur=document.getElementById('cur');
    let cx=0,cy=0;
    const onMouseMoveCursor = (e: MouseEvent)=>{cx=e.clientX;cy=e.clientY;};
    document.addEventListener('mousemove', onMouseMoveCursor);
    
    let cursorAnimId: number;
    function ca(){ 
      cursorAnimId = requestAnimationFrame(ca); 
      if(cur) { cur.style.left=cx+'px'; cur.style.top=cy+'px'; }
    }
    ca();

    // BOOT
    const cTxt='struct group_info init_groups={.usage=ATOMIC_INIT(2)};struct group_info*groups_alloc(int gidsetsize){struct group_info*group_info;int nblocks;int i;nblocks=(gidsetsize+NGROUPS_PER_BLOCK-1)/NGROUPS_PER_BLOCK;nblocks=nblocks?:1;group_info=kmalloc(sizeof(*group_info)+nblocks*sizeof(gid_t*),GFP_USER);if(!group_info)return NULL;group_info->ngroups=gidsetsize;group_info->nblocks=nblocks;atomic_set(&group_info->usage,1);'.repeat(14);
    const bcode = document.getElementById('bcode');
    if(bcode) bcode.textContent=cTxt;

    const blines=document.querySelectorAll('.bl'), bbar=document.getElementById('bbar'), bpct=document.getElementById('bpct');
    const bwm=document.getElementById('bwm');
    if(bwm) bwm.style.cssText='opacity:0;transform:translateX(-50%) translateY(16px)';
    setTimeout(()=>{if(bwm) bwm.style.cssText='opacity:1;transform:translateX(-50%) translateY(0);transition:opacity .8s ease,transform .8s ease';},200);
    if(bpct) bpct.style.opacity='1';

    let pct=0;
    const bI=setInterval(()=>{
      pct=Math.min(pct+Math.random()*13+4,100); 
      if(bbar) bbar.style.width=pct+'%'; 
      if(bpct) bpct.textContent=Math.floor(pct)+'%';
    },120);
    blines.forEach((l,i)=>setTimeout(()=>l.classList.add('in'),200+i*100));

    setTimeout(()=>{
      clearInterval(bI); 
      if(bbar) bbar.style.width='100%'; 
      if(bpct) bpct.textContent='100%';
      setTimeout(()=>{
        const boot=document.getElementById('boot');
        if(boot) boot.style.cssText='opacity:0;transition:opacity .8s ease';
        setTimeout(()=>{
          if(boot) boot.style.display='none';
          launchHero();
          document.getElementById('cv')?.classList.add('show');
          document.querySelectorAll('.brk').forEach(b=>b.classList.add('on'));
          document.getElementById('dhud')?.classList.add('on');
        },820);
      },420);
    },1900);

    function launchHero(){
      setTimeout(()=>{
        const snav = document.getElementById('snav');
        if(snav) snav.style.opacity='1';
      },500);
      setTimeout(()=>{
        const sc = document.getElementById('sc');
        if(sc) sc.style.opacity='1';
      },600);
      ['htag','hdesc','hcue','harr'].forEach((id,i)=>{
        const el=document.getElementById(id);
        if(el) {
          el.style.cssText='opacity:0;transform:translateY(10px)';
          setTimeout(()=>{el.style.cssText='opacity:1;transform:translateY(0);transition:opacity .75s ease,transform .75s ease';},120+i*190);
        }
      });
      const ht=document.getElementById('htitle');
      if(ht) {
        ht.style.cssText='opacity:0;transform:translateY(55px) scale(.94)';
        setTimeout(()=>{ht.style.cssText='opacity:1;transform:translateY(0) scale(1);transition:opacity 1.1s cubic-bezier(.16,1,.3,1),transform 1.1s cubic-bezier(.16,1,.3,1)';},280);
      }
    }

    // SCROLL ENGINE
    const panels=document.querySelectorAll('.panel');
    const NP=panels.length;
    const sNavEl=document.getElementById('snav'), scNum=document.getElementById('scn'), scLbl=document.getElementById('scl'), prog=document.getElementById('prog'), wrap3d=document.getElementById('p3w');

    const NAMES=['The Problem','The Solution','Market Size','Why Quai','Competition','Product Flow','Societal Impact','What We Built'];
    const NUMS=['01','02','03','04','05','06','07','08'];

    if(sNavEl) sNavEl.innerHTML = ''; // Clear existing dots

    panels.forEach((_,i)=>{
      const d=document.createElement('div'); d.className='snd';
      d.innerHTML=`<span class="snd-lbl">${NAMES[i]}</span><div class="snd-dot"></div>`;
      d.onclick=()=>{
        const sdrv = document.getElementById('sdrv');
        if(sdrv) {
          const dH=sdrv.offsetHeight-window.innerHeight; 
          window.scrollTo({top:(0.08 + (i/NP)*0.88)*dH,behavior:'smooth'});
        }
      };
      if(sNavEl) sNavEl.appendChild(d);
    });
    const sdots=document.querySelectorAll('.snd');

    let activeP=-1, ticking=false;

    function updateScroll(){
      ticking=false;
      const sdrv = document.getElementById('sdrv');
      if(!sdrv) return;
      const dH=sdrv.offsetHeight-window.innerHeight;
      const raw=Math.max(0,Math.min(1,window.scrollY/dH));
      scrollP=raw;
      if(prog) prog.style.width=(raw*100)+'%';
      const hero=document.getElementById('hero');
      if(hero) {
        if(raw<.02){
          hero.style.opacity='1';
          hero.style.transform='scale(1)';
          hero.style.pointerEvents='all';
          hero.style.visibility='visible';
        } else {
          const tp=Math.max(0,1-(raw-.02)/.08);
          hero.style.opacity=String(tp);
          hero.style.transform=`scale(${.87+tp*.13})`;
          hero.style.pointerEvents=tp > 0.1 ? 'all' : 'none';
          hero.style.visibility=tp > 0.01 ? 'visible' : 'hidden';
        }
      }

      const zone=(raw-.08)/.88, frac=zone*NP, clamp=Math.max(0,Math.min(NP-1,Math.floor(frac)));

      if(zone>=0 && zone<1.15){
        const midTilt=Math.sin((frac-Math.floor(frac))*Math.PI)*2.2;
        if(wrap3d) wrap3d.style.transform=`perspective(950px) rotateX(${midTilt}deg)`;

        if(clamp!==activeP){
          // Clean up all panels to prevent stuck states during fast scroll
          panels.forEach((p, idx) => {
            if (idx !== clamp) {
              p.classList.remove('active');
              if (idx === activeP) p.classList.add('exit');
              setTimeout(() => p.classList.remove('exit'), 500);
            }
          });

          activeP=clamp;
          const currentPanel = panels[activeP] as HTMLElement;
          if(currentPanel) {
            currentPanel.classList.add('active');
            currentPanel.classList.remove('exit');
            if(scNum) scNum.textContent=NUMS[activeP]; 
            if(scLbl) scLbl.textContent=NAMES[activeP].toUpperCase();
            sdots.forEach((d,i)=>d.classList.toggle('on',i===activeP));
            document.querySelectorAll('.brk').forEach(b=>{
              (b as HTMLElement).style.opacity='.55';
              setTimeout(()=>(b as HTMLElement).style.opacity='.2',260);
            });
            setTimeout(()=>{
              animatePanelBars(currentPanel);
              animateCompBars(currentPanel);
              if(activeP===2) animateDonut();
            },180);
          }
        }
      } else {
        if(activeP>=0 || raw < 0.08){
          panels.forEach(p => {
            p.classList.remove('active');
            p.classList.remove('exit');
          });
          activeP=-1;
          sdots.forEach(d=>d.classList.remove('on'));
        }
        if(wrap3d) wrap3d.style.transform='perspective(950px) rotateX(0deg)';
      }
    }

    const onScroll = ()=>{if(!ticking){requestAnimationFrame(updateScroll);ticking=true;}};
    window.addEventListener('scroll', onScroll, {passive:true});
    updateScroll();

    const onKeyDown = (e: KeyboardEvent)=>{
      if(e.key==='ArrowDown'||e.key==='ArrowRight') (document.querySelectorAll('.snd')[Math.min(activeP+1,NP-1)] as HTMLElement)?.click();
      if(e.key==='ArrowUp'||e.key==='ArrowLeft') (document.querySelectorAll('.snd')[Math.max(activeP-1,0)] as HTMLElement)?.click();
    };
    document.addEventListener('keydown', onKeyDown);

    // ARROW BUTTONS
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    if(prevBtn) prevBtn.onclick = () => {
      const targetIdx = Math.max(activeP - 1, 0);
      const dots = document.querySelectorAll('.snd');
      if(dots[targetIdx]) (dots[targetIdx] as HTMLElement).click();
    };
    if(nextBtn) nextBtn.onclick = () => {
      const targetIdx = Math.min(activeP + 1, NP - 1);
      const dots = document.querySelectorAll('.snd');
      if(dots[targetIdx]) (dots[targetIdx] as HTMLElement).click();
    };

    // CHART ANIMATIONS
    function animatePanelBars(panel: HTMLElement){
      panel.querySelectorAll('.bar-fill').forEach((bar,i)=>{
        const b = bar as HTMLElement;
        const target=b.dataset.width||'0%';
        b.style.width='0%';
        setTimeout(()=>{b.style.transition=`width 1.1s cubic-bezier(.16,1,.3,1) ${i*.07}s`;b.style.width=target;},40);
      });
    }

    function animateCompBars(panel: HTMLElement){
      panel.querySelectorAll('.comp-bar').forEach((bar,i)=>{
        const b = bar as HTMLElement;
        const target=b.dataset.w||'0%';
        b.style.width='0%';
        setTimeout(()=>{b.style.transition=`width 1s cubic-bezier(.16,1,.3,1) ${i*.05}s`;b.style.width=target;},40);
      });
    }

    function animateDonut(){
      const C=2*Math.PI*68;
      const d1 = document.getElementById('d1');
      const d2 = document.getElementById('d2');
      const d3 = document.getElementById('d3');
      if(d1) d1.style.strokeDasharray=`${C*.4} ${C*.6}`;
      if(d2) {
        d2.style.strokeDasharray=`${C*.2} ${C*.8}`;
        d2.style.strokeDashoffset=`${-(C*.25+C*.4)}`;
      }
      if(d3) {
        d3.style.strokeDasharray=`${C*.05} ${C*.95}`;
        d3.style.strokeDashoffset=`${-(C*.25+C*.4+C*.2)}`;
      }
    }

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('mousemove', onMouseMoveCursor);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('keydown', onKeyDown);
      cancelAnimationFrame(animId);
      cancelAnimationFrame(cursorAnimId);
      clearInterval(bI);
      rdr.dispose();
    };
  }, []);

  return (
    <>
      <div id="cur"></div>
      <div id="grain"></div>
      <canvas id="cv"></canvas>

      <div className="nav-arrows">
        <button id="prev-btn" className="nav-btn">←</button>
        <button id="next-btn" className="nav-btn">→</button>
      </div>

      <div className="brk tl"></div>
      <div className="brk tr"></div>
      <div className="brk bl"></div>
      <div className="brk br"></div>

      <div id="boot">
        <div className="boot-bg" id="bcode"></div>
        <div className="boot-lines">
          <span className="bl"><span className="d">001</span> <span className="w">INIT_CORE</span> <span className="a">OK</span></span>
          <span className="bl"><span className="d">002</span> <span className="w">LOAD_MODULES</span> <span className="a">OK</span></span>
          <span className="bl"><span className="d">003</span> <span className="w">SYNC_NETWORK</span> <span className="a">PENDING</span></span>
          <span className="bl"><span className="d">004</span> <span className="w">ESTABLISH_UPLINK</span> <span className="a">OK</span></span>
        </div>
        <div id="bwm">
          <span className="bwm-q">WorQu</span>
          <span className="bwm-r">Deck</span>
        </div>
        <div id="bbar-w"><div id="bbar"></div></div>
        <div id="bpct">0%</div>
      </div>

      <div id="prog"></div>

      <div id="snav"></div>

      <div id="sc">
        <div className="sc-n" id="scn">01</div>
        <div className="sc-sep"></div>
        <div className="sc-tot">08</div>
        <div className="sc-lbl" id="scl">THE PROBLEM</div>
      </div>

      <div id="sdrv">
        <div id="stage">
          <div id="hero">
            <div className="hero-side" id="hsl">
              <div>EST. 2025</div>
              <div>QUAI_NET</div>
              <div>DECENTRALIZED</div>
            </div>
            <div className="hero-side" id="hsr">
              <div>V 1.0</div>
              <div>PITCH_DECK</div>
              <div>CONFIDENTIAL</div>
            </div>
            <div id="htag">The Future of Work</div>
            <div id="htitle">
              <span className="ht-q">WorQu</span>
            </div>
            <div id="hdesc">
              The decentralized freelance marketplace on Quai Network.
              Zero fees. Instant payments. On-chain reputation.
            </div>
            <div id="harr">
              <div className="al"></div>
              <span className="at">SCROLL</span>
            </div>
          </div>

          <div id="p3w">
            <div id="panels">

              {/* 01 PROBLEM */}
              <div className="panel" data-p="0">
                <div className="pi">
                  <div className="eye ai d1">01 PROBLEM STATEMENT <span className="num">/ broken_model</span></div>
                  <div className="al2 ai d2"></div>
                  <h2 className="ai d3">The Freelance<br /><span className="hl">Broken Model</span></h2>
                  <div className="two-c">
                    <div>
                      <div className="body ai d4">
                        When you hire on Upwork today, three bad things happen: You pay 20% fees, you trust a centralized company with your money, and settlement takes weeks. The value is extracted by middlemen.
                      </div>
                      <div className="three-c ai d5">
                        <div className="card"><h3>20% Fees</h3><p>On a $500 job, $100 disappears to the platform. You pay more, they earn less.</p></div>
                        <div className="card"><h3>Custodial Risk</h3><p>If the platform goes down or freezes your account, your money is gone.</p></div>
                        <div className="card"><h3>Slow Pay</h3><p>Settlement takes 5–14 days. Freelancers wait weeks to get paid.</p></div>
                      </div>
                    </div>
                    <div className="ai d6">
                      <div className="codebox">
                        <div className="cb">
                          <span className="cd">// current_state.log</span><br />
                          <span className="cw">job_value</span> = <span className="rust">$500</span>;<br />
                          <span className="cw">platform_fee</span> = <span className="rust">$100</span>;<br />
                          <span className="cw">settlement</span> = <span className="rust">14_days</span>;<br />
                          <span className="cw">custody</span> = <span className="rust">"CENTRALIZED"</span>;<br /><br />
                          <span className="cd">&gt; ERROR: Value extraction detected.</span><span className="blink"></span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 02 SOLUTION */}
              <div className="panel" data-p="1">
                <div className="pi">
                  <div className="eye ai d1">02 SOLUTION <span className="num">/ smart_escrow</span></div>
                  <div className="al2 ai d2"></div>
                  <h2 className="ai d3">Smart Contract<br /><span className="ht">Escrow</span></h2>
                  <div className="two-c">
                    <div>
                      <div className="body ai d4">
                        WorQu replaces the middleman with code. A smart contract on Quai Network holds funds for $0.001 and releases them instantly. Every deal mints a Work Agreement NFT—permanent, tamper-proof proof of reputation.
                      </div>
                      <div className="usp-grid ai d5">
                        <div className="uf"><h3>$0.001 Fees</h3><p>Quai's sub-penny fees mean you keep 100% of earnings.</p><span className="uf-tag">PROTOCOL</span></div>
                        <div className="uf"><h3>Instant Pay</h3><p>Funds release to wallet the second work is approved.</p><span className="uf-tag">SPEED</span></div>
                        <div className="uf"><h3>NFT Proof</h3><p>Work history lives on-chain. Can't be faked or deleted.</p><span className="uf-tag">TRUST</span></div>
                      </div>
                    </div>
                    <div className="ai d6">
                      <div className="codebox">
                        <div className="cb">
                          <span className="cd">// worqu_escrow.sol</span><br />
                          <span className="cw">function</span> <span className="cb2">release</span>() <span className="cw">external</span> &#123;<br />
                          &nbsp;&nbsp;<span className="cw">require</span>(msg.sender == client);<br />
                          &nbsp;&nbsp;<span className="cw">worker</span>.transfer(budget);<br />
                          &nbsp;&nbsp;<span className="cw">nft</span>.mint(worker, <span className="cg">"COMPLETED"</span>);<br />
                          &nbsp;&nbsp;<span className="cw">emit</span> <span className="cb2">Paid</span>(worker, budget);<br />
                          &#125;<br /><br />
                          <span className="cd">&gt; STATUS: Verified on Quai Network</span><span className="blink"></span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 03 MARKET */}
              <div className="panel" data-p="2">
                <div className="pi">
                  <div className="eye ai d1">03 MARKET SIZE <span className="num">/ opportunity</span></div>
                  <div className="al2 ai d2"></div>
                  <h2 className="ai d3">A $500B Global<br /><span className="ho">Market</span></h2>
                  <div className="two-c">
                    <div>
                      <div className="body ai d4">
                        The freelance market is $500 billion a year. Most of that value is being extracted by platforms that are essentially just holding money and sending emails. We are reclaiming that value for the builders.
                      </div>
                      <div className="pie-wrap ai d5">
                        <svg className="pie-svg" viewBox="0 0 150 150">
                          <circle cx="75" cy="75" r="68" fill="none" stroke="var(--line)" strokeWidth="14" />
                          <circle id="d1" cx="75" cy="75" r="68" fill="none" stroke="var(--blue)" strokeWidth="14" strokeDasharray="0 427" transform="rotate(-90 75 75)" style={{transition:'stroke-dasharray 1.5s cubic-bezier(.16,1,.3,1)'}} />
                          <circle id="d2" cx="75" cy="75" r="68" fill="none" stroke="var(--teal)" strokeWidth="14" strokeDasharray="0 427" transform="rotate(-90 75 75)" style={{transition:'stroke-dasharray 1.5s cubic-bezier(.16,1,.3,1), stroke-dashoffset 1.5s cubic-bezier(.16,1,.3,1)'}} />
                        </svg>
                        <div className="pie-legend">
                          <div className="leg"><div className="leg-dot" style={{background:'var(--blue)'}}></div>Global Freelance ($500B)</div>
                          <div className="leg"><div className="leg-dot" style={{background:'var(--teal)'}}></div>Serviceable SOM ($50B)</div>
                        </div>
                      </div>
                    </div>
                    <div className="ai d6">
                      <span className="tlabel">Market Growth</span>
                      <div className="bar-chart">
                        <div className="bar-row"><span className="bar-label">2024</span><div className="bar-track"><div className="bar-fill" style={{background:'var(--blue)', opacity:'.4'}} data-width="35%"><span className="bar-val" style={{color:'var(--ink)'}}>$380B</span></div></div></div>
                        <div className="bar-row"><span className="bar-label">2025</span><div className="bar-track"><div className="bar-fill" style={{background:'var(--blue)', opacity:'.6'}} data-width="55%"><span className="bar-val" style={{color:'var(--ink)'}}>$450B</span></div></div></div>
                        <div className="bar-row"><span className="bar-label">2026</span><div className="bar-track"><div className="bar-fill" style={{background:'var(--blue)', opacity:'.8'}} data-width="75%"><span className="bar-val" style={{color:'#fff'}}>$520B</span></div></div></div>
                        <div className="bar-row"><span className="bar-label">2027</span><div className="bar-track"><div className="bar-fill" style={{background:'var(--blue)'}} data-width="95%"><span className="bar-val" style={{color:'#fff'}}>$600B+</span></div></div></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 04 WHY QUAI */}
              <div className="panel" data-p="3">
                <div className="pi">
                  <div className="eye ai d1">04 WHY QUAI NETWORK <span className="num">/ infrastructure</span></div>
                  <div className="al2 ai d2"></div>
                  <h2 className="ai d3">Built on<br /><span className="ht">Quai Network</span></h2>
                  <div className="two-c">
                    <div>
                      <div className="body ai d4">
                        WorQu could ONLY be built on Quai. Ethereum gas fees ($5–$50) make micro-gigs economically broken. Quai's unique architecture enables the speed and low costs required for a global workforce.
                      </div>
                      <div className="tl ai d5">
                        <div className="ti">
                          <div className="ti-tag">Fees</div>
                          <h4>Sub-Penny Transactions</h4>
                          <p>Tx costs &lt; $0.001. Permanent. Makes $5 gigs viable.</p>
                        </div>
                        <div className="ti">
                          <div className="ti-tag">Value</div>
                          <h4>Qi Energy Dollar</h4>
                          <p>Value tied to real-world energy (kWh). Global purchasing power.</p>
                        </div>
                        <div className="ti">
                          <div className="ti-tag">Scale</div>
                          <h4>50,000 TPS</h4>
                          <p>Real-time job feeds without congestion. Scales with usage.</p>
                        </div>
                        <div className="ti">
                          <div className="ti-tag">Security</div>
                          <h4>Proof of Work</h4>
                          <p>Secured by math and energy, not by trusting a company.</p>
                        </div>
                      </div>
                    </div>
                    <div className="ai d6">
                      <div className="codebox">
                        <div className="cb">
                          <span className="cd">// network_comparison.json</span><br />
                          &#123;<br />
                          &nbsp;&nbsp;<span className="cw">"ETH_Gas"</span>: <span className="rust">"$15.00"</span>,<br />
                          &nbsp;&nbsp;<span className="cw">"Quai_Gas"</span>: <span className="cg">"$0.001"</span>,<br />
                          &nbsp;&nbsp;<span className="cw">"Throughput"</span>: <span className="cg">"50k TPS"</span>,<br />
                          &nbsp;&nbsp;<span className="cw">"Security"</span>: <span className="cg">"PoW"</span>,<br />
                          &nbsp;&nbsp;<span className="cw">"Stablecoin"</span>: <span className="cg">"Qi (Energy)"</span><br />
                          &#125;<br /><br />
                          <span className="cd">&gt; OPTIMIZED FOR COMMERCE</span><span className="blink"></span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 05 COMPETITION */}
              <div className="panel" data-p="4">
                <div className="pi">
                  <div className="eye ai d1">05 COMPETITION <span className="num">/ landscape</span></div>
                  <div className="al2 ai d2"></div>
                  <h2 className="ai d3">Unfair<br /><span className="hl">Advantage</span></h2>
                  <div className="two-c">
                    <div className="ai d4">
                      <table className="tbl">
                        <thead><tr><th>Feature</th><th>WorQu</th><th>Upwork</th><th>Fiverr</th></tr></thead>
                        <tbody>
                          <tr><td>Fees</td><td className="yes">~0%</td><td className="no">20%</td><td className="no">20%</td></tr>
                          <tr><td>Settlement</td><td className="yes">Instant</td><td className="no">14 Days</td><td className="no">14 Days</td></tr>
                          <tr><td>Custody</td><td className="yes">Self</td><td className="no">Platform</td><td className="no">Platform</td></tr>
                          <tr><td>Reputation</td><td className="yes">Owned</td><td className="no">Rented</td><td className="no">Rented</td></tr>
                        </tbody>
                      </table>
                    </div>
                    <div className="ai d5">
                      <span className="tlabel">Effective Take Rate Comparison</span>
                      <div className="comp-bars">
                        <div className="comp-cat">
                          <div className="comp-cat-label">Platform Extraction</div>
                          <div className="comp-tracks">
                            <div className="comp-track"><div className="comp-name">Upwork</div><div className="bar-track"><div className="bar-fill comp-bar" style={{background:'var(--rust)', opacity:0.8}} data-w="66%"></div></div><div className="comp-name">20%</div></div>
                            <div className="comp-track"><div className="comp-name">Fiverr</div><div className="bar-track"><div className="bar-fill comp-bar" style={{background:'var(--rust)', opacity:0.8}} data-w="66%"></div></div><div className="comp-name">20%</div></div>
                            <div className="comp-track"><div className="comp-name">WorQu</div><div className="bar-track"><div className="bar-fill comp-bar" style={{background:'var(--teal)'}} data-w="2%"></div></div><div className="comp-name">0%</div></div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 06 PRODUCT FLOW */}
              <div className="panel" data-p="5">
                <div className="pi">
                  <div className="eye ai d1">06 PRODUCT FLOW <span className="num">/ user_journey</span></div>
                  <div className="al2 ai d2"></div>
                  <h2 className="ai d3">How It<br /><span className="ht">Works</span></h2>
                  <div className="flow-container ai d4">
                    <div className="flow-section">
                      <h3>Client Workflow</h3>
                      <div className="flow-diagram">
                        <div className="fd-step">
                          <h4>1. Post Job</h4>
                          <p>Define scope & budget. 5 QUAI locked in escrow.</p>
                        </div>
                        <div className="fd-arrow">→</div>
                        <div className="fd-step">
                          <h4>2. Select</h4>
                          <p>Review proposals. Click "Hire" to mint Agreement NFT.</p>
                        </div>
                        <div className="fd-arrow">→</div>
                        <div className="fd-step">
                          <h4>3. Approve</h4>
                          <p>Verify work. One-click release funds to freelancer.</p>
                        </div>
                      </div>
                    </div>
                    <div className="flow-section">
                      <h3>Freelancer Workflow</h3>
                      <div className="flow-diagram">
                        <div className="fd-step">
                          <h4>1. Apply</h4>
                          <p>Browse feed. Submit proposal with rate & cover.</p>
                        </div>
                        <div className="fd-arrow">→</div>
                        <div className="fd-step">
                          <h4>2. Deliver</h4>
                          <p>Submit work on-chain. Status updates to "Pending".</p>
                        </div>
                        <div className="fd-arrow">→</div>
                        <div className="fd-step">
                          <h4>3. Get Paid</h4>
                          <p>Instant settlement. Reputation NFT upgraded.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 07 IMPACT */}
              <div className="panel" data-p="6">
                <div className="pi">
                  <div className="eye ai d1">07 SOCIETAL IMPACT <span className="num">/ democratization</span></div>
                  <div className="al2 ai d2"></div>
                  <h2 className="ai d3">Global<br /><span className="ho">Access &<br />Democracy</span></h2>
                  <div className="one-c">
                    <div>
                      <div className="body ai d4">
                        WorQu democratizes access to the global economy. By removing banking barriers and platform gatekeepers, we empower anyone with a wallet to work and get paid fairly.
                      </div>
                      <div className="three-c ai d5">
                        <div className="card"><h3>Financial Inclusion</h3><p>No bank account required. Just a Quai wallet. Open to the unbanked.</p></div>
                        <div className="card"><h3>Censorship Resistant</h3><p>Your reputation is an NFT you own. It cannot be deleted by a platform.</p></div>
                        <div className="card"><h3>Global Parity</h3><p>Qi energy dollar standardizes value, protecting workers from local inflation.</p></div>
                      </div>
                      <div className="ai d6">
                        <div className="stat-row-h">
                          <div className="stat"><div className="stat-n" style={{color:'var(--teal)'}}>1.7B</div><div className="stat-l">Unbanked Adults Globally</div></div>
                          <div className="stat"><div className="stat-n" style={{color:'var(--blue)'}}>100%</div><div className="stat-l">Permissionless Access</div></div>
                          <div className="stat"><div className="stat-n" style={{color:'var(--gold)'}}>$0</div><div className="stat-l">Middleman Fees</div></div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 08 WHAT WE BUILT */}
              <div className="panel" data-p="7">
                <div className="pi">
                  <div className="eye ai d1">08 WHAT WE BUILT <span className="num">/ technical_components</span></div>
                  <div className="al2 ai d2"></div>
                  <h2 className="ai d3">Technical<br /><span className="hl">Build<br />Architecture</span></h2>
                  <div className="one-c">
                    <div className="ai d4">
                      <table className="ftbl">
                        <tbody>
                          <tr><td>Smart Contracts</td><td>JobEscrow.sol, WorkAgreementNFT.sol</td></tr>
                          <tr><td>Network</td><td>Quai Cyprus-1 Testnet</td></tr>
                          <tr><td>Frontend</td><td>Next.js Monorepo (Client & Freelancer Portals)</td></tr>
                          <tr><td>Integration</td><td>Pelagus Wallet, SDK</td></tr>
                          <tr><td>Real-time</td><td>On-chain Event Listeners</td></tr>
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              </div>
              </div>

            </div>
          </div>
        </div>
    </>
  );
}
