/* =========================================================
   GÀ SHIN CỬ ĐỘNG (core/shin-live.js): cùng nét vẽ với Shin gà choai ở core/shin.js (khăn HLV, huy hiệu vàng),
   thêm nhiều biểu cảm và động tác: vẫy, nhảy, nhảy múa, nháy mắt, lè lưỡi, ngủ gật, hắt xì...
   ShinLive.svg(biểu cảm, chuỗi động tác lúc vừa hiện ra). Động tác là lớp a-… trong core/shin-live.css.
   Shin nào không nhìn thấy trên màn hình thì đứng yên; máy bật "giảm chuyển động" thì không cử động.
   ========================================================= */
(function (W) {
'use strict';
function shinEyes(m,x1,x2,y,r){
  var K="#2A2118";
  function arc(x){ return 'M'+(x-r)+' '+(y+1)+'q'+r+' '+(-r*1.5)+' '+(2*r)+' 0'; }
  function eye(x,R,ox,oy,pr){ return '<circle cx="'+x+'" cy="'+y+'" r="'+R+'" fill="#fff" stroke="'+K+'" stroke-width="1.2"/><circle cx="'+(x+ox)+'" cy="'+(y+oy)+'" r="'+(R*(pr||.6))+'" fill="'+K+'"/><circle cx="'+(x+ox-R*.22)+'" cy="'+(y+oy-R*.25)+'" r="'+(R*.22)+'" fill="#fff"/>'; }
  if(m==="cheer"||m==="party"||m==="touched"||m==="love") return '<path d="'+arc(x1)+arc(x2)+'" stroke="'+K+'" stroke-width="2.6" fill="none" stroke-linecap="round"/>'+(m==="touched"?'<path d="M'+(x2+r+1)+' '+(y+3)+'q2 4 0 6q-2-2 0-6z" fill="#7FC4FF"/><path d="M'+(x1-r-1)+' '+(y+3)+'q2 4 0 6q-2-2 0-6z" fill="#7FC4FF"/>':'');
  function shut(x){ return 'M'+(x-r)+' '+(y+.6)+'q'+r+' '+(r*.9)+' '+(2*r)+' 0'; }
  if(m==="blink"||m==="sleep") return '<path d="'+shut(x1)+shut(x2)+'" stroke="'+K+'" stroke-width="2.2" fill="none" stroke-linecap="round"/>';
  if(m==="squint") return '<path d="M'+(x1-r*.8)+' '+(y-r*.7)+'l'+(r*1.6)+' '+(r*.8)+'l'+(-r*1.6)+' '+(r*.8)+'M'+(x2+r*.8)+' '+(y-r*.7)+'l'+(-r*1.6)+' '+(r*.8)+'l'+(r*1.6)+' '+(r*.8)+'" stroke="'+K+'" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  if(m==="lookL"||m==="lookR"){ var d=m==="lookL"?-1.7:1.7; return eye(x1,r,d,.2)+eye(x2,r,d,.2); }
  if(m==="encourage"||m==="wink"||m==="tongue") return '<path d="'+arc(x1)+'" stroke="'+K+'" stroke-width="2.6" fill="none" stroke-linecap="round"/>'+eye(x2,r,0,.3);
  if(m==="surprise") return eye(x1,r,0,.2,.72)+eye(x2,r,0,.2,.72); /* mắt tròn đen, không dùng tròng trắng to với con ngươi nhỏ vì trông đáng sợ (28/12) */
  if(m==="sad") return eye(x1,r,0,1.4)+eye(x2,r,0,1.4)+'<path d="M'+(x1-r)+' '+(y-r-1)+'l'+(2*r)+' -2.5M'+(x2+r)+' '+(y-r-1)+'l'+(-2*r)+' -2.5" stroke="'+K+'" stroke-width="1.8" stroke-linecap="round"/><path d="M'+(x2+2)+' '+(y+r+2)+'q2.4 4.5 0 7q-2.4-2.5 0-7z" fill="#7FC4FF"/>';
  if(m==="pout") return eye(x1,r,1.3,.3)+eye(x2,r,1.3,.3)+'<path d="M'+(x1-r)+' '+(y-r-3)+'l'+(2*r)+' 2.6M'+(x2+r)+' '+(y-r-3)+'l'+(-2*r)+' 2.6" stroke="'+K+'" stroke-width="2" stroke-linecap="round"/>';
  var R=m==="miss"?r*1.18:r, ox=m==="think"?1.2:0, oy=m==="think"?-1.4:.4;
  return eye(x1,R,ox,oy)+eye(x2,R,ox,oy);
}
/* mắt, má và mỏ: phần đổi theo biểu cảm */
function shinFace(mood){
  var o=mood==="cheer"||mood==="party"||mood==="surprise"||mood==="encourage"||mood==="love"||mood==="tongue"||mood==="sing";
  return shinEyes(mood,42,58,55,4.3)+'<circle cx="35" cy="63" r="3.4" fill="#FF9FB0" opacity=".55"/><circle cx="65" cy="63" r="3.4" fill="#FF9FB0" opacity=".55"/>'+
    (mood==="tongue"?'<path d="M47 65.5h6v4.5a3 3 0 0 1-6 0z" fill="#F0607F"/><path d="M50 66v4" stroke="#C93A5B" stroke-width=".9"/><path d="M44.5 61h11.5l-5 5z" fill="#FF9F1C"/>':o?'<path d="M45 61h11l-5 4z" fill="#FF9F1C"/><path d="M46 66h8l-4 3.6z" fill="#E07B10"/>':'<path d="M44.5 61h11l-5.5 6z" fill="#FF9F1C" stroke="#E07B10" stroke-width="1"/>');
}
function flower(x,y,k,c){ var t="",i; for(i=0;i<5;i++) t+='<path d="M0 0C-4.5-3-4-8.5-1.3-9.5L0-8.2 1.3-9.5C4-8.5 4.5-3 0 0z" transform="rotate('+i*72+')"/>'; return '<g transform="translate('+x+' '+y+') scale('+k+')" fill="'+c+'">'+t+'<circle r="1.8" fill="#F2B21B"/></g>'; }
function shinEx(mood){
  var ex="";
  if(mood==="think") ex='<text x="84" y="22" font-size="20" font-weight="700" fill="#1D5FD1" font-family="Be Vietnam Pro,sans-serif">?</text>';
  if(mood==="party") ex='<rect x="8" y="10" width="5" height="9" rx="1.5" fill="#F2B21B" transform="rotate(-20 10 14)"/><rect x="86" y="8" width="5" height="9" rx="1.5" fill="#E0567F" transform="rotate(25 88 12)"/><circle cx="92" cy="34" r="3" fill="#22A05E"/><circle cx="6" cy="36" r="3" fill="#7A55D3"/>';
  if(mood==="hi") ex='<path d="M86 22l4-6M90 30l7-2M82 15v-6" stroke="#F2B21B" stroke-width="2.5" stroke-linecap="round"/>';
  if(mood==="surprise") ex='<text x="82" y="26" font-size="24" font-weight="800" fill="#E0453A" font-family="Be Vietnam Pro,sans-serif">!</text><path d="M14 22l-5-5M12 32l-7-1" stroke="#E0453A" stroke-width="2.4" stroke-linecap="round"/>';
  if(mood==="touched"||mood==="love") ex=flower(86,24,.95,"#FF8FB3")+flower(13,31,.7,"#FFB3CB");
  if(mood==="encourage") ex='<path d="M84 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#22A05E"/><path d="M14 26l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" fill="#F2B21B"/>';
  if(mood==="pout") ex='<path d="M80 14l4 4M88 12l-2 6M92 20l-6 1M84 24l2-3" stroke="#E0453A" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="22" cy="70" rx="5" ry="3" fill="#FF9FB0" opacity=".8"/><ellipse cx="78" cy="70" rx="5" ry="3" fill="#FF9FB0" opacity=".8"/>';
  if(mood==="sad") ex='<path d="M10 14h16a5 5 0 0 0-5-6 6 6 0 0 0-11 2 3 3 0 0 0 0 4z" fill="#C9D3E6"/><path d="M14 18l-1 4M19 18l-1 4M24 18l-1 4" stroke="#7FA4D8" stroke-width="1.6" stroke-linecap="round"/>';
  if(mood==="sing") ex='<g class="nt"><path d="M84 30V16l9-2v13" stroke="#7A55D3" stroke-width="2.2" fill="none" stroke-linejoin="round"/><ellipse cx="81.5" cy="30" rx="3" ry="2.3" fill="#7A55D3"/><ellipse cx="90.5" cy="27" rx="3" ry="2.3" fill="#7A55D3"/></g><g class="nt nt2"><path d="M14 30V17q5 1 5 6" stroke="#E0567F" stroke-width="2.2" fill="none" stroke-linecap="round"/><ellipse cx="11.5" cy="30" rx="3" ry="2.3" fill="#E0567F"/></g>';
  if(mood==="wink"||mood==="tongue") ex='<path class="tw" d="M85 24l2.4 6 6 2.4-6 2.4-2.4 6-2.4-6-6-2.4 6-2.4z" fill="#F2B21B"/>';
  if(mood==="sleep") ex='<g class="zz" fill="#5B7BC9" font-family="Be Vietnam Pro,sans-serif" font-weight="800"><text x="76" y="32" font-size="13">z</text><text x="84" y="20" font-size="17">Z</text></g>';
  if(mood==="stamp") ex='<g class="hk"><path d="M10 34q0-7 7-7t7 7l-2 16H12z" fill="#A5683A"/><path d="M12.5 34q0-4.5 4.5-4.5" stroke="#D9A06C" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="6" y="49" width="22" height="8" rx="2" fill="#C2402C"/></g>';
  if(mood==="sneeze") ex='<path d="M60 74l12 6M58 78l8 9M62 70l13 0" stroke="#8FC1F2" stroke-width="2.6" stroke-linecap="round"/>';
  return ex;
}
function shin(mood,q){
  var b='<g class="tail"><path d="M70 74q14-2 18-14q-8 2-12 0q4 6-6 10z" fill="#D88A2E" stroke="#B87420" stroke-width="1.3" stroke-linejoin="round"/></g>'+
    '<g class="sw sw-l"><path d="M28 56Q4 38 6 64Q14 70 30 68Z" fill="#E09A3A" stroke="#B87420" stroke-width="1.5"/><path d="M12 56l6 4M10 62l7 3" stroke="#B87420" stroke-width="1.3"/></g><g class="sw sw-r"><path d="M72 56Q96 38 94 64Q86 70 70 68Z" fill="#E09A3A" stroke="#B87420" stroke-width="1.5"/><path d="M88 56l-6 4M90 62l-7 3" stroke="#B87420" stroke-width="1.3"/></g>'+
    '<ellipse cx="50" cy="62" rx="25" ry="28" fill="#F5B04C" stroke="#C8862A" stroke-width="2"/><ellipse cx="50" cy="73" rx="14" ry="12" fill="#FFE2A8"/>'+
    '<path d="M42 89l-3 6M42 89l3 6M58 89l-3 6M58 89l3 6" stroke="#F2A20F" stroke-width="2.4" stroke-linecap="round"/>'+
    '<path d="M33 71Q50 79 67 71L66 78Q50 86 34 78Z" fill="#2A74DB" stroke="#2A2118" stroke-width="1.6" stroke-linejoin="round"/><path d="M57.7 78l6 13-7-1z" fill="#2A74DB" stroke="#2A2118" stroke-width="1.4" stroke-linejoin="round"/><circle cx="50" cy="82" r="3.6" fill="#F4B63B" stroke="#2A2118" stroke-width="1.3"/>'+
    '<path d="M46 35q2-7 6-2M51 34q4-6 7-1" stroke="#C8862A" stroke-width="2.2" fill="none" stroke-linecap="round"/><g class="fc">'+shinFace(mood)+'</g>';
  return '<svg class="shn"'+(mood==="still"?'':' data-m="'+mood+'"')+(q?' data-q="'+q+'"':'')+' viewBox="0.85 -2.5 101.7 105" aria-hidden="true"><g class="mv"><g class="bob">'+b+'</g></g><g class="ex">'+shinEx(mood)+'</g></svg>';
}
/* tên biểu cảm trong khóa → biểu cảm của Shin */
var MD = { proud: 'party', welcome: 'hi', wow: 'surprise', curious: 'think', worry: 'sad' };
/* mỗi động tác: [mili giây, biểu cảm, hình quanh Shin] */
var AC = {
  wave: [1500, 'cheer', 'hi'], hop: [1100, 'cheer', 'encourage'], look: [1900, 'lookL', ''], wink: [1200, 'wink', 'wink'], tongue: [1500, 'tongue', 'tongue'], dance: [2200, 'sing', 'sing'], flap: [1100, 'party', 'party'],
  tilt: [1700, 'think', 'think'], love: [1700, 'love', 'love'], nap: [3000, 'sleep', 'sleep'], wake: [900, 'surprise', 'surprise'], sneeze: [1300, 'squint', 'sneeze'], spin: [1000, 'cheer', ''], hide: [2300, 'lookR', ''], jolt: [900, 'surprise', 'surprise'],
  toot: [1500, 'sing', 'sing'], doze: [1700, 'sleep', 'sleep'], stamp: [1000, 'cheer', 'stamp'], blink: [170, 'blink', null]
};
var ST = { hi: 'wave', party: 'flap', surprise: 'jolt', think: 'tilt', touched: 'love', encourage: 'hop', cheer: 'hop' };
var IDLE = ['look', 'wink', 'tongue', 'dance', 'hop', 'tilt', 'love', 'nap', 'sneeze', 'spin', 'wave', 'flap'];
var RMQ = W.matchMedia && W.matchMedia('(prefers-reduced-motion:reduce)').matches, last = '', seen = {};
function find(e, c) { return e.querySelector(c); }
function face(e, m, x) { var f = find(e, '.fc'), g = find(e, '.ex'); if (f) f.innerHTML = shinFace(m); if (g && x != null) g.innerHTML = shinEx(x); }
function act(e, k, then) { /* làm một việc rồi trở về nét mặt ban đầu */
  var a = AC[k], m = e.getAttribute('data-m'); if (e._c) e.classList.remove(e._c); clearTimeout(e._f); e._c = 'a-' + k; void e.getBoundingClientRect(); e.classList.add(e._c); face(e, a[1], a[2]);
  if (k === 'look') e._f = setTimeout(function () { face(e, 'lookR'); }, a[0] / 2);
  if (k === 'hide') e._f = setTimeout(function () { face(e, 'tongue', 'tongue'); }, a[0] * .62);
  if (k === 'sneeze') e._f = setTimeout(function () { face(e, 'surprise', ''); }, a[0] * .7);
  e._a = setTimeout(function () { e.classList.remove(e._c); e._c = ''; face(e, m, k === 'blink' ? null : m); if (then) then(); }, a[0]);
}
function shown(e) { var r = e.getBoundingClientRect(); return !document.hidden && r.width > 0 && r.bottom > 0 && r.top < W.innerHeight; }
function pick(l) { var k; do k = l[Math.floor(Math.random() * l.length)]; while (k === last); return (last = k); }
function live(e) {
  var m = e.getAttribute('data-m'), seq = e.getAttribute('data-q'), n = 0;
  function wait(t) { e._w = setTimeout(turn, t); }
  function turn() {
    if (!document.documentElement.contains(e)) return; if (!shown(e)) { wait(900); return; }
    n++; if (n % 2) act(e, 'blink', function () { wait(500 + Math.random() * 700); }); else act(e, pick(IDLE), function () { wait(900 + Math.random() * 900); });
  }
  if (seq && e.hasAttribute('data-o')) { if (Date.now() - (seen[seq] || 0) < 15000) seq = ''; else seen[seq] = Date.now(); } /* data-o: màn vẽ lại thì không diễn lại */
  if (seq) { seq = seq.split(' '); (function nxt() { if (!document.documentElement.contains(e)) return; if (!seq.length) { n = 1; wait(900); return; } act(e, seq.shift(), function () { e._w = setTimeout(nxt, 260); }); })(); }
  /* màn vẽ lại vì học viên vừa bấm thì Shin không chào lại từ đầu */
  else if (ST[m] && !(Date.now() - (seen[m] || 0) < 15000)) { seen[m] = Date.now(); e._w = setTimeout(function () { if (shown(e)) act(e, ST[m], function () { wait(900); }); else wait(900); }, 450); } else wait(1000);
  /* bấm vào Shin thì Shin làm ngay một trò */
  e.addEventListener('click', function () { clearTimeout(e._w); clearTimeout(e._a); act(e, pick(IDLE), function () { wait(1500); }); });
}
if (!RMQ && W.MutationObserver) {
  var scan = function (x) { if (x.nodeType !== 1) return; var l = x.matches && x.matches('.shn[data-m]') ? [x] : [].slice.call(x.querySelectorAll ? x.querySelectorAll('.shn[data-m]') : []); l.forEach(function (e) { if (!e._on) { e._on = 1; live(e); } }); };
  new W.MutationObserver(function (l) { l.forEach(function (r) { [].forEach.call(r.addedNodes, scan); }); }).observe(document.documentElement, { childList: true, subtree: true });
}
W.ShinLive = { svg: function (mood, q) { return shin(MD[mood] || mood || 'hi', q); } };
})(window);
