/* Talking mouths for cast sprites: DC.mouth(spriteGroup, look) -> setter(open); DC.openRows(headRows); DC.talkOpen(lines, who, t) */
(function(){const DC=window.DC,NS='http://www.w3.org/2000/svg',QC='#5a1818';
function cells(rows){let r=-1,ch=null;
 for(const c of ['M','P','W']){for(let y=6;y<12&&y<rows.length;y++)if(rows[y].includes(c)){r=y;ch=c;break}if(r>=0)break}
 if(r<0||r+1>=rows.length)return null;
 const x0=rows[r].indexOf(ch),x1=rows[r].lastIndexOf(ch),w=x1-x0+1;
 return w>=4?{x:x0+1,y:r,w:w-2}:{x:x0,y:r,w};}
DC.openRows=function(rows){const c=cells(rows);if(!c)return rows;const o=rows.slice();
 for(let y=c.y;y<c.y+2;y++){const a=o[y].split('');for(let x=c.x;x<c.x+c.w;x++)a[x]='Q';o[y]=a.join('')}return o};
DC.openPal=p=>Object.assign({},p,{Q:QC});
DC.mouth=function(g,look){const c=cells(look.rows);if(!c)return()=>{};
 const o=document.createElementNS(NS,'g');o.style.display='none';
 const r=document.createElementNS(NS,'rect');r.setAttribute('x',c.x);r.setAttribute('y',c.y);r.setAttribute('width',c.w);r.setAttribute('height',2);r.setAttribute('fill',QC);o.appendChild(r);g.appendChild(o);
 return open=>{o.style.display=open?'inline':'none'}};
DC.talkOpen=function(lines,who,t){for(const ln of lines){if(ln.p!==who)continue;
 const d=Math.min((ln.b-ln.a)*.7,ln.t.length*.045);if(t>=ln.a&&t<ln.a+d)return Math.floor((t-ln.a)*9)%2==0}return false};
})();
