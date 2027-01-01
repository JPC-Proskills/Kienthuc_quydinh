/* Đòi lại tiền làm thêm: bước `doitien`. Bốn phần: đếm giờ trong tuần, số tiền bị thiếu, chọn giấy tờ mang theo, nói với ai.
   s.ngay = [[tên, giờ]], s.gio = {q,o:[[câu, đúng?, lời nhắc]]}, s.giay = [{k, t, ok, no}], s.luot = [{q, v cảnh, o}], cu: câu hỏi của bài viết cũ, giữ để bản ghi chép còn in được.
   x.ng {ngày:1}, x.g câu sai đã chọn, x.gok, x.tv đã xem số tiền, x.tui [mã], x.bok, x.n số lượt nói đã xong, x.w câu sai của từng lượt, x.xong */
var DT={id:'',fb:'',moi:0,k:''};
var DTV=(function(){
  var K=CMX.kit, L=K.L, P=K.P, G=K.G, C=K.chu;
  var H=function(d,h,c){ return '<g class="'+(c||'hs-h')+'" style="--d:'+d+'s">'+h+'</g>'; }, tx=function(x,y,n,t,c,b){ return '<text x="'+x+'" y="'+y+'" font-size="'+n+'" font-weight="'+(b||600)+'" fill="'+c+'" font-family="sans-serif">'+t+'</text>'; };
  var nen=function(a,b,y){ return '<rect width="320" height="150" fill="'+a+'"/>'+P('M0 '+y+'h320v60H0z',b); };
  var mu=P('M20 30Q20 9 40 9t20 21z','#F4C542')+P('M36 9q4-1.500 8 0l1 12h-10z','#FFDF7E')+P('M17 29q23-5 46 0 1 5-4 5-19-4-38 0-5 0-4-5z','#DDA521');
  var dung=function(m,khongMu){ return K.W({sk:'#E3AF83',cl:'#5B86A8',col:P('M29 62l11 10 11-10-4-3-7 6-7-6z','#EEF3F6'),eye:m==='vui'?'cuoi':0,mouth:m==='lo'?K.ko:m==='vui'?K.mo:0,brow:m==='lo'?K.lo:0,hair:P('M21.500 38Q17 15 38 13q23-1 20.500 25-1-8-4.500-12-9 1-16-4-6 6-12 6-3.500 4-4.500 10z','#2B2220'),x:khongMu?'':mu}); };
  var tt=K.W({sk:'#F0C49C',cl:'#3E4C66',col:P('M31 61.500l9 11 9-11-3-2-6 5-6-5z','#fff'),mouth:0,hair:P('M21.500 38Q17 13 40 12.500q23 .500 18.500 25.500-1-9-6-13-9-3-14-6-8 8-14 8.500-2 4-3 11z','#4A3A34')});
  var gach=function(x,i,vang){ var h=''; for(var j=0;j<8;j++) h+=P('M'+x+' '+(112-j*11)+'h31v9.500h-31z',vang?'#F4B63B':'#C97B54'); return h; };
  var tuan=function(x,s,nho){
    var n=0, h=nen('#E3EFF6','#D5C7AE',123), m=DT.k;
    s.ngay.forEach(function(d,i){ var X=12+i*37; h+=P('M'+X+' 35h31v87h-31z','rgba(255,255,255,.6)')+(x.ng[i]?(m===i&&DT.moi?'<g class="dt-g">'+gach(X,i,i===5)+'</g>':gach(X,i,i===5)):'')+C(X+15.500,137,11,d[0].replace('Thứ ','T'),'#4B6075'); if(x.ng[i]) n+=d[1]; });
    if(n>40) h+=H(.6,P('M193 7h46q6 0 6 6v10q0 6-6 6h-46q-6 0-6-6V13q0-6 6-6z','#B23A28')+C(216,22.500,11,'quá 40','#fff'));
    return h+G(240,40,.94,dung(n>40?'lo':n===40?'vui':0));
  };
  var phieu=function(){ return nen('#F3EADB','#DCC7A3',118)+G(226,40,.92,dung('lo'))+'<g transform="rotate(-2 120 75)">'+P('M26 10h182v128H26z','#fff',' stroke="#CBD9E5" stroke-width="1.500"')+P('M26 10h182v22H26z','#1F67AE')+tx(36,25.500,12,'Phiếu lương của Dũng','#fff',700)+tx(36,52,11.500,'Lương cơ bản','#45566C',500)+tx(150,52,11.500,'192.000¥','#1A2B42')+L('M36 62h162M36 88h162',1,'#DCE6EC')+H(.5,P('M32 66h170v18H32z','#FFF0C4'))+tx(36,79,11.500,'Giờ làm thêm','#45566C',500)+tx(163,79,11.500,'0 giờ','#B23A28',700)+tx(36,105,11.500,'Tiền làm thêm','#45566C',500)+tx(178,105,11.500,'0¥','#B23A28',700)+'</g>'; };
  var coc=function(x,y){ return P('M'+x+' '+y+'h30v9h-30z','#E4EBD8',' stroke="#9FAE86" stroke-width="1"')+P('M'+(x+12)+' '+y+'h6v9h-6z','#fff'); };
  var tien=function(){ var h=nen('#EAF2F7','#CBD9E4',124)+P('M20 122h86v5H20zM150 122h152v5H150z','#9FB4C6')+H(.1,coc(48,112))+C(63,98,15,'12.000¥','#1F67AE')+C(63,76,11.500,'Một tuần','#4B6075'); for(var i=0;i<28;i++) h+=H(.6+i*.045,coc(160+(i%4)*34,113-Math.floor(i/4)*10)); return h+L('M112 104q16-8 30 0M136 97l7 7-8 5',3,'#1F67AE')+H(1.900,C(226,42,19,'khoảng 110 man','#B23A28')+C(226,20,11.500,'92 tuần','#4B6075')); };
  /* giấy tờ */
  var IC={
    so:P('M5 3h30q3 0 3 3v36q0 3-3 3H5z','#4FA08A')+P('M9 3h3v42H9z','#3B7D6B')+P('M16 10h17v10H16z','#FFFDF4')+L('M19 15h11',2,'#7F919E'),
    phieu:P('M5 3h32v42H5z','#fff',' stroke="#9FB4C6" stroke-width="1.500"')+P('M5 3h32v9H5z','#1F67AE')+L('M10 20h22M10 27h22M10 34h13',2,'#9FB4C6'),
    hd:P('M5 3h32v42H5z','#FFFDF2',' stroke="#CDBB8C" stroke-width="1.500"')+L('M10 12h22M10 19h22M10 26h15',2,'#B9AC88')+'<circle cx="29" cy="36" r="5" fill="none" stroke="#C8372D" stroke-width="2"/>',
    fb:P('M8 3h26q4 0 4 4v34q0 4-4 4H8q-4 0-4-4V7q0-4 4-4z','#2E3A48')+P('M7 8h28v31H7z','#EAF2F8')+P('M10 12h16q3 0 3 3v5q0 3-3 3H15l-4 4v-4q-3-1-3-4v-4q0-3 2-3z','#E5703A')+L('M12 31h18',2,'#9FB4C6'),
    nghe:P('M4 8q0-5 5-5h24q5 0 5 5v16q0 5-5 5H20l-8 8v-8H9q-5 0-5-5z','#DCE3F5')+L('M11 13h20M11 20h13',2.500,'#8A97B8'),
    anh:P('M3 9h36v30H3z','#fff',' stroke="#9FB4C6" stroke-width="1.500"')+P('M6 12h30v20H6z','#BFDDEE')+'<circle cx="21" cy="20" r="5" fill="#E3AF83"/>'+P('M12 32q1-7 9-7t9 7z','#5B86A8')+P('M16 17q5-6 10 0z','#F4C542')
  };
  var tui=function(x){ var h=nen('#F3EADB','#DCC7A3',112)+G(236,36,.92,dung(x.tui.length>2?'vui':0))+P('M52 62h130v66H52z','#C99A63'); x.tui.forEach(function(k,i){ var g='<g transform="translate('+(62+i*40)+' 26)">'+IC[k]+'</g>'; h+=i===x.tui.length-1&&DT.moi?'<g class="dt-v">'+g+'</g>':g; });
    return h+P('M46 66q71 12 142 0v62q0 6-6 6H52q-6 0-6-6z','#D9AE78')+L('M58 84q59 9 118 0',2,'#B98A55')+C(117,112,13,'Mang theo','#7A5630'); };
  var xuong=function(){ return nen('#E7ECEA','#C9BFA9',116)+P('M14 30h74v60H14z','#F4C542')+P('M20 36h62v48H20z','#FFF7DC')+L('M28 48h46M28 58h46M28 68h28',3,'#C9BD93')+L('M276 10v120M300 10v120M268 40h46M268 84h46',5,'#B7A07A'); };
  var V={
    hoi:function(){ return xuong()+G(96,36,.92,dung('lo'))+G(196,34,.92,K.ql()); },
    dap:function(){ return xuong()+G(96,36,.92,dung('lo'))+G(196,34,.92,K.ql())+H(.3,K.ken(108,6,182,'Ở đây trước giờ vẫn tính vậy','#45566C',120)); },
    tra:function(){ var t=''; for(var i=0;i<12;i++) t+=H(1+i*.07,coc(116+(i%3)*32,116-Math.floor(i/3)*10)); return nen('#E6EFF4','#C9D6DF',122)+P('M14 18h66v46H14z','#fff',' stroke="#B8CBD8" stroke-width="1.500"')+C(47,38,10,'Thanh tra','#1F67AE')+C(47,52,10,'lao động','#1F67AE')+G(20,46,.86,tt)+G(238,40,.92,dung('vui'))+t+H(1.900,C(163,62,16,'khoảng 110 man','#14855B')+C(163,40,11.500,'Công ty trả lại','#4B6075')); }
  };
  return {c:function(k,x,s){ return '<svg viewBox="0 0 320 150" aria-hidden="true">'+(k==='tuan'?tuan(x,s):k==='phieu'?phieu():k==='tien'?tien():k==='tui'?tui(x):V[k]())+'</svg>'; }, i:function(k){ return '<svg viewBox="0 0 42 48" aria-hidden="true">'+IC[k]+'</svg>'; }};
})();
function dtPhan(s,x){ return !x.gok?1:!x.tv?2:!x.bok?3:4; }
function dtGio(s,x){ return s.ngay.reduce(function(a,d,i){ return a+(x.ng[i]?d[1]:0); },0); }
STEP.doitien={
  view:function(s,x){
    if(DT.id!==CUR.id+CUR.i) DT={id:CUR.id+CUR.i,fb:'',moi:0,k:''};
    x.ng=x.ng||{}; x.g=x.g||[]; x.tui=x.tui||[]; x.w=x.w||[]; x.n=x.n||0;
    var p=dtPhan(s,x), g=dtGio(s,x), nN=Object.keys(x.ng).length, du=nN===s.ngay.length, pt=x.xong?100:p===1?nN*4:p===2?30:p===3?36+x.tui.length*9:68+x.n*12;
    var khung=function(k,t){ return '<div class="one__c hs__c'+(DT.moi?' moi':'')+'">'+DTV.c(k,x,s)+(t?'<p>'+t+'</p>':'')+'</div>'; };
    var fb=DT.fb?'<div class="gd__fb one__w" role="status">'+esc(DT.fb)+'</div>':'';
    var chon=function(o,w,c){ return fb+'<div class="chat__o one__w dt__o">'+o.map(function(a,i){ return '<button data-act="dt" data-j="'+c+i+'"'+(w.indexOf(i)>=0?' disabled':'')+'>'+esc(a[0])+'</button>'; }).join('')+'</div>'; };
    var nut=function(j,t){ return '<button class="btn btn--gold btn--full one__w" data-act="dt" data-j="'+j+'">'+t+'</button>'; };
    var h='<div id="dt"><div class="one__n"><b>'+p+'/4</b><span><i style="width:'+pt+'%"></i></span></div>';
    if(p===1){
      if(!DT.ph) h+=khung('tuan',du?'<b>Cả tuần '+g+' giờ.</b> '+esc(s.qua):nN?'<b>Đã đếm '+g+' giờ.</b> Bạn chạm tiếp các ngày còn lại nhé.':'<b>'+esc(s.ten)+'.</b> '+esc(s.mo))+'<div class="dt__n one__w">'+s.ngay.map(function(d,i){ return '<button data-act="dt" data-j="d'+i+'" class="'+(x.ng[i]?'co':'')+'"><b>'+esc(d[0])+'</b>'+(x.ng[i]?d[1]+' giờ':esc(d[2]))+'</button>'; }).join('')+'</div>'+(du?nut('+phieu','So với phiếu lương'):'');
      else h+=khung('phieu',esc(s.phieu))+'<p class="chat__q sl__q one__w">'+esc(s.gio.q)+'</p>'+chon(s.gio.o,x.g,'g');
    } else if(p===2) h+=khung('tien','<b>'+esc(s.tien[0])+'</b> '+esc(s.tien[1]))+nut('+tv','Chuẩn bị đi hỏi');
    else if(p===3){
      var n=s.giay.filter(function(a){ return a.ok; }).length, xg=x.tui.length===n;
      h+=khung('tui',xg?'<b>Đủ rồi.</b> '+esc(s.giayXong):esc(s.giayHoi)+(x.tui.length?' <b>'+x.tui.length+'/'+n+'</b>':''))+fb+(xg?nut('+bok','Đi hỏi người hướng dẫn'):'<div class="dt__g one__w">'+s.giay.filter(function(a){ return x.tui.indexOf(a.k)<0; }).map(function(a){ return '<button data-act="dt" data-j="b'+a.k+'">'+DTV.i(a.k)+'<span>'+esc(a.t)+'</span></button>'; }).join('')+'</div>');
    } else if(!x.xong){
      var l=s.luot[x.n]; h+=khung(l.v,esc(l.t))+'<p class="chat__q sl__q one__w">'+esc(l.q)+'</p>'+chon(l.o,x.w,'n');
    } else {
      h+=khung('tra',esc(s.can))+'<div class="chat__good one__w"><b>'+icon('check',18,3)+' '+esc(s.ket[0])+'</b><p>'+esc(s.ket[1])+'</p></div><details class="chat__d one__w"><summary>Xem luật</summary>'+s.luat.map(function(t){ return '<p>'+esc(t)+'</p>'; }).join('')+srcLine(s.src)+'</details>'+
        '<details class="chat__d one__w"><summary>Phần nào có thật?</summary><p><b>Có thật:</b> '+esc(s.that)+'</p><p><b>Dựng thêm để học:</b> '+esc(s.dung)+'</p><p><a href="'+esc(s.link)+'" target="_blank" rel="noopener">Đọc tài liệu gốc (tiếng Nhật)</a></p></details>';
    }
    DT.moi=0; return h+'</div>';
  },
  state:function(s,x){ if(x.xong) return {ok:true}; var p=dtPhan(s,x), c=s.ngay.length-Object.keys(x.ng||{}).length; return {ok:false,msg:p===1?(c?'Còn '+c+' ngày chưa đếm':'Chưa tìm ra số giờ bị thiếu'):p===2?'Chưa chuẩn bị giấy tờ':p===3?'Chưa chọn đủ giấy tờ':'Chưa hỏi xong',q:'#dt'}; }
};
function dtDo(j){
  var s=CUR.s, x=xs(CUR.id,CUR.i), c=j.charAt(0), v=j.slice(1), len=1, o;
  DT.fb=''; DT.moi=1; DT.k='';
  var tra=function(a,w){ if(a[1]){ sfx('ok'); return 1; } if(w.indexOf(+v)<0) w.push(+v); DT.fb=a[2]; DT.moi=0; sfx('no'); len=0; return 0; };
  if(j==='+phieu') DT.ph=1;
  else if(j==='+tv') x.tv=1;
  else if(j==='+bok') x.bok=1;
  else if(c==='d'){ if(x.ng[v]) return; x.ng[v]=1; DT.k=+v; sfx(Object.keys(x.ng).length===s.ngay.length?'ok':'tap'); len=0; }
  else if(c==='g'){ if(tra(s.gio.o[v],x.g)){ x.gok=1; DT.ph=0; if(!x.g.length) addXP('dt.'+CUR.id+'.g',5,true); } }
  else if(c==='b'){ o=s.giay.filter(function(a){ return a.k===v; })[0]; if(o.ok){ x.tui.push(v); sfx(x.tui.length===3?'ok':'tap'); } else { DT.fb=o.no; DT.moi=0; x.bs=1; sfx('no'); } len=0; }
  else if(c==='n'){ if(tra(s.luot[x.n].o[v],x.w)){ if(!x.w.length) addXP('dt.'+CUR.id+'.n'+x.n,5,true); x.w=[]; x.n++; if(x.n>=s.luot.length) x.xong=1; } }
  save(); drawStep(); if(len) slGo('#dt',$('#dt').getBoundingClientRect().top<0); else if(DT.fb) slGo('.gd__fb');
}
