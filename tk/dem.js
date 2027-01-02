/* TK · Hành trang sang Nhật · tk/dem.js · PHIM TRƯỚC TRẠM 06: "Tin nhắn lúc nửa đêm", 15 giây, 8 cảnh quay.
   Chiếu bằng máy chiếu chung trong tk/bay.js. demVe(t) vẽ đúng một khung ở giây thứ t. Tiếng: TIENG.dem trong tk/pin.js.
   Mốc ở DEMM: kẻ giấu mặt gửi tin · tin nhắn hóa đốm sáng bay qua phố mưa vào cửa sổ KTX · phòng tối, điện thoại sáng lên ·
   đôi mắt tỉnh giấc · tin nhắn hiện ra · ngón cái hạ xuống, bẫy vươn ra từ nút bấm · Shin lao tới chặn · đèn soi hiện tên trạm. */
var DEMM=[0,1.9,4.7,6.4,7.4,10,11.7,13.1], DEMT=15;

function demHinh(){
  var H={}, shn=function(m){ return PSShin.svg(m,{stg:2,fit:'coach'}).replace('<svg ','<svg x="0" y="0" width="100" height="100" '); };
  H.shinB=[0,0,100,100,2.6,shn('determined')];
  H.shinS=[0,0,100,100,2.2,hau('soi').replace('<svg ','<svg x="0" y="0" width="100" height="100" ')];
  H.thom=[0,0,80,80,1.2,FACE['Việc Thơm']];
  /* ngón tay cái của bàn tay đang cầm máy: đầu ngón ở (0,0), ngón chỉ lên, xoay khi vẽ */
  H.cai=[-112,-16,252,372,1.7,'<path d="M-31 20Q-33-13 0-13 33-13 32 21 32 46 28 66 31 92 46 116 74 150 132 168V352H-104Q-98 268-70 214-44 166-32 104-24 74-28 52-31 36-31 20Z" fill="#EBB88D" stroke="#7E5138" stroke-width="3.600" stroke-linejoin="round"/>'+
    '<path d="M-28 60Q-22 84-32 110-46 168-70 214-98 268-104 352H-50Q-52 270-22 206-2 150-8 96-12 74-28 60Z" fill="#D69C72" opacity=".55"/><path d="M-20 10Q-20-8 0-8 20-8 20 10 21 28 15 37 0 43-15 37-21 28-20 10Z" fill="#FBDCC6" stroke="#B97F5D" stroke-width="2.200"/><path d="M-13 32Q0 24 13 32" stroke="#fff" stroke-width="2.600" fill="none" stroke-linecap="round" opacity=".8"/><path d="M-13 6Q-10-3-3-4" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/>'+
    '<path d="M-22 64Q0 57 23 64M-21 71Q0 65 24 71M-20 78Q0 73 22 79M-30 132Q4 120 46 138M-34 142Q2 132 42 148" stroke="#B97F5D" stroke-width="2.800" fill="none" stroke-linecap="round"/><path d="M60 352Q84 282 132 250V356H56Z" fill="#33508A" stroke="#1E3564" stroke-width="3.400"/>'];
  H.thomL=[0,0,80,80,5.5,FACE['Việc Thơm'].replace(/^<rect[^>]*>/,'')];
  H.meo=[-16,-26,34,28,2,'<path d="M-9 0Q-12-10-5-13-8-22-4-24L0-20H5L9-24Q12-20 9-14 14-8 11 0Z" fill="#15172F"/><path d="M11-2q8-2 5-12" stroke="#15172F" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="-.5" cy="-16.500" r="1.500" fill="#FFE36B"/><circle cx="5" cy="-16.500" r="1.500" fill="#FFE36B"/>'];
  H.long=[-12,-16,24,34,2,'<path d="M0-15V-10" stroke="#12142C" stroke-width="2"/><path d="M-10 0Q-10-11 0-11 10-11 10 0 10 11 0 11-10 11-10 0Z" fill="#F0543E"/><path d="M-9.500-4H9.500M-9.500 4H9.500" stroke="#B53221" stroke-width="1"/><path d="M-5-12H5V-9.500H-5zM-5 9.500H5V12H-5z" fill="#1A1838"/><path d="M0-7V6" stroke="#FFE3A0" stroke-width="2.400" stroke-linecap="round"/><path d="M0 12V17" stroke="#F4B63B" stroke-width="1.600"/>'];
  /* người che ô đi trong mưa */
  H.o=[-34,-96,68,100,2,'<path d="M-9-2L-7-34H7L10-2H3L0-22-3-2Z" fill="#12152C"/><path d="M-12-30Q-13-52 0-54 13-52 12-30 0-26-12-30Z" fill="#262B52"/><circle cy="-60" r="7" fill="#1B1F3D"/><path d="M8-46V-86" stroke="#0E1126" stroke-width="2"/><path d="M-26-68Q-22-92 6-93 34-92 32-68 24-73 16-68 8-73 0-68-8-73-16-68-22-72-26-68Z" fill="#C6476B"/><path d="M-20-74Q-14-88 4-90" stroke="#F58FAA" stroke-width="2.400" fill="none" stroke-linecap="round"/>'];
  /* máy bán nước tự động */
  H.nuoc=[-24,-72,48,74,2.2,'<path d="M-21 0V-66Q-21-70-17-70H17Q21-70 21-66V0Z" fill="#D9E6F5"/><path d="M-17-64H17V-30H-17Z" fill="#F7FCFF"/>'+[0,1].map(function(r){ return ['#E0694E','#3B85C6','#F2B532','#14A874','#8C6BD1'].map(function(c,i){ return '<path d="M'+(-15+i*6.200)+' '+(-61+r*16)+'h4.600v12h-4.600z" fill="'+c+'"/>'; }).join(''); }).join('')+'<path d="M-15-24H6V-8H-15Z" fill="#2B3557"/><path d="M11-26h6v8h-6z" fill="#1F67AE"/>'];
  return H;
}
/* bảng đèn neon vẽ sẵn một lần, chữ xếp dọc */
function demBien(B){
  [['bA','居酒屋','#FF6B8B'],['bB','ラーメン','#FFC04D'],['bC','カラオケ','#5FD7FF'],['bD','薬','#7CF0A4'],['bE','本屋','#C79BFF'],['bF','電気','#FFE36B']].forEach(function(b){
    var n=b[1].length, w=92, h=n*66+34, v=document.createElement('canvas'), r=2; v.width=(w+60)*r; v.height=(h+60)*r; var g=v.getContext('2d'); g.scale(r,r); g.translate(30,30);
    g.shadowColor=b[2]; g.shadowBlur=26*r; g.fillStyle='#1A1838'; g.beginPath(); g.moveTo(12,0); g.arcTo(w,0,w,h,12); g.arcTo(w,h,0,h,12); g.arcTo(0,h,0,0,12); g.arcTo(0,0,w,0,12); g.fill(); g.strokeStyle=b[2]; g.lineWidth=4; g.stroke();
    g.shadowBlur=14*r; g.fillStyle='#fff'; g.font='800 54px "M PLUS Rounded 1c","Hiragino Sans","Noto Sans CJK JP","Yu Gothic",sans-serif'; g.textAlign='center'; g.textBaseline='middle';
    for(var i=0;i<n;i++){ var c=b[1].charAt(i), y=50+i*66; if(c==='ー'){ g.save(); g.translate(w/2,y); g.rotate(Math.PI/2); g.fillText(c,0,0); g.restore(); } else g.fillText(c,w/2,y); }
    B.h[b[0]]={v:v,x:-(w+60)/2,y:-(h+60)/2,w:w+60,c:h+60,rgb:[1,3,5].map(function(i){ return parseInt(b[2].substr(i,2),16); }).join(',')}; });
}

function demVe(t){
  var B=BAY; if(!B) return; var g=B.g, W=B.W, H=B.H, s=B.s, P=Math.PI, Q=Math.min(W,H*.56);
  var kep=function(a,b,x){ x=(x-a)/(b-a); return x<0?0:x>1?1:x; }, em=function(x){ return x*x*x*(x*(x*6-15)+10); }, ra=function(x){ return 1-Math.pow(1-x,3); };
  var rnd=function(i){ var v=Math.sin(i*127.1+11.7)*43758.5453; return v-Math.floor(v); }, du=function(a,b){ return ((a%b)+b)%b; };
  var rung=function(v,i){ return Math.sin(v*31+i)*.5+Math.sin(v*47.3+i*2.1)*.3+Math.sin(v*71+i*3.7)*.2; };
  var dan=function(k,x,y,z,q,a,zy){ var h=B.h[k]; if(!h) return; g.save(); g.translate(x,y); if(q) g.rotate(q); g.scale(z,zy||z); if(a!=null) g.globalAlpha*=Math.max(0,a); g.drawImage(h.v,h.x,h.y,h.w,h.c); g.restore(); };
  var doc=function(y0,y1,a){ var r=g.createLinearGradient(0,y0,0,y1); a.forEach(function(c,i){ r.addColorStop(c[1]==null?i/(a.length-1):c[1],c[0]); }); return r; };
  var quang=function(x,y,r,c,a){ var q=g.createRadialGradient(x,y,0,x,y,r); q.addColorStop(0,'rgba('+c+','+a+')'); q.addColorStop(1,'rgba('+c+',0)'); g.fillStyle=q; g.fillRect(x-r,y-r,r*2,r*2); };
  var phu=function(f,y,c){ g.fillStyle=f; g.fillRect(-W,y,W*3,c||H*3); };
  var hop=function(x,y,w,h,r){ g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r); g.arcTo(x+w,y+h,x,y+h,r); g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath(); };
  var chu=function(c,x,y,f,m,d,can){ g.font=(d||600)+' '+f+'px "Be Vietnam Pro",sans-serif'; g.fillStyle=m; g.textAlign=can||'left'; g.textBaseline='middle'; g.fillText(c,x,y); };
  var mua=function(n,a,nghieng,k){ g.strokeStyle='rgba(190,214,255,'+a+')'; g.lineCap='round'; for(var i=0;i<n;i++){ var z=.45+rnd(i+k)*.9, L=H*.055*z, y=du(rnd(i+k+40)*H*1.3+t*H*(1.5+z),H*1.3)-H*.15, x=du(rnd(i+k+90)*W*1.4-t*W*.12-y*nghieng,W*1.4)-W*.2; g.lineWidth=1.3*z*s; g.beginPath(); g.moveTo(x,y); g.lineTo(x-L*nghieng,y+L); g.stroke(); } };

  /* ----- điện thoại nhìn thẳng, tâm ở (0,0), q là bề ngang chuẩn; n là giây tính từ lúc tin đầu tiên tới ----- */
  var dtM=function(q,n,sang){ var w=q*.74, h=q*1.5;
    g.fillStyle='#0B0E1C'; hop(-w/2-q*.03,-h/2-q*.03,w+q*.06,h+q*.06,q*.12); g.fill(); g.strokeStyle='#4A5578'; g.lineWidth=q*.008; g.stroke();
    g.save(); hop(-w/2,-h/2,w,h,q*.095); g.clip(); g.fillStyle=doc(-h/2,h/2,[['#EAF1FA'],['#D5E2F1']]); g.fillRect(-w,-h,w*2,h*2);
    g.fillStyle='#1F67AE'; g.fillRect(-w/2,-h/2,w,q*.27); chu('0:00',-w/2+q*.07,-h/2+q*.055,q*.04,'#fff',700); g.fillStyle='#fff'; g.fillRect(w/2-q*.13,-h/2+q*.04,q*.06,q*.03); g.fillRect(w/2-q*.068,-h/2+q*.048,q*.008,q*.014);
    g.save(); g.beginPath(); g.arc(-w/2+q*.13,-h/2+q*.17,q*.065,0,7); g.clip(); dan('thom',-w/2+q*.065,-h/2+q*.105,q*.13/80); g.restore(); chu('Việc Thơm',-w/2+q*.23,-h/2+q*.15,q*.05,'#fff',700); chu('Tin nhắn từ người lạ',-w/2+q*.23,-h/2+q*.205,q*.032,'rgba(255,255,255,.82)',500);
    [[['Việc nhẹ, lương cao!'],0,-.415,.135,.052,700],[['Tối nay làm luôn, được 3 man.','Đừng kể với ai nhé.'],.72,-.255,.19,.0365,500],[['Còn đúng 1 chỗ thôi!'],1.4,-.04,.125,.046,700]].forEach(function(b){ var p=kep(0,.34,n-b[1]); if(p<=0) return; var e=1+Math.sin(p*P)*.07; g.save(); g.globalAlpha*=Math.min(1,p*2.4); g.translate(-w/2+q*.05,q*b[2]+(1-ra(p))*q*.07); g.scale(ra(p)*e,ra(p)*e); g.fillStyle='rgba(26,43,66,.12)'; hop(q*.004,q*.01,q*.61,q*b[3],q*.05); g.fill(); g.fillStyle='#fff'; hop(0,0,q*.61,q*b[3],q*.05); g.fill(); b[0].forEach(function(c,i){ chu(c,q*.04,q*(b[3]/2+(i-(b[0].length-1)/2)*.075),q*b[4],'#1A2B42',b[5]); }); g.restore(); });
    if((n<-.02&&n>-.5)||(n>.42&&n<.72)||(n>1.12&&n<1.4)){ var yy=n<0?-.405:n<.8?-.245:-.03; g.fillStyle='#fff'; hop(-w/2+q*.05,q*yy,q*.15,q*.075,q*.037); g.fill(); for(var c=0;c<3;c++){ g.fillStyle='rgba(74,90,120,'+(.4+.6*Math.max(0,Math.sin(t*14-c)))+')'; g.beginPath(); g.arc(-w/2+q*(.09+c*.035),q*(yy+.0375)-Math.max(0,Math.sin(t*14-c))*q*.008,q*.01,0,7); g.fill(); } }
    var p3=kep(1.72,2,n); if(p3>0){ var nh=1+.035*Math.sin(n*7); g.save(); g.globalAlpha*=p3; g.translate(0,q*.3); g.scale(nh*ra(p3),nh*ra(p3)); g.fillStyle='rgba(240,122,62,.25)'; hop(-q*.315,-q*.095,q*.63,q*.19,q*.095); g.fill(); g.fillStyle='#EE6C2F'; hop(-q*.285,-q*.068,q*.57,q*.136,q*.068); g.fill(); chu('Nhận việc ngay',0,q*.002,q*.056,'#fff',800,'center'); g.restore(); if(p3>.7) chu('Ưu đãi hết sau '+Math.max(1,9-Math.floor((n-1.7)*3))+' giây',0,q*.44,q*.036,'#C2452F',700,'center'); }
    g.fillStyle='#fff'; hop(-w/2+q*.05,h/2-q*.15,w-q*.1,q*.095,q*.047); g.fill(); chu('Nhập tin nhắn',-w/2+q*.1,h/2-q*.102,q*.036,'#8A9AB0',500);
    if(sang<1){ g.fillStyle='rgba(6,8,18,'+(1-sang)+')'; g.fillRect(-w,-h,w*2,h*2); }
    g.fillStyle='rgba(255,255,255,.07)'; g.beginPath(); g.moveTo(-w*.1,-h/2); g.lineTo(w*.25,-h/2); g.lineTo(-w*.3,h/2); g.lineTo(-w*.65,h/2); g.fill(); g.restore(); };
  /* nền phòng tối, mờ, có ánh đèn phố ngoài cửa sổ */
  var phong=function(a){ phu(doc(0,H,[['#0A0D20'],['#161A38'],['#0B0E1F']]),-H); for(var i=0;i<9;i++){ var c=['255,107,139','95,215,255','255,192,77','199,155,255'][i%4]; quang(W*(.05+.9*rnd(i+20))+Math.sin(t*.5+i)*12*s,H*(.05+.55*rnd(i+33)),(28+44*rnd(i+5))*s,c,.2*a); } };

  /* bàn tay đang cầm máy: lớp 0 là lòng bàn tay ở sau máy, lớp 1 là bốn đầu ngón ôm cạnh trái */
  var banTay=function(q,lop){ g.strokeStyle='#7E5138'; g.lineWidth=q*.008; if(!lop){ g.fillStyle='#D69C72'; g.beginPath(); g.moveTo(q*.3,-q*.05); g.quadraticCurveTo(q*.56,q*.12,q*.56,q*.5); g.quadraticCurveTo(q*.62,q*.9,q*.5,q*1.5); g.lineTo(-q*.2,q*1.5); g.lineTo(-q*.25,q*.6); g.closePath(); g.fill(); g.stroke(); return; }
    [0,1,2,3].forEach(function(i){ var y=q*(.02+i*.135), d=q*(.105+(i===1||i===2?.015:0)); g.fillStyle='#EBB88D'; hop(-q*.47,y,d,q*.115,q*.052); g.fill(); g.stroke(); g.fillStyle='rgba(255,236,220,.75)'; g.beginPath(); g.ellipse(-q*.47+d*.72,y+q*.05,q*.018,q*.03,0,0,7); g.fill(); }); };
  /* bẫy kẹp bằng thép: hai hàm răng há dần quanh nút bấm, dây xích căng ra bốn phía. lo 0..1 là độ há */
  var bay6=function(q,lo,v,tim){ var i, e, n=26, rx=q*.425, ry=q*(.06+.28*lo), a=Math.min(1,lo*3), tr=rung(v*2,5)*q*.006*lo; g.save(); g.globalAlpha*=a; g.translate(W/2+tr,H*.45); g.rotate(-.1); g.lineJoin='round';
    [[-1,-.9],[-1,.62],[1,-.7]].forEach(function(c,k){ var x0=c[0]*rx*.98, x1=c[0]*W*.56, y1=c[1]*H*.6, m=Math.ceil(Math.hypot(x1-x0,y1)/(q*.05)), p=ra(kep(0,.75,lo)); for(i=0;i<m*p;i++){ var u=i/m, X=x0+(x1-x0)*u, Y=y1*u+Math.sin(u*P)*q*.1*(1-lo)+Math.sin(v*30+i)*q*.002, g1=Math.atan2(y1,x1-x0); g.save(); g.translate(X,Y); g.rotate(g1); g.strokeStyle='#12141F'; g.lineWidth=q*.024; g.beginPath(); g.ellipse(0,0,q*.034,i%2?q*.007:q*.019,0,0,7); g.stroke(); g.strokeStyle=i%2?'#6D7692':'#99A3BF'; g.lineWidth=q*.012; g.stroke(); g.restore(); } });
    [-1,1].forEach(function(h){ /* răng */
      for(i=1;i<12;i++){ var t1=i/12*P, c=Math.cos(t1), d=Math.sin(t1), X=c*rx*.93, Y=h*d*ry*.95, L=q*(.055+.05*lo)*(i%2?1:.8); g.fillStyle='#AEB7CF'; g.strokeStyle='#12141F'; g.lineWidth=q*.008; g.beginPath(); g.moveTo(X-q*.034,Y+h*q*.012); g.lineTo(X-c*q*.03,Y-h*L); g.lineTo(X+q*.034,Y+h*q*.012); g.closePath(); g.fill(); g.stroke(); g.fillStyle='rgba(255,255,255,.55)'; g.beginPath(); g.moveTo(X-q*.022,Y); g.lineTo(X-c*q*.03,Y-h*L*.85); g.lineTo(X-q*.006,Y); g.fill(); }
      var cung=function(k,w,c){ g.strokeStyle=c; g.lineWidth=w; g.beginPath(); for(i=0;i<=n;i++){ var t2=i/n*P; g[i?'lineTo':'moveTo'](Math.cos(t2)*rx*k,h*Math.sin(t2)*ry*k); } g.stroke(); }; g.lineCap='round'; cung(1,q*.07,'#12141F'); cung(1,q*.052,'#4D556E'); cung(1.018,q*.014,'#A3ADC8'); });
    [-1,1].forEach(function(e){ g.fillStyle='#12141F'; g.beginPath(); g.arc(e*rx,0,q*.058,0,7); g.fill(); g.fillStyle='#6A7390'; g.beginPath(); g.arc(e*rx,0,q*.044,0,7); g.fill(); g.fillStyle='#2A2F42'; g.beginPath(); g.arc(e*rx,0,q*.018,0,7); g.fill(); });
    g.restore(); quang(W/2-q*.3,H*.45-ry*.8,q*.12,'255,255,255',.35*tim*lo); };
  /* màn hình nhiễu: cắt khung thành dải lệch nhau */
  var nhieu=function(v){ var c=g.canvas, R=B.r, i, m=Math.floor(v*24); g.save(); g.setTransform(1,0,0,1,0,0); for(i=0;i<9;i++){ var y=Math.floor(rnd(i+m*3)*c.height), h=Math.ceil((.01+.05*rnd(i+m))*c.height), dx=Math.round((rnd(i*2+m)-.5)*46*s*R); if(y+h>c.height) h=c.height-y; if(h<1) continue; g.drawImage(c,0,y,c.width,h,dx,y,c.width,h); g.fillStyle=i%2?'rgba(255,40,80,.16)':'rgba(40,220,255,.14)'; g.fillRect(0,y,c.width,h); } g.restore(); };

  var CANH=[
  /* 1 · kẻ giấu mặt đứng trong hẻm mưa, bấm gửi tin nhắn */
  function(v){ var q=Q, k=em(kep(-.3,1.9,v)), z=.94+.26*k, gui=kep(1.28,1.36,v), i, cy=H*.44;
    phu(doc(0,H,[['#0B0E26'],['#231D46'],['#0A0B1C']]),-H); for(i=0;i<11;i++){ var c=['255,107,139','95,215,255','255,192,77','199,155,255'][i%4]; quang(W*rnd(i+220)+(rnd(i)-.5)*k*40*s,H*(.05+.6*rnd(i+233)),(26+50*rnd(i+5))*s,c,.3*(.7+.3*Math.sin(t*(6+i)+i))); }
    g.fillStyle='#0C0D20'; g.fillRect(-W,0,W*1.0+W*.1-k*W*.05,H); g.fillRect(W*.92+k*W*.05,0,W,H);
    g.save(); g.translate(W/2+rung(t*.12,2)*4*s,cy); g.scale(z,z);
    quang(0,-q*.05,q*.95,'150,90,190',.4); var n=q*.0118, th=Math.sin(v*2.4)*q*.006; g.fillStyle='#1F2233'; g.beginPath(); g.moveTo(-q*.42,q*.34+th); g.quadraticCurveTo(-q*.72,q*.42,-q*.8,H); g.lineTo(q*.8,H); g.quadraticCurveTo(q*.72,q*.42,q*.42,q*.34+th); g.fill(); dan('thomL',-40*n,-40*n+th,n); g.fillStyle='#1F2233'; g.fillRect(-q*.35,q*.42+th,q*.7,H);
    /* kính đen phản chiếu màn hình đang gõ */
    [[-.108,0],[.103,0]].forEach(function(m,j){ g.save(); g.beginPath(); g.ellipse(q*m[0],q*.006+th,q*.078,q*.05,0,0,7); g.clip(); g.globalAlpha*=.85; g.fillStyle='rgba(150,205,255,.5)'; g.fillRect(q*(m[0]-.045),-q*.03+th,q*.09,q*.075); g.fillStyle='#EAF5FF'; for(i=0;i<5;i++){ var yy=du(i*.022-v*.05,.11)-.04; g.fillRect(q*(m[0]-.035),q*yy+th,q*(.03+.035*rnd(i+Math.floor(v*.05/.022))),q*.008); } if(gui>0){ g.fillStyle='rgba(255,140,60,'+gui+')'; g.fillRect(q*(m[0]-.05),-q*.04+th,q*.1,q*.1); } g.restore(); });
    /* bóng tối phủ nửa trên, ánh máy hắt từ dưới lên */
    g.fillStyle=doc(-q*.5,q*.12,[['rgba(6,6,20,.8)'],['rgba(6,6,20,.0)']]); g.fillRect(-W*2,-H*2,W*4,H*2+q*.12); quang(0,q*.5,q*.6,gui>0?'255,160,90':'120,185,255',.34+.08*Math.sin(v*9)+.3*gui);
    /* hai bàn tay cầm máy, lưng máy quay về phía người xem */
    var py=q*.6+Math.sin(v*17)*q*.003; g.save(); g.translate(0,py); g.rotate(.05); g.fillStyle='#0B0D18'; hop(-q*.15,-q*.21,q*.3,q*.52,q*.045); g.fill(); g.strokeStyle=gui>0?'#FFB070':'#7FC4FF'; g.lineWidth=q*.009; g.stroke(); g.fillStyle='#1B1F33'; hop(-q*.12,-q*.18,q*.09,q*.11,q*.025); g.fill(); g.fillStyle='#33406A'; [[-.095,-.15],[-.055,-.15],[-.095,-.105]].forEach(function(p){ g.beginPath(); g.arc(q*p[0],q*p[1],q*.015,0,7); g.fill(); });
    [-1,1].forEach(function(e){ for(i=0;i<4;i++){ g.fillStyle=i%2?'#A97654':'#B88461'; g.strokeStyle='#4E3026'; g.lineWidth=q*.007; hop(e<0?-q*.235:q*.07,q*(-.045+i*.078),q*.165,q*.07,q*.034); g.fill(); g.stroke(); } g.fillStyle='#1A1C2C'; g.beginPath(); g.moveTo(e*q*.2,-q*.07); g.lineTo(e*q*.42,q*.02); g.lineTo(e*q*.5,H); g.lineTo(e*q*.16,H); g.lineTo(e*q*.215,q*.28); g.fill(); }); g.restore();
    /* tin nhắn hóa đốm sáng, lao vút qua ống kính */
    if(v>1.3){ var p=kep(1.3,1.9,v), e2=p*p; for(i=10;i>=0;i--){ var p2=kep(1.3,1.9,v-i*.02), x2=Math.sin(p2*P*.9)*q*.34, y2=q*.4-q*(.75*p2-.35*p2*p2); quang(x2,y2,q*(i?.05:.16)*(1+e2*6)*(1-i/13),'255,160,80',(i?.5:.95)*(1-i/12)); } }
    g.restore(); mua(70,.36,.16,300); if(v>1.28&&v<1.5) phu('rgba(255,190,120,'+(.35*(1-(v-1.28)/.22))+')',-H); },

  /* 2 · tin nhắn hóa đốm sáng bay qua phố đêm mưa, máy quay đuổi theo tới cửa sổ KTX */
  function(v){ var u=kep(-.25,2.9,v), e=.3*u+.7*Math.pow(u,2.6), tz=8.36*e, D=8.7, lech=em(kep(.15,.92,u)), ox=.2*lech+.1*Math.sin(u*P)*(1-lech), cy=.62+.9*lech, F=H*.92, hz=H*.5;
    var px=function(x,d){ return W/2+(x-ox)*F/d; }, py=function(y,d){ return hz+(cy-y)*F/d; };
    g.save(); g.translate(W/2,H/2); g.rotate(.05*Math.sin(u*P*1.1+.4)*(1-lech)); g.scale(1.06,1.06); g.translate(-W/2,-H/2);
    phu(doc(0,hz,[['#0C1230'],['#2A2A5E'],['#7A3F78']]),-H);
    var chop=Math.max(0,1-Math.abs(v-.62)/.16)*.5; if(chop>0) phu('rgba(190,205,255,'+chop*.5+')',-H);
    for(var i=0;i<26;i++){ var d0=D+5, x0=-4.5+i*.36, h0=1.2+rnd(i+2)*2.4; g.fillStyle=i%2?'#201F4A':'#2A2858'; g.fillRect(px(x0,d0),py(h0,d0),.38*F/d0,(h0+.1)*F/d0); g.fillStyle='rgba(255,208,128,.55)'; for(var j=0;j<5;j++) if(rnd(i*7+j)>.45) g.fillRect(px(x0+.07+.14*(j%2),d0),py(h0-.25-j*.3,d0),.06*F/d0,.09*F/d0); }
    /* tia chớp */
    if(v>.5&&v<.74){ g.strokeStyle='rgba(226,232,255,'+(1-Math.abs(v-.6)/.14)+')'; g.lineWidth=2.6*s; g.lineJoin='round'; g.beginPath(); var tx=W*.62, ty=-H*.05; g.moveTo(tx,ty); for(i=0;i<8;i++){ tx+=(rnd(i+900)-.56)*W*.13; ty+=H*.042; g.lineTo(tx,ty); if(i===3){ g.lineTo(tx+W*.1,ty+H*.05); g.moveTo(tx,ty); } } g.stroke(); }
    /* mặt đường ướt */
    phu(doc(py(0,14),H*1.05,[['#4A315F'],['#26264E',.25],['#12152F',1]]),py(0,14));
    var dk=D-tz;
    /* KTX ở cuối phố */
    var X=function(x){ return px(x,dk); }, Y=function(y){ return py(y,dk); }, k=F/dk;
    g.fillStyle=doc(Y(3.05),Y(0),[['#5B5F95'],['#3A3D70'],['#2A2C55']]); g.fillRect(X(-1.35),Y(3.05),3.1*k,3.05*k); g.fillStyle='#232549'; g.fillRect(X(-1.42),Y(3.13),3.24*k,.1*k); g.fillStyle='rgba(20,22,48,.55)'; [1.08,1.94].forEach(function(y){ g.fillRect(X(-1.35),Y(y),3.1*k,.035*k); });
    [-1,-.4,.2,.8,1.4].forEach(function(x,c){ [.62,1.48,2.34].forEach(function(y,r){ if(r===0&&c===2){ g.fillStyle='#FFE2A6'; g.fillRect(X(x-.19),Y(.72),.38*k,.72*k); g.fillStyle='#6A4B2E'; g.fillRect(X(x-.008),Y(.72),.016*k,.72*k); return; }
      var ta=r===1&&c===2, den=!ta&&rnd(c*5+r*3+1)>.62; g.fillStyle='#1B1D40'; g.fillRect(X(x-.235),Y(y+.285),.47*k,.57*k); g.fillStyle=den?doc(Y(y+.25),Y(y-.25),[['#FFE7AE'],['#F2B565']]):doc(Y(y+.25),Y(y-.25),[['#31407A'],['#161B3C']]); g.fillRect(X(x-.2),Y(y+.25),.4*k,.5*k);
      if(ta){ g.fillStyle='rgba(138,150,205,.5)'; g.beginPath(); g.moveTo(X(x-.2),Y(y+.25)); g.lineTo(X(x-.09),Y(y+.25)); g.quadraticCurveTo(X(x-.11),Y(y),X(x-.15),Y(y-.25)); g.lineTo(X(x-.2),Y(y-.25)); g.fill(); g.beginPath(); g.moveTo(X(x+.2),Y(y+.25)); g.lineTo(X(x+.09),Y(y+.25)); g.quadraticCurveTo(X(x+.11),Y(y),X(x+.15),Y(y-.25)); g.lineTo(X(x+.2),Y(y-.25)); g.fill(); }
      else { g.fillStyle='#1B1D40'; g.fillRect(X(x-.008),Y(y+.25),.016*k,.5*k); } g.fillStyle='#6B70A6'; g.fillRect(X(x-.25),Y(y-.27),.5*k,.03*k); }); });
    g.fillStyle='#1F67AE'; g.fillRect(X(-.06),Y(1.0),.52*k,.15*k); g.save(); g.textAlign='center'; g.textBaseline='middle'; g.fillStyle='#fff'; g.font='800 '+Math.max(1,.1*k)+'px "Be Vietnam Pro",sans-serif'; g.fillText('KTX',X(.2),Y(.925)); g.restore();
    /* hai dãy nhà và bảng đèn, vẽ từ xa tới gần */
    var L=[]; for(i=0;i<8;i++){ L.push([7.9-i*1.02,'n',-1,i]); L.push([7.6-i*1.02,'n',1,i+20]); }
    [['bC',-1,6.9,1.35],['bB',1,6.1,1.25],['bE',-1,5.3,1.5],['bA',1,4.5,1.2],['bD',-1,3.9,1.25],['bF',1,3.1,1.35],['bA',-1,2.6,1.1],['bC',1,1.9,1.3]].forEach(function(b){ L.push([b[2]-.01,'b',b[1],b[0],b[3]]); });
    L.push([6.6,'v',.72]); L.push([3.3,'v',-.74]); L.push([5.4-v*.16,'o',-.34]); L.push([4.2,'m',.5]); [[6.3,.56,1.02],[6.15,.56,1.0],[4.7,.55,.98],[4.55,.55,.96],[5.4,-.58,1.05]].forEach(function(l){ L.push([l[0],'l',l[1],l[2]]); }); L.sort(function(a,b){ return b[0]-a[0]; });
    L.forEach(function(o){ var d=o[0]-tz, f;
      if(o[1]==='n'){ var a=Math.max(.16,d-1.02); if(d<.2) return; var h=1.7+rnd(o[3])*1.5, x=o[2]*.98; f=g.createLinearGradient(px(x,a),0,px(x,d),0); f.addColorStop(0,'#171839'); f.addColorStop(1,['#3B3468','#2D3566','#43305F'][o[3]%3]); g.fillStyle=f; g.beginPath(); g.moveTo(px(x,a),py(0,a)); g.lineTo(px(x,a),py(h,a)); g.lineTo(px(x,d),py(h,d)); g.lineTo(px(x,d),py(0,d)); g.fill();
        for(var r=0;r<3;r++) for(var c=0;c<2;c++){ var sg=rnd(o[3]*9+r*2+c)>.5, da=d-.16-c*.46, db=da-.27, y=.62+r*.62; if(db<.16||y+.3>h) continue; g.fillStyle=sg?'rgba(255,205,122,.85)':'rgba(16,18,46,.75)'; g.beginPath(); g.moveTo(px(x,da),py(y,da)); g.lineTo(px(x,da),py(y+.3,da)); g.lineTo(px(x,db),py(y+.3,db)); g.lineTo(px(x,db),py(y,db)); g.fill(); }
        /* cửa hàng sáng đèn ở tầng trệt */
        var d1=d-.1, d2=Math.max(.16,d-.9); if(d1>.2){ g.fillStyle=['rgba(255,188,110,.8)','rgba(120,214,255,.55)','rgba(255,130,160,.6)'][(o[3]+1)%3]; g.beginPath(); g.moveTo(px(x,d1),py(.04,d1)); g.lineTo(px(x,d1),py(.42,d1)); g.lineTo(px(x,d2),py(.42,d2)); g.lineTo(px(x,d2),py(.04,d2)); g.fill(); }
        return; }
      if(d<.3||d>12) return; var mo=Math.min(1,(d-.3)*3);
      if(o[1]==='b'){ var b=B.h[o[3]]; if(!b) return; var z=.0026*F/d, x1=px(o[2]*.72,d), nhap=(o[3]==='bC'&&Math.sin(v*37)*Math.sin(v*13)>.55)?.45:1, hb=b.c*z; dan(o[3],x1,py(o[4],d),z,0,mo*nhap); g.save(); g.translate(x1,py(0,d)+(py(0,d)-py(o[4],d))*.55+Math.sin(v*6+d)*2*s); g.scale(1,-1); dan(o[3],0,0,z*.95,0,.2*mo*nhap,z*.75); g.restore(); g.save(); g.translate(x1,py(0,d)+hb*.55); g.scale(.42,1); quang(0,0,hb*.95,b.rgb,.42*mo*nhap); g.restore(); }
      if(o[1]==='v'){ quang(px(o[2],d),py(.3,d),.7*F/d,'170,215,255',.3*mo); dan('nuoc',px(o[2],d),py(0,d),.0088*F/d,0,mo); g.save(); g.translate(px(o[2],d),py(0,d)); g.scale(1,-1); dan('nuoc',0,0,.0088*F/d,0,.2*mo); g.restore(); }
      if(o[1]==='l'){ quang(px(o[2],d),py(o[3],d),.28*F/d,'255,110,70',.4*mo); dan('long',px(o[2],d),py(o[3],d),.0075*F/d,.06*Math.sin(v*4+d),mo); }
      if(o[1]==='m') dan('meo',px(o[2],d),py(0,d),.0075*F/d,0,mo);
      if(o[1]==='o'){ dan('o',px(o[2],d)+Math.sin(v*6)*1.5*s,py(0,d)-Math.abs(Math.sin(v*6))*.012*F/d,.0062*F/d,0,mo); g.save(); g.translate(px(o[2],d),py(0,d)); g.scale(1,-1); dan('o',0,0,.0062*F/d,0,.22*mo); g.restore(); } });
    /* dây điện giăng ngang phố */
    g.strokeStyle='rgba(10,11,30,.85)'; [7.4,5.6,4,2.5,1.4].forEach(function(z,j){ var d=z-tz; if(d<.35) return; g.lineWidth=Math.max(.8,.008*F/d); g.beginPath(); for(var m=0;m<3;m++){ g.moveTo(px(-1,d),py(2.05+m*.09+j*.05,d)); g.quadraticCurveTo(px(.1,d),py(1.82+m*.08,d),px(1,d),py(2.15+m*.07,d)); } g.stroke(); });
    /* hơi nước từ quán mì */
    for(i=0;i<9;i++){ var ph=du(t*.5+i/9,1), dh=6.2-tz; if(dh>.5) quang(px(.66-ph*.2+.05*Math.sin(t*2+i),dh),py(.35+ph*1,dh),(.14+.3*ph)*F/dh,'225,215,245',.2*(1-ph)*Math.min(1,ph*5)); }
    /* đốm sáng tin nhắn bay phía trước máy quay, để lại vệt sáng */
    var dom=function(vv){ var uu=kep(-.25,2.9,vv), ee=.3*uu+.7*Math.pow(uu,2.6), zz=8.36*ee, vao=em(kep(.55,.97,uu)), dd=Math.min(D-.01,zz+1.5+.3*Math.sin(vv*3)); return [(.34*Math.sin(vv*3.6+.6))*(1-vao)+.2*vao,(.72+.2*Math.sin(vv*4.7))*(1-vao)+1.52*vao,dd]; };
    for(i=16;i>=0;i--){ var w1=v-i*.022, c1=dom(w1), d9=c1[2]-tz; if(d9<.22) continue; var a1=1-i/17, rr=.055*F/d9*a1; quang(px(c1[0],d9),py(c1[1],d9),rr*(i?1.5:5),i?'255,150,70':'255,160,80',i?.5*a1:.75); if(!i){ g.fillStyle='#FFF3D6'; g.save(); g.translate(px(c1[0],d9),py(c1[1],d9)); g.rotate(-.3+.3*Math.sin(v*5)); var w9=.085*F/d9; hop(-w9/2,-w9*.34,w9,w9*.68,w9*.1); g.fill(); g.strokeStyle='#E2622A'; g.lineWidth=w9*.07; g.beginPath(); g.moveTo(-w9*.44,-w9*.28); g.lineTo(0,w9*.08); g.lineTo(w9*.44,-w9*.28); g.stroke(); g.restore(); } }
    /* giọt mưa bắn trên mặt đường */
    g.strokeStyle='rgba(200,222,255,.5)'; g.lineWidth=1.1*s; for(i=0;i<46;i++){ var dd=1+rnd(i+60)*5, p=du(t*2.4+rnd(i+71),1), xx=px(ox+(rnd(i+80+Math.floor(t*2.4+rnd(i+71)))-.5)*dd*.55,dd), r1=.05*p*F/dd; if(dd>dk) continue; g.globalAlpha=(1-p)*(1-lech*.6); g.beginPath(); g.ellipse(xx,py(0,dd),r1,r1*.3,0,0,7); g.stroke(); } g.globalAlpha=1;
    g.restore(); mua(95,.34*(1-.5*kep(.8,1,u)),.16,0); },

  /* 3 · phòng tối: đốm sáng bay vào, điện thoại trên bàn bỗng sáng lên */
  function(v){ var q=Q, k=em(kep(-.3,1.95,v)), z=1.02+.95*Math.pow(k,1.6), den=kep(.62,.7,v)*(.82+.18*Math.sin(v*24)*Math.exp(-(v-.65)*4)), rg=v>.62&&v<1.5?rung(v*1.6,2)*1.6*s:0, bx=q*.06, by=q*.47;
    g.save(); g.translate(W/2,H*.5); g.rotate(-.035+.035*k); g.scale(z,z); g.translate(-bx*k,-by*k*.94); var hh=H*.75, ww=Math.max(W,q)*.8;
    g.fillStyle=doc(-hh,q*.25,[['#141937'],['#232A56']]); g.fillRect(-ww*2,-hh*1.3,ww*4,hh*1.3+q*.25); g.fillStyle=doc(q*.25,hh,[['#1B1E3C'],['#0B0D1E']]); g.fillRect(-ww*2,q*.22,ww*4,hh*2);
    g.fillStyle='#11152F'; g.fillRect(-ww*2,q*.205,ww*4,q*.022);
    /* ánh đèn phố và bóng mưa chảy trên tường */
    g.save(); g.beginPath(); g.moveTo(-q*.42,-q*.72); g.lineTo(q*.06,-q*.78); g.lineTo(q*.16,-q*.05); g.lineTo(-q*.34,q*.02); g.closePath(); g.fillStyle='rgba('+(Math.sin(v*2.6)>0?'255,120,160':'110,200,255')+','+(.13+.05*Math.sin(v*2.6)*Math.sin(v*2.6))+')'; g.fill(); g.clip(); g.fillStyle='rgba(20,25,55,.5)'; g.fillRect(-q*.16,-q,q*.03,q*1.2); g.save(); g.rotate(-.12); g.fillRect(-q,-q*.38,q*2,q*.03); g.restore(); g.strokeStyle='rgba(150,190,255,.16)'; g.lineWidth=q*.012; for(var i=0;i<9;i++){ var x=-q*.4+i*q*.065, y=du(v*.35*(.6+rnd(i))+rnd(i+4),1.1)*q-q*.85; g.beginPath(); g.moveTo(x,y-q*.14); g.quadraticCurveTo(x+q*.012*Math.sin(i+v*3),y-q*.06,x,y); g.stroke(); } g.restore();
    /* móc treo áo và mũ bảo hộ, đồng hồ 0:00 */
    g.strokeStyle='#39416F'; g.lineWidth=q*.014; g.beginPath(); g.moveTo(q*.24,-q*.56); g.lineTo(q*.52,-q*.56); g.stroke(); g.fillStyle='#2F4375'; g.beginPath(); g.moveTo(q*.3,-q*.54); g.quadraticCurveTo(q*.38,-q*.6,q*.46,-q*.54); g.lineTo(q*.53,-q*.28); g.lineTo(q*.47,-q*.26); g.lineTo(q*.455,-q*.36); g.lineTo(q*.46,-q*.1); g.lineTo(q*.3,-q*.1); g.lineTo(q*.305,-q*.36); g.lineTo(q*.285,-q*.26); g.lineTo(q*.225,-q*.28); g.fill(); g.fillStyle='#8A7436'; g.beginPath(); g.arc(q*.38,-q*.64,q*.075,P,0); g.fill(); g.fillRect(q*.29,-q*.645,q*.18,q*.018);
    /* nệm và người đang ngủ */
    var th=Math.sin(v*2.1)*q*.006; g.fillStyle='#2A3160'; hop(-q*.98,q*.24,q*1.05,q*.09,q*.03); g.fill(); g.fillStyle='#3F4B88'; g.beginPath(); g.moveTo(-q*.95,q*.27); g.quadraticCurveTo(-q*.9,q*.1-th,-q*.55,q*.115-th); g.quadraticCurveTo(-q*.32,q*.08-th,-q*.2,q*.19); g.lineTo(-q*.17,q*.28); g.closePath(); g.fill(); g.strokeStyle='#5765AA'; g.lineWidth=q*.008; g.beginPath(); g.moveTo(-q*.8,q*.17); g.quadraticCurveTo(-q*.6,q*.2,-q*.42,q*.13); g.stroke(); g.fillStyle='#6873A8'; hop(-q*.2,q*.19,q*.24,q*.085,q*.04); g.fill(); g.fillStyle='#B98E78'; g.beginPath(); g.arc(-q*.1,q*.15,q*.062,0,7); g.fill(); g.fillStyle='#14152A'; g.beginPath(); g.arc(-q*.1,q*.137,q*.067,P*.95,P*2.1); g.quadraticCurveTo(-q*.06,q*.13,-q*.1,q*.118); g.fill(); g.strokeStyle='#5E4038'; g.lineWidth=q*.006; g.beginPath(); g.arc(-q*.125,q*.158,q*.012,.3,P-.3); g.moveTo(-q*.066,q*.161); g.arc(-q*.078,q*.158,q*.012,.3,P-.3); g.stroke();
    /* ảnh gia đình và lịch trên tường */
    g.fillStyle='#39416F'; g.fillRect(-q*.78,-q*.5,q*.2,q*.25); g.fillStyle='#9AA2CC'; g.fillRect(-q*.765,-q*.485,q*.17,q*.22); [[-.72,.05,'#4B5488'],[-.68,.042,'#6A4D78'],[-.64,.046,'#3D6078']].forEach(function(p){ g.fillStyle=p[2]; g.beginPath(); g.arc(q*p[0],-q*.38,q*.022,0,7); g.fill(); g.fillRect(q*(p[0]-.02),-q*.355,q*.04,q*.08); });
    g.fillStyle='#8C94C0'; g.fillRect(q*.2,-q*.02,q*.15,q*.17); g.fillStyle='#A04A5C'; g.fillRect(q*.2,-q*.02,q*.15,q*.035); g.fillStyle='#4E5688'; for(i=0;i<12;i++) g.fillRect(q*(.215+(i%4)*.033),q*(.035+Math.floor(i/4)*.035),q*.02,q*.02);
    /* bàn thấp */
    g.fillStyle='#0E1022'; g.fillRect(-q*.3,q*.56,q*.05,q*.3); g.fillRect(q*.5,q*.56,q*.05,q*.3); g.fillStyle=doc(q*.36,q*.62,[['#4B3A4C'],['#2E2438']]); g.beginPath(); g.moveTo(-q*.26,q*.37); g.lineTo(q*.5,q*.37); g.lineTo(q*.68,q*.58); g.lineTo(-q*.42,q*.58); g.closePath(); g.fill(); g.fillStyle='#1E1828'; g.fillRect(-q*.42,q*.58,q*1.1,q*.035);
    g.fillStyle='#0B0F1F'; hop(-q*.18,q*.33,q*.17,q*.085,q*.014); g.fill(); g.save(); g.textAlign='center'; g.textBaseline='middle'; g.font='700 '+q*.06+'px "Be Vietnam Pro",sans-serif'; g.fillStyle=Math.sin(v*6)>-.6?'#7CF0A4':'#3E8C60'; g.fillText('0:00',-q*.095,q*.375); g.restore(); g.fillStyle='#5B6BA8'; hop(q*.33,q*.34,q*.085,q*.1,q*.014); g.fill(); g.strokeStyle='#5B6BA8'; g.lineWidth=q*.012; g.beginPath(); g.arc(q*.425,q*.385,q*.025,-1.4,1.4); g.stroke();
    /* điện thoại nằm trên bàn */
    if(den>0){ quang(bx+rg,by-q*.05,q*(.75+.06*Math.sin(v*5)),'110,175,255',.36*den); g.fillStyle='rgba(150,205,255,'+.09*den+')'; g.beginPath(); g.moveTo(bx-q*.09,by); g.lineTo(bx+q*.1,by); g.lineTo(bx+q*.5,-hh); g.lineTo(bx-q*.55,-hh); g.fill(); }
    g.save(); g.translate(bx+rg,by); g.fillStyle='#090B16'; g.beginPath(); g.moveTo(-q*.075,-q*.072); g.lineTo(q*.07,-q*.072); g.lineTo(q*.1,q*.078); g.lineTo(-q*.105,q*.078); g.closePath(); g.fill(); g.fillStyle=den>0?'rgba(226,240,255,'+den+')':'#151A30'; g.beginPath(); g.moveTo(-q*.065,-q*.063); g.lineTo(q*.06,-q*.063); g.lineTo(q*.088,q*.068); g.lineTo(-q*.093,q*.068); g.closePath(); g.fill(); if(den>0){ g.fillStyle='rgba(31,103,174,'+den+')'; g.beginPath(); g.moveTo(-q*.065,-q*.063); g.lineTo(q*.06,-q*.063); g.lineTo(q*.066,-q*.036); g.lineTo(-q*.07,-q*.036); g.fill(); g.fillStyle='rgba(238,108,47,'+den+')'; hop(-q*.055,q*.005,q*.11,q*.032,q*.014); g.fill(); } g.restore();
    if(den>0) for(i=0;i<12;i++){ var a2=.5+.5*Math.sin(v*2+i*2); g.fillStyle='rgba(200,228,255,'+.4*a2*den+')'; g.beginPath(); g.arc(bx+(rnd(i+3)-.5)*q*.7,by-q*(.1+rnd(i+8)*.7)-v*q*.03,q*.004,0,7); g.fill(); }
    if(v<.72){ for(i=12;i>=0;i--){ var p0=kep(0,.64,v-i*.018), e0=em(p0), xx=-q*.2+(bx+q*.2)*e0, y0=-q*.62+(by+q*.62)*e0-Math.sin(e0*P)*q*.16; quang(xx,y0,q*(i?.05:.2)*(1-i/16),'255,160,80',(i?.55:.8)*(1-i/14)); } }
    if(v>.62&&v<1.1){ var so=kep(.62,1.1,v); g.strokeStyle='rgba(190,225,255,'+(.8*(1-so))+')'; g.lineWidth=q*.012*(1-so); g.beginPath(); g.ellipse(bx,by,q*.6*ra(so),q*.22*ra(so),0,0,7); g.stroke(); }
    g.restore(); },

  /* 4 · cận cảnh đôi mắt bật mở, màn hình in trong tròng mắt */
  function(v){ var q=Q, mo=ra(kep(.08,.3,v))*(1-.9*Math.max(0,1-Math.abs(v-.46)/.07)), z=1.12+.16*em(kep(-.2,1.2,v)), i; phu(doc(H*.1,H*.95,[['#1E2145'],['#4B4468'],['#8A7C98'],['#A9B4D6']]),-H);
    g.save(); g.translate(W/2+rung(t*.3,4)*2*s,H*.47); g.rotate(-.05); g.scale(z,z);
    quang(0,q*.95,q*1.25,'150,205,255',.5+.07*Math.sin(v*22));
    /* tóc mái */
    g.fillStyle='#0D0E20'; g.beginPath(); g.moveTo(-W*1.5,-H); g.lineTo(W*1.5,-H); g.lineTo(W*1.5,-q*.42); for(i=0;i<9;i++){ var x=q*(.95-i*.235); g.quadraticCurveTo(x+q*.02,-q*.36,x-q*.03,-q*(.3+.1*rnd(i+2))); g.quadraticCurveTo(x-q*.09,-q*.42,x-q*.17,-q*.48); } g.lineTo(-W*1.5,-q*.42); g.fill();
    /* sống mũi */
    g.strokeStyle='rgba(60,44,80,.4)'; g.lineWidth=q*.014; g.lineCap='round'; g.beginPath(); g.moveTo(-q*.085,q*.37); g.quadraticCurveTo(-q*.02,q*.45,q*.07,q*.4); g.stroke(); g.fillStyle='rgba(205,228,255,.22)'; g.beginPath(); g.ellipse(q*.01,q*.3,q*.035,q*.12,0,0,7); g.fill();
    [-1,1].forEach(function(e){ g.save(); g.translate(e*q*.255,0); var ry=q*.088*mo;
      g.strokeStyle='#14142A'; g.lineWidth=q*.035; g.beginPath(); g.moveTo(-e*q*.12,-q*(.165+.035*mo)); g.quadraticCurveTo(e*q*.03,-q*(.215+.04*mo),e*q*.15,-q*(.15+.02*mo)); g.stroke();
      if(mo>.06){ g.save(); g.beginPath(); g.moveTo(-q*.15,q*.01); g.quadraticCurveTo(0,-ry*2,q*.15,q*.01); g.quadraticCurveTo(0,ry*1.5,-q*.15,q*.01); g.clip(); g.fillStyle='#E6EEFA'; g.fillRect(-q,-q,q*2,q*2); var ix=Math.sin(v*16)*q*.003; g.fillStyle='#3A2418'; g.beginPath(); g.arc(ix,-q*.005,q*.083,0,7); g.fill(); g.fillStyle='#6A4329'; g.beginPath(); g.arc(ix,-q*.005,q*.068,0,7); g.fill(); g.fillStyle='#0A0710'; g.beginPath(); g.arc(ix,-q*.005,q*(.046-.016*kep(.25,.55,v)),0,7); g.fill();
        g.fillStyle='rgba(222,240,255,.95)'; g.save(); g.translate(ix+q*.008,-q*.008); g.rotate(.06); hop(-q*.026,-q*.045,q*.052,q*.09,q*.009); g.fill(); g.fillStyle='#1F67AE'; g.fillRect(-q*.026,-q*.045,q*.052,q*.017); g.fillStyle='#9DB4CC'; g.fillRect(-q*.019,-q*.018,q*.03,q*.01); if(v>.55) g.fillRect(-q*.019,-q*.001,q*.034,q*.01); g.fillStyle='#EE6C2F'; if(v>.7) g.fillRect(-q*.019,q*.02,q*.038,q*.013); g.restore(); g.fillStyle='#fff'; g.beginPath(); g.arc(ix-q*.035,-q*.04,q*.012,0,7); g.fill(); g.fillStyle='rgba(20,16,44,.3)'; g.fillRect(-q,-q,q*2,q-ry*.72); g.restore(); }
      g.strokeStyle='#100F22'; g.lineWidth=q*.022; g.beginPath(); g.moveTo(-q*.155,q*.012); g.quadraticCurveTo(0,-ry*2+q*.01*(1-mo)+(1-mo)*q*.06,q*.155,q*.012); g.stroke();
      g.restore(); });
    g.restore(); },

  /* 5 · tin nhắn lần lượt hiện ra trên tay */
  function(v){ var q=Q, n=v-.42, k=em(kep(-.2,2.9,v)), z=.88+.2*k, bz=0; [0,.72,1.4].forEach(function(a){ if(n>a&&n<a+.3) bz=1-(n-a)/.3; }); phong(1); quang(W/2,H/2,q*1.15,'130,185,255',.36);
    g.save(); g.translate(W/2+bz*rung(v*2,1)*3.4*s,H*.5+bz*rung(v*2,6)*2.4*s+(1-ra(kep(0,.45,v)))*H*.12-k*q*.05); g.rotate(-.1+.13*k); g.scale(z,z);
    banTay(q,0); dtM(q,n,1); banTay(q,1); dan('cai',q*.3,q*.47+Math.sin(v*3)*q*.006,q*.0023,-.42-.07*bz); g.restore(); var bd=kep(2,2.6,v); if(bd>0) phu('rgba(60,8,30,'+.22*bd+')',-H); },

  /* 6 · ngón cái hạ xuống thật chậm, cái bẫy thép há ra quanh nút bấm */
  function(v){ var q=Q, nh=v*(1+.35*v), tim=Math.pow(Math.max(0,Math.sin(nh*P*2/.62)),6), k=em(kep(-.25,2,v)), z=2.02+.5*k+.045*tim, lo=em(kep(.35,1.6,v)), i; phong(.5);
    g.save(); g.translate(W/2+rung(v,3)*lo*2.4*s,H*.45+rung(v,9)*lo*2*s); g.rotate(.07-.2*k); g.scale(z,z); g.translate(0,-q*.3); dtM(q,v+2.2,1); g.restore();
    var x=W/2+q*(.43-.33*k), y=H*.45+q*(.74-.53*k)+Math.sin(v*9)*1.5*s;
    /* vùng tối lan ra và cái bẫy kẹp bằng thép */
    if(lo>0){ quang(W/2,H*.45,q*(.3+.75*lo),'30,8,40',.5*lo); bay6(q,lo,v,tim); }
    g.fillStyle='rgba(20,16,40,.3)'; g.beginPath(); g.ellipse(x-q*.03,y+q*(.02+.1*(1-k)),q*.15,q*.09,-.6,0,7); g.fill(); dan('cai',x,y,q*.0047,-.62+.08*k);
    /* mồ hôi lạnh trên ngón tay */
    var mh=kep(.6,1.5,v); if(mh>0){ g.fillStyle='rgba(214,238,255,.9)'; g.beginPath(); g.ellipse(x+q*(.2+.03*mh),y+q*(.2+.13*mh),q*.012,q*.019,-.3,0,7); g.fill(); }
    var vd=g.createRadialGradient(W/2,H*.45,q*.34,W/2,H*.45,Math.max(W,H)*.66); vd.addColorStop(0,'rgba(90,4,26,0)'); vd.addColorStop(1,'rgba(70,4,24,'+(.6+.3*tim)+')'); g.fillStyle=vd; g.fillRect(-W,-H,W*3,H*3);
    if((v>.62&&v<.74)||(v>1.12&&v<1.22)||v>1.56) nhieu(v); },

  /* 7 · Shin lao vào chặn tay, cái bẫy vỡ tan */
  function(v){ var q=Q, a=ra(kep(0,.18,v)), dap=v>.15?Math.exp(-(v-.15)*5):0, day=ra(kep(.15,.6,v)), i; g.save(); g.translate(rung(v*1.3,2)*17*s*dap,rung(v*1.3,7)*15*s*dap); phong(.8);
    g.save(); g.translate(W/2,H*.45); g.rotate(-.13-.05*day); var zp=2.52-.72*day; g.scale(zp,zp); g.translate(0,-q*.3); dtM(q,4.2,1); g.restore();
    if(v>.15) quang(W/2,H*.5,q*1.5,'255,214,110',.7*Math.exp(-(v-.15)*3)+.12); else bay6(q,1-.5*kep(.02,.15,v),v,1);
    dan('cai',W/2+q*(.1+.42*day),H*.45+q*(.21+.42*day),q*.0047,-.54+.5*day);
    g.save(); g.translate(W/2,H*.48); for(i=0;i<30;i++){ var go=i/30*P*2+rnd(i)*.2, r0=q*(.5+.22*rnd(i+4)), r1=Math.max(W,H); g.fillStyle=(i%2?'rgba(31,103,174,':'rgba(255,190,60,')+(.6*dap+.12)*(v>.13?1:0)+')'; g.beginPath(); g.moveTo(Math.cos(go)*r0,Math.sin(go)*r0); g.lineTo(Math.cos(go-.022)*r1,Math.sin(go-.022)*r1); g.lineTo(Math.cos(go+.022)*r1,Math.sin(go+.022)*r1); g.fill(); }
    /* vòng sóng và mảnh vỡ của cái bẫy */
    if(v>.15){ var so=kep(.15,.75,v); g.strokeStyle='rgba(255,255,255,'+(1-so)+')'; g.lineWidth=q*.05*(1-so); g.beginPath(); g.arc(0,0,q*(.15+1.1*ra(so)),0,7); g.stroke(); for(i=0;i<34;i++){ var g2=rnd(i+60)*P*2, xa=q*(.12+ra(kep(.15,1.2,v))*(.35+.95*rnd(i+70))), co=q*(.018+.035*rnd(i+80))*(1-kep(.6,1.3,v)); g.save(); g.translate(Math.cos(g2)*xa,Math.sin(g2)*xa+kep(.15,1.3,v)*kep(.15,1.3,v)*q*.4); g.rotate(v*9*(rnd(i)-.5)+i); g.fillStyle=i%3?'#4D556E':'#AEB7CF'; g.strokeStyle='#12141F'; g.lineWidth=q*.006; g.beginPath(); g.moveTo(-co,-co*.5); g.lineTo(co*.9,-co); g.lineTo(co*.4,co); g.closePath(); g.fill(); g.stroke(); g.restore(); } } g.restore();
    var sz=q*.0092*(1+.1*Math.sin(kep(.15,.6,v)*P*2)*dap*2), sx=-q*.75+(W/2+q*.75)*a; if(v<.22) for(i=4;i>0;i--) dan('shinB',sx-sz*50-i*q*.13*(1-a*.6),H*.5-sz*52,sz,(1-a)*-.35,.16); dan('shinB',sx-sz*50,H*.5-sz*52-Math.sin(kep(.2,.7,v)*P)*q*.03,sz,(1-a)*-.35);
    var p=kep(.22,.4,v); if(p>0){ var e=ra(p)*(1+.16*Math.sin(p*P)); g.save(); g.translate(W/2,H*.17); g.rotate(-.07); g.scale(e,e); g.fillStyle='#FFD257'; g.strokeStyle='#17324D'; g.lineWidth=4*s; g.beginPath(); for(i=0;i<28;i++){ var rr=i%2?1:.83, an=i/28*P*2; g[i?'lineTo':'moveTo'](Math.cos(an)*q*.44*rr,Math.sin(an)*q*.2*rr); } g.closePath(); g.fill(); g.stroke(); chu('Khoan đã!',0,q*.005,q*.12,'#17324D',800,'center'); g.restore(); }
    /* dấu đã chặn đóng xuống */
    var c=kep(.72,.86,v); if(c>0){ var ec=1+(1-ra(c))*1.6, rc=v>.84?Math.exp(-(v-.84)*12)*rung(v*2,4)*5*s:0; g.save(); g.globalAlpha*=Math.min(1,c*2); g.translate(W/2+rc,H*.79); g.rotate(-.06); g.scale(ec,ec); g.fillStyle='#fff'; hop(-q*.3,-q*.075,q*.6,q*.15,q*.03); g.fill(); g.strokeStyle='#14875A'; g.lineWidth=q*.016; g.stroke(); chu('ĐÃ CHẶN',0,q*.004,q*.088,'#14875A',800,'center'); g.restore(); }
    g.restore(); if(v>.13&&v<.3) phu('rgba(255,255,255,'+(.6*(1-(v-.13)/.17))+')',-H); },

  /* 8 · màn hình tắt; đèn soi của Shin quét tới tên trạm */
  function(v){ var q=Q, tat=kep(0,.16,v), i; phu('#070914',-H); if(v<.34){ var c=1-ra(kep(0,.3,v)); g.fillStyle='rgba(214,234,255,'+c+')'; g.fillRect(W/2-W*.5*(.1+.9*c),H*.45-Math.max(1.5*s,H*.3*Math.pow(1-tat,2)),W*(.1+.9*c),Math.max(3*s,H*.6*Math.pow(1-tat,2))); }
    var k=em(kep(.25,.85,v)), mo=em(kep(.72,1.15,v)), lx=W/2-q*.55*(1-k)+Math.sin(k*P)*q*.16, ly=H*.43-q*.42*(1-k), R=q*(.16*em(kep(.15,.38,v))+.24*mo), hien=em(kep(.15,.38,v)); if(hien<=0) return;
    /* luồng đèn từ kính lúp của Shin */
    var sx=W/2, sy=H*.8; g.fillStyle='rgba(255,226,150,'+.1*hien+')'; g.beginPath(); g.moveTo(sx-q*.03,sy-q*.2); g.lineTo(lx-R,ly); g.lineTo(lx+R,ly); g.lineTo(sx+q*.03,sy-q*.2); g.fill();
    g.save(); g.beginPath(); g.ellipse(lx,ly,R*(1+.5*mo),R,0,0,7); g.clip(); var n=g.createRadialGradient(lx,ly,0,lx,ly,R*1.5); n.addColorStop(0,'#FFEFC0'); n.addColorStop(1,'#F2B95A'); g.fillStyle=n; g.fillRect(-W,-H,W*3,H*3);
    chu('TRẠM 06',W/2,H*.43-q*.095,q*.07,'#A84A16',700,'center'); chu(aiOf(6).vn,W/2,H*.43+q*.025,q*.13,'#17324D',800,'center'); g.restore();
    dan('shinS',sx-q*.0052*50,sy-q*.0052*52+(1-ra(kep(.3,.7,v)))*q*.5,q*.0052,.03*Math.sin(v*4)); }
  ];

  var k=0, M=DEMM, CH=[0,.22,.34,.24,.26,.24,0,0]; while(k<7&&t>=M[k+1]) k++;
  var chieu=function(i){ g.save(); CANH[i](t-M[i]); g.restore(); };
  g.setTransform(B.r,0,0,B.r,0,0); g.globalAlpha=1; var h=CH[k]?(t-M[k])/CH[k]:1;
  if(h<1){ chieu(k-1); g=B.g2; g.setTransform(B.r,0,0,B.r,0,0); g.globalAlpha=1; chieu(k); g=B.g; g.globalAlpha=em(h); g.drawImage(B.c2,0,0,W,H); g.globalAlpha=1; } else chieu(k);
  if(!B.vg){ B.vg=g.createRadialGradient(W/2,H*.47,Math.min(W,H)*.4,W/2,H*.47,Math.sqrt(W*W+H*H)*.56); B.vg.addColorStop(0,'rgba(4,6,18,0)'); B.vg.addColorStop(1,'rgba(4,6,18,.5)'); } g.fillStyle=B.vg; g.fillRect(0,0,W,H);
  if(t<.45){ g.globalAlpha=1-kep(0,.45,t); g.fillStyle='#070914'; g.fillRect(0,0,W,H); } var m=em(kep(DEMT-.4,DEMT,t)); if(m>0){ g.globalAlpha=m; g.fillStyle='#F4FAFE'; g.fillRect(0,0,W,H); } g.globalAlpha=1;
}
BAYF[6]={T:DEMT, ve:demVe, hinh:demHinh, san:demBien, tieng:'dem', mau:'#0C1230', ten:'Phim ngắn: Tin nhắn lúc nửa đêm', lai:'Xem lại phim Tin nhắn lúc nửa đêm'};
