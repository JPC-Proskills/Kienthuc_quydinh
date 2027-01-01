/* Tìm chỗ sai trên phiếu lương: bước `slips`, mỗi phiếu trong s.ps = {who, m tháng, t chuyện, r:{mã dòng: số tiền}, bad mã dòng sai ('' là phiếu đúng), fix số đúng,
   why, no:{mã dòng: lời nhắc}, q, o:[[câu, đúng?, lời nhắc]], end, law:{p,src}}.
   x.k phiếu đang xem; x.r[k] = {w dòng chạm sai, f đã tìm ra, p câu chọn sai, fb lời nhắc, ok} */
var SLR=[['kb','基本給','Lương cơ bản'],['zg','残業手当','Phụ cấp tăng ca'],['tg','総支給額','Tổng thu nhập',1],['st','所得税','Thuế thu nhập'],['jm','住民税','Thuế cư trú'],['kk','健康保険','Bảo hiểm y tế'],['nk','厚生年金','Bảo hiểm hưu trí'],['ky','雇用保険','Bảo hiểm thất nghiệp'],['ry','寮費','Tiền nhà (KTX)'],['td','手取り','Thực lĩnh',1]];
var SLNO={kb:'Lương cơ bản đúng như trong hợp đồng.',st:'Thuế thu nhập tháng nào cũng trừ, nên dòng này đúng.',jm:'Năm đầu ở Nhật thường chưa phải đóng thuế cư trú, nên số 0 là đúng.',kk:'Ai đi làm cũng đóng bảo hiểm y tế. Nhờ vậy khi đi khám bạn chỉ trả 30%.',nk:'Khoản này khá lớn nhưng đúng quy định. Khi về nước, bạn có thể xin nhận lại một phần.',ky:'Bảo hiểm thất nghiệp chỉ trừ một khoản nhỏ, dòng này đúng.',ry:'Tiền nhà đúng như trong hợp đồng.',zg:'Phụ cấp tăng ca khớp với số giờ làm thêm.'};
var SLF=(function(){
  var P=function(d,c){ return '<path d="'+d+'" fill="'+c+'"/>'; }, cf=P('M29 62.500l11 9 11-9-4-3-7 6-7-6z','#EEF3F6'), m='<path d="M35.500 50.500q4.500 3.500 9 0" stroke="#3A2A24" stroke-width="2" fill="none" stroke-linecap="round"/>';
  return {
    Nam:FACE_F({bg:'#D9EBD9',sk:'#E6B388',cl:'#4C6A8A',col:cf,mouth:m,hair:P('M21.500 38Q17 15 38 13q23-1 20.500 25-1-8-4.500-12-9 1-16-4-6 6-12 6-3.500 4-4.500 10z','#2B2220')}),
    Hoa:FACE_F({bg:'#FBE3D2',sk:'#F3CBA6',cl:'#D9776A',col:cf,blush:1,mouth:m,back:P('M54 22q14 2 12 18-1 10-8 14 2-14-4-22z','#4A2F28'),hair:P('M22 41Q16 14 40 13.500 64 14 58 41q-1-9-5-14-9-1-15-6-5 6-12 7-3 5-4 13z','#5A3A30')+'<circle cx="57" cy="24" r="3" fill="#F2B63C"/>'}),
    'Tú':FACE_F({bg:'#DCE3F5',sk:'#EDBE95',cl:'#4FA08A',col:cf,mouth:m,hair:P('M21.500 39Q16 12 41 12.500q22 2 17.500 26.500-1-10-5-14-14 3-27-1-4 5-5 15z','#3A2A28')})
  };
})();
function slRow(q,p,mark){
  var v=p.r[q[0]], neg=v.charAt(0)==='−';
  return '<span><b class="jp">'+q[1]+'</b> '+esc(q[2])+'</span><span class="'+(neg?'neg':'')+'">'+(mark?'<s>'+esc(v)+'</s> <em>'+esc(p.fix)+'</em>':esc(v))+'¥</span>';
}
function slHead(p){ return '<div class="pslip__h"><b>給与明細</b><span>'+esc(p.m)+' · '+esc(p.who)+'</span></div>'; }
STEP.slips={
  view:function(s,x){
    x.r=x.r||{}; if(x.k==null) x.k=0;
    var p=s.ps[x.k], r=x.r[x.k]=x.r[x.k]||{w:[],p:[]}, h='<h3>Phiếu '+(x.k+1)+'/'+s.ps.length+'</h3>';
    h+='<div class="sl__s"><svg viewBox="0 0 80 80" aria-hidden="true">'+SLF[p.who]+'</svg><p>'+esc(p.t)+'</p></div>';
    var fb=r.fb?'<div class="gd__fb" role="status">'+esc(r.fb)+'</div>':'';
    if(!r.f){
      h+='<p class="chat__q sl__q">Chạm vào dòng bạn thấy sai.</p>'+'<div class="pslip sl" id="pslip">'+slHead(p);
      SLR.forEach(function(q){ h+=q[3]?'<div class="psr tot">'+slRow(q,p)+'</div>':'<button class="psr sl__r'+(r.w.indexOf(q[0])>=0?' on':'')+'" data-act="sl" data-k="'+q[0]+'">'+slRow(q,p)+'</button>'+(r.fb&&r.at===q[0]?fb:''); });
      return h+'</div>'+(r.fb&&!r.at?fb:'')+'<button class="sl__ok" data-act="sl" data-k="">Phiếu này đúng, không có dòng nào sai</button>';
    }
    h+='<div class="pslip sl" id="pslip">'+slHead(p)+SLR.filter(function(q){ return q[0]===(p.bad||p.see); }).map(function(q){ return '<div class="psr sl__x'+(p.bad?'':' sl__x--ok')+'">'+slRow(q,p,p.bad)+'</div>'; }).join('')+'<p class="sl__w"><b>'+(p.bad?'Bạn tìm đúng dòng sai rồi.':'Đúng, phiếu này không sai.')+'</b> '+esc(p.why)+'</p></div>';
    if(!r.ok) return h+'<p class="chat__q sl__q" id="slq">'+esc(p.q)+'</p>'+fb+'<div class="chat__o sl__o">'+p.o.map(function(o,i){ return '<button data-act="sla" data-i="'+i+'"'+(r.p.indexOf(i)>=0?' disabled':'')+'>'+esc(o[0])+'</button>'; }).join('')+'</div>';
    var g=p.o.filter(function(o){ return o[1]; })[0];
    h+='<div class="chat__good gd__ok" id="slok"><b>'+icon('check',18,3)+' '+esc(g[0])+'</b><p>'+esc(p.end)+'</p></div><div class="sl__l">'+lawFold(p,'Xem luật')+'</div>';
    return h+(x.k<s.ps.length-1?'<button class="btn btn--gold btn--full invite sl__n" data-act="sln">Xem phiếu tiếp theo</button>':'');
  },
  state:function(s,x){ x.r=x.r||{}; var n=s.ps.filter(function(p,k){ return !(x.r[k]&&x.r[k].ok); }).length; return n?{ok:false,msg:'Còn '+n+' phiếu chưa xong',q:'#pslip'}:{ok:true}; }
};
function slGo(q,top){ var o=$(q); if(!o) return; var b=o.getBoundingClientRect(); if(top||b.top<70||b.bottom>innerHeight-90) window.scrollBy({top:b.top-130,behavior:noMotion()?'auto':'smooth'}); }
function slTap(k){
  var s=CUR.s, x=xs(CUR.id,CUR.i), p=s.ps[x.k], r=x.r[x.k]; if(r.f) return;
  if(k===p.bad){ r.f=1; r.fb=''; sfx('ok'); if(!r.w.length) addXP('slip.'+CUR.id+'.'+x.k,5,true); }
  else { if(r.w.indexOf(k)<0) r.w.push(k); r.at=k; r.fb=p.no[k]||SLNO[k]; sfx('no'); }
  save(); drawStep(); slGo(r.f?'#slq':'.gd__fb');
}
function slPick(i){
  var s=CUR.s, x=xs(CUR.id,CUR.i), p=s.ps[x.k], r=x.r[x.k]; if(!r.f||r.ok) return;
  if(p.o[i][1]){ r.ok=1; r.fb=''; sfx('ok'); if(!r.p.length) addXP('slipq.'+CUR.id+'.'+x.k,5,true); }
  else { if(r.p.indexOf(i)<0) r.p.push(i); r.fb=p.o[i][2]; sfx('no'); }
  save(); drawStep(); slGo(r.ok?'#slok':'.gd__fb');
}
function slNext(){ var s=CUR.s, x=xs(CUR.id,CUR.i); if(x.k<s.ps.length-1) x.k++; save(); drawStep(); window.scrollTo({top:0,behavior:noMotion()?'auto':'smooth'}); }
