/* The Drover dining room (pixel art, 160x90 grid). drover.back(R,G,p) -> wall/floor/fireplace/chairs; drover.front(R,G,p) -> table + toggleable items */
window.drover={
 back(R,G,p){const g=G(p);
  R(g,0,0,160,66,'#d8c8a2');
  for(let i=0;i<300;i++){const x=(i*37)%158,y=(i*53)%62;R(g,x,y,2,1,i%3?'#cdbb92':'#e4d6b4')}
  R(g,0,0,160,7,'#2e1d14');R(g,0,7,160,3,'#47301f');R(g,0,10,160,2,'#b9a67e');
  R(g,96,2,12,2,'#f6ecc8');R(g,94,3,16,1,'#fff6d8');
  R(g,0,66,160,24,'#2a2830');
  for(let y=67,r=0;y<90;y+=3,r++)for(let x=(r%2)*4;x<160;x+=8){R(g,x,y,3,1,'#3a3844');R(g,x+4,y+1,2,1,'#1e1c22')}
  R(g,0,66,160,1,'#1a1418');
  const pa=G(g);pa.setAttribute('transform','translate(0,11)');
  /* bison painting */
  R(pa,56,13,28,18,'#6a4a28');R(pa,57,14,26,16,'#8a7a60');R(pa,57,14,26,5,'#a89878');
  R(pa,60,21,14,6,'#3a2c20');R(pa,62,19,6,3,'#3a2c20');R(pa,73,22,5,4,'#3a2c20');R(pa,76,21,1,2,'#d8c8a0');R(pa,61,26,2,3,'#3a2c20');R(pa,71,26,2,3,'#3a2c20');
  const ch=G(g);ch.setAttribute('transform','translate(0,10)');
  /* framed chaps */
  R(ch,122,12,24,28,'#c9a45a');R(ch,123,13,22,26,'#e8dcc0');
  R(ch,126,17,7,18,'#c8b698');R(ch,135,17,7,18,'#c8b698');
  for(let y=18;y<35;y+=2){R(ch,127+(y%4),y,1,1,'#a8987a');R(ch,136+(y%4),y,1,1,'#a8987a')}
  R(ch,125,15,18,2,'#8a5a30');R(ch,130,15,3,2,'#e8c04a');
  const fp=G(g);fp.setAttribute('transform','translate(0,8)');
  /* fireplace: stucco dome */
  [[26,23,33,1],[27,20,36,1],[28,18,38,1],[29,16,40,2],[31,14,42,2],[33,13,43,3],[36,12,44,20]].forEach(r=>{R(fp,r[1],r[0],r[2]-r[1],r[3],'#eadcbc');const sw=Math.min(5,r[2]-r[1]);R(fp,r[2]-sw,r[0],sw,r[3],'#cdbc98')});
  /* brick arch ring */
  [[36,22,36],[37,20,38],[38,18,40],[39,17,41]].forEach(r=>R(fp,r[1],r[0],r[2]-r[1],1,'#b5673a'));
  R(fp,17,40,24,18,'#b5673a');
  for(let y=36;y<58;y+=3){R(fp,17,y,24,1,'#8c4a2b');for(let x=(y%2?18:20);x<41;x+=4)R(fp,x,y+1,1,2,'#8c4a2b')}
  [[40,24,34],[41,22,36],[42,21,37]].forEach(r=>R(fp,r[1],r[0],r[2]-r[1],1,'#17100e'));
  R(fp,21,43,16,15,'#17100e');R(fp,23,50,12,7,'#241814');
  g.fire=G(fp);R(g.fire,26,55,5,2,'#e8742a');R(g.fire,31,56,3,1,'#f7c948');R(g.fire,28,54,2,1,'#f7c948');g.fire.setAttribute('opacity','.3');
  /* hearth bowl */
  [[56,8,48],[57,8,48],[58,9,47],[59,10,46],[60,11,45],[61,13,43],[62,16,40]].forEach((r,i)=>{R(fp,r[1],r[0],r[2]-r[1],1,i%2?'#8c4a2b':'#b5673a')});
  for(let y=56;y<63;y++)for(let x=(y%2?10:12);x<46;x+=4)if(x>=[8,8,9,10,11,13,16][y-56]&&x<[48,48,47,46,45,43,40][y-56])R(fp,x,y,1,1,'#d8c8a8');
  R(fp,8,56,40,1,'#c97a48');
  /* mantel and longhorns */
  R(fp,9,23,40,3,'#2e1d14');R(fp,9,23,40,1,'#4a3220');
  R(fp,15,20,28,3,'#c9a45a');R(fp,15,22,28,1,'#8a6a30');
  R(fp,13,18,3,3,'#c9a45a');R(fp,12,16,2,3,'#e8d8a0');R(fp,42,18,3,3,'#c9a45a');R(fp,45,16,2,3,'#e8d8a0');
  R(fp,24,20,3,3,'#8a4a28');R(fp,32,20,3,3,'#8a4a28');
  const cs=G(g);cs.setAttribute('transform','translate(0,4)');
  /* chairs */
  [60,88].forEach(x=>{R(cs,x-1,40,20,22,'#3a1f14');R(cs,x+1,42,2,18,'#4e2c1c');R(cs,x+5,42,2,18,'#4e2c1c');R(cs,x+9,42,2,18,'#4e2c1c');R(cs,x+13,42,2,18,'#4e2c1c');R(cs,x-1,40,20,1,'#5a3420')});
  return g},
 front(R,G,p){const g=G(p);g.setAttribute('transform','translate(0,4)');
  R(g,46,53,70,4,'#d29a55');R(g,46,53,70,1,'#e8b878');
  R(g,46,57,70,14,'#7a4a24');R(g,46,57,70,1,'#5a3418');
  R(g,48,71,3,6,'#4a2a14');R(g,111,71,3,6,'#4a2a14');R(g,46,77,70,1,'#00000044');
  R(g,70,48,4,5,'#bcd8e8');R(g,70,48,4,1,'#e8f4fa');R(g,100,48,4,5,'#bcd8e8');R(g,100,48,4,1,'#e8f4fa');
  R(g,52,52,9,1,'#111');R(g,106,52,9,1,'#111');
  R(g,77,49,4,4,'#f0e8d0');R(g,78,47,2,2,'#f7c948');
  const sh=(on=>{const q=G(g);q.style.display='none';return q});
  const wine=sh();R(wine,82,47,5,4,'#8a1c3a');R(wine,82,46,5,1,'#e8e8e8');R(wine,84,51,1,3,'#e8e8e8');R(wine,83,54,3,1,'#e8e8e8');
  const coke=sh();R(coke,106,47,5,6,'#3a1a10');R(coke,106,47,5,1,'#e8e8e8');R(coke,109,44,1,4,'#e8e8e8');
  const plates=sh();[[62,16],[92,16]].forEach(a=>{R(plates,a[0],52,a[1],2,'#f4f4f4');R(plates,a[0]+3,50,9,3,'#6a2e1a');R(plates,a[0]+3,50,9,1,'#8a4a2a');R(plates,a[0]+11,51,3,2,'#6aa04a')});
  const check=sh();R(check,82,50,10,3,'#111');R(check,83,49,7,1,'#f4f4f4');
  const card=sh();R(card,86,49,6,3,'#e8c04a');R(card,86,50,6,1,'#7a5a10');
  return {g,wine,coke,plates,check,card,show:(q,on)=>{q.style.display=on?'inline':'none'}}}
};
