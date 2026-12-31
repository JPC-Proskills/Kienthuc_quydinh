/* TK · Hành trang sang Nhật · tk/scene.js · CẢNH Ở MỖI TRẠM: hình trạm có chuyển động, màn vào trạm có Shin hướng dẫn, đầu trang trạm.
   Hình gốc của từng trạm: lmArt(n) trong tk/art.js. Lời của Shin: gain trong tk/content.js. Hiệu ứng: tk/plus.css. */
function scCloud(x,y,k,cls){ return '<g class="'+cls+'"><path transform="translate('+x+' '+y+') scale('+k+')" d="M-16 6c-7 0-9-8-3-11 1-7 10-9 14-4 4-7 16-7 19 1 6-1 10 5 7 10-1 3-4 4-7 4z" fill="#fff"/></g>'; }
function scBird(x,y,k,cls){ return '<g class="'+cls+'"><path transform="translate('+x+' '+y+') scale('+k+')" d="M-9-2q5-5 9 1 4-6 9-1" fill="none" stroke="#5B79AE" stroke-width="2" stroke-linecap="round"/></g>'; }
function scCoin(x,y,cls){ return '<g class="'+cls+'"><circle cx="'+x+'" cy="'+y+'" r="6" fill="#F2B532" stroke="#A06E10" stroke-width="1.4"/><path d="M'+(x-2.4)+' '+(y-3)+'l2.4 3 2.4-3M'+x+' '+y+'v3.6M'+(x-2.3)+' '+(y+.6)+'h4.6" stroke="#8A6417" stroke-width="1.1" fill="none" stroke-linecap="round"/></g>'; }
function scGear(x,y,r,col,cls){ var t='',i; for(i=0;i<8;i++) t+='<rect x="'+(-r*.17)+'" y="'+(-r*1.28)+'" width="'+(r*.34)+'" height="'+(r*.5)+'" rx="'+(r*.1)+'" transform="rotate('+i*45+')"/>';
  return '<g transform="translate('+x+' '+y+')"><g class="'+cls+'" fill="'+col+'">'+t+'<circle r="'+r+'"/><circle r="'+(r*.42)+'" fill="#F4F8FD"/></g></g>'; }
function scStar(x,y,k,cls){ return '<path class="'+cls+'" d="M'+x+' '+(y-7*k)+'q'+k+' '+(6*k)+' '+(7*k)+' '+(7*k)+'-'+(6*k)+' '+k+'-'+(7*k)+' '+(7*k)+'-'+k+'-'+(6*k)+'-'+(7*k)+'-'+(7*k)+' '+(6*k)+'-'+k+' '+(7*k)+'-'+(7*k)+'z" fill="#FFD05A"/>'; }
/* phần thêm của từng trạm: [phía sau hình, phía trước hình] */
function scExtra(n){
  var pet=function(){ return [[-70,0],[-38,1.3],[-6,.5],[22,2.1],[52,1],[78,2.7]].map(function(p){ return '<path class="x-pet" style="animation-delay:'+(-p[1]*1.7)+'s" d="M'+p[0]+'-84q5-3 6 2-2 5-6 3-2-3 0-5z" fill="#F4B4C6"/>'; }).join(''); };
  switch(n){
    case 0: return [scBird(52,-66,1,'x-bird')+scBird(74,-56,.75,'x-bird x-d1'), ''];
    case 1: return ['', '<g class="x-case"><path d="M-78 18q8-2 18 0 2 8 0 17-9 2-18 0-2-9 0-17z" fill="#D8703C" stroke="#8C4520" stroke-width="1.5"/><path d="M-73 17q0-5 4-5t4 5M-73.5 18v17M-64.5 18v17" fill="none" stroke="#8C4520" stroke-width="1.5" stroke-linecap="round"/></g>'];
    case 2: return ['<g class="x-jet"><path d="M-20 0q0-4 6-4h20q9 0 13 4-4 4-13 4h-20q-6 0-6-4z" fill="#fff" stroke="#46629C" stroke-width="1.3"/><path d="M-19-2q-4-5-4-9 4 0 6 2l6 7zM-2 2q-2 7-8 11 5 1 8-1l7-10z" fill="#3F70B8"/></g>', scStar(56,-22,.9,'x-tw')+scStar(-60,-34,.7,'x-tw x-d1')];
    case 3: return ['', '<g><path d="M56 32V-4M88 32V-4" stroke="#7A5B34" stroke-width="2.6" stroke-linecap="round"/><path d="M56-2Q72 5 88-2" stroke="#5F4826" stroke-width="1.2" fill="none"/><g class="x-cloth"><path d="M59 1q5 2 10 2l-1 15q-4 1-8 0z" fill="#559AD3"/></g><g class="x-cloth x-d1"><path d="M73 3q6 0 11-3l1 16q-5 2-11 1z" fill="#DE7089"/></g></g>'+
      '<g class="x-note"><path d="M-62-14v-13l9-2v12" stroke="#5A45B0" stroke-width="2" fill="none" stroke-linejoin="round"/><ellipse cx="-64.5" cy="-14" rx="3" ry="2.3" fill="#5A45B0"/><ellipse cx="-55.5" cy="-17" rx="3" ry="2.3" fill="#5A45B0"/></g>'];
    case 4: return [scGear(-66,-34,13,'#5F80BC','x-gear')+scGear(-46,-52,8.5,'#E39F1E','x-gear x-rev'), ''];
    case 5: return ['', '<g class="x-train"><path d="M-44 31q0-13 8-13h72q12 0 16 13 0 6-6 6H-38q-6 0-6-6z" fill="#fff" stroke="#46629C" stroke-width="1.5"/><path d="M-44 30h96q0 4-2 5h-92q-2-1-2-5z" fill="#23805F"/><g fill="#559AD3"><rect x="-36" y="21" width="12" height="6.5" rx="2"/><rect x="-20" y="21" width="12" height="6.5" rx="2"/><rect x="-4" y="21" width="12" height="6.5" rx="2"/><rect x="12" y="21" width="12" height="6.5" rx="2"/><path d="M30 21h6q6 0 9 6.5H30z"/></g></g>'+scStar(20,-78,.7,'x-tw')];
    case 6: return ['', '<g class="x-ph"><rect x="-84" y="-22" width="25" height="42" rx="5" fill="#33457E"/><rect x="-81" y="-17" width="19" height="31" rx="2" fill="#C6DBF0"/><g class="x-msg"><path d="M-79-14h15q2 0 2 2v7q0 2-2 2h-8l-4 4v-4h-3z" fill="#DC5F50"/><path d="M-71.5-11.5v3.5M-71.5-5.7v.1" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g></g>'+scStar(68,-26,.9,'x-tw')+scStar(74,6,.6,'x-tw x-d1')];
    case 7: return ['', scCoin(-22,-46,'x-drop')+scCoin(24,-52,'x-drop x-d1')+scCoin(-50,8,'x-drop x-d2')+scStar(62,-30,.8,'x-tw')+scStar(-62,-22,.6,'x-tw x-d1')];
    case 8: return ['', pet()];
  }
  return ['',''];
}
function sceneSVG(n){
  var x=scExtra(n);
  return '<svg class="scn scn-'+n+'" viewBox="-100 -92 200 140" aria-hidden="true">'+mapDefs()+
    scCloud(-62,-70,.9,'x-cl')+scCloud(58,-78,.7,'x-cl x-d1')+
    '<path d="M-300 8Q-190-4-110 14Q-60-6-10 10T110 2Q190-6 300 10V60H-300Z" fill="#DCE8B6"/><path d="M-300 24Q-190 32-110 26Q-40 12 20 22T110 18Q200 12 300 24V60H-300Z" fill="#CFDFA2"/>'+
    x[0]+'<g transform="translate(0 4)">'+lmArt(n)+'</g>'+x[1]+'</svg>';
}

/* --- Màn vào trạm: hình trạm cử động, Shin nói sau trạm này bạn đạt được gì --- */
var SHIN_IN=['wave hop','flap wink','look hop','dance love','stamp wink','toot spin','hide tilt','jolt flap','love dance'];
var TRN=null;
function stCode(n){ return n===0?'CHUẨN BỊ':(n===8?'ĐIỂM ĐÍCH':'TRẠM '+pad(n)); }
function aiTransition(n, cb){
  var a=aiOf(n); S.d.tr=S.d.tr||{}; var full=!S.d.tr[n]; S.d.tr[n]=1; save();
  var el=document.createElement('div'); el.className='trn '+(full?'full':'short'); el.id='trn'; el.setAttribute('role','dialog'); el.setAttribute('aria-label',a.vn);
  el.innerHTML='<div class="trn__in"><p class="trn__code">'+stCode(n)+'</p><h2 class="trn__name">'+esc(a.vn)+'</h2>'+
    '<div class="trn__art">'+sceneSVG(n)+'</div>'+
    '<div class="trn__say"><span class="trn__shin">'+av2(full?SHIN_IN[n]:'hop')+'</span><p>'+(full?T(a.gain):T('Mình đi tiếp nhé [Tên]!'))+'</p></div>'+
    (full?'<button class="btn btn--full trn__go" data-act="trnSkip">'+(n===0?'Bắt đầu':(n===8?'Vào chặng cuối':'Vào trạm'))+' '+icon('next',16)+'</button>':'')+'</div>';
  document.body.appendChild(el); document.documentElement.classList.add('trn-on');
  if(full && !noMotion()) [523,659,784].forEach(function(f,i){ tone(f,.15+i*.14,.45,'sine',.35); });
  TRN={cb:cb, t:full?null:setTimeout(endTransition,noMotion()?300:1500)};
  if(full){ var b=el.querySelector('.trn__go'); setTimeout(function(){ if(b.isConnected) b.focus({preventScroll:true}); },60); }
  else el.addEventListener('click', endTransition);
}
function av2(q){ return hau('hi',q); }
function endTransition(){
  if(!TRN) return; clearTimeout(TRN.t); var cb=TRN.cb; TRN=null; document.documentElement.classList.remove('trn-on');
  var el=$('#trn'); if(el){ el.classList.add('out'); setTimeout(function(){ el.remove(); }, noMotion()?0:380); }
  if(cb) cb();
}

/* --- Đầu trang trạm --- */
function stationHero(n, dn, total, mins){
  var a=aiOf(n);
  return '<section class="sth" style="--ac:'+a.col+'"><div class="sth__pic">'+sceneSVG(n)+'</div><div class="sth__b">'+
    '<div class="sth__code">'+stCode(n)+'</div><h1>'+esc(a.vn)+'</h1><div class="sth__ro"><span class="jp">'+a.k+' · '+a.kana+'</span> '+spk(a.k)+'</div>'+
    '<div class="meter"><i style="width:'+Math.round(dn/total*100)+'%"></i></div><div class="sth__m"><span>'+dn+'/'+total+' chặng xong</span><span>'+mins+' phút</span></div></div></section>';
}
