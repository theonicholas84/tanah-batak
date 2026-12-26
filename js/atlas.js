const get21=id=>document.getElementById(id);
const menus=[
 ['♛','Negara',0,7,17,11,14],['♟','Rakyat',1,16],['▥','Bangun',2,8],
 ['⚖','Pasar',3,18,13],['⚔','Militer',4,19],['⚑','Diplomasi',5,15],
 ['✧','Riset',6],['✦','Jurnal',12,10,9]
];
Object.assign(labels194,{Government:'Pemerintah',Chronicle:'Sejarah','National Ideas':'Ide negara',Modifiers:'Efek',Crisis:'Konflik',RegionalTrade:'Rute',Statecraft:'Hukum',Kingdoms:'Negeri'});
function go21(t){
 tab=t;panelOpen=true;get21('panel').scrollTop=0;render();
}
function openWar(){
 const c=sc204().crisis;
 if(c)focusProvince201(c.target,5);
 go21('Crisis');
}
function muster(){
 if(S.army||S.cash<15||freeManpower()<15||S.event||S.month>=end205)return;
 S.cash-=15;S.army=15;note('Lima belas penjaga huta dipanggil.');render();
}
const old21=render;
render=function(){
 const p=get21('panel'),scroll=p.scrollTop;
 old21();
 const c=sc204().crisis,f=front(c),r=S.regions[selected],e=economy(),s=sc204();
 const group=menus.find(m=>m.slice(2).includes(tabs.indexOf(tab)));
 get21('nav').innerHTML=menus.map(m=>`<button class="${panelOpen&&group===m?'active':''}" onclick="go21(tabs[${m[2]}])"><strong>${m[0]}︎</strong><small>${m[1]}</small></button>`).join('')+btn('⚔︎<small>Konflik</small>','openWar()');
 get21('stats').innerHTML=[['Kas',fmt(S.cash)+' G',13],['PDB',fmt(e.gdp*12),3],['Penduduk',fmt(pop()),1],['Legitimasi',fmt(S.leg),7],['ADM',fmt(S.adm),17],['TECH',fmt(S.tp),6],['Pasukan',S.army,4]].map(([n,v,i])=>btn('<small>'+n+'</small>'+v,'go21(tabs['+i+'])')).join('')+'<b>'+['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'][S.month%12]+' '+year196()+'</b>';
 if(tab==='Crisis'){
  if(f)p.innerHTML=frontView(c);
  else{
   p.querySelector('h2').textContent='Meja perundingan';
   if(!c&&!r.own)p.innerHTML+=btn('Serang '+r.n+' · 20 G + 5 ADM','attack206('+selected+')',!!attackReason206(selected))+' '+attackReason206(selected);
   if(!c&&r.own)p.innerHTML+='<p>Pilih wilayah asing di peta untuk mengajukan tuntutan atau menyerang.</p>';
   if(!c&&s.report)p.innerHTML+='<h3>Laporan terakhir</h3>'+s.report.map(t=>'<div class="tile">'+t+'</div>').join('');
  }
 }
 if(tab==='Military'||tab==='Province'&&!r.own){
  const a=p.querySelector('.attack206');if(a)p.prepend(a);
  if(!S.army)p.insertAdjacentHTML('afterbegin','<div class="tile"><b>Penjaga huta</b><p>Saat pasukan habis, panggil 15 penjaga. Perlu 15 tenaga tersedia ('+freeManpower()+').</p>'+btn('Panggil · 15 G','muster()',S.cash<15||freeManpower()<15||!!S.event)+'</div>');
 }
 p.querySelectorAll('.closepanel').forEach(x=>x.remove());
 p.insertAdjacentHTML('afterbegin','<div class="sub21">'+(group?group.slice(2).map(i=>`<button class="${tab===tabs[i]?'active':''}" onclick="go21(tabs[${i}])">${labels194[tabs[i]]||tabs[i]}</button>`).join(''):'<b>PROVINSI</b>')+btn('✕','togglePanel()')+'</div>');
 p.scrollTop=scroll;
 get21('outliner').innerHTML=`<h3>❖ &nbsp; Warta kerajaan</h3>
 ${btn((c?'⚔ '+names[c.target]+' · '+c.left+' bln':'Dewan perang')+'<small>'+(f?'Daya tahan '+f.hp+' / '+f.res+' · '+f.ap+' PA':c?'Negosiasi':'Pasukan '+S.army+' · '+own().length+' wilayah')+'</small>','openWar()')}
 ${btn('Penelitian<small>'+(S.project?tree[S.project.i][0]+' · '+S.project.left+' bln':'Pilih teknologi')+'</small>',"go21('Technology')")}
 ${btn('Pembangunan<small>'+S.queue.length+' proyek · '+S.companies.length+' perusahaan</small>',"go21('Buildings')")}
 ${btn('Neraca bulanan<small>'+(e.revenue-e.cost>=0?'+':'')+(e.revenue-e.cost).toFixed(2)+' G</small>',"go21('Budget')")}`;
 get21('nav').lastElementChild.classList.toggle('alert21',!!c);
 atlas.querySelectorAll('title').forEach(t=>t.remove());
 atlas.querySelectorAll('.settlement193').forEach((g,i)=>g.setAttribute('transform','translate('+center193[i].join(' ')+') scale(.68)'));
 atlas.querySelectorAll('.region-label201').forEach((t,i)=>{
  t.setAttribute('y',center193[i][1]+4.6);atlas.insertBefore(t,get21('homeMarker201'));
 });
 if(c){
  const [x,y]=center193[c.target],[u,v]=center193[0];
  atlas.insertAdjacentHTML('beforeend',`<g pointer-events="none"><path class="march21" d="M${u} ${v} Q${(u+x)/2} ${Math.min(v,y)-6} ${x} ${y}" fill="none" stroke="#873627" stroke-width=".6" stroke-dasharray="2 1"/><circle cx="${x}" cy="${y}" r="3.3" stroke="#842b20" stroke-width=".55" fill="none"/></g>`);
 }
 paint21();applyZoom();
};
document.querySelector('header h1').innerHTML='Tanah Batak<small>DINASTI BALIGE</small>';
document.querySelector('.map h2').innerHTML='SUMATERA';
document.querySelectorAll('header>button:not(#flag206)').forEach((b,i)=>b.textContent=['Ⅱ','▷','▷▷','+1 bln'][i]);
render();
function paint21(){
 const layer=atlas.querySelector('.world-art193');
 if(!layer)return;
 // Settlements and relief on the same map coordinates as province labels.
 layer.insertAdjacentHTML('afterbegin',`<defs>
 <g id="hill21" stroke="#403921" stroke-width=".13" stroke-linejoin="round">
 <path d="M-5 0l3-3 1.5 1L1-5 5 0" fill="#efdb9c"/>
 <path d="M-2-3L-3 0H-1L1-5 4 0H-2Z" fill="#53462e"/>
 <path d="M1-5L.3-3 1-3.3 2-2.9Z" fill="white"/></g>
 <g id="tree21" fill="#33452d" stroke="#223626" stroke-width=".13"><path d="M0 0v-2M-1-1L0-3 1-1Z"/></g>
 <g id="huta21" stroke="#482b1e" stroke-width=".12">
 <path d="M-1.2 0v-1.8h2.4V0ZM-1 0v.6M1 0v.6" fill="#f8d79a"/>
 <path d="M-1.8-3.9Q0-2 1.8-3.9L1.3-1.6H-1.3Z" fill="#913d27"/>
 <path d="M-.32 0v-1h.64v1" fill="#583720"/></g></defs>`);
 layer.querySelectorAll('.settlement193').forEach((g,i)=>{
 const size=Math.min(6,1+Math.floor(S.regions[i].b.reduce((a,b)=>a+b,0)/3));
 g.innerHTML=`<ellipse cy=".55" rx="4.2" ry=".75" fill="#3d301f" opacity=".29"/>
 <g opacity=".46"><use href="#hill21" x="-5" y="-3"/><use href="#tree21" x="-5"/><use href="#tree21" x="4"/><use href="#tree21" x="5" y="-1"/></g>`+
 Array.from({length:size},(_,j)=>`<use href="#huta21" x="${((j%3)-1)*2.6+1}" y="${-Math.floor(j/3)*2}"/>`).join('');
 });
}
