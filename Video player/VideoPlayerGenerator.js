if(!document.getElementById('vp-gf')){var lk=document.createElement('link');lk.id='vp-gf';lk.rel='stylesheet';lk.href='https://fonts.googleapis.com/css2?family=Space+Mono&display=swap';document.head.appendChild(lk);}
var vpThemes={
morado:{c1:"#8b5cf6",c2:"#7c3aed",c3:"#5b21b6",c4:"#a78bfa",text:"#a78bfa",text2:"#6d28d9",glow:"rgba(139,92,246,",b1:"#0b0618",b2:"#140a28"},
rojo:{c1:"#e8465e",c2:"#d6364d",c3:"#a91f35",c4:"#f87184",text:"#fb7185",text2:"#e8465e",glow:"rgba(232,70,94,",b1:"#1a0609",b2:"#2a0a0f"},
azul:{c1:"#3b82f6",c2:"#2563eb",c3:"#1740bb",c4:"#60a5fa",text:"#4b9eff",text2:"#2e6da4",glow:"rgba(59,130,246,",b1:"#07101e",b2:"#0b1628"},
verde:{c1:"#22c55e",c2:"#16a34a",c3:"#15803d",c4:"#4ade80",text:"#34d399",text2:"#16a34a",glow:"rgba(34,197,94,",b1:"#041205",b2:"#040F05"},
naranja:{c1:"#fb923c",c2:"#f97316",c3:"#ea580c",c4:"#fdba74",text:"#fdba74",text2:"#fb923c",glow:"rgba(249,115,22,",b1:"#1E1507",b2:"#1e1407"}
};
function initVP(){document.querySelectorAll('.vp-host').forEach(function(host){
if(host.shadowRoot)return;
var themeName=host.dataset.theme||'azul';
var t=vpThemes[themeName]||vpThemes.azul;
var SRC=host.dataset.video||'video1.mp4',root=host.attachShadow({mode:'open'});
var css=':host{display:block;width:100%;height:100%;font-family:"Space Mono",monospace;}*{box-sizing:border-box;margin:0;padding:0;border:0;background:none;font:inherit;outline:none;}.sh{width:100%;height:100%;background:linear-gradient(135deg,#e21e1e,#e21e1e);border-radius:var(--R,10px);box-shadow:inset 0 0 0 1px rgba(59,130,246,.15),0 4px 24px rgba(0,0,0,.55);display:flex;flex-direction:column;overflow:hidden;}.vw{flex:1 1 0;min-height:0;position:relative;background:#000;cursor:pointer;overflow:hidden;}video{width:100%;height:100%;object-fit:contain;display:block;}.ov{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(4,12,24,.38);transition:opacity .2s;pointer-events:none;}.ov.h{opacity:0;}.ob{width:var(--OB,40px);height:var(--OB,40px);border-radius:50%;background:linear-gradient(145deg,#1e50e2,#2563eb);box-shadow:0 2px 18px rgba(37,99,235,.65);display:flex;align-items:center;justify-content:center;}.ob svg{width:var(--OI,16px);height:var(--OI,16px);color:#fff;}.ct{flex:0 0 auto;padding:var(--CPV,5px) var(--CPH,10px);display:flex;flex-direction:column;gap:var(--CG,4px);border-top:1px solid rgba(59,130,246,.08);background:linear-gradient(180deg,#07101e,#0b1628);}.bw{position:relative;width:100%;height:var(--BH,14px);display:flex;align-items:center;cursor:pointer;user-select:none;}.tr{position:relative;width:100%;height:var(--BW,3px);background:rgba(255,255,255,.08);border-radius:99px;}.fi{position:absolute;left:0;top:0;height:100%;width:0%;background:linear-gradient(90deg,#1740bb,#1849aa 60%,#60a5fa);border-radius:99px;box-shadow:0 0 6px rgba(59,130,246,.45);transition:width .1s linear;pointer-events:none;}.bu{position:absolute;left:0;top:0;height:100%;width:0%;background:rgba(59,130,246,.18);border-radius:99px;pointer-events:none;}.th{position:absolute;top:50%;left:0;transform:translate(-50%,-50%);width:var(--TH,10px);height:var(--TH,10px);background:#fff;border-radius:50%;box-shadow:0 0 6px rgba(59,130,246,.9);transition:transform .12s;pointer-events:none;}.bw:hover .th,.bw.d .th{transform:translate(-50%,-50%) scale(1.4);box-shadow:0 0 12px rgba(59,130,246,1);}.tp{position:absolute;bottom:calc(100% + 7px);transform:translateX(-50%);background:#040c18;box-shadow:inset 0 0 0 1px rgba(59,130,246,.35),0 4px 12px rgba(0,0,0,.6);color:#60a5fa;font-size:var(--F,8px);padding:2px 6px;border-radius:4px;white-space:nowrap;pointer-events:none;opacity:0;z-index:40;transition:opacity .1s;}.tp.s{opacity:1;}.tp::after{content:"";position:absolute;top:100%;left:50%;transform:translateX(-50%);border:3px solid transparent;border-top-color:rgba(59,130,246,.35);}.br{display:flex;align-items:center;gap:var(--G,6px);}.pb{flex-shrink:0;width:var(--B,28px);height:var(--B,28px);background:linear-gradient(145deg,#1e50e2,#2563eb);border-radius:50%;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 10px rgba(37,99,235,.55);transition:transform .14s;position:relative;overflow:hidden;}.pb::after{content:"";position:absolute;inset:0;border-radius:50%;background:linear-gradient(145deg,rgba(255,255,255,.12),transparent 60%);}.pb:hover{transform:scale(1.07);}.pb:active{transform:scale(.94);}.pb svg{width:var(--I,11px);height:var(--I,11px);color:#fff;position:relative;z-index:1;display:block;}.tl{font-family:"Space Mono",monospace;font-size:var(--F,8px);color:#4b9eff;letter-spacing:.04em;white-space:nowrap;line-height:1;flex-shrink:0;}.tl.e{color:#2e6da4;}.sp{flex:1 1 0;}.xb{flex-shrink:0;width:var(--VB,24px);height:var(--VB,24px);box-shadow:inset 0 0 0 1px rgba(59,130,246,.30);background:rgba(59,130,246,0.06);border-radius:var(--VR,5px);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:background .14s;}.xb:hover,.xb.o{background:rgba(59,130,246,.15);box-shadow:inset 0 0 0 1px rgba(59,130,246,.35);}.xb svg{display:block;width:var(--VI,11px);height:var(--VI,11px);color:#2e6da4;transition:color .14s;pointer-events:none;}.xb:hover svg,.xb.o svg{color:#60a5fa;}.vp{position:absolute;bottom:calc(100% + 6px);right:0;background:#040c18;box-shadow:inset 0 0 0 1px rgba(59,130,246,.2),0 6px 20px rgba(0,0,0,.65);border-radius:6px;padding:5px 8px;display:flex;align-items:center;gap:6px;width:200px;opacity:0;pointer-events:none;transform:translateY(5px);transition:opacity .15s,transform .15s;z-index:50;}.vp.o{opacity:1;pointer-events:all;transform:translateY(0);}.vc{font-family:"Space Mono",monospace;font-size:18px;color:#4b9eff;flex-shrink:0;min-width:26px;text-align:right;}.vw2{flex:1;position:relative;height:40px;display:flex;align-items:center;cursor:pointer;user-select:none;min-width:0;}.vt{position:relative;width:100%;height:10px;background:rgba(255,255,255,.07);border-radius:99px;margin-inline:8px;}.vf{position:absolute;left:0;top:0;height:100%;width:80%;background:linear-gradient(90deg,#1740bb,#3b82f6);border-radius:99px;}.vh{position:absolute;top:50%;left:80%;transform:translate(-50%,-50%);width:13px;height:13px;background:#fff;border-radius:50%;box-shadow:0 0 5px rgba(59,130,246,.8);pointer-events:none;}.vw2:hover .vh,.vw2.d .vh{transform:translate(-50%,-50%) scale(1.4);}.sh.hz{flex-direction:row;}.sh.hz .vw{flex:0 0 auto;height:100%;width:auto;aspect-ratio:16/9;}.sh.hz .ct{flex:1 1 0;min-width:0;border-top:none;border-left:1px solid rgba(59,130,246,.08);justify-content:center;}.sh.vn .tl{display:none;}';
css=css
.replace(/#1e50e2/g,t.c1)
.replace(/#2563eb/g,t.c2)
.replace(/#1740bb/g,t.c3)
.replace(/#60a5fa/g,t.c4)
.replace(/#4b9eff/g,t.text)
.replace(/#2e6da4/g,t.text2)
.replace(/#3b82f6/g,t.c4)
.replace(/#1849aa/g,t.c1)
.replace(/#07101e/g,t.b1)
.replace(/#0b1628/g,t.b2)
.replace(/#040c18/g,t.b1)
.replace(/rgba\(37,99,235,/g,t.glow)
.replace(/rgba\(59,130,246,/g,t.glow);
root.innerHTML='<style>'+css+'</style><div class="sh" id="sh"><div class="vw" id="vw"><video id="v" preload="metadata" playsinline></video><div class="ov" id="ov"><div class="ob"><svg id="op" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,3 20,12 6,21"/></svg><svg id="oq" viewBox="0 0 24 24" fill="currentColor" style="display:none"><rect x="5" y="4" width="4" height="16" rx="1"/><rect x="15" y="4" width="4" height="16" rx="1"/></svg></div></div></div><div class="ct" id="ct"><div class="bw" id="bw"><div class="tr"><div class="bu" id="bu"></div><div class="fi" id="fi"></div><div class="th" id="th"></div></div><div class="tp" id="tp">00:00</div></div><div class="br"><button class="pb" id="pb"><svg id="ip" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,3 20,12 6,21"/></svg><svg id="iq" viewBox="0 0 24 24" fill="currentColor" style="display:none"><rect x="5" y="4" width="4" height="16" rx="1"/><rect x="15" y="4" width="4" height="16" rx="1"/></svg></button><span class="tl" id="tc">00:00</span><span class="tl e">/</span><span class="tl e" id="tt">00:00</span><div class="sp"></div><div style="position:relative;flex-shrink:0;"><button class="xb" id="vb"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path id="vpa" d="M11 5L6 9H2v6h4l5 4V5zm4.54 2.46a7 7 0 0 1 0 9.08M17.97 3.03a11 11 0 0 1 0 17.94"/></svg></button><div class="vp" id="vpp"><div class="vw2" id="vw2"><div class="vt"><div class="vf" id="vfi"></div><div class="vh" id="vth"></div></div></div><span class="vc" id="vpc">80%</span></div></div><button class="xb" id="fb"><svg id="fi2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/></svg></button></div></div></div>';
var $=function(id){return root.getElementById(id);},v=$('v'),sh=$('sh'),vw=$('vw'),ov=$('ov'),op=$('op'),oq=$('oq'),pb=$('pb'),ip=$('ip'),iq=$('iq'),bw=$('bw'),fi=$('fi'),bu=$('bu'),th=$('th'),tp=$('tp'),tc=$('tc'),tt=$('tt'),vb=$('vb'),vpp=$('vpp'),vw2=$('vw2'),vfi=$('vfi'),vth=$('vth'),vpc=$('vpc'),vpa=$('vpa'),fb=$('fb'),fi2=$('fi2');
function cl(v,a,b){return Math.max(a,Math.min(b,v));}
function fm(s){if(!isFinite(s)||s<0)s=0;var h=Math.floor(s/3600),m=Math.floor((s%3600)/60),x=Math.floor(s%60);return h>0?('0'+h).slice(-2)+':'+('0'+m).slice(-2)+':'+('0'+x).slice(-2):('0'+m).slice(-2)+':'+('0'+x).slice(-2);}
function pfe(e,el){var r=el.getBoundingClientRect();return Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));}
function sc(){var W=sh.offsetWidth,H=sh.offsetHeight;if(!W||!H)return;sh.classList.toggle('hz',H<80);sh.classList.toggle('vn',W<120);var U=Math.max(4,Math.min(W/32,(H<80?H:Math.min(H*.3,60))*.72)),s=sh.style;s.setProperty('--B',cl(U*1.4,14,42)+'px');s.setProperty('--I',cl(U*.52,5,16)+'px');s.setProperty('--OB',cl(Math.min(W,H)*.18,20,60)+'px');s.setProperty('--OI',cl(Math.min(W,H)*.08,8,26)+'px');s.setProperty('--VB',cl(U*.95,12,32)+'px');s.setProperty('--VI',cl(U*.80,15,21)+'px');s.setProperty('--F',cl(U*.50,9,16)+'px');s.setProperty('--BW',cl(U*.10,2,4)+'px');s.setProperty('--BH',cl(U*.58,8,16)+'px');s.setProperty('--TH',cl(U*.30,5,11)+'px');s.setProperty('--G',cl(U*.34,3,9)+'px');s.setProperty('--CPH',cl(U*.42,4,14)+'px');s.setProperty('--CPV',cl(U*.28,2,9)+'px');s.setProperty('--CG',cl(U*.14,1,4)+'px');s.setProperty('--R',cl(U*.48,4,14)+'px');s.setProperty('--VR',cl(U*.22,3,7)+'px');}
if(window.ResizeObserver)new ResizeObserver(sc).observe(sh);else window.addEventListener('resize',sc);
document.fonts&&document.fonts.ready.then(function(){sc();setTimeout(sc,50);});sc();
function sp(on){ip.style.display=on?'none':'block';iq.style.display=on?'block':'none';op.style.display=on?'none':'block';oq.style.display=on?'block':'none';ov.classList.toggle('h',on);}
v.addEventListener('loadedmetadata',function(){tt.textContent=fm(v.duration);});
v.addEventListener('timeupdate',function(){if(pD)return;var p=v.duration?v.currentTime/v.duration:0;sb(p);tc.textContent=fm(v.currentTime);});
v.addEventListener('progress',function(){if(!v.duration)return;try{var b=v.buffered;if(b.length)bu.style.width=(b.end(b.length-1)/v.duration*100)+'%';}catch(e){}});
v.addEventListener('ended',function(){sp(false);sb(0);tc.textContent=fm(0);});
v.addEventListener('play',function(){sp(true);});v.addEventListener('pause',function(){sp(false);});
function tp2(){v.paused?v.play():v.pause();}
pb.addEventListener('click',tp2);vw.addEventListener('click',tp2);
var pD=false;
function sb(p){fi.style.width=(p*100)+'%';th.style.left=(p*100)+'%';}
function sk(p){sb(p);if(v.duration){v.currentTime=p*v.duration;tc.textContent=fm(v.currentTime);}}
bw.addEventListener('mousedown',function(e){pD=true;bw.classList.add('d');sk(pfe(e,bw));e.preventDefault();});
bw.addEventListener('mousemove',function(e){var px=e.offsetX,pc=Math.max(0,Math.min(1,px/bw.offsetWidth));tp.textContent=fm(v.duration?pc*v.duration:0);tp.classList.add('s');tp.style.left=px+'px';});
bw.addEventListener('mouseleave',function(){if(!pD)tp.classList.remove('s');});
bw.addEventListener('click',function(e){sk(pfe(e,bw));});
var vO=false,vD=false;
function sv(p){p=Math.max(0,Math.min(1,p));v.volume=p;vfi.style.width=(p*100)+'%';vth.style.left=(p*100)+'%';vpc.textContent=Math.round(p*100)+'%';vpa.setAttribute('d',p===0?'M11 5L6 9H2v6h4l5 4V5zM23 9l-6 6M17 9l6 6':p<.5?'M11 5L6 9H2v6h4l5 4V5zm4.54 2.46a7 7 0 0 1 0 9.08':'M11 5L6 9H2v6h4l5 4V5zm4.54 2.46a7 7 0 0 1 0 9.08M17.97 3.03a11 11 0 0 1 0 17.94');}
vb.addEventListener('click',function(e){e.stopPropagation();vO=!vO;vpp.classList.toggle('o',vO);vb.classList.toggle('o',vO);});
document.addEventListener('click',function(e){if(!vO)return;var c=e.composedPath();if(!c.includes(vb)&&!c.includes(vpp)){vO=false;vpp.classList.remove('o');vb.classList.remove('o');}});
vw2.addEventListener('mousedown',function(e){vD=true;vw2.classList.add('d');sv(pfe(e,vw2));e.preventDefault();e.stopPropagation();});
vw2.addEventListener('click',function(e){sv(pfe(e,vw2));e.stopPropagation();});
fb.addEventListener('click',function(){!document.fullscreenElement?(host.requestFullscreen||host.webkitRequestFullscreen).call(host):(document.exitFullscreen||document.webkitExitFullscreen).call(document);});
document.addEventListener('fullscreenchange',function(){var fs=!!document.fullscreenElement;fi2.innerHTML=fs?'<path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 0 2-2h3M3 16h3a2 2 0 0 0 2 2v3"/>':'<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>';});
document.addEventListener('mousemove',function(e){if(pD)sk(pfe(e,bw));if(vD)sv(pfe(e,vw2));});
document.addEventListener('mouseup',function(){if(pD){pD=false;bw.classList.remove('d');tp.classList.remove('s');}if(vD){vD=false;vw2.classList.remove('d');}});
sv(1);var paths=[SRC,'../'+SRC,'../../'+SRC,'assets/'+SRC],pi=0;
function tn(){if(pi>=paths.length){tc.textContent='ERR';return;}v.src=paths[pi++];v.load();}
v.addEventListener('error',tn);tn();
});}
function runVP(){
  initVP();
}
if(document.readyState==='loading'){
  document.addEventListener('DOMContentLoaded',runVP);
}else{
  runVP();
}
new MutationObserver(function(m){
  m.forEach(function(rec){
    rec.addedNodes.forEach(function(n){
      if(n.nodeType!==1)return;
      if(n.classList && n.classList.contains('vp-host')){
        initVP();
      }
      if(n.querySelectorAll){
        if(n.querySelectorAll('.vp-host').length){
          initVP();
        }
      }
    });
  });
}).observe(document.documentElement,{childList:true,subtree:true});