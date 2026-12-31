/* TK · Hành trang sang Nhật · tk/book.js · SỔ HÀNH TRÌNH: bìa sổ, bấm vào thì lật ra trang ghi chú của học viên và trang con dấu.
   Trang ghi chú lấy từ: S.goal (chặng Lên đường), S.d.slogan, S.d.memo (tự viết trong sổ), các bước 'write' trong khóa. */
var BK={open:0, p:0, all:0};
/* mọi điều học viên đã tự viết trong khóa, mới nhất ở trên */
function bookNotes(){
  var L=[];
  Object.keys(ACTS).forEach(function(id){ ACTS[id].steps.forEach(function(s,i){
    if(s.k!=='write') return; var x=S.d['x.'+id+'.'+i]||{};
    s.fields.concat(s.opt?[s.opt]:[]).forEach(function(f){ if(String(x[f.key]||'').trim()) L.push({n:ACTS[id].ai, l:f.label, t:String(x[f.key]).trim(), kinh:f.key==='kinh'}); });
  }); });
  return L.sort(function(a,b){ return b.n-a.n; });
}
function bookCover(o){
  o=o||{};
  return '<'+(o.tag||'button')+' class="bko__cover"'+(o.tag?'':' type="button" data-act="bkOpen" aria-label="Mở sổ hành trình"')+'><span class="bko__face">'+
    '<svg class="bko__art" viewBox="0 0 240 132" aria-hidden="true"><g fill="none" stroke="#F3D58A" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+
      '<path d="M14 108Q22 78 32 60 42 78 48 92 56 74 64 68 76 84 82 108"/><path d="M32 60q3 16-2 30M64 68q3 12-1 24" opacity=".55"/>'+
      '<path d="M132 108Q160 92 172 66 178 54 187 54 196 54 202 66 214 92 236 106"/><path d="M174 64q5 9 9 2 4 11 9 1 5 7 8-2" opacity=".8"/><circle cx="212" cy="46" r="11"/>'+
      '<path d="M50 54Q104 2 164 36" stroke-dasharray="1 8" stroke-width="2.6"/><path d="M8 118q12-6 24 0t24 0 24 0 24 0 24 0 24 0 24 0 24 0 24 0" opacity=".55"/></g>'+
      '<g transform="translate(108 21) rotate(6)" class="bko__fly"><path d="M-17 0q0-3.5 5-3.5H8q8 0 12 3.5-4 3.5-12 3.5h-20q-5 0-5-3.5z" fill="#F3D58A"/><path d="M-16-1q-4-5-4-9 4 0 6 2l6 8zM-1 1q-2 7-8 12 5 1 8-1L7 2z" fill="#F3D58A"/></g></svg>'+
    '<span class="bko__t">Sổ hành trình</span><span class="bko__s">Hành trang sang Nhật</span>'+
    '<span class="bko__lab"><small>Học viên</small><b>'+esc(S.name)+'</b>'+((S.cls||S.path)?'<i>'+esc([S.cls&&'Lớp '+S.cls, S.path].filter(Boolean).join(' · '))+'</i>':'')+'</span></span><span class="bko__band"></span></'+(o.tag||'button')+'>';
}
function bookPage(){
  var h='<div class="bko__page bko__page--'+BK.p+'">';
  if(BK.p===0){
    var N=bookNotes(), M=S.d.memo||[], pr=N.filter(function(x){ return x.kinh; })[0], R=N.filter(function(x){ return !x.kinh; }), show=BK.all?R:R.slice(0,3);
    h+='<h3>Điều mình muốn nhớ</h3>'+
      '<label class="bko__f"><small>Mục tiêu của mình</small><textarea rows="2" maxlength="300" data-bk="goal" placeholder="Sau những năm ở Nhật, mình muốn…">'+esc(goalText())+'</textarea></label>'+
      '<label class="bko__f"><small>Slogan của mình</small><textarea rows="1" maxlength="90" data-bk="slogan" placeholder="Một câu ngắn tiếp thêm động lực cho mình">'+esc(S.d.slogan||'')+'</textarea></label>'+
      (pr?'<div class="bko__f"><small>Lời hứa của mình</small><p class="hand">'+esc(pr.t)+'</p></div>':'')+
      '<div class="bko__f"><small>Mình tự nhắc mình</small><ul class="bko__l">'+
        M.map(function(m,i){ return '<li><p class="hand">'+esc(m)+'</p><button type="button" data-act="bkDel" data-i="'+i+'" aria-label="Xóa câu này">'+icon('close',14)+'</button></li>'; }).join('')+
        show.map(function(r){ return '<li><p class="hand">'+esc(r.t)+'</p><em>'+esc(aiOf(r.n).vn)+'</em></li>'; }).join('')+
        (!M.length&&!R.length?'<li class="no">Mỗi khi bạn viết lời nhắc ở một trạm, câu đó sẽ tự hiện ở đây.</li>':'')+'</ul>'+
        (R.length>3?'<button type="button" class="bko__a" data-act="bkAll">'+(BK.all?'Thu gọn':'Xem thêm '+(R.length-3)+' lời nhắc')+'</button>':'')+
        (M.length<8?'<form class="bko__add" id="bkAdd"><input maxlength="140" id="bkNew" autocomplete="off" placeholder="Viết thêm một điều…" aria-label="Viết thêm một điều tự nhắc"><button type="submit" aria-label="Thêm vào sổ">'+icon('check',18,3)+'</button></form>':'')+'</div>';
  } else {
    var got=AIS.filter(function(a){ return S.seals[a.n]; }).length;
    h+='<h3>Con dấu đã nhận</h3><p class="bko__n">'+(got===7?'Đủ cả 7 con dấu rồi, giỏi quá!':(got?'Bạn có '+got+'/7 con dấu.':'Qua mỗi trạm, bạn nhận một con dấu.'))+'</p><div class="bko__g">'+AIS.map(function(a){ var on=S.seals[a.n];
      return '<div class="'+(on?'on':'')+(S.d.sealNew===a.n?' drop':'')+'">'+(on?sealSVG(a.badge?a.badge.k:a.k,58):'<span>'+a.n+'</span>')+'<b>'+esc(a.vn)+'</b><small>'+(on?fmtDate(on):'Chưa có')+'</small></div>'; }).join('')+'</div>'+
      '<p class="bko__n">Lên đường ngày '+fmtDate(S.created)+(S.seals[8]?', về đích ngày '+fmtDate(S.seals[8]):'')+'.</p>';
  }
  return h+'<div class="bko__nav"><button type="button" data-act="bkClose">Gấp sổ lại</button><button type="button" data-act="bkTurn">'+(BK.p?'‹ Trang ghi nhớ':'Trang con dấu ›')+'</button></div></div>';
}
function bookHTML(){
  if(S.d.sealNew){ BK.open=1; BK.p=1; }
  var nx=nextTarget(), got=AIS.filter(function(a){ return S.seals[a.n]; }).length;
  return '<section class="bkw" aria-label="Sổ hành trình"><div class="bko'+(BK.open?' open still':'')+'" id="book">'+(BK.open?bookPage():'')+bookCover()+'</div>'+
    '<div class="bkw__x"><p>'+(S.seals[8]?'Bạn đã về đích ngày '+fmtDate(S.seals[8]):'Con dấu <b>'+got+'/7</b><span class="bkw__d">'+AIS.map(function(a){ return '<i class="'+(S.seals[a.n]?'on':'')+'"></i>'; }).join('')+'</span>')+'</p>'+
    (S.seals[8]?'<button class="btn btn--full" data-act="ticket">Xem vé hoàn thành</button>':(nx?'<button class="btn btn--full invite" data-act="ai" data-n="'+nx.n+'">'+esc(nx.label)+'</button>':''))+'</div></section>';
}
var BKT=null;
function bookOpen(){ var b=$('#book'); if(!b || BK.open) return; clearTimeout(BKT);
  BK.open=1; BK.p=0; BK.all=0; $$('.bko__page',b).forEach(function(e){ e.remove(); }); b.insertAdjacentHTML('afterbegin',bookPage()); wireBook(); b.classList.remove('still'); void b.offsetWidth; b.classList.add('open'); sfx('open'); }
function bookClose(){ var b=$('#book'); if(!b || !BK.open) return; BK.open=0; save(); b.classList.remove('open','still'); sfx('whoosh');
  var y=b.getBoundingClientRect().top; if(y<0) window.scrollBy({top:y-20,behavior:noMotion()?'auto':'smooth'});
  BKT=setTimeout(function(){ $$('.bko__page',b).forEach(function(e){ e.remove(); }); }, noMotion()?0:650); }
function bookDraw(turn){ var b=$('#book'), o=b&&b.querySelector('.bko__page'); if(!o) return; o.insertAdjacentHTML('beforebegin',bookPage()); o.remove(); if(turn){ var p=b.querySelector('.bko__page'); p.classList.add('turn'); sfx('whoosh'); } wireBook(); }
function wireBook(){
  var b=$('#book'); if(!b) return;
  $$('textarea[data-bk]',b).forEach(function(t){
    var fit=function(){ t.style.height='auto'; t.style.height=t.scrollHeight+'px'; }; fit();
    t.addEventListener('input',function(){ if(t.getAttribute('data-bk')==='goal'){ S.goal=S.goal||{}; S.goal.t=t.value; } else S.d.slogan=t.value; save(); fit(); });
  });
  var f=$('#bkAdd'); if(f) f.addEventListener('submit',function(e){ e.preventDefault(); var v=$('#bkNew').value.trim(); if(!v){ $('#bkNew').focus(); return; } S.d.memo=[v].concat(S.d.memo||[]); save(); sfx('ok'); bookDraw(); });
}
function bookAct(a,i){
  if(a==='bkOpen') bookOpen();
  else if(a==='bkClose') bookClose();
  else if(a==='bkTurn'){ BK.p=BK.p?0:1; bookDraw(1); }
  else if(a==='bkAll'){ BK.all=!BK.all; bookDraw(); }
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
  var T0=setTimeout(function(){ $('#ginBook').classList.add('open'); sfx('open'); },1300);
  var fin=function(){ clearTimeout(T0); clearTimeout(T1); clearTimeout(T2); if(!el.parentNode) return; el.remove(); done(); };
  var T1=setTimeout(function(){ el.classList.add('out'); },5600), T2=setTimeout(fin,6100);
  GINF=fin;
}
