// Lapisan tampilan saja: tidak mengubah aturan permainan atau data simpanan.
(()=>{
const head=document.querySelector('header'),main=document.querySelector('main');
const clock=document.createElement('div');clock.id='clock';
const keys=[...head.querySelectorAll(':scope>button:not(#flag206)')];
clock.innerHTML='<span id="date"></span>';clock.append(...keys);
clock.insertAdjacentHTML('beforeend','<div id="days"><i></i></div>');head.append(clock);
const mark=n=>{document.body.dataset.speed=n;keys.slice(0,3).forEach((b,i)=>b.classList.toggle('on',[0,1,3][i]===n));};
const oldSpeed=speed;speed=function(n){oldSpeed(n);mark(n);};mark(0);
main.insertAdjacentHTML('beforeend',[1,2,3,4].map(i=>`<i class="corner c${i}"></i>`).join('')+
'<svg id="compass" viewBox="0 0 100 100"><circle cx="50" cy="50" r="38" fill="none" stroke="#4b3826" stroke-width="1.5"/><g><path d="M50 4L57 43 96 50 57 57 50 96 43 57 4 50 43 43Z" fill="#4b3826"/><path d="M50 4L57 43H43Z" fill="#8c2f24"/></g></svg>');
document.body.insertAdjacentHTML('beforeend','<div id="toast" role="status"></div>');
const toast=document.getElementById('toast');
let prev=[],lastTab='',lastLog=S.log;
const base=render;
render=function(){
 base();
 const st=document.getElementById('stats'),d=st.querySelector(':scope>b');
 if(d)document.getElementById('date').textContent=d.textContent;
 st.querySelectorAll('button').forEach((b,i)=>{
  const t=b.lastChild.textContent,v=parseFloat(t.replace(/\./g,'').replace(',','.'));
  if(prev[i]&&prev[i].t!==t&&!isNaN(v))b.classList.add(v>=prev[i].v?'up':'down');
  prev[i]={t,v};
 });
 const p=document.getElementById('panel'),key=panelOpen?tab:'';
 if(key!==lastTab){p.classList.remove('enter');void p.offsetWidth;p.classList.add('enter');lastTab=key;}
 if(S.log&&S.log!==lastLog){lastLog=S.log;toast.textContent=S.log;toast.classList.remove('show');void toast.offsetWidth;toast.classList.add('show');}
};
// Pintasan: Spasi jeda/jalan, 1 dan 2 kecepatan, Esc tutup panel.
document.addEventListener('keydown',e=>{
 if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||/INPUT|SELECT|TEXTAREA/.test(e.target.tagName)||document.getElementById('campaign206'))return;
 if(e.code==='Space'){e.preventDefault();speed(document.body.dataset.speed==='0'&&!S.event?1:0);}
 else if(e.key==='1'&&!S.event)speed(1);
 else if(e.key==='2'&&!S.event)speed(3);
 else if(e.key==='Escape'&&panelOpen)togglePanel();
});
render();
})();
