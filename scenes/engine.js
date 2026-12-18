/* DawnCorp cut scene engine: pixel scene on a 160x90 grid, top dialogue box with portrait,
   caption band, scanlines, blip voices. A scene file supplies cfg and calls DCScene(cfg). */
window.DCScene=function(cfg){
const NS='http://www.w3.org/2000/svg',DC=window.DC,L=DC.looks,DG=DC.dogs;
const $=s=>document.querySelector(s);
const stage=$('#stage');
const U={
 el(p,n,a){const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e},
 R(p,x,y,w,h,f){return U.el(p,'rect',{x,y,width:w,height:h,fill:f})},
 G(p){return U.el(p,'g',{})},
 TX(p,x,y,s,f,txt,anchor){const t=U.el(p,'text',{x,y,'font-size':s,fill:f,'font-family':'ps2p','text-anchor':anchor||'start'});t.textContent=txt;return t},
 spr(p,s,o){return DC.sprite(p,s,o)},
 mv(g,x,y,sc,rot,cx,cy){g.setAttribute('transform','translate('+x.toFixed(1)+','+y.toFixed(1)+')'+(sc?' scale('+sc+')':'')+(rot?' rotate('+rot+' '+cx+' '+cy+')':''))},
 clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),lerp:(a,b,k)=>a+(b-a)*k,ease:k=>k*k*(3-2*k),
 seg:(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),
 DC,L,DG,$,stage};
const HEADPAL={heidi:L.heidi_wine.pal,owner:L.owner.pal,brian:L.brian.pal,evan:L.evan_golf.pal,dawn:L.dawn_road.pal,ryan:L.ryan_shirt.pal,tyler:L.tyler_tee.pal};
const portraits=Object.assign({},cfg.portraits||{});
function portrait(who,open){const s=$('#portsvg');s.innerHTML='';U.R(s,0,0,18,18,'#290f18');
 if(portraits[who])portraits[who](s,U);
 else{U.spr(s,{rows:open?DC.openRows(DC.heads[who]):DC.heads[who],pal:DC.openPal(HEADPAL[who]||(L[who]&&L[who].pal))});s.lastChild.setAttribute('transform','translate(0,4)');U.R(s,3,16,12,2,'#e8e8e8')}}
const ctx=cfg.build(U);
const LINES=cfg.lines,TOTAL=cfg.total;let curP=null;
const dur=ln=>Math.min((ln.b-ln.a)*.7,ln.t.length*.045);
function render(t){
 cfg.render(t,ctx,U);
 if(ctx.mouths)for(const k in ctx.mouths)ctx.mouths[k](DC.talkOpen(LINES,k,t));
 let li=-1;for(let i=0;i<LINES.length;i++)if(t>=LINES[i].a&&t<LINES[i].b)li=i;
 const dlg=$('#dlg'),cb=cfg.caption;
 const capOn=cb&&t>=cb.a;
 if(capOn||t<cfg.boxFrom)dlg.style.opacity='0';
 else{dlg.style.opacity='1';
  if(li>=0){const ln=LINES[li];const op=DC.talkOpen(LINES,ln.p,t),key=ln.p+(op?'o':'c');if(curP!==key){curP=key;portrait(ln.p,op)}
   $('#port').style.visibility='visible';$('#who').textContent=ln.w;
   $('#txt').textContent=ln.t.slice(0,Math.floor(ln.t.length*U.clamp((t-ln.a)/dur(ln),0,1)))}
  else{$('#txt').textContent='';$('#who').textContent='';$('#port').style.visibility='hidden'}}
 if(cb){$('#capband').style.opacity=String(U.seg(t,cb.a,cb.a+.4));$('#capband').textContent=cb.text;$('#shade').style.opacity=String(.5*U.seg(t,cb.a,cb.a+.4))}
}
/* audio */
let AC=null,gain=null,sched=[];
function note(f,t0,d,type,v){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+.005);g.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(g);g.connect(gain);o.start(t0);o.stop(t0+d+.02);sched.push(o)}
const VOICE=Object.assign({dawn:[520,'square'],ryan:[260,'square'],tyler:[390,'triangle'],housekeeper:[330,'sawtooth']},cfg.voices||{});
function startAudio(){
 if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;AC=(()=>{try{return window.parent!==window&&window.parent.dcAudio&&window.parent.dcAudio()}catch(e){return null}})()||new C();gain=AC.createGain();gain.gain.value=.5;gain.connect(AC.destination)}
 if(AC.state=='suspended')AC.resume();
 const T0=AC.currentTime+.15;
 const mu=cfg.music||{chords:[[48,52,55],[53,57,60],[55,59,62],[48,52,55]],wave:'triangle',vol:.06,bpm:108};
 const sp=60/mu.bpm/2;
 for(let b=0;b<Math.ceil(TOTAL/(sp*8));b++){const ch=mu.chords[b%mu.chords.length];
  for(let i=0;i<8;i++){const tt=T0+(b*8+i)*sp;if(tt-T0>=TOTAL-1)break;note(440*Math.pow(2,(ch[i%3]-12-69)/12),tt,sp*.9,mu.wave,mu.vol)}}
 LINES.forEach(ln=>{const [f0,ty]=VOICE[ln.v];const d=dur(ln),n=ln.t.length;
  for(let i=0;i<n;i+=2){if(ln.t[i]==' ')continue;note(f0*Math.pow(2,[0,2,4,7,9,12,7,4][(i*7+n)%8]/12),T0+ln.a+d*i/n,.05,ty,.1)}});
 if(cfg.sfx)cfg.sfx(note,T0);
 if(cfg.caption){const c=T0+cfg.caption.a;note(660,c,.15,'square',.08);note(880,c+.15,.15,'square',.08);note(1320,c+.3,.35,'square',.08)}
}
function stopAudio(){sched.forEach(o=>{try{o.stop()}catch(e){}});sched=[]}
const EMBED=location.search.indexOf('embed=1')>=0;if(EMBED)document.head.insertAdjacentHTML('beforeend','<style>#ctl,#start{display:none!important}</style>');
let t0=null,raf=null;
window.setT=function(t){render(t);$('#tm').textContent=t.toFixed(1)+' / '+TOTAL+'s'};
function loop(now){if(t0==null)t0=now;const t=(now-t0)/1000;
 if(t>=TOTAL){if(EMBED){stopAudio();try{window.parent.postMessage({dcDone:1},'*')}catch(e){}return}window.setT(TOTAL-.01);$('#start').style.display='flex';$('#go').textContent='▶ Play again';stopAudio();return}
 window.setT(t);raf=requestAnimationFrame(loop)}
function play(){$('#start').style.display='none';stopAudio();cancelAnimationFrame(raf);startAudio();t0=null;raf=requestAnimationFrame(loop)}
$('#go').onclick=play;$('#rs').onclick=play;
const q=new URLSearchParams(location.search);
if(q.get('t')!=null){$('#start').style.display='none';document.fonts.ready.then(()=>window.setT(parseFloat(q.get('t'))))}
else if(EMBED){document.fonts.ready.then(()=>setTimeout(play,150))}
else window.setT(cfg.previewT||5);
};
