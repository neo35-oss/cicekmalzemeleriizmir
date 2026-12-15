/* İzmir Çiçek Malzemeleri — ortak üst menü (header) ve alt bilgi (footer).
   Sayfada <div id="site-header"></div> ve <div id="site-footer"></div> olmalı; data.js'ten sonra yüklenir. */
{
const css=`
html{scroll-padding-top:150px}
.cta{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 20px;border-radius:999px;background:var(--red);color:#fff!important;font-size:14px;font-weight:500;border:0;cursor:pointer}
.cta:hover{background:var(--red2)}.cta svg{width:18px;height:18px}
.logo{display:flex;align-items:center;gap:12px;flex:none}
.logo .m{width:44px;height:44px;border-radius:50%;background:var(--red);display:grid;place-items:center;color:#fff;flex:none}
.logo .m svg{width:18px;height:34px}
.logo b{font-family:"Bodoni Moda",serif;font-weight:500;font-size:23px;line-height:1;display:block;white-space:nowrap}
.logo small{display:block;font-size:10.5px;letter-spacing:.26em;opacity:.6;margin-top:4px}
#site-header{min-height:173px}
.tb{background:#111;color:#cfc6c7;font-size:12.5px}
.tb .wrap{display:flex;justify-content:space-between;align-items:center;gap:16px;min-height:38px}
.tb .l{display:flex;gap:22px;overflow:hidden;white-space:nowrap}.tb .l span:first-child{color:#fff}
.tb .r{display:flex;gap:20px;white-space:nowrap}.tb a:hover{color:#fff}
.tb i{display:inline-block;width:5px;height:5px;border-radius:50%;background:#eaa2ad;margin-right:8px;vertical-align:middle}
.sh-{position:sticky;top:0;z-index:40;background:var(--bg);transition:box-shadow .25s}
.hsc .sh-{box-shadow:0 10px 30px -18px rgba(0,0,0,.35)}
.mn{display:flex;align-items:center;gap:clamp(14px,2.4vw,32px);min-height:84px}
.mb-{display:none;width:44px;height:44px;border-radius:50%;border:1px solid var(--line);background:var(--bg);color:var(--ink);place-items:center;flex:none}
.mb- svg{width:20px;height:20px}
.sr{position:relative;flex:1;max-width:620px;margin-inline:auto}
.sr form{display:flex;align-items:center;gap:10px;min-height:50px;padding:0 6px 0 18px;border-radius:999px;background:var(--tile);border:1px solid transparent;transition:border-color .2s,background .2s}
.sr form:focus-within{border-color:var(--ink);background:var(--bg)}
.sr form>svg{width:19px;height:19px;opacity:.55;flex:none}
.sr input{flex:1;border:0;background:none;font:16px Jost,sans-serif;color:var(--ink);min-height:44px;outline:none}
.sr input::-webkit-search-cancel-button{display:none}
.sr form button{flex:none;min-height:40px;padding:0 18px;border-radius:999px;border:0;background:var(--ink);color:var(--bg);font-size:13px;font-weight:500;cursor:pointer}
.sg-{position:absolute;left:0;right:0;top:calc(100% + 8px);background:var(--bg);border:1px solid var(--line);border-radius:14px;box-shadow:0 24px 60px -24px rgba(0,0,0,.35);padding:8px;display:none;max-height:70vh;overflow:auto;z-index:5}
.sg-.on{display:block}
.sg- h6{margin:8px 10px 4px;font-size:11px;font-weight:600;color:var(--mute);letter-spacing:.06em}
.sg- a{display:grid;grid-template-columns:44px minmax(0,1fr) auto;gap:12px;align-items:center;padding:8px 10px;border-radius:10px}
.sg- a.k{grid-template-columns:32px minmax(0,1fr) auto}
.sg- a:hover,.sg- a.act{background:var(--tile)}
.sg- .t{width:44px;height:44px;border-radius:8px;background:var(--tile);position:relative;overflow:hidden}.sg- .t svg{position:absolute;inset:0;width:100%;height:100%}
.sg- .ki{width:32px;height:32px;color:var(--red2)}
.sg- b{font-weight:500;font-size:14px;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sg- small{font-size:12px;color:var(--mute)}
.sg- em{font-style:normal;font-weight:600;font-size:14px;white-space:nowrap}
.sg- mark{background:color-mix(in srgb,var(--red2) 18%,transparent);color:inherit;border-radius:3px}
.sg- .all{display:block;text-align:center;padding:12px;margin-top:4px;border-top:1px solid var(--line);border-radius:0 0 8px 8px;font-size:14px;font-weight:500;color:var(--red2)}
.sg- .no{padding:18px 12px;color:var(--mute);font-size:14px}
.ax{display:flex;align-items:center;gap:10px;flex:none}
.ib{position:relative;display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:0 16px;border-radius:999px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font-size:14px;font-weight:500;cursor:pointer}
.ib:hover{border-color:var(--ink)}.ib svg{width:20px;height:20px}
.ib.wa svg{color:#25a35a}
.cb i{font-style:normal;min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:var(--red);color:#fff;font-size:11px;font-weight:600;display:grid;place-items:center}
.cn-{border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.cn- .wrap{display:flex;align-items:center;gap:6px;min-height:50px}
.ak{flex:none;display:inline-flex;align-items:center;gap:10px;min-height:38px;padding:0 16px 0 14px;border-radius:999px;border:0;background:var(--red);color:#fff;font:500 14px Jost,sans-serif;cursor:pointer;margin-right:8px}
.ak:hover,.ak[aria-expanded=true]{background:var(--red2)}.ak svg{width:16px;height:16px}
.kl{display:flex;gap:2px;overflow-x:auto;scrollbar-width:none;flex:1;mask-image:linear-gradient(90deg,#000 92%,transparent)}
.kl::-webkit-scrollbar{display:none}
.kl a{flex:none;padding:0 12px;min-height:38px;display:flex;align-items:center;font-size:14px;color:var(--mute);border-radius:999px;white-space:nowrap}
.kl a:hover{color:var(--ink);background:var(--tile)}
.kl a.on{color:var(--red2);background:color-mix(in srgb,var(--red2) 9%,var(--bg));font-weight:500}
.ex{display:flex;gap:2px;flex:none;padding-left:10px;border-left:1px solid var(--line);margin-left:6px}
.ex a{padding:0 12px;min-height:38px;display:flex;align-items:center;font-size:14px;white-space:nowrap}.ex a:hover{color:var(--red2)}
.mg{position:absolute;left:0;right:0;top:100%;background:var(--bg);border-bottom:1px solid var(--line);box-shadow:0 30px 60px -30px rgba(0,0,0,.35);display:none}
.mg.on{display:block}
.mg .wrap{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;padding-block:22px 26px}
.mg a{display:flex;align-items:center;gap:12px;padding:12px;border-radius:10px}
.mg a:hover{background:var(--tile)}.mg a:hover svg{color:var(--red2)}
.mg svg{width:34px;height:34px;flex:none;color:var(--ink);transition:color .2s}
.mg b{display:block;font-weight:500;font-size:14px;line-height:1.3}.mg small{font-size:12px;color:var(--mute)}
.mg .all{grid-column:1/-1;justify-content:center;border-top:1px solid var(--line);border-radius:0;margin-top:6px;padding-top:16px;color:var(--red2);font-weight:500;font-size:14px}
.dw{position:fixed;inset:0;z-index:90;pointer-events:none}
.dw .o{position:absolute;inset:0;background:rgba(10,6,6,.5);opacity:0;transition:opacity .25s}
.dw .p{position:absolute;top:0;left:0;bottom:0;width:min(360px,88vw);background:var(--bg);transform:translateX(-102%);transition:transform .3s cubic-bezier(.2,.7,.2,1);display:flex;flex-direction:column;overflow:auto}
.dw.on{pointer-events:auto}.dw.on .o{opacity:1}.dw.on .p{transform:none}
.dw .hd-{display:flex;justify-content:space-between;align-items:center;padding:16px 18px;border-bottom:1px solid var(--line)}
.dw .hd- button{width:44px;height:44px;border-radius:50%;border:0;background:var(--tile);font-size:22px;color:var(--ink)}
.dw h6{margin:18px 20px 6px;font-size:11px;font-weight:600;color:var(--mute);letter-spacing:.08em}
.dw nav a{display:flex;align-items:center;gap:14px;padding:11px 20px;font-size:15px}
.dw nav a:hover,.dw nav a.on{background:var(--tile);color:var(--red2)}
.dw nav svg{width:26px;height:26px;color:var(--red2);flex:none}
.dw .bt{margin-top:auto;padding:18px 20px;border-top:1px solid var(--line);display:grid;gap:10px;font-size:14px}
.dw .bt .cta{justify-content:center}
@media(max-width:1080px){.ex{display:none}}
@media(max-width:900px){
 #site-header{min-height:150px}html{scroll-padding-top:150px}
 .tb .r{display:none}.tb .l span+span{display:none}.tb .wrap{justify-content:center}
 .mn{flex-wrap:wrap;gap:10px;min-height:0;padding-block:12px}
 .mb-{display:grid}.logo b{font-size:20px}.logo .m{width:40px;height:40px}
 .sr{order:3;flex:0 0 100%;max-width:none}
 .sr form{min-height:46px}.sr form button{display:none}
 .ax{margin-left:auto}.ib{min-height:44px;padding:0 12px}.ib span,.ib.wa{display:none}
 .cn-{display:none}
}
footer.sf{background:#0e0b0b;color:#a99d9e;font-size:14px;margin-top:0}
.sf .g{display:grid;grid-template-columns:1.4fr 1fr 1fr 1.1fr;gap:clamp(24px,4vw,56px);padding-block:clamp(48px,6vw,72px)}
.sf h4{color:#fff;font-size:13px;font-weight:600;letter-spacing:.06em;margin:0 0 16px}
.sf ul{list-style:none;margin:0;padding:0;display:grid;gap:9px}
.sf a:hover{color:#fff}
.sf .logo{color:#fff}.sf p{margin:18px 0 0;max-width:34ch;line-height:1.6}
.sf .bt{border-top:1px solid #241d1d;display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;padding-block:20px;font-size:12.5px}
@media(max-width:900px){.sf .g{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:520px){.sf .g{grid-template-columns:1fr}}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

const MENU='<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" fill="none"/></svg>';
const GRID='<svg viewBox="0 0 24 24"><path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" fill="none" stroke="currentColor" stroke-width="1.7"/></svg>';
const icon=c=>`<svg viewBox="0 0 48 48">${IC[c.id]('currentColor')}</svg>`;
const say=c=>P.filter(p=>p.cat===c.id).length*21+14;
const aktifSlug=()=>/kategori\.html$/.test(location.pathname)?location.hash.slice(1):(()=>{const p=/urun\.html$/.test(location.pathname)&&P.find(x=>'#p-'+x.id===location.hash);return p?cat(p.cat).slug:''})();
const telHref='tel:'+TEL.replace(/[^\d+]/g,'');

const H=document.getElementById('site-header');
if(H){H.innerHTML=`
<div class="tb"><div class="wrap"><div class="l"><span><i></i>Tüm fiyatlara KDV dahildir</span><span><i></i>${tl(UCRETSIZ_KARGO)} ve üzeri siparişlerde kargo bizden</span></div>
<div class="r"><a href="index.html#iletisim">Kemeraltı, Konak / İzmir</a><a href="${telHref}">${TEL}</a><a href="https://wa.me/${WA}">WhatsApp destek</a></div></div></div>
<div class="sh-" id="hdr">
 <div class="wrap mn">
  <button class="mb-" id="mbtn" aria-label="Menüyü aç">${MENU}</button>
  <a href="index.html" class="logo" aria-label="İzmir Çiçek Malzemeleri ana sayfa"><span class="m"><svg><use href="#kule"/></svg></span><span><b>İzmir Çiçek</b><small>MALZEMELERİ</small></span></a>
  <div class="sr" id="sr"><form id="sform" role="search" autocomplete="off"><svg><use href="#srch"/></svg><input id="sq" type="search" placeholder="Ürün, kategori, renk veya ürün kodu ara…" aria-label="Sitede ara" aria-controls="sg" aria-expanded="false"><button>Ara</button></form><div class="sg-" id="sg" role="listbox"></div></div>
  <div class="ax"><a class="ib wa" href="https://wa.me/${WA}" aria-label="WhatsApp"><svg><use href="#wa"/></svg><span>WhatsApp</span></a><button class="ib cb" id="cartBtn" aria-label="Sepeti aç">${ICART}<span>Sepet</span><i id="cartN">0</i></button></div>
 </div>
 <div class="cn-"><div class="wrap">
  <button class="ak" id="ak" aria-expanded="false" aria-controls="mg">${GRID}Tüm Kategoriler</button>
  <nav class="kl" aria-label="Kategoriler">${C.map(c=>`<a href="${klink(c)}" data-slug="${c.slug}">${c.n}</a>`).join('')}</nav>
  <nav class="ex"><a href="index.html#hakkimizda">Hakkımızda</a><a href="index.html#iletisim">İletişim</a></nav>
 </div>
 <div class="mg" id="mg"><div class="wrap">${C.map(c=>`<a href="${klink(c)}">${icon(c)}<span><b>${c.n}</b><small>${say(c)} ürün</small></span></a>`).join('')}<a class="all" href="kategori.html#tumu">Tüm ürünleri görüntüle →</a></div></div>
 </div>
</div>
<div class="dw" id="dw"><div class="o" data-x></div><div class="p" role="dialog" aria-modal="true" aria-label="Menü">
 <div class="hd-"><a href="index.html" class="logo"><span class="m"><svg><use href="#kule"/></svg></span><span><b>İzmir Çiçek</b><small>MALZEMELERİ</small></span></a><button data-x aria-label="Menüyü kapat">×</button></div>
 <h6>KATEGORİLER</h6><nav>${C.map(c=>`<a href="${klink(c)}" data-slug="${c.slug}">${icon(c)}${c.n}</a>`).join('')}<a href="kategori.html#tumu" data-slug="tumu">${GRID.replace('<svg','<svg style="width:22px;height:22px"')}Tüm ürünler</a></nav>
 <h6>KURUMSAL</h6><nav><a href="index.html">Ana sayfa</a><a href="index.html#hakkimizda">Hakkımızda</a><a href="index.html#yorumlar">Müşteri yorumları</a><a href="index.html#iletisim">İletişim</a></nav>
 <div class="bt"><a class="cta" href="https://wa.me/${WA}"><svg><use href="#wa"/></svg>WhatsApp'tan yazın</a><span>${TEL}</span></div>
</div></div>`;

 /* aktif kategori */
 const mark=()=>{const a=aktifSlug();document.querySelectorAll('[data-slug]').forEach(e=>e.classList.toggle('on',e.dataset.slug===a));const on=document.querySelector('.kl a.on');on&&on.scrollIntoView({inline:'center',block:'nearest'})};
 mark();addEventListener('hashchange',()=>{mark();closeAll()});

 /* mega menü */
 const ak=document.getElementById('ak'),mg=document.getElementById('mg');
 const mega=o=>{mg.classList.toggle('on',o);ak.setAttribute('aria-expanded',o)};
 ak.onclick=e=>{e.stopPropagation();sg.classList.remove('on');mega(!mg.classList.contains('on'))};
 /* mobil menü */
 const dw=document.getElementById('dw');
 document.getElementById('mbtn').onclick=()=>dw.classList.add('on');
 dw.addEventListener('click',e=>{if(e.target.closest('[data-x],nav a'))dw.classList.remove('on')});

 /* arama */
 const sq=document.getElementById('sq'),sg=document.getElementById('sg');let act=-1,last=[];
 const hl=(t,q)=>{const n=norm(t),i=n.indexOf(q);return i<0||!q?esc(t):esc(t.slice(0,i))+'<mark>'+esc(t.slice(i,i+q.length))+'</mark>'+esc(t.slice(i+q.length))};
 const bul=q=>{const w=norm(q).split(/\s+/).filter(Boolean);return P.filter(p=>{const h=norm(p.n+' '+cat(p.cat).n+' '+p.col+' '+p.kod);return w.every(x=>h.includes(x))})};
 const ara=q=>{try{sessionStorage.setItem('icm-q',q)}catch(e){}if(/kategori\.html$/.test(location.pathname)&&location.hash==='#tumu'&&window.siteAra){window.siteAra(q)}else location.href='kategori.html#tumu'};
 function sug(){
  const q=sq.value.trim(),nq=norm(q);act=-1;
  if(nq.length<2){sg.classList.remove('on');sq.setAttribute('aria-expanded','false');return}
  const r=bul(q),ks=C.filter(c=>norm(c.n).includes(nq)).slice(0,3);
  last=[...ks.map(klink),...r.slice(0,6).map(plink)];
  sg.innerHTML=(ks.length?`<h6>KATEGORİLER</h6>`+ks.map(c=>`<a class="k" href="${klink(c)}"><span class="ki">${icon(c)}</span><span><b>${hl(c.n,nq)}</b><small>${say(c)} ürün</small></span><em>→</em></a>`).join(''):'')
   +(r.length?`<h6>ÜRÜNLER</h6>`+r.slice(0,6).map(p=>`<a href="${plink(p)}"><span class="t">${art(p,'q')}</span><span><b>${hl(p.n,nq)}</b><small>${cat(p.cat).n} · ${p.kod}</small></span><em>${tl(p.f)}</em></a>`).join('')+`<a class="all" href="kategori.html#tumu" data-all>“${esc(q)}” için tüm sonuçları gör (${r.length})</a>`
    :(ks.length?'':`<div class="no">“${esc(q)}” için sonuç bulunamadı. Farklı bir kelime ya da ürün kodu deneyin.</div>`));
  sg.classList.add('on');sq.setAttribute('aria-expanded','true');
 }
 sq.addEventListener('input',sug);sq.addEventListener('focus',sug);
 sq.addEventListener('keydown',e=>{const as=[...sg.querySelectorAll('a:not(.all)')];if(!as.length)return;
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();act=(act+(e.key==='ArrowDown'?1:-1)+as.length)%as.length;as.forEach((a,i)=>a.classList.toggle('act',i===act));as[act].scrollIntoView({block:'nearest'})}
  if(e.key==='Enter'&&act>=0){e.preventDefault();location.href=as[act].getAttribute('href');sg.classList.remove('on')}});
 document.getElementById('sform').addEventListener('submit',e=>{e.preventDefault();const q=sq.value.trim();if(q){sg.classList.remove('on');ara(q)}});
 sg.addEventListener('click',e=>{const a=e.target.closest('[data-all]');if(a){e.preventDefault();sg.classList.remove('on');ara(sq.value.trim())}else if(e.target.closest('a'))sg.classList.remove('on')});

 const closeAll=()=>{mega(false);sg.classList.remove('on');dw.classList.remove('on')};
 document.addEventListener('click',e=>{if(!e.target.closest('#mg,#ak'))mega(false);if(!e.target.closest('#sr'))sg.classList.remove('on')});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')closeAll()});
 onScrollHeader();
}

const F=document.getElementById('site-footer');
if(F){const h=Math.ceil(C.length/2);F.outerHTML=`<footer class="sf"><div class="wrap g">
 <div><a href="index.html" class="logo"><span class="m"><svg><use href="#kule"/></svg></span><span><b>İzmir Çiçek</b><small>MALZEMELERİ</small></span></a><p>${KURULUS}'ten beri Kemeraltı'nda; yapay çiçek ve çiçekçi malzemelerinde toptan ve perakende satış.</p></div>
 <div><h4>KATEGORİLER</h4><ul>${C.slice(0,h).map(c=>`<li><a href="${klink(c)}">${c.n}</a></li>`).join('')}</ul></div>
 <div><h4>&nbsp;</h4><ul>${C.slice(h).map(c=>`<li><a href="${klink(c)}">${c.n}</a></li>`).join('')}<li><a href="kategori.html#tumu" style="color:#eaa2ad">Tüm ürünler →</a></li></ul></div>
 <div><h4>İLETİŞİM</h4><ul><li>Kemeraltı Çarşısı, Konak / İzmir</li><li><a href="${telHref}">${TEL}</a></li><li><a href="https://wa.me/${WA}">WhatsApp destek</a></li><li>Pzt – Cmt, 09:00 – 19:00</li></ul></div>
</div><div class="wrap bt"><span>© ${new Date().getFullYear()} İzmir Çiçek Malzemeleri · Tüm fiyatlara KDV dahildir</span><span>${tl(UCRETSIZ_KARGO)} ve üzeri siparişlerde kargo bizden</span></div></footer>`}
}
