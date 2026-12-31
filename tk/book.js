/* TK · Hành trang sang Nhật · tk/book.js · SỔ HÀNH TRÌNH: bìa sổ, sổ lò xo gáy trên, bấm vào thì bìa lật lên, hiện trang ghi chú của học viên và trang con dấu.
   Trang ghi chú lấy từ: S.goal (chặng Lên đường), S.d.slogan, S.d.memo (tự viết trong sổ), các bước 'write' trong khóa. */
var BK={open:0, p:0};   /* p: 0 = mục tiêu và slogan; giữa = các trang tự nhắc; trang cuối = con dấu */
/* mọi điều học viên đã tự viết trong khóa, mới nhất ở trên */
function bookNotes(){
  var L=[];
  Object.keys(ACTS).forEach(function(id){ ACTS[id].steps.forEach(function(s,i){
    if(s.k!=='write') return; var x=S.d['x.'+id+'.'+i]||{};
    s.fields.concat(s.opt?[s.opt]:[]).forEach(function(f){ if(String(x[f.key]||'').trim()) L.push({n:ACTS[id].ai, l:f.label, t:String(x[f.key]).trim(), kinh:f.key==='kinh'}); });
  }); });
  return L.sort(function(a,b){ return b.n-a.n; });
}
/* bụi tre: thân có đốt, lá thon mọc thành chùm, hai lớp xanh đậm và xanh sáng */
var BKTRE=(function(){
  function la(x,y,l,a,c){ return '<path d="M0 0Q'+(l*.35)+' '+(-l*.17)+' '+l+' 0 '+(l*.35)+' '+(l*.15)+' 0 0Z" fill="'+c+'" transform="translate('+x+' '+y+') rotate('+a+')"/>'; }
  function chum(x,y,k,C){ var A=k>0?[-24,8,38,68]:[204,172,142,112]; return A.map(function(a,i){ return la(x,y,[17,20,17,12][i],a,C[i%2]); }).join(''); }
  /* gốc x, ngọn x, ngọn y, độ dày */
  function than(b,t,y,w,m,C){ var B=270, cx=b+(t-b)*.15, cy=(B+y)/2-6, h='<path d="M'+b+' '+B+'Q'+cx+' '+cy+' '+t+' '+y+'" stroke="'+m+'" stroke-width="'+w+'" fill="none" stroke-linecap="round"/>', L='';
    [.22,.42,.6,.76,.9,1].forEach(function(u,i){ var q=1-u, x=+(q*q*b+2*q*u*cx+u*u*t).toFixed(1), z=+(q*q*B+2*q*u*cy+u*u*y).toFixed(1);
      if(u<.9) h+='<path d="M'+(x-w*.75)+' '+z+'h'+(w*1.5)+'" stroke="#CFE3A4" stroke-width="1.1" stroke-linecap="round"/>';
      if(i>1) L+=chum(x,z,(i+b)%2?1:-1,C); if(i===5) L+=chum(x,z,(i+b)%2?-1:1,C); });
    return h+L; }
  var D=['#4C8C48','#5E9E4E'], S1=['#6FAF58','#86C067'];
  return '<g class="bko__b">'+than(5,-1,204,3,'#5B9450',D)+than(40,57,214,3,'#5B9450',D)+than(27,33,184,3.2,'#5B9450',D)+
    than(14,9,190,3.6,'#4A8443',S1)+than(33,45,200,3.4,'#4A8443',S1)+than(22,22,212,3.4,'#4A8443',S1)+'</g>';
})();
/* gợi ý ở góc phải dưới: mép bìa hơi cong lên, thấy trang giấy bên dưới */
var BKHINT='<span class="bko__cue" aria-hidden="true"><svg viewBox="0 0 64 64"><path d="M64 6C52 30 32 52 4 64H64Z" fill="#FCF5DF"/>'+
  '<g class="bko__curl"><path d="M64 6C52 30 32 52 4 64 20 54 26 43 24 27 41 29 55 22 64 6Z" fill="#23452C" opacity=".2" transform="translate(-2.500 -2)"/><path d="M64 6C52 30 32 52 4 64 20 54 26 43 24 27 41 29 55 22 64 6Z" fill="#F3E8C9"/><path d="M64 6C52 30 32 52 4 64 22 53 34 41 40 33 50 25 58 16 64 6Z" fill="#D9C99F"/></g></svg></span>';
function bookCover(o){
  o=o||{};
  return '<'+(o.tag||'button')+' class="bko__cover"'+(o.tag?'':' type="button" data-act="bkOpen" aria-label="Mở sổ hành trình"')+'><span class="bko__back"></span><span class="bko__face">'+
    '<svg class="bko__art" viewBox="0 -40 330 410" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>'+
      '<linearGradient id="bkS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9D5F2"/><stop offset=".62" stop-color="#E6F4FB"/></linearGradient></defs>'+
      '<rect y="-40" width="330" height="410" fill="url(#bkS)"/><circle cx="52" cy="158" r="15" fill="#F4A261"/>'+
      '<g fill="#fff" opacity=".9"><g transform="translate(-4 24)"><path class="bko__c1" d="M2 104q2-12 14-11 6-13 19-7 12-3 14 8 10 1 9 10z"/></g><path class="bko__c2" d="M262 132q1-9 11-8 5-9 14-5 9-2 11 6 8 1 7 7z"/></g>'+
      '<path d="M112 262C152 244 176 196 192 172Q207 164 224 172C242 198 268 244 316 262Z" fill="#5F93C4"/><path d="M172.500 201Q183 186 192 172 207 164 224 172 233 186 243.500 201L236.500 197.500 233 208 225.500 197 219 217 211.500 200.500 205 210 198.500 199 190.500 214 186 200 178.500 207.500Z" fill="#fff"/><path d="M224 172Q233 186 243.500 201L236.500 197.500 233 208 225.500 197Q227 184 219 169.800L224 172Z" fill="#DCEAF5"/>'+
      '<path d="M0 250Q84 238 168 250T330 246V310H0Z" fill="#8CC6E8"/><g class="bko__w" stroke="#fff" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".9"><path d="M128 268q5-5 10 0t10 0"/><path d="M182 280q5-5 10 0t10 0"/></g>'+
      '<path d="M-6 262Q28 230 74 254 104 268 118 300L118 330H-6Z" fill="#8FBF6A"/><path d="M336 254Q292 236 256 262 232 278 214 306V330H336Z" fill="#B4D27E"/>'+
      ''+BKTRE+''+
      '<g transform="translate(284 236) scale(1.25)">'+sakura(0,0,1)+'</g>'+
      '<path d="M-6 306Q74 280 164 300T336 292V376H-6Z" fill="#CFE0A0"/>'+
      '<g fill="#F2A0BC"><path class="bko__pt" d="M276 214q4-4 7 0-2 5-7 0z"/><path class="bko__pt" style="animation-delay:-2.6s" d="M298 220q4-4 7 0-2 5-7 0z"/><path class="bko__pt" style="animation-delay:-4.9s" d="M262 224q4-4 7 0-2 5-7 0z"/></g>'+
      '<path d="M66 226Q118 132 246 152" stroke="#1F67AE" stroke-width="3.2" stroke-dasharray="1 10" stroke-linecap="round" fill="none"/>'+
      '<g transform="translate(150 158) rotate(-14) scale(1.25)"><g class="bko__fly"><g fill="#E8834A" stroke="#1F4F86" stroke-width="1.2" stroke-linejoin="round"><path d="M8-2.600L-2.500-12Q-4-13-5.600-12.600L-.5-2.600Z"/><path d="M-10-2.600L-16.500-10.500Q-17.500-11.500-19.600-11L-17.500-1.500Z"/></g>'+
        '<path d="M-19-1.200Q-18-3.600-13-3.600H9Q17-3.600 21 .4 17 3.700 9 3.700H-9Q-17 3.200-19-1.200Z" fill="#fff" stroke="#1F4F86" stroke-width="1.4" stroke-linejoin="round"/><path d="M13.500-1.900Q16-1.600 17.500-.2H13.500Z" fill="#1F4F86"/><path d="M-8-.9H9.500" stroke="#6FA3D0" stroke-width="1.500" stroke-dasharray=".1 3.400" stroke-linecap="round"/>'+
        '<g fill="#E8834A" stroke="#1F4F86" stroke-width="1.2" stroke-linejoin="round"><path d="M7 1.400L-7.500 14.500Q-9 15.700-11.600 15L-3.500 1.400Z"/><path d="M-12 .2L-18 5.600Q-19.200 6.500-21 6L-17.200 .2Z"/></g></g></g></svg>'+
    '<span class="bko__h"><i></i><span class="bko__t">Sổ hành trình</span><span class="bko__s">Hành trang sang Nhật</span></span>'+
    '<span class="bko__lab"><small>Học viên</small><b>'+esc(S.name)+'</b>'+((S.cls||S.path)?'<i>'+esc([S.cls&&'Lớp '+S.cls, S.path].filter(Boolean).join(' · '))+'</i>':'')+'</span>'+(o.tag?'':BKHINT)+'</span></'+(o.tag||'button')+'><span class="bko__ring" aria-hidden="true"></span>';
}
/* Trang sổ dài đúng bằng bìa, nên lời nhắc được chia thành nhiều trang theo độ dài */
function bookSheets(){
  var N=bookNotes(), L=(S.d.memo||[]).map(function(m,i){ return {t:m, i:i}; });
  N.filter(function(x){ return x.kinh; }).forEach(function(x){ L.unshift({t:x.t, e:'Lời hứa của mình'}); });
  N.filter(function(x){ return !x.kinh; }).forEach(function(x){ L.push({t:x.t, e:aiOf(x.n).vn}); });
  var P=[[]], left=225;
  L.forEach(function(x){ var h=Math.ceil(x.t.length/(x.i==null?34:28))*27+(x.e?18:0)+12;
    if(h>left && P[P.length-1].length){ P.push([]); left=272; }
    P[P.length-1].push(x); left-=h; });
  return P;
}
function bookPage(){
  var P=bookSheets(), last=P.length+1; BK.p=Math.max(0,Math.min(last,BK.p));
  var h='<div class="bko__page"><div class="bko__in">';
  if(BK.p===0){
    h+='<h3>Điều mình muốn nhớ</h3>'+
      '<label class="bko__f"><small>Mục tiêu của mình</small><textarea rows="4" maxlength="300" data-bk="goal" placeholder="Sau những năm ở Nhật, mình muốn…">'+esc(goalText())+'</textarea></label>'+
      '<label class="bko__f"><small>Slogan của mình</small><textarea rows="2" maxlength="90" data-bk="slogan" placeholder="Một câu ngắn tiếp thêm động lực cho mình">'+esc(S.d.slogan||'')+'</textarea></label>';
  } else if(BK.p<last){
    var G=P[BK.p-1];
    h+='<h3>Mình tự nhắc mình</h3>'+
      (BK.p===1&&(S.d.memo||[]).length<8?'<form class="bko__add" id="bkAdd"><input maxlength="140" id="bkNew" autocomplete="off" placeholder="Viết thêm một điều…" aria-label="Viết thêm một điều tự nhắc"><button type="submit" aria-label="Thêm vào sổ">'+icon('check',18,3)+'</button></form>':'')+
      '<ul class="bko__l">'+G.map(function(x){ return '<li><p class="hand">'+(x.e?'<em>'+esc(x.e)+'</em>':'')+esc(x.t)+'</p>'+(x.i!=null?'<button type="button" data-act="bkDel" data-i="'+x.i+'" aria-label="Xóa câu này">'+icon('close',14)+'</button>':'')+'</li>'; }).join('')+
        (!G.length?'<li class="no">Mỗi khi bạn viết lời nhắc ở một trạm, câu đó sẽ tự hiện ở đây.</li>':'')+'</ul>';
  } else {
    var got=AIS.filter(function(a){ return S.seals[a.n]; }).length;
    h+='<h3>Con dấu đã nhận</h3><p class="bko__n">'+(got===7?'Đủ cả 7 con dấu rồi, giỏi quá!':(got?'Bạn có '+got+'/7 con dấu.':'Qua mỗi trạm, bạn nhận một con dấu.'))+'</p><div class="bko__g">'+AIS.map(function(a){ var on=S.seals[a.n];
      return '<div class="'+(on?'on':'')+(S.d.sealNew===a.n?' drop':'')+'">'+(on?sealSVG(a.badge?a.badge.k:a.k,54):'<span>'+a.n+'</span>')+'<b>'+esc(a.vn)+'</b></div>'; }).join('')+'</div>'+
      '<p class="bko__n">Lên đường ngày '+fmtDate(S.created)+(S.seals[8]?', về đích ngày '+fmtDate(S.seals[8]):'')+'.</p>';
  }
  return h+'</div><div class="bko__nav"><button type="button" data-act="'+(BK.p?'bkTurn':'bkClose')+'" data-i="-1">'+(BK.p?'‹ Trang trước':'Gấp sổ lại')+'</button><small>'+(BK.p+1)+'/'+(last+1)+'</small><button type="button" data-act="'+(BK.p<last?'bkTurn':'bkClose')+'" data-i="1">'+(BK.p<last?'Trang sau ›':'Gấp sổ lại')+'</button></div></div>';
}
function bookHTML(){
  if(S.d.sealNew){ BK.open=1; BK.p=99; }
  var nx=nextTarget(), got=AIS.filter(function(a){ return S.seals[a.n]; }).length;
  return '<section class="bkw" aria-label="Sổ hành trình"><div class="bko'+(BK.open?' open':'')+'" id="book">'+(BK.open?bookPage():'')+bookCover()+'</div>'+
    '<div class="bkw__x"><p>'+(S.seals[8]?'Bạn đã về đích ngày '+fmtDate(S.seals[8]):'Con dấu <b>'+got+'/7</b><span class="bkw__d">'+AIS.map(function(a){ return '<i class="'+(S.seals[a.n]?'on':'')+'"></i>'; }).join('')+'</span>')+'</p>'+
    (S.seals[8]?'<button class="btn btn--full" data-act="ticket">Xem vé hoàn thành</button>':(nx?'<button class="btn btn--full invite" data-act="ai" data-n="'+nx.n+'">'+esc(nx.label)+'</button>':''))+'</div></section>';
}
/* --- Lật giấy: tờ giấy được cắt thành nhiều dải ngang, mép dưới nhấc lên trước, cong dần rồi vòng qua gáy lò xo ---
   src: tờ cần lật (bìa hoặc trang); dir 1 = lật lên, -1 = lật xuống lại; done chạy khi xong */
var BKN=18, BKFL=null;
function flipStop(){ if(BKFL){ var f=BKFL; BKFL=null; cancelAnimationFrame(f.r); f.el.remove(); if(f.done) f.done(); } }
function flipSheet(b,src,dir,done){
  flipStop();
  if(noMotion()){ if(done) done(); return; }
  var W=b.clientWidth, H=src.offsetHeight||W*41/33, h=H/BKN, cover=src.classList.contains('bko__face'), el=document.createElement('div'), L=[], i;
  /* giữ nguyên vị trí của mây, máy bay, cánh hoa lúc bắt đầu lật */
  var mv='.bko__c1,.bko__c2,.bko__w,.bko__b,.bko__pt,.bko__fly,.bko__curl', pose=$$(mv,src).map(function(e){ var c=getComputedStyle(e); return [c.translate,c.rotate,c.opacity,c.scale]; });
  var vals=$$('textarea,input',src).map(function(e){ return e.value; }), inn=src.querySelector('.bko__in'), sc=inn?inn.scrollTop:0;
  el.className='bfl'+(cover?' bfl--c':''); el.setAttribute('aria-hidden','true'); el.setAttribute('inert','');
  for(i=0;i<BKN;i++){
    var d=document.createElement('div'), c=src.cloneNode(true); d.className='bfl__s'; d.style.height=(h+.7)+'px';
    d.innerHTML='<div class="bfl__f"><div class="bfl__w" style="height:'+H+'px;top:'+(-i*h)+'px"></div><i></i></div><div class="bfl__b"><i></i></div>';
    c.classList.remove('drop'); $$('[id]',c).forEach(function(e){ e.removeAttribute('id'); });
    $$(mv,c).forEach(function(e,k){ var q=pose[k]; e.style.animation='none'; e.style.translate=q[0]; e.style.rotate=q[1]; e.style.opacity=q[2]; e.style.scale=q[3]; });
    $$('textarea,input',c).forEach(function(e,k){ e.value=vals[k]; });
    d.querySelector('.bfl__w').appendChild(c); el.appendChild(d); L.push({d:d, s:[d.querySelector('.bfl__f>i'),d.querySelector('.bfl__b>i')]});
  }
  var sh=document.createElement('div'); sh.className='bfl__sh'; el.insertBefore(sh,el.firstChild);
  b.appendChild(el); if(sc) $$('.bko__in',el).forEach(function(e){ e.scrollTop=sc; });
  var T=cover?1000:820, t0=0, me={el:el,done:done,r:0}, lag=cover?.42:.6;
  function pose3(t){
    var y=0,z=0,a0=0;
    for(var k=0;k<BKN;k++){
      var u=t*(1+lag)-lag*(1-(k+.5)/BKN); u=u<0?0:u>1?1:u; u=u*u*(3-2*u);
      var a=u*265, r=a*Math.PI/180; if(!k) a0=a;
      L[k].d.style.transform='translate3d(0,'+y.toFixed(2)+'px,'+z.toFixed(2)+'px) rotateX('+a.toFixed(2)+'deg)';
      var q=(.17*Math.abs(Math.sin(r))).toFixed(3); L[k].s[0].style.opacity=q; L[k].s[1].style.opacity=(q*.8).toFixed(3);
      y+=h*Math.cos(r); z+=h*Math.sin(r);
    }
    sh.style.opacity=(Math.sin(Math.min(1,t*1.25)*Math.PI)*.9).toFixed(3);
    el.style.zIndex=a0>95?0:3;
    el.style.opacity=t>.86?((1-t)/.14).toFixed(3):1;
  }
  me.pose=pose3; BKFL=me; pose3(dir>0?0:1);
  function step(n){ if(BKFL!==me) return; if(!t0) t0=n; var t=Math.min(1,(n-t0)/T); pose3(dir>0?t:1-t); if(t<1) me.r=requestAnimationFrame(step); else flipStop(); }
  me.r=requestAnimationFrame(step);
}
function bookOpen(){ var b=$('#book'); if(!b || BK.open) return; flipStop();
  BK.open=1; BK.p=0; $$('.bko__page',b).forEach(function(e){ e.remove(); }); b.insertAdjacentHTML('afterbegin',bookPage()); wireBook();
  flipSheet(b,b.querySelector('.bko__face'),1); b.classList.add('open'); sfx('open'); }
function bookClose(){ var b=$('#book'); if(!b || !BK.open) return; flipStop(); BK.open=0; save(); sfx('whoosh');
  var y=b.getBoundingClientRect().top; if(y<0) window.scrollBy({top:y-20,behavior:noMotion()?'auto':'smooth'});
  flipSheet(b,b.querySelector('.bko__cover .bko__face'),-1,function(){ b.classList.remove('open'); $$('.bko__page',b).forEach(function(e){ e.remove(); }); }); }
/* turn 1: trang cũ lật lên qua gáy; turn -1: trang trước lật xuống che trang đang xem */
function bookDraw(turn){ var b=$('#book'); if(!b) return; flipStop();
  var o=b.querySelector('.bko__page'); if(!o) return; o.insertAdjacentHTML('beforebegin',bookPage()); var p=o.previousElementSibling;
  if(turn>0){ flipSheet(b,o,1); o.remove(); }
  else if(turn<0 && !noMotion()){ o.classList.add('old'); o.setAttribute('inert',''); flipSheet(b,p,-1,function(){ o.remove(); }); }
  else o.remove();
  if(turn) sfx('whoosh'); wireBook(); }
function wireBook(){
  var b=$('#book'); if(!b) return;
  $$('textarea[data-bk]',b).forEach(function(t){
    t.addEventListener('input',function(){ if(t.getAttribute('data-bk')==='goal'){ S.goal=S.goal||{}; S.goal.t=t.value; } else S.d.slogan=t.value; save(); });
  });
  var f=$('#bkAdd'); if(f) f.addEventListener('submit',function(e){ e.preventDefault(); var v=$('#bkNew').value.trim(); if(!v){ $('#bkNew').focus(); return; } S.d.memo=[v].concat(S.d.memo||[]); save(); sfx('ok'); bookDraw(); });
}
function bookAct(a,i){
  if(a==='bkOpen') bookOpen();
  else if(a==='bkClose') bookClose();
  else if(a==='bkTurn'){ BK.p+=i<0?-1:1; bookDraw(i<0?-1:1); }
  else if(a==='bkDel'){ var M=S.d.memo||[]; M.splice(i,1); S.d.memo=M; save(); bookDraw(); }
}
/* --- Lần đầu vào khóa: bìa sổ hiện ra, lật mở lời chào --- */
var GINF=null;
function gateIntro(done){
  if(noMotion()){ done(); return; }
  var el=document.createElement('div'); el.className='gin'; el.id='gin';
  el.innerHTML='<div class="gin__b"><div class="bko" id="ginBook"><div class="bko__page gin__p"><span class="gin__s">'+hau('hi','wave hop')+'</span><h3>'+T('Chào [Tên]!')+'</h3><p class="hand">Từ hôm nay, cuốn sổ này là của bạn.</p><p class="hand">Bạn viết mục tiêu, slogan và những điều tự nhắc mình vào đây nhé.</p></div>'+bookCover({tag:'div'})+'</div></div>'+
    '<button class="trn__skip" data-act="ginSkip">Bỏ qua '+icon('next',14)+'</button>';
  document.body.appendChild(el);
  [523,587,659].forEach(function(f,i){ tone(f,.3+i*.3,.6,'sine',.35); });
  var T0=setTimeout(function(){ var g=$('#ginBook'); flipSheet(g,g.querySelector('.bko__face'),1); g.classList.add('open'); sfx('open'); },1300);
  var fin=function(){ clearTimeout(T0); clearTimeout(T1); clearTimeout(T2); if(!el.parentNode) return; el.remove(); done(); };
  var T1=setTimeout(function(){ el.classList.add('out'); },5600), T2=setTimeout(fin,6100);
  GINF=fin;
}
