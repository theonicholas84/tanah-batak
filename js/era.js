// Additional research and sector-specific production methods; original IDs preserved.
const eras=[[1600,'Huta Agraris'],[1650,'Perdagangan'],[1700,'Manufaktur'],[1750,'Modal & Keuangan'],[1800,'Revolusi Mesin'],[1850,'Industrialisasi'],[1880,'Elektrifikasi']];
const extraTech=[
['Lumbung komunal',1600,22,[0],'Pertanian',0,.12],['Budidaya ikan',1600,25,[0],'Pertanian',1,.25],['Pertukangan kayu',1600,30,[1],'Produksi',2,.2],['Pasar mingguan',1600,25,[2],'Ekonomi',6,.15],['Sensus huta',1600,35,[12],'Administrasi',-1,0],
['Seleksi benih',1650,45,[9,22],'Pertanian',0,.2],['Peleburan besi',1650,50,[13],'Produksi',3,.2],['Jaringan pelabuhan',1650,45,[11,25],'Ekonomi',7,.2],['Arsip kerajaan',1650,50,[26,3],'Administrasi',-1,0],
['Pengeringan pangan',1700,60,[27],'Pertanian',1,.2],['Pembagian kerja',1700,65,[5,28],'Produksi',5,.25],['Kontrak dagang',1700,60,[15,3],'Ekonomi',-1,0],['Sekolah teknik',1700,70,[14,33],'Administrasi',-1,0],
['Pemupukan',1750,75,[27,32],'Pertanian',0,.25],['Alat tenun mekanis',1750,85,[16,33],'Produksi',4,.3],['Asuransi dagang',1750,80,[6,34],'Ekonomi',-1,0],['Perbendaharaan',1750,80,[30,17],'Administrasi',-1,0],
['Pompa mekanis',1800,100,[7,36],'Pertanian',0,.25],['Mesin perkakas',1800,110,[7,28],'Produksi',5,.4],['Pasar modal',1800,110,[38,17],'Ekonomi',-1,0],['Statistik nasional',1800,100,[18,39],'Administrasi',-1,0],
['Pertanian mekanis',1850,135,[20,40],'Pertanian',0,.4],['Baja industri',1850,145,[8,41],'Produksi',3,.5],['Logistik rel',1850,130,[19,42],'Ekonomi',7,.4],['Pendidikan massal',1850,140,[35,43],'Administrasi',-1,0],
['Pupuk industri',1880,165,[44,45],'Pertanian',0,.4],['Motor listrik',1880,180,[21,45],'Produksi',5,.5],['Telegraf dagang',1880,160,[46,21],'Ekonomi',-1,0],['Universitas teknik',1880,190,[47,49],'Administrasi',-1,0]];
for(const [n,y,c,p,b,i,v] of extraTech){tree.push([n,y,c,p,b]);effects.push([i<0?'Kapasitas institusi meningkat':defs[i][0]+' +'+Math.round(v*100)+'%',i,v]);}
const prevNorm18=normalize;normalize=function(){prevNorm18();S.regions.forEach(r=>{r.methods??={};r.method=0;});S.laws??={taxation:0,education:0,trade:0};S.lawChanged??={};};normalize();
const prevAdm18=admRate,prevTech18=techRate;admRate=()=>prevAdm18()+[26,30,39,43].filter(has).length*1.5;techRate=()=>prevTech18()+[35,47,51].filter(has).length*2+S.laws.education*2;
const methods=[['Tradisional',-1,1,1,0],['Perkakas besi',1,1.3,.9,2],['Manufaktur',5,1.65,.8,4],['Mesin uap',7,2.1,.65,6],['Elektrifikasi',21,2.8,.5,8]];
function setMethod(i,m){let r=S.regions[selected];if(!r.own||!defs[i]||!methods[m]||(m&&!has(methods[m][1])))return;r.methods[i]=m;render();}
function setLaw(k,v){if(!['taxation','education','trade'].includes(k)||![0,1,2].includes(v)||S.adm<15||(S.lawChanged[k]!==undefined&&S.month-S.lawChanged[k]<12))return;if(v===2&&!has(18))return;S.adm-=15;S.laws[k]=v;S.lawChanged[k]=S.month;note('Kebijakan baru: '+k);render();}
globalThis.pmReady=true;
