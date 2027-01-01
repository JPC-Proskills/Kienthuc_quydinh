/* Tập gọi điện: học viên tự chọn số để gọi, rồi chọn câu nói đầu tiên. Chỉ là tập trong app, không gọi thật.
   Dùng cho bước `sits` khi mỗi tình huống có `c` = {v:'mã cảnh', say:[[câu nói, đúng?, câu đáp, lời nhắc]], ja, no:{số người: lời nhắc}}.
   Số người: 0 hướng dẫn, 1 Hiệp hội, 2 Esuhai, 3 OTIT, 4 110, 5 #9110, 6 nhóm Facebook, 7 tự xử lý, 8 là 119.
   r.st: '' chọn số, 'goi' đang gọi, 'noi' đang nói, r.ok xong; r.who đang gọi ai; r.pad mở bàn phím; r.w các câu đã nói sai; r.fb lời nhắc */
var CALLEE=[
  {n:'Người hướng dẫn', s:'Ở Công ty', x:'chị', hi:'Alo, chị nghe đây. Có chuyện gì vậy em?'},
  {n:'Hiệp hội', s:'Đơn vị quản lý', x:'anh', hi:'Hiệp hội nghe đây em. Có chuyện gì, em kể anh nghe.'},
  {n:'Esuhai tại Nhật', s:'Nói tiếng Việt', x:'chị', hi:'Chị ở Esuhai đây. Em cứ nói tiếng Việt thoải mái nhé, có chuyện gì vậy em?'},
  {n:'OTIT', s:'0120-250-168', x:'tôi', hi:''},
  {n:'Cảnh sát', s:'110', x:'tôi', hi:'110 xin nghe. Có vụ việc (đánh nhau, trộm cắp, đe dọa) hay tai nạn giao thông?', ja:'事件ですか、事故ですか。'},
  {n:'Cảnh sát tư vấn', s:'#9110', x:'tôi', hi:'Đường dây tư vấn của cảnh sát xin nghe. Bạn cần hỏi chuyện gì?'},
  {n:'Nhóm Facebook', s:'Đồng hương', x:'mình', hi:''}
];
function calleePic(w){
  if(w===6) return '<svg viewBox="0 0 80 80" aria-hidden="true">'+FACE['Nhóm "Anh Em Xa Xứ"']+'</svg>';
  return w===3 ? '<span class="gd__ic">'+icon('building',24)+'</span>' : CMX('p_'+w);
}
function callHTML(s,x){
  var k=x.k; if(k==null){ k=0; while(k<s.sits.length-1 && x.r[k]&&x.r[k].ok) k++; x.k=k; }
  var st=s.sits[k], r=x.r[k]=x.r[k]||{sel:[]}, c=st.c, P=CALLEE[r.who], h='<h3>Tình huống '+(k+1)+'/'+s.sits.length+'</h3>';
  h+='<div class="gd__s">'+CMX(c.v)+'<p>'+esc(st.t)+'</p></div>';
  var top=function(t){ return '<div class="gd__top">'+calleePic(r.who)+'<div><b>'+esc(P.n)+'</b><small>'+t+'</small></div></div>'; }, xung=function(t,to){ return r.who<3?t:t.replace(/(^|[ .])([Ee])m(?=[ ,.?!])/g,function(a,b,e){ return b+(e==='E'?to.charAt(0).toUpperCase()+to.slice(1):to); }); },   /* gọi cảnh sát thì xưng tôi, bạn */
    v=function(t){ return esc(xung(t,'bạn').replace(/\{x\}/g,P.x).replace(/(^|[.?!] )(\S)/g,function(a,b,c){ return b+c.toUpperCase(); })); }, m=function(t){ return esc(xung(t,'tôi')); };
  if(r.ok && P){
    var g=c.say.filter(function(q){ return q[1]; })[0];
    h+='<div class="phone chat gd" id="gd">'+top('Đã gọi xong')+'<div class="gd__b"><div class="chat__me">'+m(g[0])+'</div><div class="chat__them bub">'+v(g[2])+'</div></div></div>';
  }
  if(r.ok) return h+'<div class="chat__good gd__ok" id="gdok"><b>'+icon('check',18,3)+' Bạn đã gọi đúng người</b><p>'+esc(st.why)+'</p></div>'+(c.ja?'<div class="chat__law"><small>'+esc(c.ja[0])+'</small><b>'+esc(c.ja[1])+'</b><p class="gd__ja">'+esc(c.ja[2])+'</p></div>':'')+
    (x.k<s.sits.length-1?'<button class="btn btn--gold btn--full invite" data-act="gd" data-k="tiep">Tình huống tiếp theo</button>':'');
  if(r.st==='goi') return h+'<div class="phone gd gd__ring" id="gd">'+calleePic(r.who)+'<b>'+esc(P.n)+'</b><span>Đang gọi…</span></div>';
  if(r.st==='noi'){
    var w=r.w||[];
    h+='<div class="phone chat gd" id="gd">'+top('Đang nghe máy')+'<div class="gd__b"><div class="chat__them bub">'+esc(P.hi)+(P.ja?'<small class="gd__n">'+P.ja+'</small>':'')+'</div>'+w.map(function(i){ return '<div class="chat__me">'+m(c.say[i][0])+'</div><div class="chat__them bub">'+v(c.say[i][2])+'</div>'; }).join('')+'</div></div>'+
      (w.length?'<div class="gd__fb" role="status">'+esc(c.say[w[w.length-1]][3])+'</div>':'')+
      '<p class="chat__q">Bạn nói gì trước?</p><div class="chat__o">'+c.say.map(function(q,i){ return w.indexOf(i)>=0?'':'<button data-act="gd" data-k="noi" data-i="'+i+'">'+m(q[0])+'</button>'; }).join('')+'</div>';
    return h;
  }
  h+='<p class="chat__q">Bạn gọi ai trước?</p>'+(r.fb?'<div class="gd__fb" role="status">'+esc(r.fb)+'</div>':'')+'<div class="phone gd" id="gd">';
  if(r.pad) h+='<output class="gd__num" id="gdnum" aria-live="polite">'+esc(r.num||'')+'</output><div class="gd__pad">'+'123456789*0#'.split('').map(function(n){ return '<button data-act="gd" data-k="so" data-i="'+n+'">'+n+'</button>'; }).join('')+'</div>'+
    '<div class="gd__row"><button data-act="gd" data-k="pad">Danh bạ</button><button class="gd__call" data-act="gd" data-k="quay" aria-label="Gọi số này">'+icon('phone',24)+'</button><button data-act="gd" data-k="xoa">Xóa</button></div>';
  else h+='<div class="gd__l">'+[0,1,2,3,6].map(function(w){ return '<button data-act="gd" data-k="ai" data-i="'+w+'"'+(r.sel.indexOf(w)>=0?' disabled':'')+'>'+calleePic(w)+'<span><b>'+esc(CALLEE[w].n)+'</b><small>'+esc(CALLEE[w].s)+'</small></span></button>'; }).join('')+
    '<button data-act="gd" data-k="pad"><span class="gd__ic gd__ic--p">123</span><span><b>Bàn phím số</b><small>Tự bấm số</small></span></button></div><button class="gd__no" data-act="gd" data-k="ai" data-i="7"'+(r.sel.indexOf(7)>=0?' disabled':'')+'>Không gọi ai, tự xử lý</button>';
  return h+'</div><p class="gd__t">Đây chỉ là tập trong app, không gọi thật.</p>';
}
var GDT=null;
function callWire(s,x){
  clearTimeout(GDT); var r=x.r[x.k], me=CUR; if(!r||r.st!=='goi') return;
  GDT=setTimeout(function(){ if(CUR!==me||r.st!=='goi') return; r.st='noi'; save(); drawStep(); }, noMotion()?0:1500);
}
function callAct(k,i){
  var s=CUR.s, x=xs(CUR.id,CUR.i), r=x.r[x.k], st=s.sits[x.k], go='gd';
  if(k==='tiep'){ if(x.k<s.sits.length-1) x.k++; save(); drawStep(); window.scrollTo({top:0,behavior:noMotion()?'auto':'smooth'}); return; }
  if(!r||r.ok) return;
  if(k==='so'||k==='xoa'){ r.num=k==='so'?((r.num||'')+i).slice(0,11):(r.num||'').slice(0,-1); save(); $('#gdnum').textContent=r.num; return; }
  if(k==='pad'){ r.pad=!r.pad; r.num=''; r.fb=''; }
  if(k==='quay'){
    var w={'110':4,'#9110':5,'119':8,'0120250168':3}[r.num||''];
    if(w==null){ r.fb=r.num?'Số '+r.num+' không đúng. Cảnh sát là 110, cảnh sát tư vấn là #9110.':'Bạn bấm số rồi mới gọi nhé.'; r.num=''; } else { k='ai'; i=w; }
  }
  if(k==='ai'){
    i=+i; r.num='';
    var vao=st.must.length?st.must.indexOf(i)>=0:st.good.indexOf(i)>=0;
    if(vao){ r.who=i; r.st='goi'; r.w=[]; r.fb=''; r.pad=0; }
    else { r.fb=i===8?'119 là số gọi cấp cứu và cứu hỏa.':st.c.no[i]; if(i<8&&r.sel.indexOf(i)<0) r.sel.push(i); if(st.ok.indexOf(i)<0){ r.tries=(r.tries||0)+1; sfx('no'); } }
  }
  if(k==='noi'){
    i=+i; if(r.st!=='noi') return;
    if(st.c.say[i][1]){ r.ok=1; r.st=''; r.sel=[r.who]; go='gd'; sfx('ok'); if(!r.tries) addXP('sit.'+CUR.id+'.'+x.k,5,true); }
    else { r.w.push(i); r.tries=(r.tries||0)+1; sfx('no'); }
  }
  save(); drawStep();
  var o=$('#'+go); if(o){ var b=o.getBoundingClientRect(); if(k==='noi'||b.top<60||b.bottom>innerHeight-90) window.scrollBy({top:b.top-(k==='noi'?14:130),behavior:noMotion()?'auto':'smooth'}); }
}
