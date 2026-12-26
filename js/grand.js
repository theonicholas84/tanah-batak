(()=>{
const $=id=>document.getElementById(id);
// Simpanan lama (40 wilayah) ditambah wilayah baru.
load=function(){try{const v=JSON.parse(localStorage.getItem('batakV205'));if(!v?.regions)return;
 if(v.regions.length===baseCount){v.regions.push(...JSON.parse(freshRegions));MY.forEach((m,j)=>v.regions[baseCount+j].realm=m[1]);
  MY_REALMS.forEach((_,i)=>v.realms?.push({cash:120+i*15,tech:[],research:0,army:0,relation:0,pact:false}));}
 if(v.regions.length!==names.length)return;S=v;normalize();render();}catch(e){note('Save tidak dapat dibaca');render();}};
// Kelompok kepentingan: kekuatan politik dan kepuasan.
const groups=()=>{const own_=own().length,m=S.regions[0].b;return [
 ['Raja adat','♛',30,(S.leg-50)/5],
 ['Datu','✺',15,4-S.army/25],
 ['Parhauma','🌾',25+own_,(12-S.tax)/1.5],
 ['Partiga-tiga','⚖',10+S.companies.length*3,(10-(S.tariff||0))/2],
 ['Ulubalang','⚔',8+S.army/8,S.army/10-3]].map(g=>[g[0],g[1],g[2],Math.round(clamp(g[3],-10,10))]);};
const mood=()=>{const g=groups(),t=g.reduce((s,x)=>s+x[2],0);return g.reduce((s,x)=>s+x[2]*x[3],0)/t;};
const DEC={gotong:['Gotong royong','Output +10%'],pesta:['Pesta adat','Legitimasi +0,2/bulan']};
window.decree=k=>{const r=S.regions[selected];if(!r.own||!DEC[k])return;r.decree=r.decree===k?null:k;render();};
const out=developmentOutput;developmentOutput=(r,i)=>out(r,i)*(r.decree==='gotong'?1.1:1);
const t0=tick;tick=function(){const m=S.month;t0();if(S.month===m)return;
 let d=mood()*.03;own().forEach(r=>{if(!r.decree)return;if(S.adm<.5){r.decree=null;return;}S.adm-=.5;if(r.decree==='pesta')d+=.2;});
 S.leg=clamp(S.leg+d,0,100);render();};
tabs.push('Interest','Decree');menus[0].push(tabs.indexOf('Interest'));menus[2].push(tabs.indexOf('Decree'));
Object.assign(labels194,{Interest:'Golongan',Decree:'Dekrit'});
const base=render;render=function(){base();
 const sea=$('map').querySelector('rect');if(sea){sea.setAttribute('x',-700);sea.setAttribute('y',-600);sea.setAttribute('width',2600);sea.setAttribute('height',1900);}
 decorate();
 if(!panelOpen||(tab!=='Interest'&&tab!=='Decree'))return;
 const p=$('panel'),bar=p.querySelector('.sub21');let h;
 if(tab==='Interest')h='<h2>Golongan</h2><p>Kepuasan tertimbang '+mood().toFixed(1)+' · legitimasi '+(mood()*.03).toFixed(2)+'/bulan</p>'+groups().map(([n,i,c,a])=>`<div class="tile ig"><span class="medal">${i}</span><div><b>${n}</b><small>Pengaruh ${Math.round(c)} · Kepuasan ${a>0?'+':''}${a}</small><div class="meter"><div style="width:${(a+10)*5}%;background:${a<0?'#d57659':'#65c5a5'}"></div></div></div></div>`).join('')+'<p>Pajak, tarif, tentara dan legitimasi mengubah kepuasan.</p>';
 else{const r=S.regions[selected];h='<h2>Dekrit · '+r.n+'</h2>'+(r.own?Object.entries(DEC).map(([k,[n,t]])=>`<div class="tile"><b>${n}</b><p>${t} · 0,5 ADM/bulan</p>${btn(r.decree===k?'Cabut':'Berlakukan',`decree('${k}')`)}</div>`).join(''):'<p>Pilih wilayahmu sendiri di peta.</p>');}
 p.innerHTML=h;if(bar)p.prepend(bar);};
// Hiasan peta: halo pantai, sungai, Danau Toba, nama laut.
function decorate(){const svg=$('map'),first=svg.querySelector('polygon.region');if(!first||svg.querySelector('#coast'))return;
 const path=d=>geo(d);
 first.insertAdjacentHTML('beforebegin','<g id="coast" pointer-events="none" stroke-linejoin="round">'+[[9,.18],[5,.3],[2.4,.7]].map(([w,o])=>`<g fill="#e9dfb8" stroke="#e9dfb8" stroke-width="${w}" opacity="${o}">${shapes.map(s=>`<polygon points="${s}"/>`).join('')}</g>`).join('')+'</g>');
 const line=d=>`<polyline points="${path(d)}" fill="none" stroke="#5d93a0" stroke-width=".8" stroke-linecap="round"/>`;
 const sea=(a,t)=>{const [x,y]=path(a).split(',');return `<text class="sealabel" x="${x}" y="${y}">${t}</text>`;};
 svg.insertAdjacentHTML('beforeend','<g pointer-events="none">'+line('99.4,2 99.9,2.3 100.2,2.7 100.8,2.2')+line('101.4,-1 102.2,-1.5 103,-1.4 103.8,-1.1')+line('103.2,-3.2 104,-3 104.8,-2.4')+line('102,4.6 102.6,3.8 103.4,3.5')+line('113,2 112.3,2.3 111.3,2.2')+
 `<polygon points="${path('98.55,2.9 98.9,2.85 99.15,2.4 98.8,2.35')}" fill="#6fa3ae" stroke="#e9dfb8" stroke-width=".5"/>`+sea('99.2,4.4','Selat Malaka')+sea('96.8,-2.2','Samudra Hindia')+sea('106.8,3.5','Laut Cina Selatan')+'</g>');}
// Kamera halus: interpolasi viewBox.
const svg=$('map'),jump=applyZoom;let shown=svg.getAttribute('viewBox').split(' ').map(Number),raf;
applyZoom=function(){jump();const to=svg.getAttribute('viewBox').split(' ').map(Number);cancelAnimationFrame(raf);
 if(svg.classList.contains('dragging')||matchMedia('(prefers-reduced-motion:reduce)').matches){shown=to;return;}
 svg.setAttribute('viewBox',shown.join(' '));let last=performance.now();
 const step=now=>{const k=1-Math.exp(-(now-last)/80);last=now;shown=shown.map((v,i)=>v+(to[i]-v)*Math.max(0,k));
  const done=shown.every((v,i)=>Math.abs(v-to[i])<.1);if(done)shown=to;svg.setAttribute('viewBox',shown.join(' '));if(!done)raf=requestAnimationFrame(step);};
 raf=requestAnimationFrame(step);};
render();
})();
