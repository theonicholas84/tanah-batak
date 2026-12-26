// Event catalog: eligibility, weight, cooldown and decisions are independent of UI.
const eventCatalog205=[
{id:'harvest',title:'Panen yang mengecewakan',text:'Hasil sawah menurun. Tetua meminta bantuan pangan.',art:'harvest',from:1600,weight:4,cooldown:36,when:()=>true,choices:[['Bantuan pangan',15,5,0],['Pertahankan kas',0,-4,0]]},
{id:'merchant',title:'Utusan pedagang',text:'Pedagang menawarkan hubungan dagang baru.',art:'trade',from:1600,weight:4,cooldown:36,when:()=>true,choices:[['Terima utusan',12,3,5],['Tolak',0,-1,0]]},
{id:'adat',title:'Musyawarah huta',text:'Tetua mengusulkan pencatatan keputusan adat.',art:'harvest',from:1600,weight:3,cooldown:60,when:()=>!has(civic204),choices:[['Biayai pencatatan',8,3,10],['Tunda',0,-2,0]]},
{id:'school',title:'Sekolah pertama',text:'Warga meminta dukungan bagi pengajaran membaca dan berhitung.',art:'harvest',from:1650,weight:2,cooldown:96,when:()=>has(civic204),choices:[['Dukung pengajaran',25,4,15],['Tunda',0,-3,0]]},
{id:'port',title:'Peluang perdagangan',text:'Pedagang meminta dukungan untuk memperluas jaringan niaga.',art:'trade',from:1700,weight:3,cooldown:60,when:()=>has(trade204),choices:[['Biayai ekspedisi',30,2,12],['Tolak',0,0,0]]},
{id:'rights',title:'Petisi hak sipil',text:'Warga meminta agar perlindungan hukum diperluas.',art:'harvest',from:1750,weight:3,cooldown:72,when:()=>has(rights204),choices:[['Dengarkan petisi',10,6,5],['Abaikan',0,-6,0]]},
{id:'industry',title:'Pameran perkakas',text:'Pengrajin memperkenalkan perkakas dan teknik produksi baru.',art:'trade',from:1800,weight:3,cooldown:60,when:()=>true,choices:[['Danai demonstrasi',35,2,25],['Lewatkan',0,0,0]]},
{id:'health',title:'Kesehatan masyarakat',text:'Warga meminta bantuan untuk memperbaiki sanitasi.',art:'harvest',from:1800,weight:3,cooldown:60,when:()=>has(health204),choices:[['Danai sanitasi',30,7,0],['Tunda',0,-5,0]]},
{id:'constitution',title:'Perdebatan konstitusi',text:'Para pemuka membahas batas kekuasaan pemerintah.',art:'trade',from:1800,weight:2,cooldown:96,when:()=>has(constitution204),choices:[['Adakan musyawarah',20,5,10],['Tunda',0,-3,0]]},
{id:'labor',title:'Petisi pekerja',text:'Pekerja meminta pemerintah mendengar keluhan mereka.',art:'harvest',from:1850,weight:3,cooldown:60,when:()=>own().some(r=>r.b[4]>0),choices:[['Buka dialog',15,5,0],['Abaikan',0,-5,0]]}
];
