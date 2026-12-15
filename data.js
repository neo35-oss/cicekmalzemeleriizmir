/* İzmir Çiçek Malzemeleri — ortak ürün verisi (index.html ve urun.html kullanır) */
/* ---- FİRMA AYARLARI (örnek değerler: gerçekleriyle değiştirin) ---- */
const WA='900000000000';              // WhatsApp numarası, başında 90, boşluksuz
const TEL='0 (232) 000 00 00';
const KURULUS=2005;                   // firmanın kuruluş yılı
const UCRETSIZ_KARGO=10000;           // bu tutar ve üzeri siparişlerde kargo firmaya ait (₺)
/* ------------------------------------------------------------------ */
const C=[
 ['yapay','Yapay Çiçekler','#9b1426','Polyester kumaş yaprak, telli plastik sap','İthal','Buket, aranjman, vitrin ve ev dekorasyonu','Tozunu yumuşak fırça ya da soğuk fön ile alın. Uzun süre doğrudan güneşte bırakmayın; renk solabilir.'],
 ['yesil','Yapay Yeşillik & Dallar','#4a6b45','Polyester yaprak, telli plastik dal','İthal','Aranjman dolgusu, duvar ve masa dekoru','Dalları istenen forma bükülebilir. Nemli bezle silinebilir.'],
 ['saksi','Saksı & Vazolar','#6b4a3a','Seramik, cam, beton kompozit','Yerli üretim','Aranjman, saksı bitkisi, masa dekoru','Nemli bezle silin. Darbelere karşı dikkatli taşıyın.'],
 ['oasis','Floral Köpük','#3d6b4a','Fenolik köpük','İthal','Canlı çiçek aranjmanı (ıslak) ve yapay çiçek sabitleme (kuru)','Islak köpüğü suyun üzerine bırakın, bastırmadan kendi kendine emmesini bekleyin. Kuru köpüğü ıslatmayın.'],
 ['kurdele','Kurdele & Ambalaj','#9b1426','Saten, kraft kağıt, mat OPP','Yerli ve ithal','Buket sarma, hediye paketleme','Rulolar nemsiz ortamda dik saklanmalı.'],
 ['sepet','Çiçek Sepetleri','#8a6a44','Hasır, rattan','Yerli el işçiliği','Aranjman, hediye sepeti','Canlı çiçek kullanılacaksa naylon astar koyun. Kuru tutun.'],
 ['kutu','Çiçek Kutuları','#1a1515','Sert karton, kadife kaplama','Yerli üretim','Kutu aranjmanı, hediye','Nemden uzak saklayın. Islak köpük için içine astar kullanın.'],
 ['kuru','Kuru Çiçekler','#a8875a','Doğal kurutulmuş bitki','Yerli','Vazo, buket, duvar dekoru','Su ve nemden uzak tutun. Dökülmeyi azaltmak için sabitleyici sprey uygulanabilir.'],
 ['sok','Şoklanmış Çiçekler','#b8324e','Stabilize edilmiş doğal çiçek','İthal','Fanus, kutu, uzun ömürlü dekor','Su vermeyin. Güneş ve nemden koruyun. Doğru koşullarda 1–3 yıl formunu korur.'],
 ['gelin','Gelin Buketi Malzemeleri','#b89aa0','Plastik, metal, inci','İthal','Gelin buketi, yaka çiçeği, nikâh süsü','Kuru ve tozsuz ortamda saklayın.'],
 ['celenk','Çelenk Malzemeleri','#4a6b45','Ahşap, köpük','Yerli','Açılış, tören ve anma çelenkleri','Dış mekânda kısa süreli kullanıma uygundur.'],
 ['tel','Tel, Bant & Aparatlar','#6b6363','Galvaniz tel, krep bant','İthal','Sap sarma, buket sabitleme','Kuru yerde saklayın; tel paslanmaya karşı nemden korunmalı.'],
 ['ekipman','Makas & Ekipman','#2a2424','Paslanmaz çelik, ergonomik sap','İthal','Sap kesimi, diken ve yaprak temizliği','Kullanım sonrası silip kurulayın, ara ara yağlayın.'],
 ['mum','Mum & Dekor','#b8893a','Parafin, LED','Yerli','Masa, sunum ve organizasyon dekoru','Yanan mumu gözetimsiz bırakmayın; çiçeklerden uzak tutun.'],
 ['hediye','Hediyelik & Aksesuar','#7a1838','Peluş, karton','İthal','Buket ve kutu süsü','Kuru ortamda saklayın.']
].map(([id,n,c,mz,mn,ku,ba])=>({id,n,c,mz,mn,ku,ba}));
/* kategori linkleri ve tanıtım metinleri */
const SLUG={yapay:'yapay-cicekler',yesil:'yapay-yesillik',saksi:'saksi-vazo',oasis:'floral-kopuk',kurdele:'kurdele-ambalaj',sepet:'cicek-sepetleri',kutu:'cicek-kutulari',kuru:'kuru-cicekler',sok:'soklanmis-cicekler',gelin:'gelin-buketi',celenk:'celenk-malzemeleri',tel:'tel-bant-aparat',ekipman:'makas-ekipman',mum:'mum-dekor',hediye:'hediyelik-aksesuar'};
const DESC={
 yapay:'Gerçeğinden ayırt edilemeyen güller, şakayıklar, orkideler ve lalelerle solmayan buketler ve aranjmanlar hazırlayın.',
 yesil:'Okaliptustan sarmaşığa, monsteradan eğrelti otuna; aranjmanları tamamlayan yapay yeşillik ve dallar.',
 saksi:'Seramik, cam ve beton görünümlü saksı ve vazolar; aranjmandan masa dekoruna her sunum için.',
 oasis:'Canlı çiçek için ıslak, yapay çiçek için kuru floral köpükler ve hazır köpük formları.',
 kurdele:'Saten kurdeleler, kraft ve Kore usulü buket kağıtları; buket ve hediye paketlemesinin bütün malzemeleri.',
 sepet:'El örgüsü hasır ve rattan sepetlerle aranjman ve hediye sepetleri hazırlayın.',
 kutu:'Silindir, kalp ve kitap tipi çiçek kutuları; kutu aranjmanları ve özel gün hediyeleri için.',
 kuru:'Pampas otu, lavanta ve doğal kurutulmuş bitkilerle bohem ve kalıcı dekorlar.',
 sok:'Yıllarca formunu koruyan şoklanmış gül, fanus ve yosunlar; bakım gerektirmeyen doğal güzellik.',
 gelin:'Buket tutucular, inci iğneler ve gelin buketi için gereken bütün küçük ayrıntılar.',
 celenk:'Açılış, tören ve anma çelenkleri için ayaklar, köpükler ve çelenk malzemeleri.',
 tel:'Floral bantlar, çiçekçi telleri ve aparatlar; buketin görünmeyen ama vazgeçilmez kahramanları.',
 ekipman:'Profesyonel çiçek makasları, diken temizleyiciler ve çiçekçi ekipmanları.',
 mum:'Sütun mumlar, LED mumlar ve dekor ürünleriyle masa ve organizasyon süslemeleri.',
 hediye:'Peluşlar, not kartları ve buket aksesuarlarıyla hediyeye son dokunuş.'};
C.forEach(c=>{c.slug=SLUG[c.id];c.d=DESC[c.id]});
const klink=c=>'kategori.html#'+c.slug;
const kbul=slug=>C.find(c=>c.slug===slug);
const norm=t=>String(t).toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
const ST={
 v:{l:'Stokta',d:'#2f9a5c',m:'Hemen gönderime hazır',s:'Saat 15:00\'e kadar gelen talepler aynı gün kargoya verilir.'},
 a:{l:'Az kaldı',d:'#d08a1e',m:'Sınırlı stok',s:'Stok azaldı; toplu alım için önceden bilgi almanızı öneririz.'},
 y:{l:'Tükendi',d:'#b5303f',m:'Şu an stokta yok',s:'Yeni parti bekleniyor. Stoka girdiğinde size haber verebiliriz.'},
 s:{l:'Yakında',d:'#5a6bb0',m:'Yakında stokta',s:'Yeni sezon ürünü; ön talep alıyoruz.'}
};
const SW={'Bordo':'#6e0b16','Kırmızı':'#c4142e','Beyaz':'#ffffff','Pudra':'#e9c9c4','Pembe':'#e88aa0','Somon':'#f0a080','Sarı':'#f2c94c','Mor':'#7b4a9b','Mavi':'#6a8fc7','Lila':'#b9a3d6','Gümüş Yeşil':'#9fb5a3','Koyu Yeşil':'#2f4f2f','Yeşil':'#4a7a45','Siyah':'#151515','Bej':'#d8c6a8','Şeffaf':'linear-gradient(135deg,#fff,#dfe8ec)','Antrasit':'#3a3a3a','Gri':'#9a9a9a','Naturel':'#c8a878','Krem':'#efe4cf','Kraft':'#b88a5a','Fildişi':'#f3ead8','Kahve':'#6b4a2f'};
const ln=c=>`fill="none" stroke="${c}" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"`;
const IC={
 yapay:c=>`<g ${ln(c)}><path d="M24 26v18M24 36c-5 0-8-3-9-6 4 0 7 2 9 6"/>${[0,72,144,216,288].map(a=>`<ellipse cx="24" cy="12" rx="4.5" ry="7" transform="rotate(${a} 24 18)"/>`).join('')}<circle cx="24" cy="18" r="2.5"/></g>`,
 yesil:c=>`<g ${ln(c)}><path d="M24 44V4"/>${[10,17,24,31].map((y,i)=>`<path d="M24 ${y+4}c${i%2?'8-1 11-6 11-9-5 0-9 3-11 9':'-8-1-11-6-11-9 5 0 9 3 11 9'}"/>`).join('')}</g>`,
 saksi:c=>`<g ${ln(c)}><path d="M11 20h26l-4 24H15zM9 16h30v4H9zM24 16c0-7 5-10 9-10M24 16c0-5-4-8-8-8"/></g>`,
 oasis:c=>`<g ${ln(c)}><path d="M7 19l17-8 17 8v15l-17 8-17-8zM7 19l17 8 17-8M24 27v15"/><circle cx="16" cy="28" r="1"/><circle cx="31" cy="25" r="1"/></g>`,
 kurdele:c=>`<g ${ln(c)}><path d="M24 20C15 9 6 13 8 19s10 5 16 1c6 4 14 5 16-1s-7-10-16 1z"/><circle cx="24" cy="20" r="3"/><path d="M22 23l-6 17 5-3 3 4M26 23l6 17-5-3-3 4"/></g>`,
 sepet:c=>`<g ${ln(c)}><path d="M7 22h34l-4 20H11zM12 22c0-15 24-15 24 0M9 29h30M10 35h28M18 22v20M30 22v20"/></g>`,
 kutu:c=>`<g ${ln(c)}><path d="M10 20h28v22H10zM8 16h32v4H8z"/><circle cx="17" cy="11" r="4"/><circle cx="25" cy="9" r="4"/><circle cx="32" cy="12" r="3.5"/></g>`,
 kuru:c=>`<g ${ln(c)}><path d="M24 44V12M24 30l-9-13M24 26l9-14"/>${[[24,8],[15,14],[33,9],[11,21],[36,17]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="2.5" ry="5"/>`).join('')}</g>`,
 sok:c=>`<g ${ln(c)}><path d="M12 33c0-19 24-19 24 0M10 33h28l-2 9H12z"/><circle cx="24" cy="24" r="6"/><path d="M21 24a3 3 0 0 1 6 0"/></g>`,
 gelin:c=>`<g ${ln(c)}><path d="M18 30l6 14 6-14"/>${[[16,19],[24,13],[32,19],[20,26],[28,26],[24,20]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="5"/>`).join('')}</g>`,
 celenk:c=>`<g ${ln(c)}><circle cx="24" cy="22" r="15"/><circle cx="24" cy="22" r="9"/>${[0,60,120,180,240,300].map(a=>`<circle cx="24" cy="10" r="2" transform="rotate(${a} 24 22)"/>`).join('')}<path d="M20 36l-4 9M28 36l4 9"/></g>`,
 tel:c=>`<g ${ln(c)}><circle cx="18" cy="26" r="11"/><circle cx="18" cy="26" r="4"/><path d="M31 6l9 36M35 6l7 28"/></g>`,
 ekipman:c=>`<g ${ln(c)}><circle cx="15" cy="35" r="6"/><circle cx="33" cy="35" r="6"/><path d="M19 30L34 6M29 30L14 6"/></g>`,
 mum:c=>`<g ${ln(c)}><path d="M17 18h14v26H17zM24 18v-4M24 3c4 5 3 9 0 10-3-1-4-5 0-10z"/></g>`,
 hediye:c=>`<g ${ln(c)}><path d="M10 20h28v22H10zM8 14h32v6H8zM24 14v28M24 14c-6-8-12-4-8 0M24 14c6-8 12-4 8 0"/></g>`
};
/* kategori, ad, renkler, ölçü, paket, etiket, stok(v/a/y/s), min. sipariş, özellikler */
const P=[
 ['yapay','Kadife Gül Dalı','Bordo, Kırmızı, Beyaz, Pudra','65 cm','12 adet','Çok tercih edilen','v','1 paket','Kadife dokulu gerçekçi yapraklar|Bükülebilir telli sap|Tek başlı, 2 yapraklı'],
 ['yapay','Şakayık Demeti 7 Başlı','Pembe, Beyaz, Somon','48 cm','6 demet','Yeni','a','1 paket','7 açık başlı demet|Katmanlı ipek yaprak|Buket ve vazo için ideal'],
 ['yapay','Lateks Lale – Islak Dokunuş','Beyaz, Kırmızı, Sarı','42 cm','24 adet','','v','1 paket','Islak dokunuş lateks yaprak|Gerçek çiçekle karıştırılabilir görünüm'],
 ['yapay','Phalaenopsis Orkide 2 Dal','Beyaz, Mor, Pembe','80 cm','6 adet','','y','1 paket','2 dallı, 9 çiçekli|Islak dokunuş|Saksı aranjmanına uygun'],
 ['yapay','Ortanca Demeti','Mavi, Beyaz, Lila','45 cm','6 demet','','v','1 paket','5 başlı demet|Hacimli görünüm, dolgu için ideal'],
 ['yesil','Okaliptus Dalı','Gümüş Yeşil','90 cm','12 adet','Çok tercih edilen','v','1 paket','Gümüş yeşil doğal ton|Uzun ve bükülebilir dal'],
 ['yesil','Sarmaşık Sarkıt','Koyu Yeşil','200 cm','12 adet','','a','1 paket','2 metre sarkıt|Raf, kemer ve duvar süslemesi'],
 ['yesil','Monstera Yaprağı','Yeşil','60 cm','10 adet','','s','1 paket','Büyük boy tropik yaprak|Lateks kaplama'],
 ['saksi','Seramik Saksı – Mat','Siyah, Beyaz, Bej','14 cm / 18 cm','6 adet','','v','6 adet','Mat sırlı yüzey|Drenaj deliksiz, aranjmana uygun'],
 ['saksi','Silindir Cam Vazo','Şeffaf','20 / 30 / 40 cm','6 adet','','v','6 adet','Kalın taban|Organizasyon masa düzenine uygun'],
 ['saksi','Beton Görünümlü Saksı Seti','Antrasit','3 boy','4 set','Yeni','y','2 set','3 farklı boy|Hafif kompozit malzeme'],
 ['oasis','Islak Floral Köpük Tuğla','Yeşil','23 × 11 × 8 cm','20 adet','','v','1 koli','Hızlı su emme|Yoğun yapı, sapları sıkı tutar'],
 ['oasis','Kuru Floral Köpük','Gri','23 × 11 × 8 cm','20 adet','','v','1 koli','Yapay ve kuru çiçek için|Kolay kesilir, dağılmaz'],
 ['oasis','Kalp Köpük Çerçeve','Yeşil','40 cm','2 adet','','a','2 adet','Plastik taban üzerine kalp form|Sevgililer Günü ve nişan için'],
 ['kurdele','Saten Kurdele','Kırmızı, Bordo, Beyaz, Siyah, Pudra','2,5 cm × 25 m','10 top','Çok tercih edilen','v','10 top','Çift yüz parlak saten|28 renk seçeneği'],
 ['kurdele','Kraft Ambalaj Kağıdı','Naturel','60 × 60 cm','20 yaprak','','v','1 paket','Suya dayanıklı kaplama|Doğal görünüm'],
 ['kurdele','Kore Usulü Buket Kağıdı','Siyah, Krem, Pudra','58 × 58 cm','20 yaprak','Yeni','s','1 paket','Mat, su geçirmez|Kore usulü buket sarımı için'],
 ['sepet','Kulplu Hasır Sepet','Naturel','Orta boy','6 adet','','v','6 adet','El örgüsü hasır|Sağlam kulp'],
 ['sepet','Rattan Aranjman Sepeti Seti','Naturel, Beyaz','3 boy','4 set','','a','1 set','İç içe geçen 3 boy|Naylon astarlı'],
 ['kutu','Silindir Çiçek Kutusu','Siyah, Beyaz, Bordo','20 cm','10 adet','','v','10 adet','Kapaklı sert karton|Su geçirmez iç astar'],
 ['kutu','Kadife Kalp Kutu','Bordo, Siyah','25 cm','6 adet','Sezon','a','6 adet','Kadife kaplama|Şoklanmış gül ile uyumlu'],
 ['kutu','Kitap Tipi Çiçek Kutusu','Kraft, Siyah','30 × 22 cm','10 adet','','y','10 adet','Mıknatıslı kapak|Not kartı bölmesi'],
 ['kuru','Pampas Otu Demeti','Krem, Bej','80 cm','7 dal','Çok tercih edilen','v','1 demet','Doğal kurutulmuş|Kabarık püsküller'],
 ['kuru','Kuru Lavanta Demeti','Lila','40 cm','10 demet','','v','1 paket','Doğal kokulu|Isparta lavantası'],
 ['sok','Şoklanmış Gül Fanus','Kırmızı, Pembe, Beyaz','22 cm','1 adet','','a','1 adet','Gerçek gül, uzun ömürlü|Cam fanus, ahşap taban'],
 ['sok','Şoklanmış Yosun','Yeşil','500 gr','1 paket','','v','1 paket','Bakım gerektirmez|Duvar ve tablo uygulamaları için'],
 ['gelin','Buket Tutucu','Beyaz, Krem','Standart','12 adet','','v','12 adet','Köpük başlıklı sap|Ergonomik tutma yeri'],
 ['gelin','İnci Başlı Toplu İğne','Beyaz','6 cm','100 adet','','v','1 kutu','Buket sapı süsleme|Paslanmaz iğne'],
 ['celenk','Ahşap Çelenk Ayağı','Naturel','180 cm','1 adet','','v','1 adet','Katlanabilir üç ayak|Sağlam çam ahşap'],
 ['celenk','Yuvarlak Çelenk Köpüğü','Yeşil','50 cm','2 adet','','y','2 adet','Islak köpük, arka plastik kaplı|Ayağa kolay montaj'],
 ['tel','Floral Bant','Yeşil, Kahve','12 mm','12 adet','','v','1 paket','Esnek krep bant|Kendine yapışır'],
 ['tel','Çiçekçi Teli','Yeşil','22 numara','1 kg','','v','1 kg','Kaplamalı galvaniz|Kolay bükülür'],
 ['ekipman','Profesyonel Çiçek Makası','Siyah','20 cm','1 adet','Yeni','s','1 adet','SK5 çelik bıçak|Kilit mekanizmalı'],
 ['ekipman','Diken ve Yaprak Temizleyici','Yeşil','Standart','1 adet','','v','1 adet','Sapa zarar vermeden temizler'],
 ['mum','Sütun Mum','Fildişi, Beyaz','7 × 15 cm','6 adet','','v','6 adet','Yaklaşık 40 saat yanma|Kokusuz'],
 ['mum','LED Mum Seti','Fildişi','3 boy','1 set','','a','1 set','Titrek alev efekti|Pil ile çalışır, zamanlayıcılı'],
 ['hediye','Mini Peluş Ayı','Krem, Kahve','12 cm','12 adet','','v','12 adet','Buket ve kutuya takılabilir'],
 ['hediye','Not Kartı Seti','Beyaz, Kraft','9 × 6 cm','50 adet','','v','1 paket','Zarflı|Kişiye özel baskıya uygun']
].map((r,i)=>({id:i+1,cat:r[0],n:r[1],col:r[2],ol:r[3],pk:r[4],tag:r[5],st:r[6],min:r[7],ft:r[8].split('|'),kod:'İÇM-'+String(1000+i*7)}));
/* KDV dahil paket fiyatları (₺) — örnek; [fiyat, eski fiyat] */
[[690],[1290],[1150],[1740,1990],[960],[780],[1020],[850],[1140],[1380],[2160,2480],[1480],[1260],[640],[450],[220],[340],[1320],[2480,2790],[950],[1290],[870],[560],[750],[1450,1690],[690],[420],[160],[780],[590],[380],[260],[890],[240],[540],[460],[720],[150]].forEach(([f,e],i)=>{P[i].f=f;P[i].e=e||0});
const tl=n=>n.toLocaleString('tr-TR')+' ₺';
const satilir=p=>p.st==='v'||p.st==='a';
const ICART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2.2l2.2 10.5h10.4L20 7.5H6.4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"/><circle cx="9" cy="19" r="1.5" fill="currentColor"/><circle cx="17" cy="19" r="1.5" fill="currentColor"/></svg>';

const cat=id=>C.find(c=>c.id===id);
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const cols=p=>p.col.split(', ');
const art=(p,k='')=>{const c=cat(p.cat),g='g'+k+p.id;return `<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="${g}" cx=".5" cy=".42" r=".6"><stop offset="0" stop-color="${c.c}" stop-opacity=".16"/><stop offset="1" stop-color="${c.c}" stop-opacity="0"/></radialGradient></defs><rect width="400" height="500" fill="url(#${g})"/><circle cx="200" cy="230" r="120" fill="none" stroke="${c.c}" stroke-opacity=".12"/><ellipse cx="200" cy="400" rx="80" ry="7" fill="#000" opacity=".07"/><g transform="translate(92 110) scale(4.5)">${IC[p.cat](c.c).replace('stroke-width="1.4"','stroke-width="1.1"')}</g></svg>`};
const badge=p=>`<span class="stk"><i class="dot" style="--d:${ST[p.st].d}"></i>${ST[p.st].l}</span>`;

const $=s=>document.querySelector(s);
const plink=p=>'urun.html#p-'+p.id;
const card=p=>`<article class="pc${p.st==='y'?' out':''}"><a class="pl" href="${plink(p)}"><span class="im">${art(p)}${p.tag?`<span class="tg">${p.tag}</span>`:''}${badge(p)}<span class="vw">Ürünü incele</span></span><span><span class="meta"><span>${cat(p.cat).n}</span><span>${p.kod}</span></span><h3>${p.n}</h3><span class="sws">${cols(p).filter(n=>SW[n]).slice(0,5).map(n=>`<i style="background:${SW[n]}" title="${n}"></i>`).join('')}</span></span></a><div class="pr"><span class="pf"><b>${tl(p.f)}</b>${p.e?`<s>${tl(p.e)}</s>`:''}<small>KDV dahil · ${p.pk}</small></span>${satilir(p)?`<button class="add" data-add="${p.id}" aria-label="${p.n} sepete ekle">${ICART}<span>Ekle</span></button>`:`<button class="add off" disabled>${p.st==='y'?'Tükendi':'Yakında'}</button>`}</div></article>`;
const onScrollHeader=()=>{const f=()=>document.documentElement.classList.toggle('hsc',scrollY>8);addEventListener('scroll',f,{passive:true});f()};
const _old_onScrollHeader=()=>{const h=$('#hdr');if(!h||h.dataset.fixed)return;const f=()=>h.classList.toggle('solid',scrollY>40);addEventListener('scroll',f,{passive:true});f()};
