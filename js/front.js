// A turn is one campaign month. Keep the entire front inside the existing save.
function front(c=sc204().crisis){
 if(c?.phase!=='war')return null;
 if(!c.battle){
   c.left=12;
   c.battle={ap:6,enemyAP:4,hp:100,res:100,guard:false,block:0,control:false,
    local:Math.ceil(S.regions[c.target].pop*.03),journal:['Garis depan dibuka.']};
   S.realms[c.k].relation=-60;
   lands196(c.k).forEach(r=>r.rel=-60);
 }
 return c.battle;
}
function powers(c){
 const f=front(c),k=S.realms[c.k];
 const allies=c.allies.reduce((sum,i)=>sum+S.realms[i].army*.5,0);
 return [Math.round(S.army*((c.mobilized?1.25:1)+(has(infantry)?.15:0)+(has(modern)?.2:0))+allies),
 Math.ceil((f.local+k.army)*(f.block?.72:1))];
}
function casualties(n){
 S.army=Math.max(0,S.army-n);
 let left=S.army;
 for(let i of [3,2,1,0]){
   S.units[i]=Math.min(S.units[i],Math.ceil(left/units[i][2]));
   left=Math.max(0,left-S.units[i]*units[i][2]);
 }
}
function endFront(c,result){
 const s=sc204(),k=S.realms[c.k],r=S.regions[c.target],f=front(c);
 if(result==='Menang'){
  if(c.goal==='bloc'){if(!s.bloc.includes(c.k))s.bloc.push(c.k);}
  else{r.own=true;r.realm=-1;r.ally=false;}
  const loot=Math.min(25,Math.floor(k.cash*.2));k.cash-=loot;S.cash+=loot;
  S.leg=Math.min(100,S.leg+4);result+=' · +'+loot+' G · '+(c.goal==='bloc'?'Blok diperluas':'Wilayah direbut');
 }else if(result==='Kalah'){S.leg=Math.max(0,S.leg-10);result+=' · −10 legitimasi';}
 s.report=[r.n+' · '+result,date()+' · Daya tahan '+f.hp+' / '+f.res,...f.journal.slice(0,4)];
 s.crisis=null;speed(0);note(s.report[0]);
}
const orders=[
 ['Gempur',3,'Rebut kendali darat'],
 ['Serbu logistik',4,'Curi hingga 10 G'],
 ['Bertahan',2,'Redam serangan berikutnya'],
 ['Bombardir',5,'Artileri · tanpa korban sendiri'],
 ['Blokade',4,'Armada · pertahanan −28% selama 3 bulan']
];
function canOrder(i,f){
 return S.month<end205&&!S.event&&S.army>0&&orders[i][1]<=f.ap&&
 [true,true,!f.guard,S.units[2]>0,S.units.slice(4).some(Boolean)&&!f.block][i];
}
function command(i){
 const c=sc204().crisis,f=front(c);
 if(!f||!canOrder(i,f))return;
 const k=S.realms[c.k],[a,d]=powers(c);
 f.ap-=orders[i][1];
 let msg=orders[i][0];
 if(i===2)f.guard=true;
 else if(i===4)f.block=3;
 else{
  const success=Math.random()<clamp(a/(a+d)+.12+(f.control?.14:0)+(i===3?.16:0),.12,.94);
  const hit=success?[23,16,0,31][i]:5;
  const loss=i===3?0:Math.min(S.army,Math.ceil(S.army*(success?.04:.13)));
  casualties(loss);
  let hurt=Math.min(f.local+k.army,Math.ceil(a*(success?.16:.04)));
  const local=Math.min(f.local,hurt);f.local-=local;k.army=Math.max(0,k.army-hurt+local);
  if(i===0)f.control=success;
  f.res=Math.max(0,f.res-hit);
  msg+=' · Musuh −'+hit+' daya tahan · Korban kita '+loss;
  if(i===1&&success){let g=Math.min(10,Math.floor(k.cash));k.cash-=g;S.cash+=g;msg+=' · +'+g+' G';}
 }
 f.journal.unshift(date()+' · '+msg);
 if(!f.res||!powers(c)[1])endFront(c,'Menang');
 else if(!S.army)endFront(c,'Kalah');
 render();
}
function advanceFront(c){
 const f=front(c),[a,d]=powers(c);
 f.ap=Math.min(12,f.ap+2);f.enemyAP=Math.min(12,f.enemyAP+2);
 if(f.enemyAP>=3){
  const heavy=f.enemyAP>=5&&!f.guard;
  f.enemyAP-=heavy?5:3;
  const hit=Math.round((heavy?23:15)*clamp(d/Math.max(a,1),.55,1.6)*(f.guard?.3:1)*(f.control?.8:1));
  const loss=Math.min(S.army,Math.round(hit*.11));
  casualties(loss);f.hp=Math.max(0,f.hp-hit);
  f.journal.unshift(date()+' · Balasan musuh −'+hit+' daya tahan · Korban '+loss);
  f.guard=false;if(heavy)f.control=false;
 }
 f.block=Math.max(0,f.block-1);
 c.left--;
 if(!f.hp||!S.army)endFront(c,'Kalah');
 else if(!c.left||S.month>=end205)endFront(c,'Gencatan senjata');
}
function cease(){
 const c=sc204().crisis;
 if(front(c)&&!S.event&&confirm('Akhiri perang tanpa wilayah baru? Legitimasi turun 5.')){
  S.leg=Math.max(0,S.leg-5);endFront(c,'Mundur');render();
 }
}
function frontView(c){
 const f=front(c),[a,d]=powers(c);
 return `<div class="banner"><small>${c.goal==='bloc'?'BLOK DAGANG':'PEREBUTAN WILAYAH'} · ${c.left} BULAN TERSISA</small>
 <h2>⚔ ${names[c.target]}</h2>${realms196[c.k][0]} · ${f.control?'Darat dikuasai':'Darat diperebutkan'} ${f.block?' · Blokade '+f.block:''}${f.guard?' · Berlindung':''}</div>
 ${[['Balige',a,f.hp],['Lawan',d,f.res]].map(([n,p,h],i)=>`<p>${n} · Kekuatan ${p} <b style="float:right">${h} / 100</b></p><div class="meter"><div style="width:${h}%;background:${i?'#d57659':'#65c5a5'}"></div></div>`).join('')}
 <h3>Poin aksi · ${f.ap}/12 <small>+2 per bulan</small></h3>
 <div class="pips">${Array.from({length:12},(_,i)=>'<i class="'+(i<f.ap?'lit':'')+'"></i>').join('')}</div>
 <div class="orders">${orders.map(([n,v,t],i)=>btn(n+' · '+v+' PA<small>'+t+'</small>','command('+i+')',!canOrder(i,f))).join('')}${btn('Mundur<small>−5 legitimasi</small>','cease()',!!S.event)}</div>
 <p>Habiskan daya tahan atau pasukan lawan sebelum waktu habis. Kendali darat menaikkan peluang serangan 14 poin persen.</p>
 ${btn('Lanjut sebulan','tick()',!!S.event)} ${!c.mobilized?btn('Mobilisasi · 10 G','mobilize204()',S.cash<10):''}
 <h3>Kabar medan</h3>${f.journal.map(t=>'<div class="tile">'+t+'</div>').join('')}`;
}
