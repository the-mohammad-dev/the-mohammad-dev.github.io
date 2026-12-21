/* Rangaviz v2 — shared behaviour (FA only) */
(function(){
'use strict';
var $=function(s,c){return (c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var fa=function(n){return String(n).replace(/\d/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'[d]})};
var money=function(n){return fa(Math.round(n).toLocaleString('en-US').replace(/,/g,'٬'))};
var toEn=function(s){return String(s).replace(/[۰-۹]/g,function(d){return d.charCodeAt(0)-1776}).replace(/[٠-٩]/g,function(d){return d.charCodeAt(0)-1632})};
var I=function(n){return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+(ICONS[n]||'')+'</svg>'};
var ICONS={
 cart:'<path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/>',
 heart:'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',minus:'<path d="M5 12h14"/>',x:'<path d="M6 6l12 12M18 6L6 18"/>',
 arrow:'<path d="M19 12H5M11 6l-6 6 6 6"/>',arrowR:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',star:'<path d="M12 4l2.4 5 5.4.6-4 3.7 1.1 5.3L12 16l-4.9 2.6L8.2 13.3l-4-3.7 5.4-.6z"/>',
 clock:'<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>',cal:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>',
 truck:'<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.7"/><circle cx="17" cy="17.5" r="1.7"/>'
};
var P=window.RG_PRODUCTS||[], ART=window.RG_ARTICLES||[];
var FRAMES={oak:{n:'بلوط طبیعی',c:'#c9a77a',p:0},walnut:{n:'گردو',c:'#6b4a33',p:180000},black:{n:'مشکی مات',c:'#222624',p:120000},white:{n:'سفید',c:'#eeeae3',p:120000},none:{n:'بدون قاب',c:'transparent',p:-250000}};
var SIZES={s:{n:'۳۰×۴۰',m:1,w:'40%'},m:{n:'۵۰×۷۰',m:1.55,w:'52%'},l:{n:'۷۰×۱۰۰',m:2.3,w:'64%'}};
window.RG={fa:fa,money:money,toEn:toEn,I:I,FRAMES:FRAMES,SIZES:SIZES};

/* ---------- sound (soft, tasteful) ---------- */
var AC=null,muted=localStorage.getItem('rg-mute')==='1';
function tone(f,d,t,v){if(muted)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain(),n=AC.currentTime;o.type=t||'sine';o.frequency.setValueAtTime(f,n);o.frequency.exponentialRampToValueAtTime(f*1.5,n+d);g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(v||.05,n+.01);g.gain.exponentialRampToValueAtTime(.0001,n+d);o.connect(g);g.connect(AC.destination);o.start(n);o.stop(n+d+.02)}catch(e){}}
var sfx={tap:function(){tone(520,.08,'sine',.03)},add:function(){tone(440,.12,'triangle',.05);setTimeout(function(){tone(660,.16,'triangle',.05)},80)},heart:function(){tone(700,.14,'sine',.05)},ok:function(){tone(523,.12,'sine',.05);setTimeout(function(){tone(784,.22,'sine',.05)},110)},err:function(){tone(200,.18,'square',.025)}};
RG.sfx=sfx;

/* ---------- storage ---------- */
var get=function(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}},put=function(k,v){localStorage.setItem(k,JSON.stringify(v))};
var cart=get('rg-cart',[]),wish=get('rg-wish',[]);
var byId=function(id){for(var i=0;i<P.length;i++)if(P[i].id===id)return P[i]};
RG.byId=byId;
var own=function(o,k){return Object.prototype.hasOwnProperty.call(o,k)};
cart=[].concat(cart).filter(function(x){return x&&byId(x.id)&&own(SIZES,x.s)&&own(FRAMES,x.f)&&x.q===Math.floor(x.q)&&x.q>0&&x.q<100&&(x.o===undefined||x.o==='p'||x.o==='l')}).map(function(x){x.o=x.o==='l'?'l':'p';return x});
function sizeLabel(x){var n=SIZES[x.s].n;if(x.o!=='l')return n;var a=n.split('×');return a[1]+'×'+a[0]}
RG.sizeLabel=sizeLabel;
wish=[].concat(wish).filter(function(id){return !!byId(id)});
function unitPrice(p,size,frame){var base=p.price*SIZES[size||'s'].m+FRAMES[frame||'oak'].p;return Math.max(base,190000)}
RG.unitPrice=unitPrice;

/* ---------- loader + transitions ---------- */
var ld=$('#ld');
if(ld){var seen=sessionStorage.getItem('rg-seen');var hide=function(){ld.classList.add('out');setTimeout(function(){ld.remove()},700)};
 if(seen){ld.remove()}else{sessionStorage.setItem('rg-seen','1');window.addEventListener('load',function(){setTimeout(hide,1500)});setTimeout(hide,3200)}}
var vt='onpagereveal' in window && CSS.supports('view-transition-name: none');
document.addEventListener('click',function(e){var a=e.target.closest('a');if(!a||vt)return;var h=a.getAttribute('href');if(!h||h[0]==='#'||a.target||e.ctrlKey||e.metaKey||/^(mailto|tel|http)/.test(h))return;e.preventDefault();document.body.classList.add('leaving');setTimeout(function(){location.href=h},230)});
window.addEventListener('pageshow',function(){document.body.classList.remove('leaving')});

/* ---------- header ---------- */
var hdr=$('.hdr');
if(hdr){var onS=function(){hdr.classList.toggle('scr',scrollY>30)};addEventListener('scroll',onS,{passive:true});onS()}
var mn=$('.mnav');
var mnOp=null;
function openMenu(){if(!mn)return;mnOp=document.activeElement;mn.classList.add('open');$$('[data-menu]').forEach(function(b){b.setAttribute('aria-expanded','true')});sfx.tap();setTimeout(function(){var a=$('.pn a',mn);a&&a.focus()},40)}
function closeMenu(){if(!mn||!mn.classList.contains('open'))return;mn.classList.remove('open');$$('[data-menu]').forEach(function(b){b.setAttribute('aria-expanded','false')});if(mnOp&&mnOp.focus)mnOp.focus();mnOp=null}
$$('[data-menu]').forEach(function(b){b.addEventListener('click',openMenu)});
if(mn)$$('.sc,.x',mn).forEach(function(b){b.addEventListener('click',closeMenu)});

/* ---------- reveal ---------- */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -8% 0px'});
function obs(){$$('.rv:not(.in)').forEach(function(el){io.observe(el)})}
RG.obs=obs;

/* ---------- toast ---------- */
var tt;function toast(m){var t=$('.toast');if(!t){t=document.createElement('div');t.className='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.innerHTML=I('check')+'<span>'+m+'</span>';t.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){t.classList.remove('on')},2400)}
RG.toast=toast;

/* ---------- product card ---------- */
function card(p,deal){
 var w=wish.indexOf(p.id)>-1,off=p.old?Math.round((1-p.price/p.old)*100):0;
 return '<article class="pc'+(deal?' dk':'')+'" data-id="'+p.id+'">'+
  '<div class="im" style="--fc:'+FRAMES.oak.c+'">'+(off?'<span class="off">٪'+fa(off)+'</span>':'')+
  '<button class="wl'+(w?' on':'')+'" aria-label="افزودن به علاقه‌مندی" data-wish="'+p.id+'">'+I('heart')+'</button>'+
  '<div class="fr"><img src="'+p.img+'" alt="'+p.name+'" loading="lazy" width="300" height="400"></div></div>'+
  '<div class="bd"><div class="ar">'+p.artist+'</div><h3><a href="product.html?id='+p.id+'">'+p.name+'</a></h3>'+
  '<div class="ft"><div class="pr">'+(p.old?'<s>'+money(p.old)+'</s>':'')+'<b>'+money(p.price)+'<small>تومان</small></b></div>'+
  '<button class="add" aria-label="افزودن به سبد" data-add="'+p.id+'">'+I('plus')+'</button></div>'+
  (deal?'<div class="bar"><i style="width:'+p.sold+'%"></i></div><small>'+fa(p.sold)+'٪ فروخته شد</small>':'')+
  '</div></article>';
}
RG.card=card;

/* ---------- carousels ---------- */
function carousel(root){
 var trk=$('.trk',root),pv=$('.nv.p',root),nx=$('.nv.n',root),ext=root.dataset.ext?$$(root.dataset.ext):[];
 var step=function(d){var c=trk.firstElementChild;var w=c?c.getBoundingClientRect().width+14:300;trk.scrollBy({left:d*w*2,behavior:'smooth'});sfx.tap()};
 var upd=function(){var m=trk.scrollWidth-trk.clientWidth,x=Math.abs(trk.scrollLeft);if(pv)pv.disabled=x<4;if(nx)nx.disabled=x>m-4};
 /* RTL: scrollLeft goes negative; "next" moves left */
 if(pv)pv.addEventListener('click',function(){step(1)});if(nx)nx.addEventListener('click',function(){step(-1)});
 trk.addEventListener('scroll',upd,{passive:true});setTimeout(upd,60);
 /* drag to scroll (mouse + pen): no image ghost, safe on cancel, momentum then snap */
 var down=false,drag=false,sx=0,sl=0,lx=0,lt=0,v=0,raf=0,pid=null;
 trk.addEventListener('dragstart',function(e){e.preventDefault()});
 trk.addEventListener('pointerdown',function(e){if(e.pointerType==='touch'||e.button!==0)return;cancelAnimationFrame(raf);down=true;drag=false;sx=lx=e.clientX;sl=trk.scrollLeft;lt=performance.now();v=0;pid=e.pointerId});
 trk.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-sx;
  if(!drag){if(Math.abs(dx)<6)return;drag=true;trk.classList.add('drg');trk.style.scrollSnapType='none';trk.style.scrollBehavior='auto';try{trk.setPointerCapture(pid)}catch(_){}}
  var n=performance.now();v=(e.clientX-lx)/Math.max(1,n-lt);lx=e.clientX;lt=n;trk.scrollLeft=sl-dx});
 function end(){if(!down)return;down=false;try{trk.releasePointerCapture(pid)}catch(_){}
  if(!drag)return;var vel=Math.max(-45,Math.min(45,v*16));if(performance.now()-lt>80)vel=0;var done=false,fin=function(){if(done)return;done=true;cancelAnimationFrame(raf);trk.style.scrollSnapType='';trk.style.scrollBehavior='';trk.classList.remove('drg');setTimeout(function(){drag=false},0)};setTimeout(fin,700);(function glide(){if(done)return;vel*=.9;var o=trk.scrollLeft;trk.scrollLeft-=vel;if(Math.abs(vel)>.5&&trk.scrollLeft!==o){raf=requestAnimationFrame(glide)}else fin()})()}
 trk.addEventListener('pointerup',end);trk.addEventListener('pointercancel',end);trk.addEventListener('lostpointercapture',end);
 trk.addEventListener('click',function(e){if(drag){e.preventDefault();e.stopPropagation()}},true);
}
RG.carousel=carousel;

/* ---------- cart ---------- */
function count(){return cart.reduce(function(s,x){return s+x.q},0)}
function total(){return cart.reduce(function(s,x){var p=byId(x.id);return s+(p?unitPrice(p,x.s,x.f)*x.q:0)},0)}
RG.cartTotal=total;RG.cart=function(){return cart};
function badge(){var c=count(),w=wish.length;$$('[data-cc]').forEach(function(b){b.textContent=fa(c);b.classList.toggle('on',c>0)});$$('[data-wc]').forEach(function(b){b.textContent=fa(w);b.classList.toggle('on',w>0)})}
function addCart(id,s,f,q,o){s=s||'s';f=f||'oak';q=q||1;o=o==='l'?'l':'p';var it=cart.filter(function(x){return x.id===id&&x.s===s&&x.f===f&&x.o===o})[0];if(it)it.q+=q;else cart.push({id:id,s:s,f:f,q:q,o:o});put('rg-cart',cart);badge();renderCart();sfx.add();toast('به سبد خرید اضافه شد')}
RG.addCart=addCart;
function fly(src){try{if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 var box=src.closest('.pc,.pdp,.wallx,article,section'),im=box&&box.querySelector('.fr img,#wArt img,img');if(!im)return;
 var tg=$$('[data-cart]').filter(function(b){var r=b.getBoundingClientRect();return r.width&&r.bottom>0&&r.top<innerHeight})[0]||$$('[data-cart]').filter(function(b){return b.getBoundingClientRect().width})[0];if(!tg)return;
 var a=im.getBoundingClientRect(),b=tg.getBoundingClientRect(),c=im.cloneNode();c.className='flyc';c.removeAttribute('loading');
 var sz=Math.min(a.width,120);c.style.cssText='left:'+(a.left+a.width/2-sz/2)+'px;top:'+(a.top+a.height/2-sz*.66)+'px;width:'+sz+'px;height:'+sz*1.33+'px';document.body.appendChild(c);
 var dx=b.left+b.width/2-(a.left+a.width/2),dy=Math.max(b.top+b.height/2,14)-(a.top+a.height/2);
 c.animate([{transform:'translate(0,0) scale(1) rotate(0)',opacity:1},{transform:'translate('+dx*.45+'px,'+(Math.min(dy,0)-90)+'px) scale(.6) rotate(-8deg)',opacity:1,offset:.45},{transform:'translate('+dx+'px,'+dy+'px) scale(.12) rotate(-18deg)',opacity:.6}],{duration:800,easing:'cubic-bezier(.45,0,.2,1)'}).onfinish=function(){c.parentNode&&c.parentNode.removeChild(c);tg.animate([{transform:'scale(1)'},{transform:'scale(1.22) rotate(-6deg)'},{transform:'scale(.94)'},{transform:'scale(1)'}],{duration:520,easing:'cubic-bezier(.34,1.4,.64,1)'});var bd=tg.querySelector('.bdg');bd&&bd.animate([{transform:'scale(1)'},{transform:'scale(1.6)'},{transform:'scale(1)'}],{duration:450,easing:'cubic-bezier(.34,1.6,.64,1)'})};
}catch(_){}}
RG.fly=fly;
var FREE=1500000;
function renderCart(){
 var ls=$('#drwList'),ft=$('#drwFt');if(!ls)return;
 if(!cart.length){ls.innerHTML='<div class="empty"><svg class="ill" viewBox="0 0 120 100" aria-hidden="true"><rect x="22" y="10" width="76" height="80" rx="6" fill="#f1ebe1" stroke="#c9a77a" stroke-width="4"/><rect x="34" y="22" width="52" height="56" fill="#dfe8e2"/><circle cx="50" cy="40" r="7" fill="#b4874c"/><path d="M34 78l18-20 12 12 8-8 14 16z" fill="#1f4a41"/></svg><h4>دیوارت هنوز خالیه!</h4><p>چند اثر رو انتخاب کن تا اینجا پر بشه.</p><a class="btn pri" href="shop.html">دیدن آثار '+I('arrow')+'</a></div>';ft.hidden=true;return}
 ft.hidden=false;
 ls.innerHTML=cart.map(function(x,i){var p=byId(x.id);if(!p)return'';return '<div class="ci2"><div class="th" style="--fc:'+FRAMES[x.f].c+'"><img src="'+p.img+'" alt=""></div><div class="tx"><b>'+p.name+'</b><small>'+sizeLabel(x)+' · '+FRAMES[x.f].n+'</small><div class="row"><div class="qty"><button data-q="'+i+'" data-d="1" aria-label="بیشتر">'+I('plus')+'</button><span>'+fa(x.q)+'</span><button data-q="'+i+'" data-d="-1" aria-label="کمتر">'+I('minus')+'</button></div><span class="pr">'+money(unitPrice(p,x.s,x.f)*x.q)+'</span></div><button class="rm" data-rm="'+i+'">حذف</button></div></div>'}).join('');
 var t=total(),left=FREE-t;
 $('#drwTot').textContent=money(t)+' تومان';
 $('#drwProg').style.width=Math.min(100,t/FREE*100)+'%';
 $('#drwFree').innerHTML=left>0?'فقط '+money(left)+' تومان تا <b>ارسال رایگان</b>':'<b>ارسال رایگان</b> برای این سفارش فعال شد 🎉';
}
RG.renderCart=renderCart;
var drw=$('.drw');
var drOp=null;
function openCart(){if(!drw)return;drOp=document.activeElement;renderCart();drw.classList.add('open');sfx.tap();setTimeout(function(){var a=$('.pn .x',drw);a&&a.focus()},40)}
function closeCart(){if(!drw||!drw.classList.contains('open'))return;drw.classList.remove('open');if(drOp&&drOp.focus)drOp.focus();drOp=null}
$$('[data-cart]').forEach(function(b){b.addEventListener('click',function(e){e.preventDefault();openCart()})});
if(drw)$$('.sc,.x',drw).forEach(function(b){b.addEventListener('click',closeCart)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){closeCart();closeMenu()}});

/* global clicks */
document.addEventListener('click',function(e){
 var a=e.target.closest('[data-add]');if(a){e.preventDefault();fly(a);addCart(a.dataset.add);a.animate([{transform:'scale(1)'},{transform:'scale(1.25)'},{transform:'scale(1)'}],{duration:400,easing:'cubic-bezier(.34,1.4,.64,1)'});return}
 var w=e.target.closest('[data-wish]');if(w){e.preventDefault();var id=w.dataset.wish,k=wish.indexOf(id);if(k>-1){wish.splice(k,1);toast('از علاقه‌مندی‌ها حذف شد')}else{wish.push(id);toast('به علاقه‌مندی‌ها اضافه شد')}put('rg-wish',wish);$$('[data-wish="'+id+'"]').forEach(function(b){b.classList.toggle('on',k<0)});badge();sfx.heart();if(window.RG_onWish)RG_onWish();return}
 var q=e.target.closest('[data-q]');if(q){var it=cart[+q.dataset.q];it.q+=+q.dataset.d;if(it.q<1)cart.splice(+q.dataset.q,1);put('rg-cart',cart);badge();renderCart();sfx.tap();if(window.RG_onCart)RG_onCart();return}
 var r=e.target.closest('[data-rm]');if(r){cart.splice(+r.dataset.rm,1);put('rg-cart',cart);badge();renderCart();sfx.tap();if(window.RG_onCart)RG_onCart()}
});
RG.wish=function(){return wish};
RG.clearCart=function(){cart=[];put('rg-cart',cart);badge()};

/* ---------- forms: bot protection ---------- */
RG.guard=function(form){
 var t0=Date.now(),a=2+Math.floor(Math.random()*6),b=1+Math.floor(Math.random()*5),hq=$('.hq',form);
 if(hq){$('span',hq).textContent='سؤال امنیتی: حاصل '+fa(a)+' + '+fa(b)+' چند می‌شود؟'}
 return function(){
  var hp=$('.hp input',form);if(hp&&hp.value)return false;
  if(Date.now()-t0<3000){toast('کمی آهسته‌تر 🙂 دوباره امتحان کن');sfx.err();return false}
  if(hq){var v=+toEn($('input',hq).value.trim());if(v!==a+b){toast('جواب سؤال امنیتی درست نیست');sfx.err();$('input',hq).focus();return false}}
  return true};
};
RG.validate=function(form){var ok=true;$$('.fld',form).forEach(function(f){var i=$('input,textarea,select',f);if(!i)return;var v=toEn(i.value.trim()),bad=i.required&&!v;
 if(!bad&&v&&i.type==='email')bad=!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(v);
 if(!bad&&v&&i.dataset.tel!==undefined)bad=!/^(\+98|0098|0)?9\d{9}$/.test(v.replace(/[\s\-()]/g,''));
 if(!bad&&v&&i.dataset.post!==undefined)bad=!/^\d{10}$/.test(v.replace(/[\s\-]/g,''));
 f.classList.toggle('err',bad);if(bad)ok=false});if(!ok){sfx.err();var e=$('.fld.err input,.fld.err textarea',form);e&&e.focus()}return ok};

/* newsletter */
$$('form.nlf').forEach(function(f){var g=RG.guard(f);f.addEventListener('submit',function(e){e.preventDefault();var i=$('input[type=email]',f);if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(i.value.trim())){toast('ایمیل معتبر وارد کن');sfx.err();i.focus();return}if(!g())return;f.innerHTML='<p style="font-weight:700;color:var(--jade)">'+'عضو شدی! کد تخفیف ۱۰٪ به ایمیلت ارسال شد.'+'</p>';sfx.ok()})});

/* search boxes */
$$('form.qs').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();var v=$('input',f).value.trim();location.href='search.html'+(v?'?q='+encodeURIComponent(v):'')})});

/* smooth <details> accordion */
$$('.faq details').forEach(function(d){var sm=$('summary',d),an=null;
 sm.addEventListener('click',function(e){e.preventDefault();if(matchMedia('(prefers-reduced-motion: reduce)').matches){d.open=!d.open;return}
  if(an)an.cancel();var h0=d.offsetHeight;d.style.overflow='hidden';
  if(d.open){d.classList.add('closing');var h1=sm.offsetHeight+2;an=d.animate({height:[h0+'px',h1+'px']},{duration:380,easing:'cubic-bezier(.22,1,.36,1)'});an.onfinish=function(){d.open=false;d.classList.remove('closing');d.style.overflow='';an=null}}
  else{d.open=true;var h2=d.offsetHeight;an=d.animate({height:[h0+'px',h2+'px']},{duration:420,easing:'cubic-bezier(.22,1,.36,1)'});an.onfinish=function(){d.style.overflow='';an=null}}
  sfx.tap()})});
badge();obs();
})();
