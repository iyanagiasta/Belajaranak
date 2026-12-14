// ---- Planet Tauhid. Adab: nabi tidak digambar, tidak ada coretan atau hiasan jatuh ----
const NABI=[['Adam','آدم','🌳'],['Idris','إدريس','✒️'],['Nuh','نوح','🚢'],['Hud','هود','🌪️'],['Shalih','صالح','🐫'],['Ibrahim','إبراهيم','🕋'],['Luth','لوط','🏘️'],['Ismail','إسماعيل','💧'],['Ishaq','إسحاق','⛺'],["Ya'qub",'يعقوب','⭐'],['Yusuf','يوسف','🌙'],['Ayyub','أيوب','🌿'],["Syu'aib",'شعيب','⚖️'],['Musa','موسى','🌊'],['Harun','هارون','📜'],['Dzulkifli','ذو الكفل','🕰️'],['Daud','داود','⛰️'],['Sulaiman','سليمان','🐜'],['Ilyas','إلياس','🌧️'],['Ilyasa','اليسع','🌾'],['Yunus','يونس','🐋'],['Zakaria','زكريا','🕌'],['Yahya','يحيى','📖'],['Isa','عيسى','🍽️'],['Muhammad ﷺ','محمد ﷺ','']];
const SEL=(x,y,w,h,isi,f='#ffe58a')=>kotak(x,y,w,h,f)+isi;
// urutkan: anak mengetuk kartu satu per satu sesuai urutan
function urut(items,suara,tugas){const n=items.length,letak=kocok([...Array(n).keys()]);
const zona=letak.map((v,i)=>{const kolom=3,baris=Math.ceil(n/kolom),dlm=Math.min(kolom,n-(i/kolom|0)*kolom);return{v,x:200+((i%kolom)-(dlm-1)/2)*130,y:150+((i/kolom|0)-(baris-1)/2)*142,r:60}});
return{tap:true,urut:items,ke:0,suara,tugas,zona,art:zona.map(o=>{const q=items[o.v];return SEL(o.x,o.y,122,132,(q.ikon?t(o.x,o.y-40,q.ikon,30):'')+(q.arab?t(o.x,o.y+(q.ikon?4:0),q.arab,q.ikon?28:34):'')+(q.arab&&!q.ikon?'':t(o.x,o.y+(q.arab?44:q.ikon?18:0),q.nama,q.nama.length>12?13:19)))}).join('')}}
function tanya(suara,lalu,judul,ikon,opsi,jawabSuara){const benarnya=opsi[0],list=kocok(opsi),p=list.map((v,i)=>({v,x:67+i*133,y:220,r:62}));
return{tap:true,suara,lalu,jawabSuara,tugas:judul,jawab:benarnya,zona:p,art:t(200,85,ikon,100)+p.map(o=>SEL(o.x,o.y,126,90,t(o.x,o.y,o.v,o.v.length>9?16:24))).join('')}}
const CIPTA=[['☀️','matahari','Matahari'],['🌙','bulan','Bulan'],['🌍','bumi','Bumi'],['🐘','hewan','Hewan'],['🌳','pohon','Pohon']];
const KITA=[['q_nabi','Siapa nabi kita?',['Muhammad ﷺ','Nuh','Musa'],'n24'],['q_lahir','Di mana Nabi Muhammad ﷺ lahir?',['Makkah','Jakarta','Bandung'],'makkah'],['q_ayah','Siapa ayah Nabi Muhammad ﷺ?',['Abdullah','Abu Thalib','Hamzah'],'abdullah'],['q_ibu','Siapa ibu Nabi Muhammad ﷺ?',['Aminah','Khadijah','Fatimah'],'aminah'],['q_gelar','Apa gelar Nabi Muhammad ﷺ?',['Al-Amin','Al-Faruq','Al-Khalil'],'alamin']];
let urutanCipta=[];
soal.cipta=()=>{if(!no)urutanCipta=kocok(CIPTA);const [ikon,s,nama]=urutanCipta[no];return tanya('q_cipta','o_'+s,`Siapa yang menciptakan ${nama.toLowerCase()}?`,ikon,['Allah','Manusia','Robot'],'allahcipta')};
soal.nabikita=()=>{const [s,judul,opsi,a]=KITA[no];return tanya(s,null,judul,'🕌',opsi,a)};
soal.islam=()=>urut(['Syahadat','Shalat','Zakat','Puasa','Haji'].map((nama,i)=>({nama,ikon:['☝️','🕌','🌾','🌙','🕋'][i],suara:'islam'+i})),'urut_islam','Urutkan Rukun Islam.');
soal.iman=()=>urut(['Allah','Malaikat','Kitab','Rasul','Hari Akhir','Qada & Qadar'].map((nama,i)=>({nama,suara:'iman'+i})),'urut_iman','Urutkan Rukun Iman.');
const nabi=g=>()=>urut(NABI.slice(g*5,g*5+5).map((q,i)=>({nama:q[0],arab:q[1],ikon:q[2],suara:'n'+(g*5+i)})),'urut_nabi','Urutkan nama para nabi.');
[0,1,2,3,4].forEach(g=>soal['nabi'+g]=nabi(g));
PLANET.unshift({id:'tauhid',nama:'Planet Tauhid',ikon:'🕌',warna:'#0f7a5a',lv:[['Siapa yang menciptakan?','cipta'],['Rukun Islam','islam'],['Rukun Iman','iman'],['Siapa nabi kita?','nabikita'],['Nabi 1–5','nabi0'],['Nabi 6–10','nabi1'],['Nabi 11–15','nabi2'],['Nabi 16–20','nabi3'],['Nabi 21–25','nabi4']]});
const jumlah=()=>['cipta','nabikita'].includes(P.lv[L][1])?5:2; // urutkan: 1x dibimbing, 1x sendiri
let sibuk=false;
const lingkar=(o,w='#22b866')=>$('art').insertAdjacentHTML('beforeend',`<circle class="petunjuk" cx="${o.x}" cy="${o.y}" r="${o.r}" fill="none" stroke="${w}" stroke-width="5" stroke-dasharray="9 8"/>`);
const bimbing=()=>{$('art').querySelectorAll('.petunjuk').forEach(e=>e.remove());if(Q.urut&&!selesai&&no==0)lingkar(Q.zona.find(z=>z.v==Q.ke))};
// putar berurutan, dengan cadangan waktu jika suara gagal
function rangkai(list,lalu){const s=sesi;let i=0,timer;const next=()=>{clearTimeout(timer);au.onended=null;if(s!=sesi)return;if(i>=list.length)return lalu&&lalu();play(list[i++]);au.onended=next;timer=setTimeout(next,6000)};next()}
const pujian=()=>acak(['alhamdulillah','masyaallah','barakallah']);
const baruAsli=baru;
baru=function(){sibuk=false;baruAsli();const tauhid=P.id=='tauhid';$('hapus').hidden=tauhid;if(!tauhid)return;const n=jumlah();$('jalan').textContent='🚀'.repeat(no+1)+'▫️'.repeat(n-no-1);bimbing()};
function lanjut(){const s=sesi;setTimeout(()=>{if(s!=sesi)return;++no<jumlah()?baru():akhir()},900)}
function akhir(){sesi++;const k=P.id+L;simpan.bintang[k]=3;catat();tampil('hadiah');const hd=$('hadiah');hd.innerHTML='<h1>Alhamdulillah!</h1><div></div>';const kandang=hd.lastChild;
const ulang=()=>{no=0;skor=0;tampil('main');baru()};
if(L<P.lv.length-1)tombol(hd,'Level berikutnya 🚀',()=>{L++;ulang()},'lv');tombol(hd,'Main lagi 🔁',ulang,'lv');tombol(hd,'🏠 Menu',beranda,'lv');tetaskan(kandang,['alhamdulillah','amaaba'])}
function ketuk(p){if(selesai||sibuk)return;const o=Q.zona.find(z=>Math.abs(p[0]-z.x)<62&&Math.abs(p[1]-z.y)<(Q.urut?66:46));if(!o)return;
if(o.v!==(Q.urut?Q.ke:Q.jawab)){if(Q.urut&&o.v<Q.ke)return;salah++;gerak('geleng');$('pesan').textContent='Ayo coba lagi!';play('cobalagi');if(salah>=2)lingkar(Q.zona.find(z=>z.v===(Q.urut?Q.ke:Q.jawab)));return}
sibuk=true;salah=0;gerak('lompat');$('pesan').textContent='Alhamdulillah, benar!';
const hijau=`<rect x="${o.x-61}" y="${o.y-(Q.urut?66:45)}" width="122" height="${Q.urut?132:90}" rx="18" fill="none" stroke="#22b866" stroke-width="6"/>`;
$('art').insertAdjacentHTML('beforeend',hijau);
if(Q.urut){const nama=Q.urut[Q.ke].suara;Q.ke++;const habis=Q.ke==Q.urut.length;if(habis)selesai=true;rangkai([nama,pujian()],()=>{sibuk=false;if(habis)lanjut();else bimbing()})}
else{selesai=true;rangkai([Q.jawabSuara,pujian()],lanjut)}}
const turun=c.onpointerdown,geser=c.onpointermove,angkat=c.onpointerup;let awal=null;
c.onpointerdown=e=>{if(Q.tap){awal=pos(e);return}turun(e)};
c.onpointermove=e=>{if(!Q.tap)geser(e)};
c.onpointerup=e=>{if(!Q.tap)return angkat(e);if(awal){ketuk(pos(e));awal=null}};
const ulangAsli=$('ulang').onclick;
$('ulang').onclick=()=>{if(P.id!='tauhid')return ulangAsli();if(!selesai&&!sibuk)rangkai([Q.suara,...(Q.lalu?[Q.lalu]:[])])};
beranda();
