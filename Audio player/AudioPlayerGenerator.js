function initPlayers(){
if(!document.getElementById('ap-gf')){
  var lk=document.createElement('link');
  lk.id='ap-gf'; lk.rel='stylesheet';
  lk.href='https://fonts.googleapis.com/css2?family=Space+Mono&display=swap';
  document.head.appendChild(lk);
}
document.querySelectorAll('.ap-host:not([data-ap-loaded])').forEach(function(host){
host.dataset.apLoaded=1;
var SRC=host.dataset.audio||'audio1.mp3',
    THEME=(host.dataset.theme||'azul').toLowerCase();
var themes={
  azul:   {c1:"#3b82f6",c2:"#2563eb",c3:"#1740bb",c4:"#60a5fa",text:"#4b9eff",text2:"#2e6da4",glow:"rgba(59,130,246,",  b1:"#07101e",b2:"#0b1628"},
  morado:{c1:"#8b5cf6",c2:"#7c3aed",c3:"#5b21b6",c4:"#a78bfa",text:"#a78bfa",text2:"#6d28d9",glow:"rgba(139,92,246,",b1:"#0b0618",b2:"#140a28"},
  verde:  {c1:"#22c55e",c2:"#16a34a",c3:"#15803d",c4:"#4ade80",text:"#34d399",text2:"#16a34a",glow:"rgba(34,197,94,",   b1:"#041205",b2:"#040F05"},
  naranja:{c1:"#fb923c",c2:"#f97316",c3:"#ea580c",c4:"#fdba74",text:"#fdba74",text2:"#fb923c",glow:"rgba(249,115,22,",  b1:"#1E1507",b2:"#1e1407"},
  rojo:{c1:"#e8465e",c2:"#d6364d",c3:"#a91f35",c4:"#f87184",text:"#fb7185",text2:"#e8465e",glow:"rgba(232,70,94,",b1:"#1a0609",b2:"#2a0a0f"}
};
var T=themes[THEME]||themes.azul, root=host.attachShadow({mode:'open'});
var css=`:host{display:block;width:100%;height:100%;font-family:'Space Mono',monospace;}*{box-sizing:border-box;margin:0;padding:0;border:0 none;background:none;font:inherit;outline:none;}
.shell{width:100%;height:100%;background:linear-gradient(135deg,#07101e 0%,#0b1628 100%);border-radius:var(--R,10px);box-shadow:inset 0 0 0 1px rgba(59,130,246,0.15),0 4px 24px rgba(0,0,0,0.55);padding:var(--PV,5px) var(--PH,10px);display:flex;align-items:center;position:relative;overflow:visible;}
.row{display:flex;align-items:center;gap:var(--G,8px);width:100%;min-width:0;}
.pbtn{flex-shrink:0;width:var(--B,30px);height:var(--B,30px);background:linear-gradient(145deg,#1e50e2,#2563eb);border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 10px rgba(37,99,235,0.55);transition:transform .14s,box-shadow .14s;position:relative;overflow:hidden;}
.pbtn::after{content:'';position:absolute;inset:0;border-radius:50%;background:linear-gradient(145deg,rgba(255,255,255,.12),transparent 60%);}
.pbtn:hover{transform:scale(1.07);box-shadow:0 3px 18px rgba(37,99,235,.75);}.pbtn:active{transform:scale(.94);}
.pbtn svg{width:var(--I,12px);height:var(--I,12px);color:#fff;position:relative;z-index:1;display:block;flex-shrink:0;}
.parea{flex:1;min-width:0;display:flex;flex-direction:column;gap:var(--IG,2px);justify-content:center;}
.trow{display:flex;justify-content:space-between;}
.tlbl{font-family:'Space Mono',monospace;font-size:var(--F,8px);color:#4b9eff;letter-spacing:.04em;line-height:1;white-space:nowrap;}
.tlbl.end{color:#2e6da4;}
.bwrap{position:relative;width:100%;height:var(--BH,14px);display:flex;align-items:center;cursor:pointer;user-select:none;}
.track{position:relative;width:100%;height:var(--BW,3px);background:rgba(255,255,255,.08);border-radius:99px;overflow:visible;}
.fill{position:absolute;left:0;top:0;height:100%;width:0%;background:linear-gradient(90deg,#1740bb,#3b82f6 60%,#60a5fa);border-radius:99px;box-shadow:0 0 6px rgba(59,130,246,.45);transition:width .1s linear;pointer-events:none;}
.thumb{position:absolute;top:50%;left:0;transform:translate(-50%,-50%);width:var(--TH,10px);height:var(--TH,10px);background:#fff;border-radius:50%;box-shadow:0 0 6px rgba(59,130,246,.9);transition:transform .12s,box-shadow .12s;pointer-events:none;}
.bwrap:hover .thumb,.bwrap.drag .thumb{transform:translate(-50%,-50%) scale(1.4);box-shadow:0 0 12px rgba(59,130,246,1);}
.tip{position:absolute;bottom:calc(100% + 7px);transform:translateX(-50%);background:#040c18;box-shadow:inset 0 0 0 1px rgba(59,130,246,.35),0 4px 12px rgba(0,0,0,.6);color:#60a5fa;font-family:'Space Mono',monospace;font-size:var(--F,8px);padding:2px 6px;border-radius:4px;white-space:nowrap;pointer-events:none;opacity:0;letter-spacing:.05em;z-index:40;transition:opacity .1s;}
.tip::after{content:'';position:absolute;top:100%;left:50%;transform:translateX(-50%);border:3px solid transparent;border-top-color:rgba(59,130,246,.35);}
.tip.show{opacity:1;}
.vbtn{flex-shrink:0;position:relative;width:var(--VB,26px);height:var(--VB,26px);box-shadow:inset 0 0 0 1px rgba(59,130,246,.30);border-radius:var(--VR,5px);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .14s,box-shadow .14s;}
.vbtn:hover,.vbtn.open{background:rgba(59,130,246,.15);box-shadow:inset 0 0 0 1px rgba(59,130,246,.35);}
.vbtn svg{display:block;width:var(--VI,12px);height:var(--VI,12px);color:#2e6da4;transition:color .14s;pointer-events:none;}
.vbtn:hover svg,.vbtn.open svg{color:#60a5fa;}
.vpop{position:absolute;bottom:calc(100% + 6px);right:0;background:#040c18;box-shadow:inset 0 0 0 1px rgba(59,130,246,.2),0 6px 20px rgba(0,0,0,.65);border-radius:6px;padding:5px 8px;display:flex;align-items:center;gap:6px;width:200px;opacity:0;pointer-events:none;transform:translateY(5px);transition:opacity .15s,transform .15s;z-index:50;}
.vpop.open{opacity:1;pointer-events:all;transform:translateY(0);}
.vpct{font-family:'Space Mono',monospace;font-size:18px;color:#4b9eff;flex-shrink:0;min-width:26px;text-align:right;}
.vbw{flex:1;position:relative;height:40px;display:flex;align-items:center;cursor:pointer;user-select:none;min-width:0;}
.vtrack{position:relative;width:100%;height:10px;background:rgba(255,255,255,.07);border-radius:99px;margin-inline:8px;}
.vfill{position:absolute;left:0;top:0;height:100%;width:80%;background:linear-gradient(90deg,#1740bb,#3b82f6);border-radius:99px;box-shadow:0 0 4px rgba(59,130,246,.4);}
.vthumb{position:absolute;top:50%;left:80%;transform:translate(-50%,-50%);width:13px;height:13px;background:#fff;border-radius:50%;box-shadow:0 0 5px rgba(59,130,246,.8);transition:transform .12s;pointer-events:none;}
.vbw:hover .vthumb,.vbw.drag .vthumb{transform:translate(-50%,-50%) scale(1.4);}audio{display:none;}`;
css=css
  .replace(/#3b82f6/g,T.c1).replace(/#040c18/g,T.b1).replace(/#07101e/g,T.b1)
  .replace(/#0b1628/g,T.b2).replace(/#2563eb/g,T.c2).replace(/#1740bb/g,T.c3)
  .replace(/#60a5fa/g,T.c4).replace(/#4b9eff/g,T.text).replace(/#2e6da4/g,T.text2)
  .replace(/#1e50e2/g,T.c1).replace(/rgba\(37,99,235,/g,T.glow).replace(/rgba\(59,130,246,/g,T.glow);
root.innerHTML=`<style>${css}</style>
<div class="shell" id="shell">
  <audio id="au" preload="metadata"></audio>
  <div class="row">
    <button class="pbtn" id="pbtn">
      <svg id="iplay"  viewBox="0 0 24 24" fill="currentColor"><polygon points="6,3 20,12 6,21"/></svg>
      <svg id="ipause" viewBox="0 0 24 24" fill="currentColor" style="display:none"><rect x="5" y="4" width="4" height="16" rx="1"/><rect x="15" y="4" width="4" height="16" rx="1"/></svg>
    </button>
    <div class="parea">
      <div class="trow"> <span class="tlbl" id="tcur">00:00:00</span> <span class="tlbl end" id="ttot">00:00:00</span> </div>
      <div class="bwrap" id="bwrap">
        <div class="track">
          <div class="fill" id="fill"></div>
          <div class="thumb" id="thumb"></div>
        </div>
        <div class="tip" id="tip">00:00:00</div>
      </div>
    </div>
    <div style="position:relative;flex-shrink:0;">
      <button class="vbtn" id="vbtn">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path id="vpath" d="M11 5L6 9H2v6h4l5 4V5zm4.54 2.46a7 7 0 0 1 0 9.08M17.97 3.03a11 11 0 0 1 0 17.94"/>
        </svg>
      </button>
      <div class="vpop" id="vpop">
        <div class="vbw" id="vbw">
          <div class="vtrack"><div class="vfill" id="vfill"></div><div class="vthumb" id="vthumb"></div></div>
        </div> <span class="vpct" id="vpct">80%</span> </div>
    </div>
  </div>
</div>`;
var au=root.getElementById('au'), sh=root.getElementById('shell'),
    pbtn=root.getElementById('pbtn'), iplay=root.getElementById('iplay'), ipause=root.getElementById('ipause'),
    bwrap=root.getElementById('bwrap'), fill=root.getElementById('fill'), thumb=root.getElementById('thumb'),
    tip=root.getElementById('tip'), tcur=root.getElementById('tcur'), ttot=root.getElementById('ttot'),
    vbtn=root.getElementById('vbtn'), vpop=root.getElementById('vpop'),
    vbw=root.getElementById('vbw'), vfill=root.getElementById('vfill'),
    vthumb=root.getElementById('vthumb'), vpct=root.getElementById('vpct'), vpath=root.getElementById('vpath');
var cl=(v,a,b)=>Math.max(a,Math.min(b,v)); 
var fm=s=>{                                  
  if(!isFinite(s)||s<0)s=0;
  var h=Math.floor(s/3600), m=Math.floor((s%3600)/60), x=Math.floor(s%60);
  return('0'+h).slice(-2)+':'+('0'+m).slice(-2)+':'+('0'+x).slice(-2);
};
var pfe=(e,el)=>{                            
  var r=el.getBoundingClientRect();
  return Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));
};

function sc(){
  var W=sh.offsetWidth, H=sh.offsetHeight; if(!W||!H)return;
  var U=Math.min(W/28,H*.72), s=sh.style;
  s.setProperty('--B', cl(U*1.5,16,44)+'px');
  s.setProperty('--I', cl(U*.58,6,17)+'px');
  s.setProperty('--VB',cl(U*1,14,34)+'px');
  s.setProperty('--VI',cl(U*.8,15,21)+'px');
  s.setProperty('--F', cl(U*.5,9,16)+'px');
  s.setProperty('--BW',cl(U*.3,4,8)+'px');
  s.setProperty('--BH',cl(U*.6,9,17)+'px');
  s.setProperty('--TH',cl(U*.32,5,12)+'px');
  s.setProperty('--G', cl(U*.36,3,10)+'px');
  s.setProperty('--PH',cl(U*.44,4,15)+'px');
  s.setProperty('--PV',cl(U*.33,3,11)+'px');
  s.setProperty('--R', cl(U*.5,4,16)+'px');
  s.setProperty('--IG',cl(U*.16,1,4)+'px');
  s.setProperty('--VR',cl(U*.25,3,8)+'px');
}
window.ResizeObserver ? new ResizeObserver(sc).observe(sh) : window.addEventListener('resize',sc);
document.fonts&&document.fonts.ready.then(()=>{sc(); setTimeout(sc,50);});
function setBar(p){ fill.style.width=(p*100)+'%'; thumb.style.left=(p*100)+'%'; }
function seek(p){ setBar(p); if(au.duration){au.currentTime=p*au.duration; tcur.textContent=fm(au.currentTime);} }
function playing(on){ iplay.style.display=on?'none':'block'; ipause.style.display=on?'block':'none'; }
au.addEventListener('loadedmetadata',()=>ttot.textContent=fm(au.duration));
au.addEventListener('timeupdate',()=>{
  if(pDrag)return;
  var p=au.duration?au.currentTime/au.duration:0;
  setBar(p); tcur.textContent=fm(au.currentTime);
});
au.addEventListener('ended',()=>{ playing(false); setBar(0); tcur.textContent='00:00:00'; });
var pDrag=false, vDrag=false, vOpen=false;
pbtn.onclick=()=>au.paused?(au.play(),playing(true)):(au.pause(),playing(false));
bwrap.onmousedown=e=>{ pDrag=true; bwrap.classList.add('drag'); seek(pfe(e,bwrap)); e.preventDefault(); };
bwrap.onmousemove=e=>{
  var px=e.offsetX, pct=Math.max(0,Math.min(1,px/bwrap.offsetWidth));
  tip.textContent=fm(au.duration?pct*au.duration:0);
  tip.classList.add('show'); tip.style.left=px+'px';
};
bwrap.onmouseleave=()=>!pDrag&&tip.classList.remove('show');
bwrap.onclick=e=>seek(pfe(e,bwrap));
vbtn.onclick=e=>{
  e.stopPropagation(); vOpen=!vOpen;
  vpop.classList.toggle('open',vOpen); vbtn.classList.toggle('open',vOpen);
};
document.onclick=e=>{
  if(!vOpen)return;
  if(!e.composedPath().includes(vbtn)&&!e.composedPath().includes(vpop)){
    vOpen=false; vpop.classList.remove('open'); vbtn.classList.remove('open');
  }
};
function setVol(p){
  p=Math.max(0,Math.min(1,p)); au.volume=p;
  vfill.style.width=(p*100)+'%'; vthumb.style.left=(p*100)+'%';
  vpct.textContent=Math.round(p*100)+'%';
  if(p===0)      vpath.setAttribute('d','M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6');
  else if(p<.5)  vpath.setAttribute('d','M11 5L6 9H2v6h4l5 4V5zm4.54 2.46a7 7 0 0 1 0 9.08');
  else           vpath.setAttribute('d','M11 5L6 9H2v6h4l5 4V5zm4.54 2.46a7 7 0 0 1 0 9.08M17.97 3.03a11 11 0 0 1 0 17.94');
}
vbw.onmousedown=e=>{ vDrag=true; vbw.classList.add('drag'); setVol(pfe(e,vbw)); e.preventDefault(); e.stopPropagation(); };
vbw.onclick=e=>{ setVol(pfe(e,vbw)); e.stopPropagation(); };
document.addEventListener('mousemove',e=>{ if(pDrag)seek(pfe(e,bwrap)); if(vDrag)setVol(pfe(e,vbw)); });
document.addEventListener('mouseup',()=>{
  if(pDrag){ pDrag=false; bwrap.classList.remove('drag'); tip.classList.remove('show'); }
  if(vDrag){ vDrag=false; vbw.classList.remove('drag'); }
});
setVol(1); 
var paths=[SRC,'../'+SRC,'../../'+SRC,'../assets/'+SRC,'assets/'+SRC], pi=0;
function tn(){ if(pi>=paths.length){tcur.textContent='ERROR';return;} au.src=paths[pi++]; au.load(); }
au.onerror=tn; tn();
});
}
if(document.readyState==="loading") document.addEventListener("DOMContentLoaded",initPlayers);
else initPlayers();