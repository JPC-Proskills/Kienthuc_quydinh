/* Ca trực của Senpai: bước `senpai` (Trạm 08). Năm bạn Kohai ở năm phòng cùng nhắn tin; học viên chọn trả lời ai trước,
   rồi ghép từng tin nhắn từ ba mảnh: mở lời, việc làm ngay, gọi ai. Phòng nào xong thì sáng đèn.
   s.em = [{k mã, n tên, tr trạm, xem, tin [lời nhắn], mo/lam [[câu, đúng?, Kohai đáp]], ai {ok:[mã], no:{mã: Kohai đáp}}, xong, nho, luat, src}], s.goi = {mã: [câu ghép, tên trên nút]}, s.gap mã bạn cần trả lời trước.
   x.x {mã:1} đã giúp xong, x.g đã chọn đúng người gấp, x.xong */
var SP={id:'',k:'',c:{},o:'',sai:{},moi:0,fb:'',gui:0}, SPM=[['mo','Mở lời'],['lam','Việc làm ngay'],['ai','Gọi ai']];
var SPV=(function(){
  var K=CMX.kit, L=K.L, P=K.P, G=K.G, W=K.W, C=K.chu;
  var H=function(d,h){ return '<g class="hs-h" style="--d:'+d+'s">'+h+'</g>'; };
  var N={
    khoa:{sk:'#DDA377',cl:'#3E6E9E',col:L('M32.500 62.500q7.500 7 15 0',3,'#fff'),hair:P('M21.500 37q-1-5 1-9h35q2 4 1 9l-3-5h-31z','#241C1A')+P('M21 30Q18 12 40 11q22 1 19 19-19-4-38 0z','#E0A534')+P('M20 29q20-6 40 0 7 2 9 6-14-4-29-4T18 34z','#BF8622')},
    trang:{sk:'#F6CFAE',cl:'#D9776A',col:P('M31 62q9 9 18 0l3 2q-12 12-24 0z','#fff'),hair:P('M21 46Q14 13 40 12q26 1 19 34-3 2-4-2 2-10-3-17-12 3-24 0-5 7-3 17-1 4-4 2z','#3A2723')},
    phuc:{sk:'#E8B88D',cl:'#4FA08A',col:P('M30 62q10 8 20 0l3 3q-13 11-26 0z','#2F7A66'),hair:P('M21 39Q15 16 27 14l3-4 5 3 6-4 4 4 7-1 1 5q8 6 5 22-1-9-5-12l-5 2-5-3-5 3-5-3-5 3q-6 4-7 10z','#1F1B1C')},
    vy:{sk:'#F3C8A4',cl:'#8A6CB5',col:P('M31 62q9 9 18 0l3 2q-12 12-24 0z','#F2E8FA'),back:P('M22 28q-10 20-5 42 6 3 9-2zM58 28q10 20 5 42-6 3-9-2z','#5E3A2E'),hair:P('M21.500 40Q16 13 40 12.500 64 13 58.500 40q-1-11-8-16-5 5-12 5-9 1-12 2-4 3-5 9z','#6B4435')+'<circle cx="25" cy="26" r="4" fill="#F29BB2"/>'},
    long:{sk:'#E2AE82',cl:'#5B6472',col:L('M33 63q7 6 14 0',3,'#39414D'),hair:P('M22 38Q16 13 41 12q22 2 17 26-1-9-5-13-12 2-25-1-5 5-6 14z','#2B2422'),x:'<g fill="rgba(255,255,255,.2)" stroke="#39414D" stroke-width="1.700"><circle cx="32.500" cy="40.500" r="6.500"/><circle cx="47.500" cy="40.500" r="6.500"/><path d="M39 40h2" fill="none"/></g>'}
  };
  var em=function(k,m){ var a=N[k], o={}; for(var i in a) o[i]=a[i]; if(m==='lo'){ o.mouth=K.ko; o.brow=K.lo; } if(m==='vui'){ o.mouth=K.mo; if(k!=='long') o.eye='cuoi'; o.blush=1; } return W(o); };
  var dt='<path d="M3 0h20q3 0 3 3v36q0 3-3 3H3q-3 0-3-3V3q0-3 3-3z" fill="#26303C"/><path d="M2 5h22v30H2z" fill="#DCEBF5"/>';
  var phong=function(toi){ return '<rect width="320" height="140" fill="'+(toi?'#D9E1EE':'#F4EBDD')+'"/>'+P('M0 112h320v28H0z',toi?'#B5AFAC':'#DDC7A4')+P('M20 16h76v56H20z','#fff')+P('M25 21h66v46H25z','#3F5A86')+'<circle cx="76" cy="34" r="6" fill="#FFF0C4"/>'+L('M58 21v46',2.500,'#fff'); };
  var tau=function(){ return '<rect width="320" height="140" fill="#E6EDF1"/>'+P('M14 20h84v46H14zM118 20h84v46h-84zM222 20h84v46h-84z','#9CC3DA')+P('M14 50q20-10 42 0t42-4v20H14zM118 50q20-10 42 0t42-4v20h-84zM222 50q20-10 42 0t42-4v20h-84z','#8DBB8F')+P('M0 92h320v48H0z','#4F7FA8')+P('M0 92h320v7H0z','#6E9BC0')+L('M0 8h320',3,'#8B98A4')+[60,160,260].map(function(x){ return L('M'+x+' 8v10',2.500,'#8B98A4')+'<circle cx="'+x+'" cy="23" r="5" fill="none" stroke="#fff" stroke-width="3"/>'; }).join(''); };
  var loa=P('M0 0h30v44H0z','#39414D')+'<circle cx="15" cy="14" r="6" fill="#8B98A4"/><circle cx="15" cy="31" r="9" fill="#8B98A4"/><circle cx="15" cy="31" r="4" fill="#39414D"/>';
  var nhac=function(x,y,d){ return '<g class="sp-n" style="--d:'+d+'s">'+P('M'+x+' '+y+'v-14l9-3v13','none',' stroke="#B23A28" stroke-width="2"')+'<circle cx="'+(x-2)+'" cy="'+y+'" r="3" fill="#B23A28"/><circle cx="'+(x+7)+'" cy="'+(y-4)+'" r="3" fill="#B23A28"/></g>'; };
  var hc=P('M0 0h26q2 0 2 2v34q0 2-2 2H0z','#1F4E3D')+'<circle cx="14" cy="15" r="6" fill="none" stroke="#E6C66A" stroke-width="2"/>'+L('M7 28h14',2,'#E6C66A');
  var S={
    khoa:[function(){ return '<rect width="320" height="140" fill="#3B4C6E"/>'+P('M0 108h320v32H0z','#8C939E')+P('M0 108h320v5H0z','#F2C94C')+P('M196 20h104v88H196z','#55698F')+P('M204 44h40v64h-40z','#F7DFA6')+P('M252 44h40v40h-40z','#F7DFA6')+P('M206 24h84v14h-84z','#1F67AE')+C(248,35,11,'駅','#fff')+'<circle cx="150" cy="32" r="16" fill="#fff" stroke="#26303C" stroke-width="2.500"/>'+L('M150 32V22M150 32l7 5',2.500,'#26303C')+G(34,22,1,em('khoa','lo'))+G(98,82,.9,dt)+H(.4,K.ken(176,54,124,'10 phút nữa tới nhé','#B23A28',104)); },
      function(){ return '<rect width="320" height="140" fill="#3B4C6E"/>'+P('M0 112h320v28H0z','#8C939E')+P('M128 34h152v78H128z','#F3EFE2')+P('M120 26h168v12H120z','#3E5D86')+P('M140 50h56v62h-56z','#FFE7A8')+P('M212 52h54v36h-54z','#FFE7A8')+C(204,35.500,9,'KOBAN','#fff')+'<circle cx="204" cy="18" r="6" fill="#E8604F"/>'+G(28,22,1,em('khoa','vui'))+G(212,24,.96,K.ca())+H(.4,K.ken(66,4,104,'Em rời ga rồi!','#14855B',18)); }],
    trang:[function(){ return phong(1)+P('M150 92h150v8H150z','#B98A55')+P('M160 100h7v34h-7zM284 100h7v34h-7z','#A67A49')+G(206,66,1,P('M0 8h46v20H0z','#C4824F')+P('M0 8q23-14 46 0z','#A9683F')+L('M6 22h34',1.500,'#E5B084')+C(23,-4,16,'?','#B23A28'))+G(104,22,1,em('trang','lo')); },
      function(){ return phong()+G(36,22,1,em('trang','vui'))+G(206,20,1,K.hd(1))+H(.3,'<g transform="translate(128 54) rotate(-4)">'+P('M0 0h62v56H0z','#fff',' stroke="#CBD9E5" stroke-width="1.500"')+C(31,16,8,'Giấy xác nhận','#1D3F66')+C(31,26,8,'mất đồ','#1D3F66')+L('M10 34h42M10 41h28',2,'#B8C6D2')+'<circle cx="48" cy="45" r="6" fill="none" stroke="#C8372D" stroke-width="2"/></g>'); }],
    phuc:[function(){ return phong(1)+G(226,20,.98,W({sk:'#EFC39B',cl:'#E8825A',eye:'cuoi',mouth:K.mo,hair:P('M21 40Q14 12 40 12t19 28q-1-10-6-15-12 3-27-1-4 6-5 16z','#3A2A26')+P('M19 42Q16 8 40 7q24 1 21 35','none',' stroke="#39414D" stroke-width="4"')+'<ellipse cx="20" cy="43" rx="4" ry="6" fill="#39414D"/><ellipse cx="60" cy="43" rx="4" ry="6" fill="#39414D"/>'}))+G(190,74,1,loa)+nhac(176,62,0)+nhac(196,50,.5)+nhac(160,44,1)+G(64,22,1,em('phuc','lo'))+H(.4,C(118,30,17,'1 giờ sáng','#B23A28')); },
      function(){ return phong()+G(40,22,1,em('phuc','vui'))+G(216,22,.98,W({sk:'#EFC39B',cl:'#E8825A',eye:'cuoi',mouth:K.mo,hair:P('M21 40Q14 12 40 12t19 28q-1-10-6-15-12 3-27-1-4 6-5 16z','#3A2A26')}))+H(.3,P('M113 18h98v58h-98z','#FFF4D6',' stroke="#DDC48C" stroke-width="1.500"')+C(162,33,9.500,'Quy tắc phòng','#7A5630')+C(162,49,8,'Sau 22 giờ: yên lặng','#1D3F66')+C(162,63,8,'Dọn phòng: thay nhau','#1D3F66')); }],
    vy:[function(){ return tau()+G(232,22,1,W({sk:'#F1CFAE',cl:'#6F8C78',eye:'hep',hair:P('M21 46Q14 13 40 12q26 1 19 34-3 2-4-2 2-10-3-17-12 3-24 0-5 7-3 17-1 4-4 2z','#D98AA8')}))+G(104,22,1,W({sk:'#E3AF83',cl:'#E0A534',mouth:K.mo,hair:P('M21 38Q16 14 39 12q24 0 20 26-2-9-6-12-8 3-14-2-8 6-14 4-3 4-4 10z','#1F1A1A')}))+G(178,74,1,'<g transform="rotate(8)">'+dt+'<circle class="sp-q" cx="13" cy="12" r="4" fill="#E8604F"/></g>')+G(20,22,1,em('vy','lo')); },
      function(){ return tau()+G(40,22,1,em('vy','vui'))+G(196,22,1,W({sk:'#E3AF83',cl:'#E0A534',brow:K.lo,mouth:L('M36 51q4 2 8 0',2),hair:P('M21 38Q16 14 39 12q24 0 20 26-2-9-6-12-8 3-14-2-8 6-14 4-3 4-4 10z','#1F1A1A')}))+G(136,58,1.300,dt+P('M8 14h10l-1 13H9zM7 11h12v2H7zM11 9h4v2h-4z','#B23A28'))+H(.4,K.ken(186,4,112,'Tớ xóa rồi nhé','#14855B',44)); }],
    long:[function(){ return phong(1)+G(54,22,1,em('long','lo'))+G(118,84,1,hc)+G(190,26,1,'<path d="M4 0h104q8 0 8 8v60q0 8-8 8H24l-14 14V76H8q-8 0-8-8V8q0-8 8-8z" fill="#fff" stroke="#B23A28" stroke-width="2"/>'+C(58,24,11,'Nợ 5 man','#B23A28')+C(58,42,10.500,'Đưa hộ chiếu thì','#45566C')+C(58,57,10.500,'cho khất 1 tháng','#45566C')); },
      function(){ return phong()+G(40,22,1,em('long','vui'))+G(104,86,1,hc)+G(212,20,1,K.hd())+H(.4,K.ken(126,8,138,'Mình cùng gỡ dần nhé','#14855B',98)); }]
  };
  /* ký túc xá ban đêm: phòng chưa xong thì tối, xong thì sáng đèn */
  var O={khoa:[36,32],trang:[126,32],phuc:[216,32],vy:[36,98],long:[216,98]};
  var ktx=function(s,x,moi){
    var h='<rect width="320" height="190" fill="#26365A"/><circle cx="292" cy="20" r="9" fill="#FFF0C4"/>'+[[14,14],[70,9],[130,14],[204,8],[250,15],[306,48],[10,60]].map(function(a){ return '<circle cx="'+a[0]+'" cy="'+a[1]+'" r="1.300" fill="#fff"/>'; }).join('')+P('M0 168h320v22H0z','#41603F')+P('M18 24h284v150H18z','#C9B79C')+P('M12 18h296v9H12z','#8F7355')+P('M18 90h284v5H18z','#AD9878')+P('M130 108h56v66h-56z','#7A5A3E')+P('M135 113h22v61h-22zM159 113h22v61h-22z',x.xong?'#FFE7A8':'#4B5A78')+C(158,105,8,'Ký túc xá','#5B4630');
    s.em.forEach(function(e){ var p=O[e.k], d=x.x[e.k]; h+=G(p[0],p[1],1,'<g'+(moi===e.k?' class="sp-s"':'')+'>'+P('M0 0h68v52H0z','#fff')+P('M3 3h62v46H3z',d?'#FFE3A0':'#3A4A6B')+'<svg x="3" y="3" width="62" height="46" viewBox="0 0 62 46">'+(e.ngoai&&!d?P('M6 34h24v4H6zM8 38h3v8H8zM25 38h3v8h-3z','#6B7A98'):G(4,-1,.68,em(e.k,d?'vui':'lo')))+(d?'':'<rect width="62" height="46" fill="#26365A" opacity=".38"/>')+'</svg>'+'</g>'+(d?'':'<g class="sp-c">'+P('M44-9h22q6 0 6 6v9q0 6-6 6H56l-6 6V12h-6q-6 0-6-6v-9q0-6 6-6z','#E8604F')+C(55,6.500,12,'1','#fff')+'</g>')); });
    return h;
  };
  return {ktx:function(s,x,moi){ return '<svg viewBox="0 0 320 190" aria-hidden="true">'+ktx(s,x,moi)+'</svg>'; },
    canh:function(k,sau){ return '<svg viewBox="0 0 320 140" aria-hidden="true">'+S[k][sau?1:0]()+'</svg>'; },
    mat:function(k,m){ return '<svg viewBox="4 6 72 72" aria-hidden="true"><rect x="4" y="6" width="72" height="72" fill="'+(m==='vui'?'#FFE9B8':'#D6E2EE')+'"/>'+em(k,m)+'</svg>'; }, O:O};
})();
STEP.senpai={
  view:function(s,x){
    if(SP.id!==CUR.id+CUR.i) SP={id:CUR.id+CUR.i,k:'',c:{},o:'',sai:{},moi:0,fb:'',gui:0};
    x.x=x.x||{};
    var n=s.em.filter(function(e){ return x.x[e.k]; }).length, moi=SP.moi; SP.moi=0;
    var h='<div id="sp"><div class="one__n"><b>'+n+'/5</b><span><i style="width:'+n*20+'%"></i></span></div>';
    var e=s.em.filter(function(a){ return a.k===SP.k; })[0];
    if(!e){
      var gan=typeof moi==='string'?moi:'';
      h+='<div class="one__c hs__c'+(moi===1?' moi':'')+'"><div class="xl__v">'+SPV.ktx(s,x,gan)+'</div><p>'+(x.xong?esc(s.cuoi):n?esc(s.tiep):'<b>'+esc(s.ten)+'.</b> '+esc(s.mo))+'</p></div>';
      if(x.xong) h+='<div class="sp__t one__w"><i>'+SPV.mat('trang','vui')+'</i><p><small>'+esc(s.sau[0])+'</small>'+esc(s.sau[1])+'</p></div><div class="chat__good one__w"><b>'+icon('check',18,3)+' '+esc(s.ket[0])+'</b><p>'+esc(s.ket[1])+'</p></div>';
      else if(!x.g) h+='<p class="chat__q sl__q one__w">'+esc(s.hoi)+'</p>';
      if(SP.fb) h+='<div class="gd__fb one__w" role="status">'+esc(SP.fb)+'</div>';
      h+='<div class="sp__l one__w">'+s.em.map(function(a){ var d=x.x[a.k]; return '<button data-act="sp" data-j="k'+a.k+'"'+(d?' class="ok"':'')+'><i>'+SPV.mat(a.k,d?'vui':'lo')+'</i><span><b>'+esc(a.n)+'</b><small>'+esc(d?a.da:a.xem)+'</small></span>'+(d?'<em>'+icon('check',15,3)+'</em>':'<em class="m">1</em>')+'</button>'; }).join('')+'</div>';
      if(x.xong) h+='<details class="chat__d one__w"><summary>Xem luật</summary>'+s.em.map(function(a){ return '<p><b>'+esc(a.n)+':</b> '+esc(a.luat)+'</p>'; }).join('')+srcLine(s.src)+'</details><details class="chat__d one__w"><summary>Phần nào có thật?</summary><p>'+esc(s.dung)+'</p></details>';
      return h+'</div>';
    }
    var xong=x.x[e.k], bb=function(t,c){ return '<p class="sp__b'+(c||'')+'">'+t+'</p>'; };
    h+='<div class="one__c hs__c'+(moi?' moi':'')+'"><div class="xl__v">'+SPV.canh(e.k,xong)+'</div></div><div class="sp__k one__w"><div class="sp__h"><i>'+SPV.mat(e.k,xong?'vui':'lo')+'</i><b>'+esc(e.n)+'</b><small>'+esc(xong&&e.ngoai?'Đã về ký túc xá':e.o)+'</small></div>'+e.tin.map(function(t){ return bb(esc(t)); }).join('');
    if(xong) return h+bb(esc(spCau(s,e,SP.c)),' me')+bb(esc(e.xong),SP.gui?' tra':'')+'</div><div class="chat__good one__w"><b>'+icon('check',18,3)+' '+esc(e.nho[0])+'</b><p>'+esc(e.nho[1])+'</p></div><button class="btn btn--gold btn--full one__w" data-act="sp" data-j="+ve">Về ký túc xá</button></div>';
    var du=SPM.every(function(m){ return SP.c[m[0]]!=null; }), saiK=SPM.filter(function(m){ return SP.sai[m[0]]; });
    if(SP.gui) h+=bb(esc(SP.gui),' me')+saiK.map(function(m,i){ return bb(esc(spDap(e,m[0],SP.sai[m[0]-0]||SP.sai[m[0]])),' tra'); }).join('');
    h+='</div><div class="sp__s one__w" id="spg"><small>'+(SP.gui?'Nhắn lại cho '+esc(e.n)+' nhé. Bạn đổi phần có viền đỏ.':'Tin nhắn của bạn, '+Math.min(3,SPM.filter(function(m){ return SP.c[m[0]]!=null; }).length+1)+'/3')+'</small>'+SPM.map(function(m){ var v=SP.c[m[0]]; if(v==null&&SP.o!==m[0]) return ''; var t=v==null?m[1]+'…':spManh(s,e,m[0],v); return '<button data-act="sp" data-j="o'+m[0]+'" class="'+(v==null?'trong':'')+(SP.sai[m[0]]?' sai':'')+(SP.o===m[0]?' mo':'')+'"'+(SP.gui&&!SP.sai[m[0]]&&v!=null?' disabled':'')+'>'+esc(t)+'</button>'; }).join('')+'</div>';
    if(SP.o){
      h+='<div class="chat__o one__w dt__o'+(SP.o==='ai'?' sp__g':'')+'" id="spo">'+(SP.o==='ai'?Object.keys(s.goi).map(function(k){ return [k,s.goi[k][1]]; }):e[SP.o].map(function(a,i){ return [i,a[0]]; })).map(function(a){ return '<button data-act="sp" data-j="c'+a[0]+'"'+(SP.sai[SP.o]&&(SP.cu[SP.o]||[]).indexOf(String(a[0]))>=0?' disabled':'')+'>'+esc(a[1])+'</button>'; }).join('')+'</div>';
    } else if(du&&!saiK.length) h+='<button class="btn btn--gold btn--full one__w" data-act="sp" data-j="+gui">Gửi cho '+esc(e.n)+'</button>';
    return h+'<button class="sp__v one__w" data-act="sp" data-j="+ve">Quay lại ký túc xá</button></div>';
  },
  state:function(s,x){ var n=s.em.filter(function(e){ return (x.x||{})[e.k]; }).length; return x.xong?{ok:true}:{ok:false,msg:'Còn '+(5-n)+' bạn đang chờ trả lời',q:'#sp'}; }
};
function spManh(s,e,m,v){ return m==='ai'?s.goi[v][0]:e[m][v][0]; }
function spCau(s,e,c){ return SPM.map(function(m){ var v=c[m[0]]; if(v==null) v=m[0]==='ai'?e.ai.ok[0]:e[m[0]].map(function(a){ return a[1]; }).indexOf(1); return spManh(s,e,m[0],v); }).join(' '); }
function spDap(e,m,v){ return m==='ai'?e.ai.no[v]:e[m][v][2]; }
function spDung(e,m,v){ return m==='ai'?e.ai.ok.indexOf(v)>=0:!!e[m][v][1]; }
function spDo(j){
  var s=CUR.s, x=xs(CUR.id,CUR.i), c=j.charAt(0), v=j.slice(1), go='';
  var e=s.em.filter(function(a){ return a.k===SP.k; })[0];
  if(c==='k'){
    SP.fb='';
    if(!x.g&&v!==s.gap){ SP.fb=s.cho; SP.sl=1; sfx('no'); save(); drawStep(); slGo('.gd__fb'); return; }
    if(!x.g){ x.g=1; if(!SP.sl) addXP('sp.'+CUR.id+'.gap',5,true); }
    SP.k=v; SP.c={}; SP.cu={}; SP.sai={}; SP.gui=0; SP.hong=0; SP.o=x.x[v]?'':'mo'; SP.moi=1; sfx('open'); go='#sp';
  }
  else if(j==='+ve'){ var k=SP.k; SP.k=''; SP.moi=x.x[k]&&SP.gui?k:1; SP.gui=0; if(s.em.every(function(a){ return x.x[a.k]; })&&!x.xong){ x.xong=1; sfx('ok'); } else sfx('whoosh'); go='#sp'; }
  else if(c==='o'){ SP.o=v; sfx('tap'); go='#spo'; }
  else if(c==='c'){
    SP.c[SP.o]=SP.o==='ai'?v:+v; SP.sai[SP.o]=0; sfx('tap');
    var con=SPM.filter(function(m){ return SP.c[m[0]]==null||SP.sai[m[0]]; })[0]; SP.o=con?con[0]:''; go=con?'#spo':'[data-j="+gui"]';
  }
  else if(j==='+gui'){
    var het=1; SP.gui=spCau(s,e,SP.c);
    SPM.forEach(function(m){ var a=SP.c[m[0]]; if(!spDung(e,m[0],a)){ het=0; SP.hong=1; SP.sai[m[0]]=String(a); (SP.cu[m[0]]=SP.cu[m[0]]||[]).push(String(a)); } });
    if(het){ x.x[e.k]=1; SP.moi=1; if(!SP.hong) addXP('sp.'+CUR.id+'.'+e.k,5,true); sfx('ok'); go='#sp'; }
    else { SP.o=SPM.filter(function(m){ return SP.sai[m[0]]; })[0][0]; sfx('no'); go='.sp__b.me'; }
  }
  save(); drawStep(); if(go) slGo(go,go==='#sp'&&$('#sp').getBoundingClientRect().top<0);
}
