/* Pixel rooms: boardroom (Thursday) and airport terminal (Friday morning). 160x90 grid; dialogue box covers y<22. */
window.boardroom={
 back(R,G,p){const g=G(p);
  R(g,0,0,160,66,'#b9c0cc');for(let i=0;i<200;i++){R(g,(i*41)%158,(i*29)%60,2,1,i%2?'#aeb6c3':'#c4cad6')}
  R(g,0,0,160,8,'#e6e6ea');R(g,0,8,160,1,'#8a90a0');
  R(g,0,50,160,16,'#5a3a24');R(g,0,50,160,1,'#7a5234');for(let x=0;x<160;x+=12)R(g,x,52,1,14,'#4a2e1a');
  R(g,0,66,160,24,'#33415f');for(let y=67,r=0;y<90;y+=4,r++)for(let x=(r%2)*6;x<160;x+=12)R(g,x,y,6,1,'#3d4c6c');
  R(g,0,66,160,1,'#1c2438');
  /* window with skyline */
  R(g,6,24,48,32,'#e8e8ec');R(g,8,26,44,28,'#8fc0e8');R(g,8,26,44,10,'#a8d0ee');
  [[10,40,6,14],[18,34,7,20],[27,42,5,12],[34,36,8,18],[44,41,6,13]].forEach(a=>{R(g,a[0],a[1],a[2],a[3],'#5a6a88');for(let y=a[1]+2;y<a[1]+a[3]-1;y+=3)R(g,a[0]+1,y,1,1,'#f4e8a8')});
  R(g,29,26,2,28,'#e8e8ec');R(g,8,39,44,2,'#e8e8ec');
  /* clock */
  R(g,118,27,13,13,'#2a2a30');R(g,119,28,11,11,'#f4f4f0');R(g,124,29,1,5,'#222');R(g,124,33,4,1,'#222');R(g,124,33,1,1,'#c02a2a');
  /* framed chart */
  R(g,62,25,26,16,'#3a2a1c');R(g,63,26,24,14,'#e8e8e0');[[66,34,3,5],[71,31,3,8],[76,28,3,11],[81,30,3,9]].forEach(a=>R(g,a[0],a[1],a[2],a[3],'#3a8a5a'));
  /* chairs behind the table */
  [[76,'#5a3a40'],[104,'#7a2a2a'],[132,'#5a3a40']].forEach(c=>{R(g,c[0]-1,38,20,24,c[1]);R(g,c[0]-1,38,20,2,'#00000033');R(g,c[0]+3,42,12,16,'#00000022')});
  return g},
 front(R,G,p){const g=G(p);
  R(g,54,54,96,4,'#7a4a2a');R(g,54,54,96,1,'#9a6a40');
  R(g,54,58,96,12,'#4a2c18');R(g,54,58,96,1,'#2a180c');R(g,56,70,3,6,'#2a180c');R(g,145,70,3,6,'#2a180c');R(g,54,76,96,1,'#00000044');
  [[60,50,9,4],[74,51,8,3],[122,50,9,4],[136,51,8,3]].forEach(a=>{R(g,a[0],a[1],a[2],a[3],'#f4f4f4');R(g,a[0],a[1]+a[3]-1,a[2],1,'#c8c8c8')});
  R(g,88,50,6,4,'#f4f4f4');R(g,126,47,2,3,'#3a6fb8');
  const paper=G(g);R(paper,92,50,14,4,'#f8f8f4');R(paper,92,53,14,1,'#c8c8c8');R(paper,95,52,8,1,'#9a9a9a');
  const sig=G(paper);[[96,51],[97,50],[98,51],[99,50],[100,51],[101,51],[102,50]].forEach(a=>R(sig,a[0],a[1],1,1,'#1a2a8a'));sig.style.display='none';
  const pen=G(g);R(pen,0,0,5,1,'#1a1a1a');R(pen,0,0,1,1,'#e8c04a');
  return {g,paper,sig,pen}}
};
window.airport={
 back(R,G,p){const g=G(p);const sv=p.ownerSVGElement||p,df=document.createElementNS('http://www.w3.org/2000/svg','defs');df.innerHTML='<filter id="blur"><feGaussianBlur stdDeviation="0.5"/></filter>';sv.appendChild(df);
  R(g,0,0,160,66,'#d8dce4');R(g,0,0,160,8,'#4a505c');for(let x=6;x<160;x+=26)R(g,x,2,14,2,'#f4f4e8');
  R(g,0,8,160,1,'#2a2e38');
  /* big windows + tarmac */
  R(g,70,22,90,40,'#aab0bc');R(g,72,24,86,36,'#8fc8f0');R(g,72,24,86,10,'#b0daf6');R(g,72,46,86,14,'#6a6e78');R(g,72,46,86,1,'#8a8e98');
  R(g,72,54,86,1,'#d8c84a');
  [100,128].forEach(x=>R(g,x,22,2,40,'#aab0bc'));
  g.planeWin=G(g);
  /* departures board (blurry, unreadable) */
  const bd=G(g);R(bd,6,22,58,30,'#14161c');R(bd,6,22,58,2,'#3a3e4a');
  for(let r=0;r<6;r++){for(let c=0;c<5;c++){const w=3+((r*7+c*5)%7);R(bd,9+c*11,27+r*4,w,2,(r+c)%3?'#e8b83a':'#e8e8d8')}}
  bd.setAttribute('opacity','.8');bd.setAttribute('filter','url(#blur)');
  /* floor */
  R(g,0,66,160,24,'#b6b2a6');for(let y=67,r=0;y<90;y+=4,r++)for(let x=(r%2)*8;x<160;x+=16)R(g,x,y,8,4,'#c2beb2');
  R(g,0,66,160,1,'#7a766a');R(g,0,80,160,4,'#3a5a8a');R(g,0,80,160,1,'#5a7aaa');
  return g},
 seats(R,G,p,x,y,n){const g=G(p);for(let i=0;i<n;i++){const sx=x+i*13;R(g,sx,y,11,10,'#2a4a8a');R(g,sx,y,11,2,'#4a6aaa');R(g,sx+1,y+10,2,8,'#2a2a30');R(g,sx+8,y+10,2,8,'#2a2a30');R(g,sx,y+10,11,3,'#1a3a7a')}return g},
 plane(R,G,p){const g=G(p);
  R(g,0,6,34,7,'#f4f4f4');R(g,34,7,4,5,'#f4f4f4');R(g,38,8,2,3,'#e8e8e8');R(g,0,12,34,1,'#c8ccd4');
  R(g,0,0,3,7,'#2a4a8a');R(g,3,3,3,4,'#2a4a8a');
  R(g,14,12,14,2,'#c8ccd4');R(g,20,13,6,3,'#9aa0aa');
  for(let x=8;x<32;x+=3)R(g,x,8,1,1,'#3a5a8a');
  return g}
};
