/* Shared intro player: title card typing, top dialogue box with talking portraits, end card, blip voices, soft music.
   DCIntro({day,stage,name,start,raw,voices,pals,heads,setup(U,LINES),render(t,ctx,U,LINES),sfx(note,T0,LINES),tail,previewT}) */
window.DCIntro=function(cfg){
const NS='http://www.w3.org/2000/svg',DC=window.DC,L=DC.looks,DG=DC.dogs;
const $=s=>document.querySelector(s);const stage=$('#stage');
const U={
 el(p,n,a){const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);p.appendChild(e);return e},
 R(p,x,y,w,h,f){return U.el(p,'rect',{x,y,width:w,height:h,fill:f})},
 G(p){return U.el(p,'g',{})},
 spr(p,s,o){return DC.sprite(p,s,o)},
 mv(g,x,y,sc){g.setAttribute('transform','translate('+x.toFixed(1)+','+y.toFixed(1)+')'+(sc?' scale('+sc+')':''))},
 clamp:(v,a,b)=>Math.max(a,Math.min(b,v)),lerp:(a,b,k)=>a+(b-a)*k,ease:k=>k*k*(3-2*k),
 seg:(t,a,b)=>Math.max(0,Math.min(1,(t-a)/(b-a))),DC,L,DG,$,stage};
const {R,seg,clamp}=U;const S0=3.4;
const LINES=[];(function(){let t=cfg.start;cfg.raw.forEach(r=>{const d=1.6+r[2].split(' ').length/3.5+(r[3]||0);LINES.push({a:t,b:t+d,w:r[1],t:r[2],v:r[0],p:r[0]});t+=d+.25+(r[4]||0)})})();
const END_A=LINES[LINES.length-1].b+.4,TOTAL=Math.ceil(END_A+(cfg.tail||4.4));
const ctx=cfg.setup(U,LINES,{END_A,TOTAL,S0});
function portrait(who,open){const s=$('#portsvg');s.innerHTML='';R(s,0,0,18,18,'#290f18');
 const hk=(cfg.heads||{})[who]||who;
 U.spr(s,{rows:open?DC.openRows(DC.heads[hk]):DC.heads[hk],pal:DC.openPal(cfg.pals[who])});s.lastChild.setAttribute('transform','translate(0,4)');R(s,3,16,12,2,'#e8e8e8')}
let curP=null;
function render(t){
 const title=$('#title'),dn=cfg.day;
 if(t<S0){title.style.display='block';
  const n=Math.floor(seg(t,.3,1.2)*dn.length);$('#tt').textContent=dn.slice(0,n)+((t*2%1<.5)&&n<dn.length?'█':'');
  $('#tl').style.opacity=t>1.4?'1':'0';$('#fill').style.width=(seg(t,1.4,3.0)*100)+'%'}
 else title.style.display='none';
 cfg.render(t,ctx,U,LINES);
 if(ctx.mouths)ctx.mouths.forEach(m=>m[0](DC.talkOpen(LINES,m[1],t)));
 let li=-1;for(let i=0;i<LINES.length;i++)if(t>=LINES[i].a&&t<LINES[i].b)li=i;
 const dlg=$('#dlg');
 if(t<S0||t>=END_A||(ctx.hideBox&&ctx.hideBox(t)))dlg.style.opacity='0';
 else{dlg.style.opacity='1';
  if(li>=0){const ln=LINES[li];
   const op=DC.talkOpen(LINES,ln.p,t),key=ln.p+(op?'o':'c');if(curP!==key){curP=key;portrait(ln.p,op)}
   $('#port').style.visibility='visible';$('#who').textContent=ln.w;
   const dur=Math.min((ln.b-ln.a)*.7,ln.t.length*.045);
   $('#txt').textContent=ln.t.slice(0,Math.floor(ln.t.length*clamp((t-ln.a)/dur,0,1)))}
  else{$('#txt').textContent='';$('#who').textContent='';$('#port').style.visibility='hidden'}}
 $('#endc').style.opacity=String(seg(t,END_A,END_A+.5));
 $('#press').style.visibility=(t>END_A+1.2&&Math.floor(t*2)%2==0)?'hidden':'visible';
}
let AC=null,gain=null,sched=[];
function note(f,t0,d,type,v){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.value=f;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(v,t0+.005);g.gain.exponentialRampToValueAtTime(.0001,t0+d);o.connect(g);g.connect(gain);o.start(t0);o.stop(t0+d+.05);sched.push(o)}
const VOICE=Object.assign({dawn:[520,'square']},cfg.voices||{});
function startAudio(){
 if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;AC=(()=>{try{return window.parent!==window&&window.parent.dcAudio&&window.parent.dcAudio()}catch(e){return null}})()||new C();gain=AC.createGain();gain.gain.value=.5;gain.connect(AC.destination)}
 if(AC.state=='suspended')AC.resume();
 const T0=AC.currentTime+.15;
 for(let i=0;i<7;i++)note(660,T0+.3+i*.13,.06,'square',.06);
 for(let i=0;i<10;i++)note(440+i*60,T0+1.5+i*.15,.07,'square',.05);
 note(880,T0+3.1,.15,'square',.07);
 const bpm=108,sp=60/bpm/2,chords=[[48,52,55],[53,57,60],[55,59,62],[48,52,55]];
 for(let b=0;b<Math.ceil((TOTAL-S0)/(sp*8));b++){const ch=chords[b%4];
  for(let i=0;i<8;i++){const tt=T0+S0+(b*8+i)*sp;if(tt-T0>=TOTAL)break;note(440*Math.pow(2,(ch[i%3]-12-69)/12),tt,sp*.9,'triangle',.06)}}
 LINES.forEach(ln=>{const [f0,ty]=VOICE[ln.v];const dur=Math.min((ln.b-ln.a)*.7,ln.t.length*.045),n=ln.t.length;
  for(let i=0;i<n;i+=2){if(ln.t[i]==' ')continue;note(f0*Math.pow(2,[0,2,4,7,9,12,7,4][(i*7+n)%8]/12),T0+ln.a+dur*i/n,.05,ty,.1)}});
 if(cfg.sfx)cfg.sfx(note,T0,LINES,{END_A,TOTAL});
 note(660,T0+END_A,.15,'square',.08);note(880,T0+END_A+.15,.15,'square',.08);note(1320,T0+END_A+.3,.35,'square',.08);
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
else window.setT(cfg.previewT||10);
};
