/* Một tháng lương: bước `luong` (thay bước `calc` và `check`; luật chơi game đã viết ở bài cũ vẫn in được, xem tk/report.js).
   Ba phần: giữ nút để rót tiền vào phong bì, giữ nút để ngày trôi và chọn ở từng chuyện, giữ nút để xem một khoản vay nóng lớn lên.
   s.su = [{d ngày, v cảnh, t, q, o:[{c câu, n tiền mất, ok, mat tiền mất vô ích, tu:'danh' lấy từ để dành, kq}], vay}], s.vay = {t, xong, q, o}.
   x.p {nha,an,danh} tiền đã chia, x.bd đã bắt đầu, x.v {vi,an,danh} tiền còn lại, x.d ngày, x.e chuyện thứ mấy, x.dg đang ở chuyện, x.ch [câu đã chọn], x.tt phần khoản vay (1 đang xem, 2 câu hỏi, 3 xong), x.no thiếu tiền, x.het hết tháng, x.xong */
var LG={id:'',t:null,giu:0,n:0,moi:0,fb:'',w:[],th:0}, LGP=[['nha','Gửi về nhà'],['an','Tiền ăn'],['danh','Để dành']];
function lgY(n){ return String(n).replace(/\B(?=(\d{3})+$)/g,'.'); }
var LGV=(function(){
  var K=CMX.kit, L=K.L, P=K.P, G=K.G, C=K.chu;
  var H=function(d,h){ return '<g class="hs-h" style="--d:'+d+'s">'+h+'</g>'; };
  var mai=function(m,x){ return K.W({sk:'#F1C7A2',cl:'#3FA08C',col:P('M30 62q10 9 20 0l3 2q-13 12-26 0z','#fff'),back:P('M22 30q-9 20-3 40 5 3 8-1zM58 30q9 20 3 40-5 3-8-1z','#33241F'),eye:m==='vui'?'cuoi':0,mouth:m==='lo'?K.ko:m==='vui'?K.mo:0,brow:m==='lo'?K.lo:0,hair:P('M21 41Q15 13 40 12 65 13 59 41q0-9-5-14-7 1-13-5-8 7-15 6-5 5-5 13z','#3E2C26')+'<circle cx="57" cy="24" r="4" fill="#F4B63B"/>',x:x||''}); };
  var ban=function(a){ return K.W(a?{sk:'#E3AF83',cl:'#E8825A',mouth:K.mo,hair:P('M21 38Q16 14 39 12q24 0 20 26-2-9-6-12-8 3-14-2-8 6-14 4-3 4-4 10z','#1F1A1A')}:{sk:'#EFC39B',cl:'#5B86C8',mouth:K.mo,eye:'cuoi',hair:P('M21 40Q14 12 40 12t19 28q-1-10-6-15-12 3-27-1-4 6-5 16z','#3A2A26')}); };
  var me=K.W({sk:'#EFC6A0',cl:'#B8749A',mouth:K.ko,brow:K.lo,back:P('M26 20q-9 12-5 30h38q4-18-5-30z','#5A4A46'),hair:P('M21 40Q15 13 40 12q25 1 19 28-1-10-7-15-6-3-12-4-6 1-12 4-6 5-7 15z','#5A4A46')+'<circle cx="40" cy="9" r="8" fill="#5A4A46"/>'});
  var la=function(x,y){ return P('M50 62l-10-8','none')+K.W({sk:'#E1B188',cl:'#3B3F55',col:P('M30 62l10 9 10-9 2 3-12 12-12-12z','#fff'),eye:'hep',mouth:K.mo,hair:P('M20 38Q17 12 42 11q22 2 18 27-2-10-8-13-12 2-26-2-5 6-6 15z','#26262C')}); };
  var phong=function(toi){ return '<rect width="320" height="170" fill="'+(toi?'#DCE3EE':'#F4EBDD')+'"/>'+P('M0 132h320v38H0z',toi?'#B9B2AC':'#DDC7A4')+P('M22 20h84v66H22z','#fff')+P('M27 25h74v56H27z',toi?'#3F5A86':'#BFE0F0')+(toi?'<circle cx="84" cy="40" r="8" fill="#FFF0C4"/><circle cx="44" cy="36" r="1.500" fill="#fff"/><circle cx="60" cy="50" r="1.500" fill="#fff"/>':P('M36 58q4-9 12-6 6-7 13 0 8 0 8 8H36z','#fff')+'<circle cx="86" cy="38" r="7" fill="#FFD766"/>')+L('M64 25v56M27 54h74',2.500,'#fff')+P('M16 14q11 30 2 76H10V14zM112 14q-11 30-2 76h8V14z',toi?'#8FA3C4':'#F2B8A0'); };
  var to=function(x,y,r){ return '<g transform="translate('+x+' '+y+') rotate('+(r||0)+')">'+P('M2 0h40q2 0 2 2v17q0 2-2 2H2q-2 0-2-2V2Q0 0 2 0z','#CFE6D2',' stroke="#6FA582" stroke-width="1.200"')+'<circle cx="22" cy="10.500" r="6" fill="#F3FAF3" stroke="#6FA582" stroke-width="1"/>'+L('M6 5h5M33 16h5',1.500,'#6FA582')+'</g>'; };
  var vi=function(n){ var h='', k=Math.min(6,Math.ceil(n/26000)); for(var i=0;i<k;i++) h+=to(16+i*9,20-i*3+(i%2)*2,-14+i*6); return h+P('M8 30h88q8 0 8 8v40q0 8-8 8H8q-8 0-8-8V38q0-8 8-8z','#A9683F')+P('M0 46q52 9 104 0v32q0 8-8 8H8q-8 0-8-8z','#C4824F')+L('M8 80h88',1.500,'#E5B084')+P('M82 50h26q4 0 4 4v10q0 4-4 4H82q-8 0-8-9t8-9z','#8C5330')+'<circle cx="86" cy="59" r="4" fill="#F4C542"/>'; };
  var lich=function(x,y,d){ return G(x,y,1,P('M6 6h62q6 0 6 6v58q0 6-6 6H6q-6 0-6-6V12q0-6 6-6z','#fff',' stroke="#CBD9E5" stroke-width="1.500"')+P('M6 6h62q6 0 6 6v10H0V12q0-6 6-6z','#E8604F')+L('M18 2v9M56 2v9',4,'#8B98A4')+C(37,18,9,'Ngày','#fff')+'<g class="lg-n"><text id="lgd" x="37" y="60" font-size="34" font-weight="800" text-anchor="middle" fill="#1D3F66" font-family="sans-serif">'+d+'</text></g>'); };
  var dt=function(h){ return P('M10 0h66q10 0 10 10v112q0 10-10 10H10q-10 0-10-10V10Q0 0 10 0z','#26303C')+P('M6 12h74v106H6z','#EAF2F8')+h; };
  var V={
    dau:function(){ return phong()+G(218,42,1,mai('vui'))+G(92,58,1.080,vi(LG.cl))+H(.4,K.ken(120,10,104,'Có lương rồi!','#14855B',232)); },
    ngay:function(x){ return phong()+lich(126,22,x.d)+G(222,42,1,mai(x.v.vi+x.v.an+x.v.danh<12000?'lo':0))+G(24,92,.66,vi(x.v.vi+x.v.an))+'<g class="lg-r"><circle cx="112" cy="112" r="6" fill="#F4C542" stroke="#C99A2E" stroke-width="1.500"/></g>'; },
    bill:function(){ var o=function(x,y,r,c,h){ return '<g transform="translate('+x+' '+y+') rotate('+r+')">'+P('M0 0h46v58H0z','#fff',' stroke="#CBD9E5" stroke-width="1.500"')+P('M0 0h46v8H0z',c)+h+L('M9 42h28M9 49h18',2,'#B8C6D2')+'</g>'; };
      return phong()+H(.1,o(112,70,-7,'#F4B63B',P('M23 14q9 0 9 9 0 5-4 8v4H18v-4q-4-3-4-8 0-9 9-9z','#F4C542')))+H(.3,o(156,62,4,'#4C9ED1',P('M23 13q11 13 11 17a11 8 0 0 1-22 0q0-4 11-17z','#6FB7E0')))+H(.5,o(66,80,-3,'#E8604F',P('M23 12q2 6 7 10 5 5 1 12-3 4-8 4t-8-4q-4-7 2-11 1 3 3 3 3-5 3-14z','#F08A4B')))+H(.7,o(190,86,8,'#3FA08C',P('M16 13h14q2 0 2 2v20q0 2-2 2H16q-2 0-2-2V15q0-2 2-2z','#45566C')+P('M17 17h12v15H17z','#DCECF5')))+G(232,42,1,mai()); },
    game:function(){ return phong(1)+G(224,42,1,mai('vui'))+G(116,20,1,dt(P('M6 12h74v106H6z','#4A3F8C')+'<g class="lg-s">'+P('M43 24l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z','#FFD766')+'</g>'+P('M20 70h46v26H20z','#C4824F')+P('M20 70q0-14 23-14t23 14z','#E0A46C')+P('M39 66h8v10h-8z','#FFD766')+C(43,110,9.500,'Còn 3 giờ','#FFE9A8'))); },
    ca:function(){ return phong(1)+P('M118 22h96q4 0 4 4v56q0 4-4 4h-96q-4 0-4-4V26q0-4 4-4z','#26303C')+P('M119 27h94v54h-94z','#62B36E')+L('M166 27v54',2,'#fff')+'<circle cx="166" cy="54" r="12" fill="none" stroke="#fff" stroke-width="2"/><g class="lg-b"><circle cx="140" cy="62" r="5" fill="#fff" stroke="#26303C" stroke-width="1.500"/></g>'+L('M166 86v10M146 97h40',5,'#26303C')+G(14,48,.96,ban(1))+G(92,62,.86,ban(0))+G(226,46,.98,mai())+H(.4,K.ken(6,6,104,'Cá 5.000 đi!','#B23A28',54)); },
    om:function(){ return phong(1)+P('M92 104q0-8 8-8h196q8 0 8 8v52H92z','#B98A5A')+P('M100 92h62q8 0 8 9v12h-78v-12q0-9 8-9z','#fff')+'<g transform="translate(112 126) rotate(-78) scale(.86)">'+mai('lo',P('M24 22h32v8H24z','#BFE0F0'))+'</g>'+P('M178 100q30-16 70-8 40-4 54 10v54H172q-4-36 6-56z','#7FA8D6')+P('M178 100q8 8 4 20-8 4-10 12 0-22 6-32z','#A9C6E6')+H(.4,P('M224 24h62q8 0 8 8v20q0 8-8 8h-62q-8 0-8-8V32q0-8 8-8z','#fff',' stroke="#E8604F" stroke-width="1.500"')+C(255,47,15,'38,5°C','#C8402F')); },
    me:function(){ return phong(1)+P('M0 0h132q-14 84 0 170H0z','#F3E3C4')+P('M14 54l46-30 46 30v8H14z','#C0674A')+P('M22 62h76v60H22z','#F8EFD9')+L('M44 42q3 7 0 12',3,'#6FB7E0')+'<g class="lg-g"><circle cx="45" cy="72" r="3" fill="#6FB7E0"/></g>'+G(24,62,.86,me)+G(212,44,1,mai('lo',P('M58 36q5-1 5 4l-1 14q0 4-5 3z','#26303C')))+H(.4,K.ken(86,8,148,'Mái nhà mình dột rồi con','#8A4A6C',82)); },
    vay:function(){ var k=LG.th; return phong(1)+G(8,48,.96,la())+C(150,160,10,'Tiền cầm về','#2F4A3C')+C(246,160,10,'Lãi đã trả','#8E2433')+P('M124 114h52v32h-52z','#3FA08C')+C(150,134,12,'12 man','#fff')+'<rect id="lgl" x="220" y="'+(146-k*8)+'" width="52" height="'+(k*8)+'" fill="#D9503F"/>'+'<text id="lgt" x="246" y="'+(138-k*8)+'" font-size="14" font-weight="800" text-anchor="middle" fill="#B23A28" font-family="sans-serif">'+(k*3)+' man</text>'+P('M112 114h176','none',' stroke="#3FA08C" stroke-width="1.500" stroke-dasharray="4 4"')+L('M112 146h176',2,'#56697C')+'<text x="150" y="100" font-size="14" font-weight="800" text-anchor="middle" fill="#1D3F66" font-family="sans-serif" id="lgm">Tháng '+k+'</text>'; },
    het:function(x){ return phong()+lich(126,22,30)+G(222,42,1,mai(x.no||lgMat(CUR.s,x)?'lo':'vui'))+G(24,86,.74,vi(x.v.vi+x.v.an+x.v.danh)); }
  };
  return function(k,x,tru){ return '<svg viewBox="0 0 320 170" aria-hidden="true">'+V[k](x)+(tru?'<g class="lg-t">'+P('M12 128h112q9 0 9 9v16q0 9-9 9H12q-9 0-9-9v-16q0-9 9-9z','#B23A28')+C(68,150.500,15,'−'+lgY(tru)+' yên','#fff')+'</g>':'')+'</svg>'; };
})();
function lgBi(k,n){   /* phong bì: tiền nhô lên theo số đã bỏ vào */
  return '<svg viewBox="0 0 90 62" aria-hidden="true"><path d="M5 24L45 6l40 18v32H5z" fill="#E7D3A6"/><g id="lgb_'+k+'" opacity="'+(n?1:0)+'" transform="translate(0 '+lgUp(n)+')"><path d="M14 30h62v26H14z" fill="#BFDDC5" stroke="#6FA582" stroke-width="1.500"/><circle cx="45" cy="41" r="7" fill="#F3FAF3" stroke="#6FA582" stroke-width="1.200"/></g><path d="M5 26l40 20 40-20v32q0 2-2 2H7q-2 0-2-2z" fill="#FFF4D6" stroke="#DDC48C" stroke-width="1.200"/></svg>';
}
function lgUp(n){ return (n?-4-Math.min(24,n/4500):6).toFixed(1); }
function lgCon(s,x){ return s.luong-x.p.nha-x.p.an-x.p.danh; }
function lgMat(s,x){ return x.ch.reduce(function(a,c,i){ return a+(s.su[i].o[c].mat||0); },0); }
function lgMoi(x){ x.p={nha:0,an:0,danh:0}; x.bd=x.dg=x.tt=x.no=x.het=0; x.v=null; x.d=1; x.e=0; x.ch=[]; }
STEP.luong={
  view:function(s,x){
    if(LG.id!==CUR.id+CUR.i){ lgTat(); LG={id:CUR.id+CUR.i,t:null,giu:0,n:0,moi:0,fb:'',w:[],th:0}; }
    if(!x.p) lgMoi(x);
    LG.cl=lgCon(s,x); var moi=LG.moi; LG.moi=0;
    var khung=function(k,t,tru){ return '<div class="one__c hs__c'+(moi?' moi':'')+'"><div id="lgv">'+LGV(k,x,moi&&tru)+'</div><p>'+t+'</p></div>'; };
    var fb=LG.fb?'<div class="gd__fb one__w" role="status">'+esc(LG.fb)+'</div>':'';
    var nut=function(j,t){ return '<button class="btn btn--gold btn--full one__w" data-act="lg" data-j="'+j+'">'+t+'</button>'; };
    var giu=function(t){ return '<button class="btn btn--gold btn--full one__w xl__g" id="lgg">'+t+'</button>'; };
    var tien=function(){ return '<div class="lg__v one__w">'+[['vi','Trong ví'],['an','Tiền ăn'],['danh','Để dành']].map(function(a){ return '<span>'+a[1]+'<b id="lgv_'+a[0]+'">'+lgY(x.v[a[0]])+'</b></span>'; }).join('')+'</div>'; };
    var h='<div id="lg"><div class="one__n"><b id="lgh">'+(x.bd?'Ngày '+x.d:'Ngày 1')+'</b><span><i id="lgp" style="width:'+(x.bd?Math.round(x.d/30*100):3)+'%"></i></span></div>';
    var u=s.su[x.e];
    if(!x.bd){
      h+=khung('dau','<b>'+esc(s.ten)+'.</b> '+esc(s.mo))+'<p class="lg__c one__w">Còn trong ví: <b id="lgc">'+lgY(LG.cl)+' yên</b></p><div class="lg__p one__w">'+LGP.map(function(a){ return '<div><button class="lg__b" data-lg="'+a[0]+'" aria-label="Giữ để bỏ tiền vào phong bì '+a[1]+'">'+lgBi(a[0],x.p[a[0]])+'<span>'+a[1]+'</span><b id="lgs_'+a[0]+'">'+lgY(x.p[a[0]])+'</b></button><button class="lg__m" data-act="lg" data-j="-'+a[0]+'" aria-label="Lấy bớt 5.000 yên khỏi '+a[1]+'">Bớt</button></div>'; }).join('')+'</div>'+fb+nut('+bd','Bắt đầu tháng này');
    } else if(x.tt===1||x.tt===2){
      h+=khung('vay',esc(x.tt===1?s.vay.t:s.vay.xong));
      h+=x.tt===1?giu('Giữ để xem 12 tháng'):'<p class="chat__q sl__q one__w">'+esc(s.vay.q)+'</p>'+fb+'<div class="chat__o one__w dt__o">'+s.vay.o.map(function(a,i){ return '<button data-act="lg" data-j="v'+i+'"'+(LG.w.indexOf(i)>=0?' disabled':'')+'>'+esc(a[0])+'</button>'; }).join('')+'</div>';
    } else if(x.dg){
      var c=x.ch[x.e];
      if(c==null) h+=khung(u.v,'<b>Ngày '+u.d+'.</b> '+esc(u.t))+tien()+(u.q?'<p class="chat__q sl__q one__w">'+esc(u.q)+'</p>':'')+'<div class="chat__o one__w dt__o">'+u.o.map(function(a,i){ var thieu=a.tu&&x.v[a.tu]<a.n; return '<button data-act="lg" data-j="o'+i+'"'+(thieu?' disabled':'')+'>'+esc(a.c)+(thieu?' (không đủ tiền)':'')+'</button>'; }).join('')+'</div>';
      else { var o=u.o[c]; h+=khung(u.v,'<b>'+esc(o.c)+'.</b>',o.n)+tien()+'<div class="'+(o.ok?'chat__good':'gd__fb')+' one__w" id="lgk" role="status">'+(o.ok?'<p>'+esc(o.kq)+'</p>':esc(o.kq))+(x.no?'<p class="lg__h">'+esc(s.hetvi)+'</p>':'')+'</div>'+nut('+di',u.vay?'Xem một khoản vay nóng':'Sang ngày tiếp theo'); }
    } else if(!x.het) h+=khung('ngay',esc(x.no?s.can:(x.p.nha&&x.d<5?s.gui+' ':'')+s.troi))+tien()+giu('Giữ để ngày trôi');
    else {
      var m=lgMat(s,x), k=x.no?s.ket.no:m?s.ket.mat:s.ket.tot, dong=[['Gửi về nhà đầu tháng',x.p.nha],['Tiền ăn 30 ngày',Math.max(0,s.an*30-x.noan)]];
      x.ch.forEach(function(c,i){ var o=s.su[i].o[c]; if(o.n) dong.push([s.su[i].so,o.n,o.mat]); });
      h+=khung('het',esc(s.cuoi))+'<div class="lg__s one__w">'+dong.map(function(a){ return '<p'+(a[2]?' class="mat"':'')+'><span>'+esc(a[0])+'</span><b>'+lgY(a[1])+'</b></p>'; }).join('')+(x.no?'<p class="mat"><span>Còn thiếu, chưa có tiền trả</span><b>'+lgY(x.no)+'</b></p>':'')+'<p class="tong"><span>Còn lại cuối tháng</span><b>'+lgY(x.v.vi+x.v.an+x.v.danh)+' yên</b></p></div>'+
        '<div class="'+(x.no||m?'gd__fb':'chat__good')+' one__w">'+(x.no||m?'<b>'+esc(k[0])+'</b><br>'+esc(k[1].replace('{m}',lgY(m))):'<b>'+icon('check',18,3)+' '+esc(k[0])+'</b><p>'+esc(k[1])+'</p>')+'</div><button class="btn '+(x.no||m?'btn--gold':'btn--soft')+' btn--full one__w" data-act="lg" data-j="+lai">'+icon('redo',18)+' Thử lại tháng này</button>'+
        '<details class="chat__d one__w"><summary>Xem luật</summary>'+s.luat.map(function(t){ return '<p>'+esc(t)+'</p>'; }).join('')+srcLine(s.src)+'</details>'+
        '<details class="chat__d one__w"><summary>Mình có đang mê game quá không?</summary><p>'+esc(s.game)+'</p><ul>'+GAMECHK.map(function(t){ return '<li>'+esc(t)+'</li>'; }).join('')+'</ul></details>'+
        '<details class="chat__d one__w"><summary>Phần nào có thật?</summary><p><b>Có thật:</b> '+esc(s.that)+'</p><p><b>Dựng thêm để học:</b> '+esc(s.dung)+'</p><p><a href="'+esc(s.link)+'" target="_blank" rel="noopener">Đọc kết quả khảo sát (tiếng Nhật)</a></p></details>';
    }
    return h+'</div>';
  },
  wire:function(s,x){
    var bam=function(b,tick,ms,mot){
      if(!b) return;
      var len=function(e){ if(e.button) return; LG.giu=1; LG.n=0; if(!LG.t) LG.t=setInterval(tick,ms); var v=$('#lgv'); if(v) v.classList.add('on'); tick(); };
      b.addEventListener('pointerdown',function(e){ try{ b.setPointerCapture(e.pointerId); }catch(er){} len(e); });
      ['pointerup','pointercancel','lostpointercapture'].forEach(function(t){ b.addEventListener(t,function(){ lgTat(); save(); }); });
      b.addEventListener('contextmenu',function(e){ e.preventDefault(); });
      b.addEventListener('click',function(e){ if(e.detail===0) mot(len,e); });   /* bàn phím, trình đọc màn hình: bấm một lần là đủ */
    };
    $$('#lg .lg__b').forEach(function(b){ var k=b.getAttribute('data-lg'); bam(b,function(){ lgRot(k); },60,function(){ LG.n=0; for(var i=0;i<5;i++) lgRot(k); save(); }); });
    var g=$('#lgg'); if(g) bam(g,x.tt===1?lgLai:lgNgay,x.tt===1?260:190,function(len,e){ len(e); });
  },
  state:function(s,x){ return x.xong?{ok:true}:{ok:false,msg:!x.bd?'Chưa chia lương':x.tt===1?'Chưa xem khoản vay':x.tt===2?'Chưa trả lời câu hỏi':'Chưa hết tháng',q:'#lg'}; }
};
function lgTat(){ if(LG.t){ clearInterval(LG.t); LG.t=null; } LG.giu=0; var v=$('#lgv'); if(v) v.classList.remove('on'); }
function lgGhi(q,t){ var o=$(q); if(o) o.textContent=t; }
function lgRot(k){
  if(!$('#lgs_'+k)){ lgTat(); return; }
  var s=CUR.s, x=xs(CUR.id,CUR.i), con=lgCon(s,x), b=++LG.n>45?4000:LG.n>12?2000:1000, n=Math.min(b,Math.floor(con/1000)*1000);
  if(n<=0){ lgTat(); return; }
  if(LG.n%5===1) sfx('tap');
  x.p[k]+=n; lgVe(s,x,k); if(k==='an'&&LG.fb){ LG.fb=''; var f=$('#lg .gd__fb'); if(f) f.style.visibility='hidden'; }
}
function lgVe(s,x,k){ LG.cl=lgCon(s,x); lgGhi('#lgs_'+k,lgY(x.p[k])); lgGhi('#lgc',lgY(LG.cl)+' yên'); var b=$('#lgb_'+k); b.setAttribute('transform','translate(0 '+lgUp(x.p[k])+')'); b.setAttribute('opacity',x.p[k]?1:0); }
function lgTru(x,n,dau){ dau.forEach(function(k){ var a=Math.min(n,x.v[k]); x.v[k]-=a; n-=a; }); if(n){ x.no=(x.no||0)+n; } return n; }
function lgNgay(){
  var s=CUR.s, x=xs(CUR.id,CUR.i), u=s.su[x.e]; if(!$('#lgd')||x.dg||x.het){ lgTat(); return; }
  x.d++; x.noan=(x.noan||0)+lgTru(x,s.an,['an','vi','danh']);
  lgGhi('#lgd',x.d); lgGhi('#lgh','Ngày '+x.d); ['vi','an','danh'].forEach(function(k){ lgGhi('#lgv_'+k,lgY(x.v[k])); }); $('#lgp').style.width=Math.round(x.d/30*100)+'%';
  if(u&&x.d>=u.d){ lgTat(); x.dg=1; LG.moi=1; sfx('whoosh'); save(); drawStep(); slGo('#lg',$('#lg').getBoundingClientRect().top<0); }
  else if(x.d>=30){ lgTat(); x.het=1; LG.moi=1; if(!x.xong){ x.xong=1; addXP('lg.'+CUR.id,10,true); } sfx(x.no||lgMat(s,x)?'whoosh':'ok'); save(); drawStep(); slGo('#lg',$('#lg').getBoundingClientRect().top<0); }
  else sfx('tap');
}
function lgLai(){
  var r=$('#lgl'), x=xs(CUR.id,CUR.i); if(!r||x.tt!==1){ lgTat(); return; }
  var k=++LG.th; r.setAttribute('y',146-k*8); r.setAttribute('height',k*8); $('#lgt').setAttribute('y',138-k*8); lgGhi('#lgt',k*3+' man'); lgGhi('#lgm','Tháng '+k); sfx(k===4?'whoosh':'tap');
  if(k>=12){ lgTat(); x.tt=2; save(); drawStep(); slGo('.chat__q'); }
}
function lgDo(j){
  var s=CUR.s, x=xs(CUR.id,CUR.i), c=j.charAt(0), v=j.slice(1), len=1;
  lgTat(); LG.fb=''; LG.moi=1;
  if(c==='-'){ x.p[v]=Math.max(0,x.p[v]-5000); sfx('tap'); save(); lgVe(s,x,v); LG.moi=0; return; }
  if(j==='+bd'){ if(x.p.an<5000){ LG.fb=s.thieuan; LG.moi=0; sfx('no'); save(); drawStep(); slGo('.gd__fb'); return; } x.v={vi:lgCon(s,x),an:x.p.an-s.an,danh:x.p.danh}; x.bd=1; x.d=1; x.noan=0; sfx('open'); }
  else if(j==='+lai'){ lgMoi(x); LG.w=[]; LG.th=0; }
  else if(j==='+di'){ var u=s.su[x.e]; if(u.vay&&x.tt!==3){ x.tt=1; LG.th=0; LG.w=[]; } else { x.e++; x.dg=0; } }
  else if(c==='o'){ var o=s.su[x.e].o[v]; x.ch[x.e]=+v; if(o.n) lgTru(x,o.n,o.tu?[o.tu,'vi','an']:['vi','danh','an']); sfx(o.ok?'ok':'no'); }
  else if(c==='v'){ var a=s.vay.o[v]; if(a[1]){ x.tt=3; x.e++; x.dg=0; sfx('ok'); } else { if(LG.w.indexOf(+v)<0) LG.w.push(+v); LG.fb=a[2]; LG.moi=0; sfx('no'); len=0; } }
  save(); drawStep(); if(len) slGo('#lg',$('#lg').getBoundingClientRect().top<0); else slGo('.gd__fb');
}
