/* Đạp xe qua các biển báo: bước `signs` khi có s.ride = [{t chuyện, q câu hỏi, o:[[việc làm, mã hậu quả, lời nhắc]], a câu đúng}] theo đúng thứ tự s.items.
   Mã hậu quả: xe (ô tô rẽ ra), ca (cảnh sát), gi (bà cụ giật mình), so (sóng), gy (xe bị dán giấy).
   x.a[i] = {ok, bad} giữ như cũ nên bài đã lưu vẫn dùng được; x.rs biển vừa qua, đang xem giải thích; x.rw câu sai vừa chọn; x.rv biển đã xem hoạt ảnh xe chạy tới */
var RIDE=(function(){
  var K=CMX.kit, L=K.L, P=K.P, G=K.G, NX='#5E7C93';
  var nha=function(x,w,h,c,m){ var t=P('M'+x+' '+(96-h)+'h'+w+'v'+h+'h-'+w+'z',c)+P('M'+(x-5)+' '+(98-h)+'l'+(w/2+5)+'-16 '+(w/2+5)+' 16z',m); for(var i=x+9;i<x+w-16;i+=24) t+=P('M'+i+' '+(108-h)+'h14v14h-14z','#D7EAF6'); return t; };
  var cay=function(x,c){ return P('M'+(x-2)+' 80h5v17h-5z','#94704A')+'<circle cx="'+x+'" cy="70" r="14" fill="'+(c||'#8FC08A')+'"/><circle cx="'+(x+9)+'" cy="77" r="9" fill="'+(c||'#7FB37B')+'"/>'; };
  var banh=function(x){ return '<g class="rd__w"><circle cx="'+x+'" cy="40" r="14" fill="none" stroke="#33485E" stroke-width="3"/>'+L('M'+x+' 28v24M'+(x-12)+' 40h24',1.200,'#9AAAB8')+'</g>'; };
  var nguoi=function(m){   /* người đạp xe, nhìn nghiêng */
    return banh(16)+banh(78)+L('M30 15l14 25M16 40l16-22h30l16 22M44 40l18-22M62 18l-3-11h9',3.200,'#2C8C7A')+L('M25 13h13',4,'#33485E')+
      L('M33 9q18 2 18 14l-6 16',7.500,'#3F5A78')+L('M45 40h9',4,'#33485E')+P('M26 12q-2-26 12-32 12 0 12 14l-5 18z','#E7A548')+L('M43-14q6 14 22 20',6.500,'#E7A548')+'<circle cx="66" cy="6.500" r="4" fill="#EDBE95"/>'+
      G(20,-60,.62,FACE_F({sk:'#EDBE95',cl:'#E7A548',hair:P('M22 37q-1-5 1-9h34q2 4 1 9l-3-6h-30z','#2B2220')+P('M20 30Q20 11 40 10q20 1 20 20-20-5-40 0z','#F5F8FA')+P('M30 13q-5 6-5 15M40 10v17M50 13q5 6 5 15','none'," stroke=\"#9DB4C6\" stroke-width=\"2\"")+P('M19 29q21-6 42 0v3q-21-5-42 0z','#1F67AE'),blush:m==='vui'?1:0,eye:m==='vui'?'cuoi':0,mouth:m==='vui'?K.mo:m==='lo'?K.ko:0,brow:m==='lo'?K.lo:0})); };
  var ba=function(lo){ return K.W({sk:'#F1CDA9',cl:'#B58BA8',col:P('M31 62q9 9 18 0l3 2q-12 12-24 0z','#E3CBDB'),back:'<circle cx="40" cy="13" r="8" fill="#C4C8CC"/>',hair:P('M21.500 39Q16 15 40 14q24 1 18.500 25-2-11-9-15-10 3-19 0-7 4-9 15z','#D5D9DC'),blush:1,eye:lo?0:'cuoi',mouth:lo?'<ellipse cx="40" cy="51.500" rx="3" ry="3.500" fill="#8E3A32"/>':0,brow:lo?K.lo:0}); };
  var canh=[
    function(){ return nha(8,66,50,'#F2DFC2','#C9805A')+nha(96,58,42,'#DDE6EC','#7C93A8')+nha(262,60,48,'#E9D7C6','#A9795A')+cay(164)+P('M206 97h44l20 53h-76z','#AEB9C3')+L('M206 97h44',2,'#C7D0D8')+L('M196 112v32',4,'#fff'); },
    function(){ return P('M0 34h130v63H0z','#F4E4CC')+P('M0 30h134v9H0z','#D98B5F')+P('M10 52h44v45H10zM66 52h52v26H66z','#CFE6F5')+P('M150 24h170v73H150z','#E1E8EE')+P('M164 40h40v24h-40zM216 40h40v24h-40zM268 40h40v24h-40z','#CFE6F5')+cay(140)+P('M0 97h320v26H0z','#E6DCCB')+L('M40 97l-6 26M100 97l-6 26M160 97l-6 26M220 97l-6 26M280 97l-6 26',1.500,'#D0C3AD')+P('M0 121h320v5H0z','#C9CED3'); },
    function(){ return P('M0 58h320v42H0z','#8CC4DE')+L('M18 70q8-5 16 0t16 0M120 80q8-5 16 0t16 0M70 90q8-5 16 0t16 0',2,'#CBE7F2')+P('M196 74l124-8v36H186z','#C3CCD3')+P('M196 74l124-8v7l-124 8z','#DCE3E8')+L('M206 99V78M232 99V76M284 99V73M310 99V72M206 84l104-7',3,'#E5A92E'); },
    function(){ return P('M30 26h250v72H30z','#F7EFE1')+P('M24 20h262v17H24z','#3F9C7C')+K.chu(155,33,12,'SUPER','#fff')+P('M50 48h70v36H50zM190 48h70v36h-70z','#CFE6F5')+P('M134 46h42v52h-42z','#A9CBDD')+L('M155 46v52',2,'#F7EFE1'); }];
  var them=[function(){ return ''; },function(w){ return G(250,62,.72,ba(w)); },function(){ return ''; },function(w){ return [252,276].map(function(x){ return G(x,82,.5,L('M16 40l16-24h32l14 24M32 16l14 24h-30M46 40l18-24M64 16l-3-9h9',3.600,'#8D7AA8')+'<circle cx="16" cy="40" r="14" fill="none" stroke="#56697C" stroke-width="3.500"/><circle cx="78" cy="40" r="14" fill="none" stroke="#56697C" stroke-width="3.500"/>'); }).join('')+(w?G(284,84,1,giay()):''); }];
  var giay=function(){ return '<g transform="rotate(8)">'+P('M0 0h17v22H0z','#FFE08A',' stroke="#C98A12" stroke-width="1.200"')+L('M4 6h9M4 11h9M4 16h6',1.600,'#B23A28')+'</g>'; };
  var hau={
    xe:function(){ return '<g class="rd__xe">'+P('M196 112q2-4 8-5l12-14q3-3 8-3h26q5 0 8 4l10 13q12 1 13 8v9h-85z','#D9695A')+P('M216 106l9-10q2-2 5-2h7v12zM242 94h8q4 0 6 3l7 9h-21z','#D7EAF6')+'<circle cx="214" cy="125" r="8.500" fill="#33485E"/><circle cx="214" cy="125" r="3.500" fill="#C5D0DA"/><circle cx="264" cy="125" r="8.500" fill="#33485E"/><circle cx="264" cy="125" r="3.500" fill="#C5D0DA"/></g>'+K.ken(118,72,54,'Kít!','#B23A28',40); },
    ca:function(){ return G(228,58,.85,K.ca())+K.ken(232,26,82,'Dừng lại!','#B23A28',30); },
    gi:function(){ return K.ken(254,34,50,'Ôi!','#B23A28',20); },
    so:function(){ return '<g class="rd__so"><g transform="translate(-8 0) scale(1.12 1)">'+P('M170 112Q176 62 214 58q-10 12 2 18 8-26 40-28-10 12 4 20 14-16 40-12-10 12 20 22v34H170z','#A9DAEE')+P('M184 112q8-34 34-34 0 10 14 10 10-16 30-14 2 12 20 12 12-8 30-2v28z','#DDF1F9')+'</g></g>'; },
    gy:function(){ return G(112,92,1.150,giay()); }
  };
  return function(i,k,x,w,ok){
    var moi=x.rv!==i&&!ok&&!w, m=w?'lo':ok?'vui':'', sg=signSVG(k).replace('<svg ','<svg x="176" y="34" width="52" height="52" ');
    return '<svg viewBox="0 0 320 150" class="rd__v'+(moi?' moi':'')+(ok?' qua':'')+'" aria-hidden="true"><rect width="320" height="150" fill="#DCEFF8"/><circle cx="292" cy="18" r="9" fill="#F7D98A"/>'+
      P('M40 20q2-9 12-7 6-8 15-1 11-2 11 8zM170 14q2-7 9-5 5-6 11-1 8-1 8 6z','#fff')+'<g class="rd__n">'+canh[i]()+(i===1?'':P('M0 97h320v8H0z','#D5DCD2'))+'</g>'+P(i===1?'M0 126h320v24H0z':'M0 105h320v45H0z','#97A4AF')+
      '<g class="rd__n">'+(i===1?'':L('M10 143h34M84 143h34M158 143h34M232 143h34',3,'#E9EEF1'))+(i===0?P('M176 107h6v40h-6z','#fff'):'')+them[i](w)+P('M200 78h4v'+(i===1?36:32)+'h-4z',NX)+sg+'</g>'+
      (w&&w!=='gy'&&w!=='ca'?hau[w]():'')+'<g class="rd__d"><g transform="translate(44 '+(i===1?78:88)+') scale('+(i===1?.86:.94)+')">'+nguoi(m)+'</g></g>'+(w==='gy'||w==='ca'?hau[w]():'')+'</svg>';
  };
})();
function rideAt(s,x){ return x.rs!=null?x.rs:s.items.findIndex(function(it,i){ return !(x.a[i]&&x.a[i].ok); }); }
function rideHTML(s,x){
  var N=s.items.length, nOK=s.items.filter(function(it,i){ return x.a[i]&&x.a[i].ok; }).length, k=rideAt(s,x);
  if(k<0) return '<div class="chat__good one__w"><b>'+icon('check',18,3)+' Bạn qua đúng cả '+N+' biển</b><p>'+esc(s.done)+'</p></div>'+s.items.map(function(it){ return '<details class="chat__d one__w rd__l"><summary><span class="rd__s">'+signSVG(it.k)+'</span><span><b class="jp">'+it.jp+'</b> '+esc(it.o[it.a])+'</span></summary><p>'+esc(it.why)+'</p></details>'; }).join('')+srcLine(s.src);
  var it=s.items[k], p=s.ride[k], r=x.a[k]||{bad:[]}, w=x.rw!=null&&!r.ok?p.o[x.rw]:null;
  var h='<div class="one__n"><b>'+(r.ok?nOK:nOK+1)+'/'+N+'</b><span><i style="width:'+Math.round(nOK/N*100)+'%"></i></span></div>'+
    '<div class="one__c" id="rd">'+RIDE(k,it.k,x,w?w[1]:'',r.ok)+'<div class="rd__t"><span class="rd__s">'+signSVG(it.k)+'</span><div><div class="rd__j"><b class="jp">'+it.jp+'</b> '+spk(it.jp)+' <small>'+esc(it.ro)+'</small></div><p>'+esc(p.t)+'</p></div></div></div>';
  x.rv=k;
  if(r.ok) return h+'<div class="chat__good one__w"><b>'+icon('check',18,3)+' '+esc(p.o[p.a][0])+'</b><p>'+esc(it.why)+'</p></div><button class="btn btn--gold btn--full one__w" data-act="rdn">'+(nOK<N?'Đạp xe tiếp':'Xem lại các biển')+'</button>';
  return h+(w?'<div class="gd__fb one__w" role="status" id="rdw">'+esc(w[2])+'</div>':'')+'<p class="chat__q one__w">'+esc(w?'Bạn thử lại nhé.':p.q)+'</p><div class="chat__o one__w">'+p.o.map(function(o,j){ return '<button data-act="rd" data-j="'+j+'"'+(r.bad.indexOf('r'+j)>=0?' disabled':'')+'>'+esc(o[0])+'</button>'; }).join('')+'</div>';
}
function rideAns(j){
  var s=CUR.s, x=xs(CUR.id,CUR.i), k=rideAt(s,x); if(k<0) return;
  var r=x.a[k]=x.a[k]||{bad:[]}; if(r.ok) return;
  if(j===s.ride[k].a){ r.ok=1; x.rs=k; x.rw=null; sfx('ok'); if(!r.bad.length) addXP('sign.'+CUR.id+'.'+k,3,true); }
  else { if(r.bad.indexOf('r'+j)<0) r.bad.push('r'+j); x.rw=j; sfx('no'); }
  save(); drawStep(); var o=$('#rd'); if(o&&o.getBoundingClientRect().top<8) window.scrollBy({top:o.getBoundingClientRect().top-50,behavior:noMotion()?'auto':'smooth'});
}
function rideNext(){ var x=xs(CUR.id,CUR.i); x.rs=null; x.rw=null; save(); drawStep(); if($('#rd')) slGo('#rd'); else window.scrollTo({top:0,behavior:noMotion()?'auto':'smooth'}); }
