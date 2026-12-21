/* ===== متجر يسر للتقسيط ===== */
/* ضع رقم الواتساب هنا (بدون + أو أصفار في البداية) — Put your WhatsApp number here */
const WA_NUMBER = "966165107131";
const PHONE = "016 510 7131";
const WA = "https://wa.me/" + WA_NUMBER;
const BRAND = "يسر";

{
const page = document.body.dataset.page || "";
const ic = {
  msg:'<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"/></svg>',
  menu:'<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 5h16M4 12h16M4 19h16"/></svg>',
  wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>'
};
window.YICONS = ic;

const links = [["index.html#home","الرئيسية","home"],["calculator.html","الحاسبة","calculator"],["orders.html","اشترِ الآن وادفع لاحقًا","orders"],["index.html#features","المميزات",""],["index.html#steps","كيف أطلب؟",""]];
const nav = links.map(([h,t,k])=>`<a href="${h}"${k&&k===page?' class="on"':''}>${t}</a>`).join("");

const hdr = document.getElementById("hdr");
if (hdr) hdr.outerHTML = `<header class="hdr"><div class="wrap">
  <a class="logo" href="index.html" aria-label="متجر يسر للتقسيط"><img src="logo.webp" alt="متجر يسر للتقسيط"></a>
  <nav class="nav">${nav}</nav>
  <a class="btn desk wa-link" href="${WA}" target="_blank" rel="noreferrer">${ic.msg}تواصل واتساب</a>
  <button class="burger" id="burger" aria-label="القائمة">${ic.menu}</button>
</div><div class="mnav" id="mnav">${nav}<a class="wa-link" href="${WA}" target="_blank" rel="noreferrer">تواصل واتساب</a></div></header>`;

const ftr = document.getElementById("ftr");
if (ftr) ftr.outerHTML = `<footer class="ftr"><div class="wrap">
  <img src="logo.webp" alt="متجر يسر للتقسيط">
  <p>متجر يسر للتقسيط يوفر لك سيولة مالية فورية عبر تابي وتمارا — حوّل مشترياتك إلى كاش بسهولة وأمان.</p>
  <nav><a href="index.html#home">الرئيسية</a><a href="index.html#features">المميزات</a><a href="index.html#steps">كيف أطلب؟</a><a href="${WA}" target="_blank" rel="noreferrer">تواصل واتساب</a><a href="privacy.html">سياسة الخصوصية</a></nav>
  <a href="tel:+966165107131" dir="ltr" style="font-weight:800;font-size:18px;color:var(--primary)">${PHONE}</a>
  <small>© ${new Date().getFullYear()} متجر يسر للتقسيط. جميع الحقوق محفوظة.</small>
</div></footer>
<a class="waf" href="${WA}" target="_blank" rel="noreferrer" aria-label="اطلب الآن عبر واتساب"><span>${ic.wa}<em></em></span><span>متصل</span></a>`;

/* every element with class wa-link points to WhatsApp */
document.querySelectorAll(".wa-link").forEach(a=>{a.href=WA;a.target="_blank";a.rel="noreferrer"});
document.querySelectorAll(".wa-ic").forEach(s=>s.innerHTML=ic.wa);
document.querySelectorAll(".msg-ic").forEach(s=>s.innerHTML=ic.msg);

const b = document.getElementById("burger"), m = document.getElementById("mnav");
if (b) { b.onclick = ()=>m.classList.toggle("open"); m.querySelectorAll("a").forEach(a=>a.onclick=()=>m.classList.remove("open")); }

/* ===== liquidity calculator (same table & formula as the reference site) ===== */
const calc = document.getElementById("calc");
if (calc) {
  const REQ=[200,350,700,900,1100,1500,1800,2000,3300,3750,5500,7000,9500,10500,15500,20000,30000];
  const BUY=[450,700,1328,1770,2230,2925,3695,3907,5209,5994,8786,10000,14885,15500,26400,33800,48000];
  const SELL=[245,420,832.8,1077,1323,1792.5,2169.5,2390.7,3820.9,4349.4,6378.6,8000,10988.5,12050,18140,23380,34800];
  const NS=[4,6,9,12,24], MARK={4:0,6:.047,9:.109,12:.173,24:.36};
  const f=n=>n.toLocaleString("en-US",{maximumFractionDigits:1});
  let idx=10, n=4, who="customer";
  const $=id=>document.getElementById(id);
  const ns=$("ns"); ns.innerHTML=NS.map(x=>`<button type="button" data-n="${x}">${x}</button>`).join("");
  const r=$("range");
  function draw(){
    const p=BUY[idx], s=SELL[idx], fee=Math.round(p*.1), rate=MARK[n]||0, mk=Math.round(p*rate), tot=p+mk,
      first=Math.round(tot/n), tr=Math.ceil(who==="company"?s-fee-first:s-fee), rem=n-1, mon=Math.round((tot-first)/rem);
    $("req").textContent=f(REQ[idx]);
    $("first1").textContent=`(${f(first)} ر.س)`;
    $("buy").textContent=f(p)+" ر.س";
    $("sell").textContent=f(s-fee)+" ر.س";
    $("mkrow").hidden=!(mk>0); $("mknote").hidden=!(mk>0);
    $("mklbl").textContent=`رسوم المرابحة (${(rate*100).toFixed(1)}%)`; $("mk").textContent=`- ${f(mk)} ر.س`;
    $("first2").textContent=f(first)+" ر.س";
    $("rem").textContent=rem; $("mon").textContent=f(mon)+" ر.س"; $("tr").textContent=f(tr);
    r.style.background=`linear-gradient(to left, var(--primary) ${idx/(REQ.length-1)*100}%, var(--secondary) 0%)`;
    ns.querySelectorAll("button").forEach(x=>x.classList.toggle("on",+x.dataset.n===n));
    document.querySelectorAll("#seg button").forEach(x=>x.classList.toggle("on",x.dataset.w===who));
  }
  r.max=REQ.length-1; r.value=idx;
  r.oninput=()=>{idx=+r.value;draw()};
  ns.onclick=e=>{const x=e.target.closest("button");if(x){n=+x.dataset.n;draw()}};
  $("seg").onclick=e=>{const x=e.target.closest("button");if(x){who=x.dataset.w;draw()}};
  draw();
}

/* ===== buy-now-pay-later packages ===== */
const pk = document.getElementById("packs");
if (pk) {
  const P=[[2000,1300],[1500,800],[1000,550],[500,250]]; let sel=0;
  const net=document.getElementById("net"), code=document.getElementById("code"), go=document.getElementById("go");
  function drawP(){
    pk.innerHTML=P.map(([a,b],i)=>`<button type="button" class="pk${i===sel?' on':''}" data-i="${i}"><span>${a.toLocaleString("en-US")} ريال</span><small>الصافي <b>${b.toLocaleString("en-US")}</b> ريال</small></button>`).join("");
    net.textContent=P[sel][1].toLocaleString("en-US",{minimumFractionDigits:2})+" ر.س";
  }
  pk.onclick=e=>{const x=e.target.closest("button");if(x){sel=+x.dataset.i;drawP()}};
  go.onclick=()=>{
    const msg=`السلام عليكم، أرغب بطلب خدمة اشترِ الآن وادفع لاحقًا\nالباقة: ${P[sel][0]} ريال\nالصافي: ${P[sel][1]} ريال`+(code.value.trim()?`\nالكود التسويقي: ${code.value.trim()}`:"");
    go.href=WA+"?text="+encodeURIComponent(msg);
  };
  drawP();
}

/* ===== FAQ accordion ===== */
document.querySelectorAll(".faq button").forEach(bt=>bt.onclick=()=>bt.parentElement.classList.toggle("open"));
}
