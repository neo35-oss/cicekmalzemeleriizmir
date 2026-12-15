/* İzmir Çiçek Malzemeleri — sepet (index.html ve urun.html ortak). data.js'ten sonra yüklenmeli. */
{
const css=`
.cb{position:relative;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font-size:14px;font-weight:500;opacity:1!important}
.cb:hover{border-color:var(--ink)}.cb svg{width:20px;height:20px}
.cb i{font-style:normal;min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:var(--red);color:#fff;font-size:11px;font-weight:600;display:grid;place-items:center}
.cb.bump{animation:bump .4s}@keyframes bump{40%{transform:scale(1.12)}}
@media(max-width:820px){.cb span{display:none}.cb{padding:0 12px}}
.cov{position:fixed;inset:0;background:rgba(10,6,6,.5);backdrop-filter:blur(3px);z-index:70;opacity:0;pointer-events:none;transition:opacity .25s}
.cdr{position:fixed;top:0;right:0;bottom:0;width:min(440px,100%);z-index:71;background:var(--bg);color:var(--ink);display:flex;flex-direction:column;transform:translateX(102%);transition:transform .35s cubic-bezier(.2,.7,.2,1);box-shadow:-20px 0 60px -20px rgba(0,0,0,.35)}
.copen .cov{opacity:1;pointer-events:auto}.copen .cdr{transform:none}
.chd{display:flex;justify-content:space-between;align-items:center;padding:20px 22px;border-bottom:1px solid var(--line)}
.chd h2{font-size:30px}.chd small{color:var(--mute);font-size:13px;display:block;margin-top:2px}
.chd button{width:44px;height:44px;border-radius:50%;border:0;background:var(--tile);font-size:22px;color:var(--ink)}
.cls{flex:1;overflow:auto;padding:6px 22px}
.cit{display:grid;grid-template-columns:72px minmax(0,1fr) auto;gap:14px;padding:16px 0;border-bottom:1px solid var(--line);align-items:start}
.cit .t{width:72px;height:72px;border-radius:6px;overflow:hidden;background:var(--tile);position:relative}.cit .t svg{position:absolute;inset:0;width:100%;height:100%}
.cit a{font-weight:500;font-size:14px;line-height:1.35;display:block}
.cit small{display:block;font-size:12px;color:var(--mute);margin:2px 0 8px}
.cq{display:inline-flex;align-items:center;border:1px solid var(--line);border-radius:999px}
.cq button{width:34px;height:34px;border:0;background:none;color:var(--ink);font-size:17px;border-radius:50%}
.cq span{min-width:22px;text-align:center;font-weight:600;font-size:14px}
.cit .r{text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:8px}
.cit .r b{font-weight:600;white-space:nowrap}
.cit .r button{border:0;background:none;color:var(--mute);font-size:12px;text-decoration:underline;min-height:28px}
.cemp{text-align:center;padding:70px 10px;color:var(--mute)}.cemp b{display:block;color:var(--ink);font-family:"Bodoni Moda",serif;font-weight:500;font-size:26px;margin-bottom:6px}
.cft{border-top:1px solid var(--line);padding:18px 22px 22px;display:grid;gap:10px}
.ksh{font-size:13px;color:var(--mute)}.ksh b{color:var(--ink)}
.kbar{height:5px;border-radius:3px;background:var(--tile);overflow:hidden}.kbar i{display:block;height:100%;background:var(--red2);transition:width .4s}
.crw{display:flex;justify-content:space-between;font-size:14px}.crw.tot{font-size:19px;font-weight:600;padding-top:6px;border-top:1px solid var(--line);margin-top:4px}
.crw.tot small{font-size:12px;font-weight:400;color:var(--mute)}
.cft .cta{justify-content:center;min-height:54px;font-size:15px;width:100%}
.cft .lnk{border:0;background:none;color:var(--mute);font-size:13px;text-decoration:underline;min-height:36px}
.ctst{position:fixed;left:50%;bottom:24px;z-index:80;transform:translate(-50%,120px);display:flex;align-items:center;gap:14px;background:var(--ink);color:var(--bg);padding:10px 10px 10px 18px;border-radius:999px;font-size:14px;transition:transform .3s;max-width:calc(100vw - 24px);box-shadow:0 16px 40px -16px rgba(0,0,0,.5)}
.ctst.show{transform:translate(-50%,0)}.ctst span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.ctst button{flex:none;border:0;border-radius:999px;background:var(--red2);color:#fff;min-height:36px;padding:0 14px;font-size:13px}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
const box=document.createElement('div');
box.innerHTML=`<div class="cov" id="cov"></div><aside class="cdr" id="cdr" role="dialog" aria-modal="true" aria-label="Sepet"><div class="chd"><div><h2>Sepetim</h2><small>Fiyatlara KDV dahildir</small></div><button id="ccl" aria-label="Sepeti kapat">×</button></div><div class="cls" id="cls"></div><div class="cft" id="cft"></div></aside><div class="ctst" id="ctst" role="status"><span id="ctm"></span><button id="ctb">Sepete git</button></div>`;
document.body.appendChild(box);

let C_=[];try{C_=JSON.parse(localStorage.getItem('icm-sepet')||'[]').filter(i=>P.find(p=>p.id===i.id))}catch(e){}
const save=()=>{try{localStorage.setItem('icm-sepet',JSON.stringify(C_))}catch(e){}};
const pr=id=>P.find(p=>p.id===id);
const sum=()=>C_.reduce((s,i)=>s+pr(i.id).f*i.q,0);
const count=()=>C_.reduce((s,i)=>s+i.q,0);

function badgeUp(b){document.querySelectorAll('#cartN').forEach(n=>n.textContent=count());if(b){const c=document.getElementById('cartBtn');c&&(c.classList.remove('bump'),void c.offsetWidth,c.classList.add('bump'))}}
function draw(){
 const s=sum(),free=s>=UCRETSIZ_KARGO;
 $('#cls').innerHTML=C_.length?C_.map(i=>{const p=pr(i.id);return `<div class="cit"><a class="t" href="${plink(p)}">${art(p,'c')}</a><div><a href="${plink(p)}">${esc(p.n)}</a><small>${p.kod} · ${tl(p.f)} / ${esc(p.pk)}</small><span class="cq"><button data-cq="-1" data-id="${p.id}" aria-label="Azalt">−</button><span>${i.q}</span><button data-cq="1" data-id="${p.id}" aria-label="Arttır">+</button></span></div><div class="r"><b>${tl(p.f*i.q)}</b><button data-crm="${p.id}">Kaldır</button></div></div>`}).join('')
  :`<div class="cemp"><b>Sepetiniz boş</b>Katalogdan beğendiğiniz ürünleri ekleyebilirsiniz.</div>`;
 $('#cft').innerHTML=C_.length?`
  <div class="ksh">${free?'<b>Kargo bizden!</b> Siparişiniz ücretsiz kargo sınırını geçti.':`Ücretsiz kargo için <b>${tl(UCRETSIZ_KARGO-s)}</b> daha ekleyin.`}</div>
  <div class="kbar"><i style="width:${Math.min(100,s/UCRETSIZ_KARGO*100)}%"></i></div>
  <div class="crw"><span>Ara toplam</span><span>${tl(s)}</span></div>
  <div class="crw"><span>Kargo</span><span>${free?'Ücretsiz':'Alıcı ödemeli'}</span></div>
  <div class="crw tot"><span>Toplam <small>KDV dahil</small></span><span>${tl(s)}</span></div>
  <a class="cta" href="https://wa.me/${WA}?text=${encodeURIComponent(msg())}"><svg><use href="#wa"/></svg>İletişime geç · WhatsApp</a><small style="text-align:center;font-size:12px;color:var(--mute)">Sepetinizdeki ürünler WhatsApp mesajına otomatik yazılır; sipariş ve ödeme için sizinle iletişime geçeriz.</small>
  <button class="lnk" id="cclr">Sepeti temizle</button>`:'';
 badgeUp();save();
}
function msg(){
 const s=sum();
 return 'Merhaba, web sitenizden şu ürünlerle ilgileniyorum:\n\n'+C_.map((i,k)=>{const p=pr(i.id);return `${k+1}) ${p.kod} ${p.n} × ${i.q} = ${tl(p.f*i.q)}`}).join('\n')+`\n\nAra toplam: ${tl(s)}\nKargo: ${s>=UCRETSIZ_KARGO?'Ücretsiz (firma öder)':'Alıcı ödemeli'}\nToplam (KDV dahil): ${tl(s)}`;
}
let tt;
function toast(m){$('#ctm').textContent=m;$('#ctst').classList.add('show');clearTimeout(tt);tt=setTimeout(()=>$('#ctst').classList.remove('show'),3200)}
function open(o){document.documentElement.classList.toggle('copen',o);if(o){draw();$('#ccl').focus()}}
window.sepeteEkle=(id,q=1)=>{const p=pr(id);if(!p||!satilir(p))return;const f=C_.find(i=>i.id===id);f?f.q+=q:C_.push({id,q});draw();badgeUp(1);toast(`${p.n}${q>1?' ×'+q:''} sepete eklendi`)};
window.sepetiAc=()=>open(true);

document.addEventListener('click',e=>{
 const t=e.target.closest('[data-add],[data-cq],[data-crm],#cartBtn,#ccl,#cov,#ctb,#cclr');if(!t)return;
 if(t.dataset.add){e.preventDefault();const q=t.dataset.qsel?Math.max(1,+(document.querySelector(t.dataset.qsel)||{}).textContent||1):1;sepeteEkle(+t.dataset.add,q)}
 else if(t.dataset.cq){const i=C_.find(x=>x.id===+t.dataset.id);i.q+=+t.dataset.cq;if(i.q<1)C_=C_.filter(x=>x!==i);draw()}
 else if(t.dataset.crm){C_=C_.filter(x=>x.id!==+t.dataset.crm);draw()}
 else if(t.id==='cartBtn'||t.id==='ctb'){$('#ctst').classList.remove('show');open(true)}
 else if(t.id==='cclr'){C_=[];draw()}
 else open(false);
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')open(false)});
addEventListener('storage',e=>{if(e.key==='icm-sepet'){try{C_=JSON.parse(e.newValue||'[]')}catch(x){}draw()}});
badgeUp();
}
