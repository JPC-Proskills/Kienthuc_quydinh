/* Hồ sơ vụ việc có thật: bước `hoso`. s.mon = [{k, ten, t lời khi mở, moc tên ngắn trên dòng thời gian, hl lời nhắc khi xếp sai, d lời khi đặt dấu dừng}] theo đúng thứ tự thời gian;
   s.ban thứ tự bày trên bàn, s.chot mã lúc dừng cuối cùng. Ba phần: mở hồ sơ, xếp lại chuyện, đặt dấu dừng.
   x.mo {mã:1}, x.xep [mã], x.thu {mã:1}, x.xong. Món đang xem giữ ở HS, không lưu. */
var HS={id:'',at:null,moi:0,sai:''};
var HSV=(function(){
  var K=CMX.kit, L=K.L, P=K.P, G=K.G, C=K.chu;
  var H=function(d,h,c){ return '<g class="'+(c||'hs-h')+'" style="--d:'+d+'s">'+h+'</g>'; }, tx=function(x,y,n,t,c,b){ return '<text x="'+x+'" y="'+y+'" font-size="'+n+'" font-weight="'+(b||600)+'" fill="'+c+'" font-family="sans-serif">'+t+'</text>'; };
  var nen=function(a,b,y){ return '<rect width="320" height="150" fill="'+a+'"/>'+P('M0 '+y+'h320v60H0z',b); };
  var co=function(m){ return K.W({sk:'#F5CFAB',cl:'#8A7BB0',col:P('M31 62q9 9 18 0l3 2q-12 12-24 0z','#fff'),back:P('M20 74Q12 40 22 22q18-18 36 0 10 18 2 52-9 1-10-14H30Q29 75 20 74z','#3A2A26'),eye:m==='vui'?'cuoi':0,mouth:m==='lo'?K.ko:m==='vui'?K.mo:0,brow:m==='lo'?K.lo:0,hair:P('M22 41Q16 14 40 13.500 64 14 58 41q-1-9-5-14-9-1-15-6-5 6-12 7-3 5-4 13z','#4A342C')}); };
  var ong=function(m){ return K.W({sk:'#EBC19A',cl:'#7C8C78',col:P('M29 62.500l11 9 11-9-4-3-7 6-7-6z','#EEF3F6'),eye:m==='vui'?'cuoi':0,mouth:m==='lo'?K.ko:m==='vui'?K.mo:0,brow:m==='lo'?K.lo:0,hair:P('M22 36Q20 24 27 21q-1 6-2 8zM58 36q2-12-5-15 1 6 2 8z','#D5D9DC'),x:L('M33 30q7-2 14 0',1.200,'rgba(130,70,40,.4)')}); };
  var toa=K.W({sk:'#EBBE94',cl:'#2B2F38',mouth:L('M36 51h8',2),col:P('M31 62l9 12 9-12-3-2-6 5-6-5z','#F3F5F7'),hair:P('M22 36Q17 14 41 12.500 62 13 58 36q-1.500-8-4-11-14-5-21-2-8 3-11 13z','#5B5A5C'),x:'<g fill="none" stroke="#3B4A5C" stroke-width="1.700"><circle cx="32.500" cy="40.500" r="6"/><circle cx="47.500" cy="40.500" r="6"/><path d="M38.500 40h3"/></g>'});
  var tien=function(x,y){ return '<g transform="translate('+x+' '+y+')">'+P('M0 0h26v11H0z','#E4EBD8',' stroke="#9FAE86" stroke-width="1"')+P('M10 0h6v11h-6z','#fff')+'</g>'; };
  var tui=function(x,y,s){ return G(x,y,s,P('M0 8h34v36H0z','#C99A63')+P('M26 8h8v36h-8z','#B4854F')+L('M9 9q0-10 8-10t8 10',2.600,'#8E6636')); };
  var phong=function(){ return nen('#E9EEF2','#CBD3DA',108)+P('M206 12h86v98h-86z','#F3E3CC')+P('M222 28h54v82h-54z','#B98A5E')+'<circle cx="267" cy="72" r="3" fill="#F4D78A"/>'+P('M16 22h72v50H16z','#CFE0EC')+L('M52 22v50M16 46h72',3,'#fff'); };
  var may=function(h){ return '<g transform="translate(104 6)">'+P('M10 0h92q9 0 9 9v140H1V9q0-9 9-9z','#2E3A48')+P('M7 10h98v136H7z','#EAF2F8')+P('M7 10h98v20H7z','#fff')+'<circle cx="19" cy="20" r="6.500" fill="#C58FB0"/>'+tx(30,24,10,'Chị Ly','#33485E',700)+h+'</g>'; };
  var hop=function(x,y,w,a,c,m){ return P('M'+(x+7)+' '+y+'h'+(w-14)+'q7 0 7 7v'+(a.length*13-4)+'q0 7-7 7h-'+(w-14)+'q-7 0-7-7v-'+(a.length*13-4)+'q0-7 7-7z',c||'#fff')+a.map(function(t,i){ return tx(x+8,y+14.500+i*13,10,t,m||'#33485E',500); }).join(''); };
  var V={
    bo:function(d){ return nen('#E7ECEA','#C3CBC9',112)+P('M0 20h320v5H0z','#A9B8C0')+P('M20 40h104v34H20z','#9FB2BF')+P('M28 47h58v20H28z','#DDEBF2')+P('M14 80h122v9H14z','#7F919E')+L('M26 89v28M124 89v28',5,'#7F919E')+'<circle cx="106" cy="57" r="6" fill="#E5703A"/>'+
      (d?G(188,34,.98,co('vui')+L('M67 90q10-14 3-32',11,'#8A7BB0')+'<circle cx="70" cy="56" r="6" fill="#F5CFAB"/>'+'<g transform="translate(69 45) rotate(8)">'+P('M-5-11H5q3 0 3 3V9q0 3-3 3H-5q-3 0-3-3V-8q0-3 3-3z','#2E3A48')+'</g>')+H(.3,K.ken(98,8,158,'Em muốn đổi chỗ làm ạ','#1F67AE',118))
        :P('M176 26h60v86h-60z','#B7C6CF')+P('M181 31h50v76h-50z','#8EA2AE')+'<g class="hs-l">'+L('M206 36v6',2.500,'#56697C')+L('M192 50l14-9 14 9',2.500,'#56697C')+P('M190 50l10-4h12l10 4 6 14-8 4-2-5v30h-24V63l-2 5-8-4z','#5B8FBE')+P('M198 46h16l-8 8z','#E9F1F7')+'</g>'+H(.5,'<g transform="rotate(-5 276 62)">'+P('M250 42h54v42h-54z','#FFFDF2',' stroke="#DCCFAE"')+C(277,59,9,'VẮNG MẶT','#B23A28')+L('M257 68h40M257 75h26',2,'#AEB9C3')+'</g>')); },
    tin:function(d){ return nen('#DDE3EE','#B9C2D2',126)+may(d?hop(10,36,86,['Việc nhẹ, 3 man'])+H(.3,hop(20,62,82,['Em không nhận','việc này ạ.'],'#1F67AE','#fff'))+H(1,P('M14 104h84v16H14z','#F6DCD5')+C(56,115.500,9.500,'Đã chặn Chị Ly','#B23A28')):
        H(.2,hop(10,36,86,['Em rảnh không?']))+H(.9,hop(10,60,92,['Đi lấy đồ giúp chị','nhé. Dễ lắm.']))+H(1.700,hop(10,97,92,['Một lần 3 man,','trả luôn tiền mặt.'],'#FFF0C4')))+G(18,46,.9,co(d?'vui':0)); },
    dan:function(d){ var g=function(h){ return '<g transform="rotate(-3 160 76)">'+h+'</g>'; }, dg=['Mặc áo vest','Không nói tên thật','Lấy xong xóa tin nhắn'];
      return nen('#F0E4D2','#D3B78E',20)+P('M22 96q0-10 10-10h34q10 0 10 10v44H22z','#33485E')+P('M28 92h42v40H28z','#8FBCE0')+(d?'<g class="hs-x">'+g(P('M96 18h66l-8 30 9 28-10 30 6 30H96z','#FFF9DF',' stroke="#DCCFAE"')+tx(106,54,12,'Mặc áo','#33485E')+tx(106,80,12,'Không nói','#33485E')+tx(106,106,12,'Lấy xong','#33485E'))+'</g><g class="hs-y">'+g(P('M176 18h58v118h-65l-6-30 10-30-9-28z','#FFF9DF',' stroke="#DCCFAE"'))+'</g>'+G(246,52,.8,ong('vui'))
        :g(P('M90 12h164v126H90z','#FFF9DF',' stroke="#DCCFAE"')+P('M150 5h40v13h-40z','#F2C7A6')+tx(110,40,12,'DẶN EM NHÉ','#B23A28',700)+dg.map(function(t,i){ return H(.4+i*.6,'<circle cx="114" cy="'+(58+i*25)+'" r="3.500" fill="#B23A28"/>'+tx(124,62+i*25,11.500,t,'#33485E')+L('M110 '+(70+i*25)+'h122',1,'#E8DDBC')); }).join(''))); },
    tui:function(d){ return phong()+(d?G(202,36,.84,ong('lo'))+G(112,34,.9,K.ca())+G(20,36,.88,co('lo'))+tui(196,98,.9)+H(.3,K.ken(70,6,128,'Alo, 110 phải không?','#1F67AE',18))
        :G(208,36,.86,ong(0))+G(64,34,.9,co('lo'))+L('M128 106q14 2 24-10',9,'#8A7BB0')+'<g class="hs-t">'+H(.5,tien(150,64)+tien(158,52)+tien(146,40))+tui(144,78,1.050)+'</g>'+H(1.200,P('M100 8h98q7 0 7 7v12q0 7-7 7h-98q-7 0-7-7V15q0-7 7-7z','#B23A28')+C(149,26,13.500,'600 man','#fff'))); },
    toa:function(){ return nen('#E9DFD0','#B99A72',120)+P('M0 0h320v18H0z','#D9C9B0')+L('M40 18v70M280 18v70M100 18v50M220 18v50',5,'#DCCDB6')+G(124,0,.9,toa)+P('M66 64h188v26H66z','#9A7146')+P('M60 58h200v9H60z','#B58857')+P('M138 88h44v6h-44z','#7F5B36')+'<g class="hs-b">'+G(134,68,.66,K.P('M11 84q1-19 18-21.500 11 5 22 0Q68 65 69 84l1 40H10z','#8A7BB0')+P('M33 52h14v12h-14z','#E7BE98')+P('M18 74Q10 38 22 22q18-16 36 0 12 16 4 52-22 8-44 0z','#3A2A26')+L('M34 24q-7 18-5 46M46 24q7 18 5 46',1.600,'#5A453C'))+'</g>'+P('M118 126h84v8h-84z','#B58857')+L('M126 134v16M194 134v16',5,'#9A7146'); }
  };
  var can=function(){ var c=''; for(var i=0;i<20;i++) c+=H(.3+i*.06,'<g transform="translate('+(184+(i%4)*27)+' '+(108-Math.floor(i/4)*13)+')">'+P('M0 0h26v11H0z','#E4EBD8',' stroke="#9FAE86" stroke-width="1"')+P('M10 0h6v11h-6z','#fff')+'</g>');
    return nen('#EAF2F7','#CBD9E4',122)+P('M28 120h112v5H28zM178 120h116v5H178z','#9FB4C6')+H(.1,'<g transform="translate(66 110)">'+P('M0 0h38v10H0z','#E4EBD8',' stroke="#9FAE86" stroke-width="1"')+P('M15 0h8v10h-8z','#F5F8EE')+'</g>')+C(84,90,19,'3 man','#1F67AE')+C(84,66,12,'Cô ấy nhận','#4B6075')+C(236,46,19,'600 man','#B23A28')+C(236,24,12,'Ông cụ mất','#4B6075')+c; };
  return function(k,d){ return '<svg viewBox="0 0 320 150" aria-hidden="true">'+(k==='can'?can():V[k](d))+(d&&k!=='toa'?'<g class="hs-s"><svg x="'+(k==='bo'?140:10)+'" y="'+(k==='bo'?86:k==='tui'?8:8)+'" width="42" height="42" viewBox="0 0 100 100">'+signSVG('tomare').replace(/^<svg[^>]*>/,'')+'</g>':'')+'</svg>'; };
})();
function hsMon(s,k){ return s.mon.filter(function(m){ return m.k===k; })[0]; }
function hsPhan(s,x){ var n=s.mon.length; return Object.keys(x.mo).length<n||HS.doc?1:x.xep.length<n||HS.xep?2:3; }
STEP.hoso={
  view:function(s,x){
    if(HS.id!==CUR.id+CUR.i) HS={id:CUR.id+CUR.i,at:null,moi:0,sai:''};
    x.mo=x.mo||{}; x.xep=x.xep||[]; x.thu=x.thu||{};
    var n=s.mon.length, p=hsPhan(s,x), nMo=Object.keys(x.mo).length, moi=HS.moi; HS.moi=0;
    var h='<div id="hs"><div class="one__n"><b>'+p+'/3</b><span><i style="width:'+Math.round((p===1?nMo:p===2?n+x.xep.length:x.xong?3*n:2*n+1)/(3*n)*100)+'%"></i></span></div>';
    var khung=function(k,d,t){ return '<div class="one__c hs__c'+(moi?' moi':'')+'" id="hsc">'+(k?HSV(k,d):'')+'<p>'+t+'</p></div>'; };
    var o=function(k,i,tt){ var m=hsMon(s,k); return '<button class="hs__o'+(tt||'')+'" data-act="hs" data-j="'+k+'"'+(/khoa/.test(tt)?' disabled':'')+'><span>'+(p>1||x.mo[k]?HSV(k):'<b>'+(i+1)+'</b>')+'</span>'+esc(p>1?m.moc:x.mo[k]?m.ten:'Chạm để mở')+'</button>'; };
    if(p===1){
      var m=HS.at&&hsMon(s,HS.at);
      h+=(m?khung(m.k,0,'<b>'+esc(m.ten)+'.</b> '+esc(m.t)):'<div class="one__w hs__i"><h3>'+esc(s.ten)+'</h3><p>'+esc(s.mo)+'</p></div>')+'<div class="hs__g one__w">'+s.ban.map(function(k,i){ return o(k,i,(HS.at===k?' chon':'')+(x.mo[k]?' mo':'')); }).join('')+'</div>'+
        (nMo===n?'<button class="btn btn--gold btn--full one__w" data-act="hs" data-j="+xep">Xếp lại câu chuyện</button>':'');
    } else if(p===2){
      var du=x.xep.length===n;
      h+='<div class="one__w hs__i"><h3>Chuyện gì xảy ra trước?</h3><p>'+(du?'Đúng thứ tự rồi. Bạn nhìn lại cả câu chuyện nhé.':'Chạm vào từng việc, từ việc đầu tiên đến việc cuối cùng.')+'</p></div><ol class="hs__d one__w">'+s.mon.map(function(m,i){ var k=x.xep[i]; return '<li class="'+(k?'co':'')+(moi&&i===x.xep.length-1?' vua':'')+'"><span>'+(k?HSV(k):i+1)+'</span>'+(k?esc(hsMon(s,k).moc):'')+'</li>'; }).join('')+'</ol>'+
        (HS.sai?'<div class="gd__fb one__w" role="status">'+esc(HS.sai)+'</div>':'')+
        (du?'<button class="btn btn--gold btn--full one__w" data-act="hs" data-j="+dung">Tìm lúc dừng lại</button>':'<div class="hs__g one__w">'+s.ban.filter(function(k){ return x.xep.indexOf(k)<0; }).map(function(k,i){ return o(k,i); }).join('')+'</div>');
    } else {
      var q=HS.at&&hsMon(s,HS.at), het=x.xong&&!q;
      h+=het?khung('can',0,esc(s.can)):q?khung(q.k,1,'<b>'+esc(q.d[0])+'</b> '+esc(q.d[1])):'<div class="one__w hs__i"><h3>'+esc(s.hoi)+'</h3><p>'+esc(s.cach)+'</p></div>';
      h+='<div class="hs__m one__w">'+s.mon.map(function(m){ return '<button data-act="hs" data-j="'+m.k+'" class="'+(HS.at===m.k?'chon ':'')+(x.xong&&m.k===s.chot?'dung':x.thu[m.k]?'thu':'')+'"><i></i><span>'+HSV(m.k)+'</span>'+esc(m.moc)+'</button>'; }).join('')+'</div>';
      if(x.xong&&q) h+='<button class="btn btn--gold btn--full one__w" data-act="hs" data-j="+ket">Xem chuyện kết thúc ra sao</button>';
      if(het) h+='<div class="chat__good one__w"><b>'+icon('check',18,3)+' '+esc(s.ket[0])+'</b><p>'+esc(s.ket[1])+'</p></div><details class="chat__d one__w"><summary>Xem luật</summary>'+s.luat.map(function(t){ return '<p>'+esc(t)+'</p>'; }).join('')+srcLine(s.src)+'</details>'+
        '<details class="chat__d one__w"><summary>Phần nào có thật?</summary><p><b>Có thật:</b> '+esc(s.that)+'</p><p><b>Dựng thêm để học:</b> '+esc(s.dung)+'</p><p><a href="'+esc(s.link)+'" target="_blank" rel="noopener">Đọc bài báo gốc (tiếng Nhật)</a></p></details>'+
        '<details class="chat__d one__w"><summary>Những bẫy khác hay gặp</summary>'+s.cards.map(function(c){ return '<p><b>'+(c.a==='trap'?'Đừng làm: ':'Nên làm: ')+esc(c.t)+'</b><br>'+esc(c.why)+'</p>'; }).join('')+srcLine(s.srcThe)+'</details>';
    }
    return h+'</div>';
  },
  state:function(s,x){ if(x.xong) return {ok:true}; var c=s.mon.length-Object.keys(x.mo||{}).length; return {ok:false,msg:c?'Còn '+c+' món chưa mở':(x.xep||[]).length<s.mon.length?'Chưa xếp xong câu chuyện':'Chưa tìm được lúc dừng cuối cùng',q:'#hs'}; }
};
function hsDo(j){
  var s=CUR.s, x=xs(CUR.id,CUR.i), p=hsPhan(s,x), len=0;
  HS.sai=''; HS.moi=1;
  if(j==='+xep'){ HS.doc=0; HS.at=null; HS.xep=1; len=1; }
  else if(j==='+dung'){ HS.xep=0; HS.at=null; len=1; }
  else if(j==='+ket'){ HS.at=null; len=1; }
  else if(p===1){ HS.at=j; x.mo[j]=1; HS.doc=1; sfx('tap'); len=1; }
  else if(p===2){
    if(s.mon[x.xep.length].k===j){ x.xep.push(j); HS.xep=1; sfx(x.xep.length===s.mon.length?'ok':'tap'); }
    else { HS.sai=hsMon(s,j).hl; HS.moi=0; sfx('no'); }
  } else {
    HS.at=j; var dau=!Object.keys(x.thu).length; x.thu[j]=1; len=1;
    if(j===s.chot){ if(!x.xong){ x.xong=1; addXP('hoso.'+CUR.id,dau?10:6,true); } sfx('ok'); } else sfx(j==='tui'||j==='toa'?'no':'tap');
  }
  save(); drawStep(); if(len) slGo('#hs',$('#hs').getBoundingClientRect().top<0);
}
