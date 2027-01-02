/* TK · Hành trang sang Nhật · tk/bay.js · CHUYẾN BAY từ Trạm 01 sang Trạm 02, phim ngắn 15 giây, 8 cảnh quay.
   Vẽ trên canvas theo thời gian: bayVe(t) vẽ đúng một khung ở giây thứ t, nên muốn xem khung nào cũng được.
   Mốc từng cảnh ở BAYM: cận cảnh Shin bên cửa sổ · cận cảnh bánh xe · toàn cảnh cất cánh · trên biển mây ·
   từ trong khoang nhìn xuống biển · bay vào bờ biển Nhật · bánh xe chạm đường băng · dừng trước Trạm 02.
   Tiếng đi theo đúng các mốc này (TIENG.bay trong tk/pin.js). Tự hiện mỗi lần bấm vào Trạm 02, có nút Bỏ qua (go() trong tk/engine.js). */
/* Phim chiếu trước khi vào trạm: BAYF[số trạm]={T: dài mấy giây, ve(t), hinh(), san(B) chuẩn bị thêm, tieng, mau, ten, lai: chữ nút xem lại}.
   Phim Trạm 06 ở tk/dem.js. Máy chiếu chung (bayChieu) ở cuối tệp này. */
var BAYF={};
var BAY=null, BAYT=15, BAYM=[0,1.6,2.9,5,7.1,9.9,11.9,12.7];

/* ---------- Hình: mỗi hình [khung x, y, rộng, cao, cỡ vẽ lớn nhất, nội dung SVG] ---------- */
function bayHinh(){
  var H={}, cay=function(k){ return treeDefs()+'<use href="#t'+k+'"/>'; }, lm=function(n){ return '<g>'+lmArt(n)+'</g>'; };
  var cua=''; for(var i=0;i<8;i++) cua+='<path d="M'+(-72+i*14)+'-9q3.500-2.500 7 0 .8 4 0 7.500-3.500 1.500-7 0-.8-3.500 0-7.500z" fill="#7DB4E0"/>';
  /* máy bay nhìn ngang, mũi quay sang phải, Shin ngồi ở cửa sổ lớn */
  H.may=[-132,-68,264,112,1.9,
    '<linearGradient id="btg" x1="0" y1="0" x2="0" y2="1"><stop offset=".1" stop-color="#fff"/><stop offset=".55" stop-color="#F4F8FC"/><stop offset="1" stop-color="#B9CCE0"/></linearGradient><path d="M20-20Q4-44-10-55-20-57-27-53-18-36-14-20Z" fill="#B9CBE0" stroke="#3E5488" stroke-width="2" stroke-linejoin="round"/>'+
    '<path d="M-62-20Q-84-52-100-63-113-65-123-59-112-34-106-10Z" fill="#D5553F" stroke="#8C2F20" stroke-width="2" stroke-linejoin="round"/><circle cx="-102" cy="-42" r="6.500" fill="#FFE3A0"/>'+
    '<path d="M-118-8Q-100-23-58-25H58Q98-23 117-3 121 5 106 10 82 18 40 19H-50Q-96 13-118-8Z" fill="url(#btg)" stroke="#3E5488" stroke-width="2.200" stroke-linejoin="round"/>'+
    '<path d="M-106 1Q-40 9 30 9T117 2Q115 7 106 10 82 18 40 19H-50Q-84 15-106 1Z" fill="#3B85C6" opacity=".9"/><path d="M-92-16Q-60-21 50-21" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>'+cua+
    '<path d="M87-17Q101-13 108-4 99-1 86-4 84-11 87-17Z" fill="#33506F"/><path d="M92-13q6 2 9 5" stroke="#9CC8EC" stroke-width="2" stroke-linecap="round" fill="none"/>'+
    '<clipPath id="bcs"><circle cx="60" cy="-5" r="13.500"/></clipPath><circle cx="60" cy="-5" r="14.500" fill="#CDE6F8"/><g clip-path="url(#bcs)">'+hau('cheer').replace('<svg ','<svg x="42" y="-20" width="36" height="36" ')+'</g><circle cx="60" cy="-5" r="14.500" fill="none" stroke="#3E5488" stroke-width="2.600"/>'+
    '<path d="M-82-7Q-104-5-121 3-124 7-117 8-96 6-74-1Z" fill="#E58672" stroke="#8C2F20" stroke-width="1.800" stroke-linejoin="round"/>'+
    '<path d="M-6 13q14-4 30 0 3 7 0 14-16 4-30 0-5-7 0-14z" fill="#2B5596" stroke="#1F3F73" stroke-width="1.800"/><path d="M24 13q5 7 0 14-4-7 0-14z" fill="#9CC8EC"/>'+
    '<path d="M16 5Q-10 26-34 36-46 39-54 35-40 20-28 5Q-8 1 16 5Z" fill="#E3ECF6" stroke="#3E5488" stroke-width="2" stroke-linejoin="round"/><path d="M-34 36Q-46 39-54 35L-47 27Q-36 31-26 32Z" fill="#D5553F"/>'];
  var banh=function(x){ return '<path d="M'+x+' 0V13" stroke="#5B6C86" stroke-width="4" stroke-linecap="round"/><circle cx="'+x+'" cy="17" r="6.500" fill="#2F3A4D"/><circle cx="'+x+'" cy="17" r="2.400" fill="#C9D5E2"/>'; };
  H.banh=[-34,-2,126,28,1.9,banh(-24)+banh(-12)+banh(80)];
  /* máy bay nhìn từ phía sau và trên cao */
  var canh='<path d="M10-24Q60-2 102 21 108 27 103 34 58 20 10 17Z" fill="#EDF3F9" stroke="#3E5488" stroke-width="2" stroke-linejoin="round"/><path d="M88 13Q96 17 102 21 108 27 103 34L90 30Z" fill="#D5553F"/><path d="M38-16q7-4 13 0 2 12 0 24-7 3-13 0-2-12 0-24z" fill="#2B5596" stroke="#1F3F73" stroke-width="1.600"/><path d="M6 43Q26 50 40 60 42 66 37 69 20 64 6 62Z" fill="#E58672" stroke="#8C2F20" stroke-width="1.800" stroke-linejoin="round"/>';
  H.lung=[-112,-82,224,160,1.7,canh+'<g transform="scale(-1 1)">'+canh+'</g>'+
    '<path d="M0-76Q13-66 14-34V34Q11 60 0 70-11 60-14 34V-34Q-13-66 0-76Z" fill="#fff" stroke="#3E5488" stroke-width="2.200"/><path d="M-8-58Q0-66 8-58 6-52 0-52T-8-58Z" fill="#33506F"/><path d="M-9-40V34M9-40V34" stroke="#3B85C6" stroke-width="2.600" stroke-linecap="round" stroke-dasharray="1 7"/>'+
    '<path d="M0 12Q5 30 5 66 0 72-5 66-5 30 0 12Z" fill="#D5553F" stroke="#8C2F20" stroke-width="1.800"/><circle cx="0" cy="45" r="3" fill="#FFE3A0"/>'];
  /* Việt Nam */
  H.nui=[-150,-130,300,134,1,'<path d="M-146 4Q-140-50-116-66-98-76-88-40-82-10-74 4Z" fill="#9CC3A8"/><path d="M-90 4Q-84-92-46-120-14-128 2-50 8-16 14 4Z" fill="#83B394"/><path d="M0 4Q8-60 40-84 66-92 78-40 84-12 92 4Z" fill="#9CC3A8"/><path d="M74 4Q82-34 106-46 130-50 144 4Z" fill="#8CBB9C"/><path d="M-52-104q10 20 4 50M-110-50q6 14 2 30M44-70q8 16 4 36M108-34q5 10 2 20" stroke="#6B9F7E" stroke-width="4" fill="none" stroke-linecap="round" opacity=".6"/>'];
  H.ga=[-132,-96,264,100,1.1,
    '<path d="M62 2Q68-30 64-66q10-3 20 0-4 36 2 68z" fill="#F8EFD9" stroke="#8C7350" stroke-width="1.800"/><path d="M58-66q-4-9 0-19 16-7 32 0 4 10 0 19-16 4-32 0z" fill="#9CC8EC" stroke="#46629C" stroke-width="2"/><path d="M56-85q18-10 36 0-2-7-18-8t-18 8z" fill="#2B5596"/>'+
    '<path d="M-124 3Q-126-24-120-36-60-54 40-34 44-16 42 3Z" fill="#F8EFD9" stroke="#8C7350" stroke-width="1.800"/><path d="M-130-33Q-60-62 50-33 46-27 40-29-60-50-122-27-130-27-130-33Z" fill="#D5553F"/>'+
    [-110,-84,-58,-32,-6,20].map(function(x){ return '<path d="M'+x+'-22q9-3 17 0 1 9 0 17-9 2-17 0-1-8 0-17z" fill="#8CC2E8" stroke="#46629C" stroke-width="1.300"/>'; }).join('')];
  var ng=function(x,ao,non,cls){ return '<g transform="translate('+x+' 0)"><path d="M-4 0v-12h8V0z" fill="#3F4E6B"/><path d="M-7-10Q-8-25 0-26 8-25 7-10 0-8-7-10Z" fill="'+ao+'"/><path d="M6-22Q12-28 12-37" stroke="'+ao+'" stroke-width="4" stroke-linecap="round" fill="none"/><circle cx="12" cy="-39" r="2.600" fill="#F0BF95"/><circle cy="-32" r="7" fill="#F0BF95"/>'+
    (non?'<path d="M-12-33Q-4-41 0-46 4-41 12-33 0-29-12-33Z" fill="#F1DDA6" stroke="#B59A5A" stroke-width="1"/>':'<path d="M-7.500-31Q-8-40 0-40 8-40 7.500-31 4-36-2-35-6-35-7.500-31Z" fill="#2B2430"/>')+'</g>'; };
  H.ngA=[-14,-48,32,50,1.2,ng(0,'#E0558E',1)]; H.ngB=[-14,-48,32,50,1.2,ng(0,'#3B85C6',0)]; H.ngC=[-14,-48,32,50,1.2,ng(0,'#14A874',0)];
  H.tre=[-28,-58,56,64,2.2,cay('Tre')]; H.cay=[-24,-40,48,46,2.2,cay('Cay')];
  /* Nhật Bản */
  H.sak=[-22,-42,44,48,2.6,cay('Sak')]; H.mat=[-24,-42,48,48,2.4,cay('Mat')];
  H.tram=[-76,-52,152,92,1.9,mapDefs()+lm(2)]; H.nha=[-70,-66,140,104,1,lm(3)]; H.xuong=[-66,-74,132,112,1,lm(4)]; H.pho=[-72,-96,144,136,1,lm(5)];
  /* trên biển */
  H.may0=[-30,-20,60,34,3.6,'<path d="M-19 8c-9 0-11-10-3-13 1-9 12-11 17-5 5-8 19-8 23 1 8-1 12 6 9 12-1 3-5 5-9 5z" fill="#fff"/><path d="M-19 8c-5 0-8-3-8-6 8 4 34 4 54 0 0 4-4 6-9 6z" fill="#DCEAF6"/>'];
  H.buom=[-32,-44,64,58,2.2,sail()];
  H.ca=[-20,-9,46,20,2.2,'<path d="M10-1L23-6 21 1 24 7 10 2z" fill="#4F7FB8"/><path d="M-18 0Q-4-10 14-.5L14 2Q-4 9-18 0z" fill="#4F7FB8"/><path d="M-4 3l3 4 4-4z" fill="#3A6699"/><circle cx="-11" cy="-1" r="1.200" fill="#fff"/>'];
  H.hac=[-30,-28,60,40,1.5,crane(0,0,1)];
  /* Shin: nhìn từ ngoài cửa sổ và nhìn từ phía sau khi đang áp vào cửa kính */
  ['hi','cheer'].forEach(function(m){ H['shin_'+m]=[0,0,100,100,2.2,hau(m).replace('<svg ','<svg x="0" y="0" width="100" height="100" ')]; });
  H.shinS=[-62,-66,124,140,1.7,'<path d="M-34-4Q-52-16-50-36-44-44-37-36-30-20-22-10ZM34-4Q52-16 50-36 44-44 37-36 30-20 22-10Z" fill="#E08E24" stroke="#A8641A" stroke-width="2.400" stroke-linejoin="round"/><path d="M-6-40Q-14-56-6-62 0-56-1-46 2-60 10-60 12-50 6-40Z" fill="#E08E24" stroke="#A8641A" stroke-width="2.200" stroke-linejoin="round"/><path d="M0-46Q40-46 44 0 48 48 30 76H-30Q-48 48-44 0-40-46 0-46Z" fill="#F5A93B" stroke="#A8641A" stroke-width="2.600"/><path d="M-30-22Q-20-38-4-38" stroke="#FFD08A" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-44 10Q0 24 44 10L45 24Q0 38-45 24Z" fill="#2459A6" stroke="#173F78" stroke-width="2"/><path d="M-6 24Q-20 30-22 46-12 50-6 44L0 30 6 46Q14 50 22 44 18 30 6 24Z" fill="#2F6CC0" stroke="#173F78" stroke-width="2" stroke-linejoin="round"/>'];
  /* bản mờ cho tiền cảnh, như ống kính lấy nét ở xa */
  H.may0m=H.may0.slice(); H.may0m[4]=.28; H.sakm=H.sak.slice(); H.sakm[4]=.3; H.trem=H.tre.slice(); H.trem[4]=.3; H.caym=H.cay.slice(); H.caym[4]=.3;
  H.hoa=[-3,-6,14,14,2.5,'<path d="M0 0q4-3 5 1-1 4-5 3-2-2 0-4z" fill="#F09DB6"/>'];
  H.hoam=H.hoa.slice(); H.hoam[4]=.5;
  return H;
}
/* đổi SVG thành ảnh điểm sẵn, mỗi khung hình chỉ còn dán ảnh nên máy yếu vẫn mượt */
function bayNap(B, cb){
  var H=B.f.hinh(), ks=Object.keys(H), left=ks.length;
  ks.forEach(function(k){ var h=H[k], r=B.s*B.r*h[4], m=new Image(), w=Math.ceil(h[2]*r), c=Math.ceil(h[3]*r);
    m.onload=function(){ try{ var v=document.createElement('canvas'); v.width=w; v.height=c; v.getContext('2d').drawImage(m,0,0,w,c); B.h[k]={v:v,x:h[0],y:h[1],w:h[2],c:h[3]}; }catch(e){} if(!--left) cb(); };
    m.onerror=function(){ if(!--left) cb(); };
    m.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+c+'" viewBox="'+h.slice(0,4).join(' ')+'">'+h[5]+'</svg>'); });
}

/* ---------- Vẽ một khung ---------- */
function bayVe(t){
  var B=BAY; if(!B) return; var g=B.g, W=B.W, H=B.H, s0=B.s, s=s0, P=Math.PI, Q=Math.min(W,H*.56);
  var kep=function(a,b,x){ x=(x-a)/(b-a); return x<0?0:x>1?1:x; }, em=function(x){ return x*x*x*(x*(x*6-15)+10); }, ra=function(x){ return 1-Math.pow(1-x,3); };
  var rnd=function(i){ var v=Math.sin(i*127.1+11.7)*43758.5453; return v-Math.floor(v); }, du=function(a,b){ return ((a%b)+b)%b; };
  var rung=function(v,i){ return Math.sin(v*31+i)*.5+Math.sin(v*47.3+i*2.1)*.3+Math.sin(v*71+i*3.7)*.2; };
  var dan=function(k,x,y,z,q,a){ var h=B.h[k]; if(!h) return; g.save(); g.translate(x,y); if(q) g.rotate(q); g.scale(z,z); if(a!=null) g.globalAlpha*=Math.max(0,a); g.drawImage(h.v,h.x,h.y,h.w,h.c); g.restore(); };
  var doc=function(y0,y1,a){ var r=g.createLinearGradient(0,y0,0,y1); a.forEach(function(c,i){ r.addColorStop(c[1]==null?i/(a.length-1):c[1],c[0]); }); return r; };
  var phu=function(f,y,c){ g.fillStyle=f; g.fillRect(-W,y,W*3,c||H*3); };
  var troi=function(a,y){ phu(a[0][0],-H*2); phu(doc(0,y,a),0); };
  var tron=function(x,y,r,f){ g.fillStyle=f; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); };
  /* hàng hình lặp lại theo chiều ngang, trôi theo máy quay; cx là mép trái khung tính theo mét của cảnh */
  var hang=function(ks,cach,par,cx,y,z,a){ var d=cach*s, o=cx*par*s, i0=Math.floor((o-W*.3)/d)-1, i, n=Math.ceil(W*1.6/d)+3;
    for(i=i0;i<i0+n;i++){ var r=rnd(i+cach); dan(ks[Math.floor(rnd(i*3+7)*ks.length)],i*d-o+r*d*.5,y+r*4*s,z*s*(.8+.4*rnd(i+50)),0,a); } };
  var duong=function(y,cx,co,co2){ phu(co,y-30*s); phu('#F3F6EE',y-7*s,48*s); phu('#8E9BB0',y-4*s,42*s); phu(co2,y+41*s);
    g.fillStyle='#fff'; var d=70*s, o=du(cx*s,d), i; for(i=-1;i<W/d+2;i++) g.fillRect(i*d-o,y+19*s,36*s,4*s); };
  var may=function(x,y,q,bx,a){ g.save(); g.translate(x,y); g.rotate(q); if(bx>0){ g.save(); g.translate(0,14*s*a); dan('banh',0,0,s*a,0,bx); g.restore(); } dan('may',0,0,s*a); g.restore(); };
  var ten=function(c,a,y){ if(a<=0) return; var f=Math.round(34*s0), x; g.save(); g.globalAlpha*=a; g.font='800 '+f+'px "Be Vietnam Pro",sans-serif'; g.textAlign='center'; g.textBaseline='middle'; if('letterSpacing' in g) g.letterSpacing=(3+2*a)*s0+'px';
    g.shadowColor='rgba(18,58,104,.6)'; g.shadowBlur=16*s0*B.r; g.fillStyle='#fff'; g.fillText(c,W/2,y); g.shadowBlur=5*s0*B.r; g.fillText(c,W/2,y); g.restore(); };

  /* ----- biển nhìn từ trên cao: chiếu phối cảnh, d là khoảng cách tới máy quay ----- */
  var bien=function(o){ var tz=o.tz||0, ox=o.ox||0, hz=o.hz, F=o.F, i;
    var px=function(x,d){ return W/2+(x-ox)*F/d; }, py=function(d,h){ return hz+(1-(h||0))*F/d; }, V=[];
    phu(doc(hz,H,[['#E4F2FB',0],['#B5DAF4',.12],['#79B6E6',.55],['#5C9FD8',1]]),hz);
    /* nắng lấp lánh trên mặt biển, dưới mặt trời */
    for(i=0;i<46;i++){ var d1=1.3+Math.pow(rnd(i+500),1.8)*9, l=Math.sin(t*5+i*2.3); if(l<0) continue; var xn=o.nang*W+(rnd(i+560)-.5)*W*(.16+.34/d1), w1=F*.05/d1*(1+rnd(i)); g.fillStyle='rgba(255,246,214,'+(.75*l)+')'; g.beginPath(); g.ellipse(xn,py(d1),w1,Math.max(.7,w1*.13),0,0,7); g.fill(); }
    var R=5; g.lineCap='round'; for(i=0;i<300;i++){ var d=du(rnd(i)*9.4-tz,9.4)+.8, x=du(rnd(i+300)*R-ox,R)-R/2+ox, X=px(x,d), w=.055*F/d; if(X<-w||X>W+w) continue; var Y=py(d)+Math.sin(t*3+i)*s, mo=Math.min(1,(9.6-d)/3)*Math.min(1,(d-.8)*3); g.strokeStyle='rgba(255,255,255,'+(.72*mo)+')'; g.lineWidth=Math.max(.8,w*.1); g.beginPath(); g.moveTo(X-w,Y); g.quadraticCurveTo(X-w/2,Y-w*.5,X,Y); g.quadraticCurveTo(X+w/2,Y+w*.5,X+w,Y); g.stroke(); }
    (o.dao||[]).forEach(function(r,j){ var d=r[1]-tz; if(d<.7) return; [['#E4F4FC',1.35],['#F7EBC4',1.14],['#C2D993',1]].forEach(function(m){ g.fillStyle=m[0]; g.beginPath(); g.ellipse(px(r[0],d),py(d),r[2]*m[1]*F/d,r[2]*m[1]*.65*F/d/d,0,0,7); g.fill(); }); V.push([d,j%2?'mat':'cay',r[0]-.1,.0062,0,1,0],[d-.03,'cay',r[0]+.12,.0052,0,1,0]); });
    if(o.bo!=null){ var bo=function(x){ var c=o.bo; return c+.16*Math.sin(x*2.3+c)+.09*Math.sin(x*5.1+1)+.35*Math.sin(x*.7+c*2); };
      [[.32,'#E4F4FC'],[.1,'#F7EBC4'],[0,'#CFE0A4']].forEach(function(m){ g.fillStyle=m[1]; g.beginPath(); g.moveTo(-W*2,hz); for(var x=-14;x<=14;x+=(Math.abs(x)<2?.08:.4)){ var d=Math.max(.5,bo(x)-tz-m[0]); g.lineTo(px(x,d),py(d)); } g.lineTo(W*3,hz); g.closePath(); g.fill(); }); }
    (o.vat||[]).forEach(function(v){ V.push([v[2]-tz,v[0],v[1],v[3],v[4]||0,v[5]==null?1:v[5],v[6]||0]); });
    V.filter(function(v){ return v[0]>.62&&v[0]<15; }).sort(function(a,c){ return c[0]-a[0]; }).forEach(function(v){ dan(v[1],px(v[2],v[0]),py(v[0],v[4]),v[3]*F/v[0],v[6],v[5]*Math.min(1,(15-v[0])/2)*Math.min(1,(v[0]-.62)/.35)); });
    phu(doc(hz-14*s,hz+H*.15,[['rgba(240,247,251,0)',0],['rgba(240,247,251,.9)',.13],['rgba(240,247,251,0)',1]]),hz-14*s,H*.15+14*s);
  };
  var ca=function(x,z,l){ var j=du(t*.75+l,1.4)/.9; return j<1?[['ca',x+j*.16,z,.0042,Math.sin(j*P)*.12,Math.min(1,Math.sin(j*P)*4),(j-.5)*1.7]]:[]; };

  /* ----- cận cảnh bánh xe, dùng cho lúc cất cánh và lúc chạm đất ----- */
  var banhXe=function(v,ha){
    var q=Q, gy=H*.7, r=q*.2, di=ha?q*(5.2*v-.9*v*v):q*(2.2*v+1.9*v*v), h=ha?Math.max(0,.24-v)*q*1.1:Math.pow(Math.max(0,v-.72),2)*q*1.5, nh=ha&&v>.24?Math.sin((v-.24)*20)*Math.exp(-(v-.24)*7)*q*.025:0;
    var ru=(ha?(v>.24?Math.exp(-(v-.24)*4)*7:1):1+v*3.2*(h>0?Math.max(0,1-h/q*8):1))*s0; g.save(); g.translate(rung(t,1)*ru*.6,rung(t,5)*ru+(ha?0:h*.35)); var zz=1.06+.06*v; g.translate(W/2+q*.07,gy); g.scale(zz,zz); g.translate(-W/2,-gy);
    troi(ha?[['#9CCDEE'],['#DDEEF8'],['#FFE6E6']]:[['#6FA9D8'],['#F6D2A6'],['#FFE8C6']],gy);
    if(!ha) tron(W*.16,gy-q*.34,q*.075,'#FFD27A');
    hang(ha?['sakm']:['caym','trem'],58,1,di*.55/s,gy-16*s,2.7); phu(ha?'#BBD58F':'#9DBB76',gy-22*s);
    phu(doc(gy-10*s,H*1.05,[['#A3AFC0'],['#76849A']]),gy-10*s);
    /* mặt đường lướt nhanh */
    for(var i=0;i<34;i++){ var k=Math.pow(rnd(i+3),1.5), y=gy-4*s+k*(H-gy)*1.05, toc=1+k*2.2, L=q*(.25+.5*rnd(i+9))*(ha?1.1:.35+v*.9)*toc, x=W*1.5-du(di*toc+rnd(i+40)*W*3,W*2+L*2)+L; g.fillStyle=i%3?'rgba(255,255,255,.16)':'rgba(40,54,78,.14)'; g.fillRect(x-L,y,L,(1.5+k*4)*s); }
    var dv=q*1.5, ov=du(di*1.9,dv); g.fillStyle='#fff'; for(i=-1;i<W/dv+2;i++){ g.beginPath(); g.moveTo(i*dv-ov,gy+q*.3); g.lineTo(i*dv-ov+q*.8,gy+q*.3); g.lineTo(i*dv-ov+q*.84,gy+q*.36); g.lineTo(i*dv-ov-q*.02,gy+q*.36); g.fill(); }
    g.fillStyle='rgba(26,43,66,'+(.34/(1+h/q*7))+')'; g.beginPath(); g.ellipse(W/2-q*.1,gy+q*.02,q*(.42+h/q*.5),q*.045,0,0,7); g.fill();
    /* bụng máy bay */
    g.save(); g.translate(W/2,gy-h+nh); g.rotate(ha?-.03:-.05*kep(.55,1.2,v)); var by=-q*.72;
    g.fillStyle=doc(by-q*.9,by+q*.14,[['#FFFFFF'],['#F2F6FA'],['#A9BED6']]); g.beginPath(); g.moveTo(-W*2,-H*2); g.lineTo(-W*2,by-q*.02); g.quadraticCurveTo(0,by+q*.28,W*2,by-q*.1); g.lineTo(W*2,-H*2); g.fill(); g.strokeStyle='#3E5488'; g.lineWidth=3*s0; g.stroke();
    g.strokeStyle='#3B85C6'; g.lineWidth=q*.07; g.beginPath(); g.moveTo(-W*2,by-q*.2); g.quadraticCurveTo(0,by+q*.08,W*2,by-q*.28); g.stroke();
    /* càng và hai bánh */
    g.strokeStyle='#4A5A74'; g.lineWidth=q*.075; g.lineCap='round'; g.beginPath(); g.moveTo(-q*.1,by+q*.05); g.lineTo(-q*.1,-r); g.stroke(); g.strokeStyle='#C6D2DF'; g.lineWidth=q*.035; g.beginPath(); g.moveTo(-q*.1,by+q*.05); g.lineTo(-q*.1,-r*1.5); g.stroke(); g.strokeStyle='#4A5A74'; g.lineWidth=q*.03; g.beginPath(); g.moveTo(q*.16,by+q*.05); g.lineTo(-q*.08,-r*1.35); g.stroke(); g.lineWidth=q*.045; g.beginPath(); g.moveTo(-r*1.55,-r); g.lineTo(r*.6,-r); g.stroke();
    [-r*1.6,r*.62].forEach(function(x){ g.save(); g.translate(x,-r); tron(0,0,r,'#252E3E'); g.strokeStyle='#465268'; g.lineWidth=r*.1; g.beginPath(); g.arc(0,0,r*.84,0,7); g.stroke(); g.rotate((ha&&v<.24?.4:di/r)); tron(0,0,r*.55,'#DCE5EE'); tron(0,0,r*.43,'#B5C4D4'); for(var i=0;i<6;i++){ g.rotate(P/3); tron(r*.29,0,r*.085,'#55647C'); } tron(0,0,r*.13,'#F4F8FB'); g.restore(); g.strokeStyle='rgba(255,255,255,.3)'; g.lineWidth=r*.07; g.beginPath(); g.arc(x,-r,r*.92,-2.5,-1.3); g.stroke(); });
    g.restore();
    /* khói khi chạm đất, bụi khi chạy đà */
    for(i=0;i<(ha?34:12);i++){ var p=ha?(v-.24-rnd(i)*.16)/.75:du(v*2.1+i/12,1); if(p<0||p>1||(!ha&&h>q*.05)) continue; tron(W/2+(i%2?r*.5:-r*1.7)-(p*(ha?.45+rnd(i+5)*.75:1.1+rnd(i+5)*1.2)*q),gy-p*rnd(i+9)*q*.5+q*.02,q*(.03+p*(ha?.27:.07)),'rgba(255,255,255,'+((ha?.62:.3)*(1-p))+')'); }
    g.restore();
  };

  var CANH=[
  /* 1 · cận cảnh: Shin bên cửa sổ máy bay lúc bình minh */
  function(v){ var q=Q, k=em(kep(0,1.5,v)), z=1.78-.7*k, X=q*.2*(1-k), cy=H*.45, i;
    g.save(); g.translate(W/2+rung(t,2)*.5*s,cy); g.scale(z,z); g.translate(X,0);
    g.fillStyle=doc(-H*.5,H*.6,[['#FFF6E6'],['#FFFFFF'],['#EAF0F6'],['#A9BED6']]); g.fillRect(-W*2,-H,W*4,H*2.4);
    g.strokeStyle='rgba(62,84,136,.16)'; g.lineWidth=1.5*s; [-.62,.72].forEach(function(y){ g.beginPath(); g.moveTo(-W*2,y*q); g.lineTo(W*2,y*q); g.stroke(); });
    g.fillStyle='#3B85C6'; g.fillRect(-W*2,q*.82,W*4,q*.17); g.fillStyle='#D5553F'; g.fillRect(-W*2,q*1.02,W*4,q*.045);
    for(i=-3;i<=3;i++){ var x=i*q*.8; if(Math.abs(x+X)*z>W/2+q*.5*z) continue; g.fillStyle='rgba(62,84,136,.13)'; for(var n=-9;n<10;n++){ g.beginPath(); g.arc(x+q*.4,n*q*.11,1.6*s,0,7); g.fill(); }
      g.fillStyle='#C7D4E2'; g.beginPath(); g.ellipse(x,0,q*.3,q*.39,0,0,7); g.fill(); g.strokeStyle='#3E5488'; g.lineWidth=2.4*s; g.stroke();
      g.save(); g.beginPath(); g.ellipse(x,0,q*.25,q*.335,0,0,7); g.clip(); g.fillStyle=doc(-q*.35,q*.35,[['#7A5A48'],['#D9A066'],['#F4CE93']]); g.fillRect(x-q,-q,q*2,q*2);
      if(!i){ var ch=v>.75, nay=Math.abs(Math.sin(kep(.7,1.25,v)*P*2))*q*.045; dan(ch?'shin_cheer':'shin_hi',x-q*.235,-q*.2-nay,q*.0047); }
      else { g.fillStyle='#8C6B57'; g.beginPath(); g.ellipse(x+q*.06,q*.26,q*.17,q*.28,0,0,7); g.fill(); }
      /* trời và mây phản chiếu trên kính */
      g.fillStyle=doc(-q*.35,q*.3,[['rgba(160,205,238,.55)'],['rgba(255,214,160,.10)']]); g.fillRect(x-q,-q,q*2,q*2); dan('may0',x+q*.5-du(v*.34+i*.3,1.2)*q,-q*.2,q*.007,0,.45);
      g.fillStyle='rgba(255,255,255,.22)'; var gl=(v*.42-.55)*q; g.beginPath(); g.moveTo(x+gl,-q*.4); g.lineTo(x+gl+q*.13,-q*.4); g.lineTo(x+gl-q*.13,q*.4); g.lineTo(x+gl-q*.26,q*.4); g.fill(); g.restore();
      g.strokeStyle='#7E90A8'; g.lineWidth=3*s; g.beginPath(); g.ellipse(x,0,q*.25,q*.335,0,0,7); g.stroke(); }
    g.restore(); },
  /* 2 · cận cảnh bánh xe chạy đà */
  function(v){ banhXe(v,0); },
  /* 3 · toàn cảnh cất cánh: máy quay lùi dần ra xa */
  function(v){ var k=em(kep(-.2,2.2,v)), X=260*v+46*v*v, cao=34*v+52*v*v, q=-.2-.06*Math.sin(v*1.4), z=.92; s=s0*(1.5-.92*k);
    var mx=W*(.36+.2*k), tam=H*(.56-.2*k), y=tam+cao*s+24*s*z, cx=X-mx/s, g1=y-60*s;
    troi([['#5E9BD0'],['#A9CBE2'],['#FBD9AE'],['#FFEACB']],Math.max(H*.35,g1)); tron(W*.78,Math.min(H*.5,H*.3+(g1-H*.5)*.25),24*s0,'#FFD27A');
    hang(['may0'],230,.06,cx+300,H*.235,1.5*s0/s,.9); hang(['may0'],280,.1,cx+900,H*.34,2.2*s0/s,.85);
    [[.1,.62,-26],[.17,.85,-8],[.28,1.05,14]].forEach(function(l,j){ hang(['nui'],190+j*26,l[0],cx+j*700,g1+l[2]*s+34*s,l[1]*1.25,.55+.22*j); phu(doc(g1-50*s+l[2]*s,g1+44*s+l[2]*s,[['rgba(255,236,208,0)'],['rgba(255,236,208,.75)']]),g1-50*s+l[2]*s,94*s); });
    phu('#BBD493',g1+44*s); hang(['tre','cay','cay'],74,.6,cx,g1+54*s,1.25); duong(y+22*s,cx,'#AFCD86','#9DBF74'); hang(['cay','tre'],120,1.05,cx,y+90*s,1.7); phu(doc(y+60*s,y+260*s,[['rgba(40,78,60,0)'],['rgba(40,78,60,.28)']]),y+60*s);
    for(var i=0;i<16;i++){ var p=i/16; g.fillStyle='rgba(255,255,255,'+(.34*(1-p))+')'; var vv=v-p*.55; if(vv<.1) continue; var xx=260*vv+46*vv*vv, cc=34*vv+52*vv*vv; tron(mx-(X-xx)*s-70*s*z,tam+(cao-cc)*s+8*s,(3+p*7)*s,g.fillStyle); }
    may(mx,tam,q,1-kep(.25,1,v),z);
    hang(['caym','trem'],330,1.9,cx,H*1.07+(y-H*.62)*.5,4.2*s0/s*.8); },
  /* 4 · vọt lên trên biển mây */
  function(v){ var u=v/2.1, hz=H*(.4-.05*em(kep(0,1,u))), F=H*.5, tz=v*2.6, ng=-.09+.17*em(kep(.1,1,u)), i;
    g.save(); g.translate(W/2,H/2); g.rotate(ng*.45); g.translate(-W/2,-H/2); troi([['#3F86C8'],['#8FC2E8'],['#FCE3BD']],hz); tron(W*.2,hz-30*s,19*s,'#FFDF9A');
    phu(doc(hz,H,[['#FFF3DF'],['#F7FAFD'],['#D5E5F3']]),hz);
    var L=[]; for(i=0;i<(W>H?130:74);i++){ var d=du(rnd(i+700)*9-tz,9)+.55, R=(3.2+d*1.5)*Math.max(1,W/H*1.3); L.push([d,(rnd(i+800)-.5)*R,i]); }
    L.sort(function(a,b){ return b[0]-a[0]; }); var lung=function(){ var e=ra(kep(0,1.05,v)), ax=W*(.5+.05*Math.sin(v*1.7)), ay=H*(1.22-.66*e)-H*.05*em(kep(1,2.1,v)), az=s*(1.55-.75*em(kep(.25,2.1,v)))*Math.min(1,W/s/330);
      g.save(); g.translate(ax,ay); g.rotate(ng*2.1); [-1,1].forEach(function(e){ var r=g.createLinearGradient(0,20*az,0,230*az); r.addColorStop(0,'rgba(255,255,255,.8)'); r.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=r; g.beginPath(); g.moveTo(e*40*az,12*az); g.lineTo(e*47*az,12*az); g.lineTo(e*72*az,230*az); g.lineTo(e*44*az,230*az); g.fill(); }); g.scale(1,.82); dan('lung',0,0,az); g.restore(); }, xong=0;
    L.forEach(function(c){ if(!xong&&c[0]<1.25){ xong=1; lung(); } var d=c[0], a=Math.min(1,(9.5-d)/2)*Math.min(1,(d-.55)/.5); dan(d<1?'may0m':'may0',W/2+c[1]*F/d,hz+F*.92/d,F*.0125/d*(1+rnd(c[2])),0,a*(d<1.25?.85:1)); }); if(!xong) lung();
    g.restore(); },
  /* 5 · trong khoang: Shin áp vào cửa kính nhìn xuống biển, rồi máy quay lao qua cửa sổ */
  function(v){ var q=Q, lao=Math.pow(kep(1.95,2.8,v),2.4), Z=1.02+.1*em(kep(0,2,v))+lao*5, cx=W/2, cy=H*.43, ox=v*.95, x0=rung(t*.25,3)*1.2*s, y0=rung(t*.22,8)*1.5*s, rx=q*.33, ry=q*.45;
    g.save(); g.translate(W/2,H/2); g.rotate(-.05+.03*Math.sin(v*1.2)); g.scale(1.08,1.08); g.translate(-W/2,-H/2);
    troi([['#7DBBE8'],['#DCEFFA']],H*.2); bien({hz:H*.2,F:H*.62,ox:ox,tz:v*.25,nang:.62,
      dao:[[.35,3.7,.42],[2.15,4.5,.5],[3.2,3.3,.36],[-1.3,5.2,.5],[1.3,7,.7]],
      vat:[['buom',.95,2.75,.0066],['buom',2.5,3.05,.0062],['may0',1.1,2.1,.011,.5,.8],['may0',-.4,2.6,.012,.45,.85],['may0',2.9,2.3,.012,.5,.85]].concat(ca(1.5,2.5,.2),ca(1.7,2.62,.6),ca(2.2,2.4,1)) });
    /* cánh máy bay ngoài cửa sổ */
    g.save(); g.translate(cx,cy+q*.06+Math.sin(v*4)*q*.005); g.rotate(Math.sin(v*2.2)*.008); g.translate(-lao*q*.5,lao*q*.4); g.fillStyle=doc(-q*.05,q*.6,[['#FFFFFF'],['#DCE6F0'],['#A9BBCF']]); g.beginPath(); g.moveTo(-q*1.6,q*.62); g.lineTo(q*.13,q*.06); g.quadraticCurveTo(q*.2,q*.05,q*.19,q*.1); g.lineTo(-q*.28,q*.9); g.lineTo(-q*1.6,q*2); g.closePath(); g.fill(); g.strokeStyle='#5D7392'; g.lineWidth=2*s; g.stroke();
    g.strokeStyle='rgba(93,115,146,.45)'; g.lineWidth=1.5*s; g.beginPath(); g.moveTo(q*.12,q*.1); g.lineTo(-q*.7,q*.86); g.moveTo(q*.02,q*.13); g.lineTo(q*.07,q*.27); g.stroke(); g.fillStyle='#D5553F'; g.beginPath(); g.moveTo(q*.13,q*.06); g.quadraticCurveTo(q*.17,-q*.02,q*.235,-q*.06); g.quadraticCurveTo(q*.24,q*.02,q*.19,q*.1); g.closePath(); g.fill(); g.strokeStyle='#8C2F20'; g.stroke(); g.restore(); g.restore();
    /* vách khoang và cửa sổ */
    if(Z<5.8){ g.save(); g.globalAlpha=1-kep(.72,1,lao); g.translate(cx+x0,cy+y0); g.scale(Z,Z); var M=Math.ceil(W/q/1.9)+1, i, e=function(k){ for(i=-M;i<=M;i++){ var x=i*q*.98; g.moveTo(x+rx*k,0); g.ellipse(x,0,rx*k,ry*(1+(k-1)*.75),0,0,P*2); } };
      var tv=g.createRadialGradient(0,-q*.05,q*.3,0,0,Math.max(W,H)*.75); tv.addColorStop(0,'#E9DFD2'); tv.addColorStop(.45,'#A99F9C'); tv.addColorStop(1,'#4B4F63'); g.fillStyle=tv; g.beginPath(); g.rect(-W*1.5,-H*1.2,W*3,H*2.4); e(1); g.fill('evenodd');
      g.lineWidth=q*.07; g.strokeStyle='#F4EDE3'; g.beginPath(); e(1.1); g.stroke(); g.lineWidth=q*.022; g.strokeStyle='rgba(70,70,92,.38)'; g.beginPath(); e(1); g.stroke(); g.lineWidth=2*s; g.strokeStyle='rgba(70,70,92,.3)'; g.beginPath(); e(1.24); g.stroke();
      /* tấm che kéo lên một phần */
      g.save(); g.beginPath(); g.ellipse(0,0,rx*.985,ry*.985,0,0,7); g.clip(); g.fillStyle='#F7F1E8'; g.fillRect(-rx,-ry,rx*2,ry*(.62-.38*em(kep(.1,.9,v)))); g.fillStyle='rgba(70,70,92,.25)'; g.fillRect(-rx,-ry+ry*(.62-.38*em(kep(.1,.9,v))),rx*2,q*.012); g.fillStyle='rgba(255,255,255,.16)'; var gx=(v*.25-.5)*q; g.beginPath(); g.moveTo(gx,-ry); g.lineTo(gx+q*.16,-ry); g.lineTo(gx-q*.12,ry); g.lineTo(gx-q*.28,ry); g.fill(); g.restore();
      /* nắng hắt vào khoang */
      g.fillStyle='rgba(255,232,186,.17)'; g.beginPath(); g.moveTo(-rx*.8,ry*.9); g.lineTo(rx*.8,ry*.9); g.lineTo(rx*.3-q*.1*Math.sin(v),H); g.lineTo(-rx*2.1-q*.1*Math.sin(v),H); g.fill(); g.restore(); }
    dan('shinS',cx+q*.17+x0*2+lao*q*1.3,cy+q*(.62-.05*Math.sin(kep(.5,1.1,v)*P)-.05*Math.sin(kep(1.15,1.7,v)*P))+(1-ra(kep(0,.6,v)))*q*.35+lao*q*2.2,q*.0044*(1+lao*1.5),.05*Math.sin(v*2.4));
    /* lưng ghế ở tiền cảnh */
    g.save(); g.translate(cx+q*.17+x0*3.2+lao*q*1.5,H*.845+y0*2+lao*q*3); g.scale(1+lao*1.5,1+lao*1.5); [[q*.98,'#22447C'],[0,'#2B5596']].forEach(function(m){ var x=m[0]; g.fillStyle=m[1]; g.beginPath(); g.moveTo(x-q*.46,H*.4); g.lineTo(x-q*.43,q*.08); g.quadraticCurveTo(x-q*.41,-q*.05,x-q*.27,-q*.06); g.quadraticCurveTo(x,-q*.09,x+q*.27,-q*.06); g.quadraticCurveTo(x+q*.41,-q*.05,x+q*.43,q*.08); g.lineTo(x+q*.46,H*.4); g.fill(); g.fillStyle='#F4F8FC'; g.beginPath(); g.moveTo(x-q*.26,-q*.063); g.quadraticCurveTo(x,-q*.09,x+q*.26,-q*.063); g.lineTo(x+q*.25,q*.1); g.quadraticCurveTo(x,q*.13,x-q*.25,q*.1); g.fill(); g.strokeStyle='rgba(255,236,200,.35)'; g.lineWidth=3*s; g.beginPath(); g.moveTo(x-q*.425,q*.06); g.quadraticCurveTo(x-q*.4,-q*.045,x-q*.28,-q*.056); g.stroke(); }); g.restore(); },
  /* 6 · đuổi theo máy bay, lao vào bờ biển Nhật */
  function(v){ var u=kep(-.1,2.15,v), e=em(u), ng=.2*Math.sin(u*P*1.25+.25)*(1-.35*u), i, vat=[['buom',-.5,3,.0068],['buom',.5,4.4,.0065],['may0',-.95,2.7,.016,.5,.9],['may0',1.05,4.2,.017,.5,.9],['may0',-1.2,6.4,.016,.55,.9],['nha',-.5,7.5,.0052],['pho',.62,8.5,.006],['xuong',-1.6,9,.0055]];
    for(i=0;i<46;i++){ var xa=(rnd(i+80)-.5)*7; vat.push([i%3?'sak':'mat',xa,6.5+rnd(i+9)*6+Math.abs(Math.sin(xa*.7+12.6))*.4,.0066]); }
    g.save(); g.translate(W/2,H*.5); g.rotate(ng*.6); var zo=1.1-.06*e; g.scale(zo,zo); g.translate(-W/2,-H*.5); var hz=H*(.1+.13*e);
    troi([['#7FBDEA'],['#D6ECF9'],['#FFEFE6']],hz); s=s0; hang(['may0'],120,.05,v*200,hz-6*s,1.1);
    bien({hz:hz,F:H*.95,tz:v*1.15+v*v*.75,ox:Math.sin(u*P*1.6)*.2,nang:.3,bo:5.9,dao:[[.95,3.4,.4],[-1,4.6,.42]],vat:vat.concat(ca(-.2,2.4,.3),ca(.1,2.7,.7))}); g.restore();
    var ax=W/2+Math.sin(u*P*1.6+.3)*W*.1, ay=H*(.8-.17*e)+Math.sin(t*3)*2*s, az=s*Math.min(1,W/s/360)*(1.6-.72*e);
    g.save(); g.translate(ax+40*az,ay+H*.15*(.6+.4*e)); g.rotate(ng*1.5); g.scale(az*.62,az*.4); g.globalAlpha*=.17; if(B.h.bong) g.drawImage(B.h.bong,-112,-82,224,160); g.restore();
    g.save(); g.translate(ax,ay); g.rotate(ng*1.9); g.scale(1,.8); [-1,1].forEach(function(e){ var r=g.createLinearGradient(0,20*az,0,190*az); r.addColorStop(0,'rgba(255,255,255,.75)'); r.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=r; g.beginPath(); g.moveTo(e*41*az,12*az); g.lineTo(e*47*az,12*az); g.lineTo(e*66*az,190*az); g.lineTo(e*46*az,190*az); g.fill(); }); dan('lung',0,0,az); g.restore();
    /* cánh hoa ùa tới ống kính */
    for(i=0;i<16;i++){ var p=(v-1+rnd(i)*-.5)/.95; if(p<0||p>1) continue; var go=rnd(i+30)*P*2, kx=(.08+p*p*1.1)*H*.6; dan(p>.6?'hoam':'hoa',W/2+Math.cos(go)*kx*.8,hz+H*.1+Math.sin(go)*kx,s*(.8+p*p*6),p*5+i,Math.min(1,p*4)*.9); } },
  /* 7 · cận cảnh bánh xe chạm đường băng */
  function(v){ banhXe(v,1); for(var i=0;i<12;i++) dan(i%3?'hoa':'hoam',W*1.15-du(v*(1.3+rnd(i))*W+rnd(i+6)*W*1.3,W*1.3),H*(.12+.72*rnd(i+14))+Math.sin(v*5+i)*12*s,s*(1.6+(i%3?0:3.5)),v*6+i,.9); },
  /* 8 · dừng trước Trạm 02, máy quay nâng lên và lùi ra */
  function(v){ var k=em(kep(-.1,2.1,v)), z=.95*Math.min(1,W/s0/330), con=Math.pow(1-kep(-.3,1.75,v),2.6)*620, X=-con, n; s=s0*(1.62-.66*k);
    var mx=W*(.36+.1*k), y=H*(.68+.03*k), cx=X-mx/s, g1=y-74*s;
    troi([['#78B8E8'],['#CFE7F6'],['#FFE3E0']],g1); hang(['may0'],230,.06,cx+900,H*.25-k*H*.015,1.5*s0/s,.95); hang(['may0'],310,.1,cx+400,H*.37-k*H*.02,2.3*s0/s,.9);
    [['#BCD4E8',.06,96,.009],['#A3C6D2',.1,66,.014],['#9CC7B0',.16,40,.02]].forEach(function(m,j){ g.fillStyle=m[0]; g.beginPath(); g.moveTo(-10,H*2); for(var x=-10;x<=W+14;x+=6){ var w=(x/s+cx*m[1]+j*140)*m[3]; g.lineTo(x,g1+10*s-(m[2]*.55+m[2]*.3*Math.sin(w)+m[2]*.15*Math.sin(w*2.3+1))*s); } g.lineTo(W+14,H*2); g.fill(); });
    phu('#CFE2AE',g1); hang(['sak','mat','sak','sak'],66,.55,cx+1000,y-58*s,1.65); duong(y,cx,'#C0D896','#AECB86');
    var sx=(14-cx)*s; dan('sak',sx-140*s,y-18*s,s*2.2); dan('sak',sx+142*s,y-16*s,s*2.4); dan('tram',sx+8*s,y-94*s,s*1.9);
    g.fillStyle='rgba(26,43,66,.2)'; g.beginPath(); g.ellipse(mx,y+9*s,92*s*z,6*s,0,0,7); g.fill(); may(mx,y-24*s*z+Math.sin(v*30)*Math.exp(-v*4)*1.5*s,-.05*(1-em(kep(-.2,.5,v))),1,z);
    hang(['sak','mat'],210,1.25,cx+1540,y+120*s,2.3); hang(['sakm'],420,1.8,cx+500,H*1.08,4.6*s0/s);
    for(n=0;n<26;n++){ var f=du(rnd(n)+v*(.1+.08*rnd(n+4)),1), to=n%6===0; dan(to?'hoam':'hoa',du((rnd(n+20)*1.3-f*.4+Math.sin(v*2+n)*.02)*W-cx*s*.2,W*1.2)-W*.1,f*H*1.05-H*.03,s0*(to?4.5:1.2+rnd(n+2)),v*2+n,.9); }
    }
  ];

  /* chọn cảnh; cảnh sau hiện chồng lên cảnh trước để chuyển cho êm */
  var k=0, M=BAYM, CH=[0,.16,.3,0,.42,.3,.22,.34]; while(k<7&&t>=M[k+1]) k++;
  var chieu=function(i){ s=s0; g.save(); CANH[i](t-M[i]); g.restore(); };
  g.setTransform(B.r,0,0,B.r,0,0); g.globalAlpha=1;
  var h=CH[k]?(t-M[k])/CH[k]:1;
  if(h<1){ chieu(k-1); g=B.g2; g.setTransform(B.r,0,0,B.r,0,0); g.globalAlpha=1; chieu(k); g=B.g; g.globalAlpha=em(h); g.drawImage(B.c2,0,0,W,H); g.globalAlpha=1; } else chieu(k);
  /* xuyên qua mây giữa cảnh 3 và cảnh 4 */
  var a=Math.abs(t-M[3])/.5; if(a<1){ var c=em(1-a), i; g.globalAlpha=kep(.5,.95,c); g.fillStyle='#FBFCFD'; g.fillRect(0,0,W,H); g.globalAlpha=1; for(i=0;i<16;i++){ var tr=i%2?1:-1, yy=(Math.floor(i/2)+.5)/8*H+(t-M[3])*H*.5, zz=Math.max(W/60,H/8/34*2); dan(i%3?'may0':'may0m',W/2+tr*(W*.25+(1-c)*W*(1+.3*rnd(i))),yy+(rnd(i+3)-.5)*40*s0,zz*(1+.4*rnd(i+1))); } }
  /* góc khung tối nhẹ như ống kính */
  if(!B.vg){ B.vg=g.createRadialGradient(W/2,H*.47,Math.min(W,H)*.45,W/2,H*.47,Math.sqrt(W*W+H*H)*.56); B.vg.addColorStop(0,'rgba(14,34,62,0)'); B.vg.addColorStop(1,'rgba(14,34,62,.2)'); } g.fillStyle=B.vg; g.fillRect(0,0,W,H);
  ten('VIỆT NAM',em(kep(3.25,3.85,t))*(1-kep(4.45,4.75,t)),H*.13); ten('NHẬT BẢN',em(kep(13.15,13.8,t)),H*.13);
  var m=Math.max(1-kep(0,.4,t),em(kep(BAYT-.45,BAYT,t))); if(m>0){ g.globalAlpha=m; g.fillStyle='#F4FAFE'; g.fillRect(0,0,W,H); g.globalAlpha=1; }
}

/* ---------- Chiếu ---------- */
function bayCo(B){ var c=B.c; B.W=window.innerWidth; B.H=window.innerHeight; B.r=Math.min(B.rm||2,window.devicePixelRatio||1); B.s=Math.max(.7,Math.min(1.7,Math.min(B.W/380,B.H/720))); c.width=Math.round(B.W*B.r); c.height=Math.round(B.H*B.r); if(!B.c2){ B.c2=document.createElement('canvas'); B.g2=B.c2.getContext('2d'); } B.c2.width=c.width; B.c2.height=c.height; B.vg=null; }
BAYF[2]={T:BAYT, ve:bayVe, hinh:bayHinh, tieng:'bay', mau:'#8CC6EC', ten:'Chuyến bay từ Việt Nam sang Nhật Bản', lai:'Xem lại chuyến bay sang Nhật',
  san:function(B){ var l=B.h.lung; if(l){ var v=document.createElement('canvas'); v.width=l.v.width; v.height=l.v.height; var x=v.getContext('2d'); x.drawImage(l.v,0,0); x.globalCompositeOperation='source-in'; x.fillStyle='#16324F'; x.fillRect(0,0,v.width,v.height); B.h.bong=v; } }};
function bayChieu(cb,n){
  var f=BAYF[n]; if(BAY||!f) return;
  var el=document.createElement('div'); el.className='bay'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); el.setAttribute('aria-label',f.ten); el.style.background=f.mau;
  el.innerHTML='<canvas aria-hidden="true"></canvas><button type="button" class="bay__bo" data-act="bayBo">Bỏ qua '+icon('next',15)+'</button>';
  document.body.appendChild(el); document.documentElement.classList.add('trn-on');
  var B=BAY={f:f,el:el,c:el.firstChild,h:{},cb:cb,t:0}; B.g=B.c.getContext('2d'); bayCo(B);
  B.rs=function(){ bayCo(B); if(B.san) f.ve(B.t); }; window.addEventListener('resize',B.rs);
  B.mt=document.querySelector('meta[name=theme-color]'); if(B.mt){ B.mc=B.mt.content; B.mt.content=f.mau; }   /* thanh trên cùng của điện thoại cùng màu trời */
  el.querySelector('.bay__bo').focus({preventScroll:true});
  var chay=function(){ if(BAY!==B||B.san) return; B.san=1;
    try{ if(f.san) f.san(B); }catch(e){}
    sfx(f.tieng); var tr=0, tb=16.7, dem=0;
    (function k(n){ if(BAY!==B) return; if(tr){ var d=Math.min(100,n-tr); tb+=(d-tb)*.12; B.t+=(Math.abs(d-tb)<7?tb:d)/1000;   /* làm đều nhịp khung hình */
        if(++dem>24&&tb>24&&B.r>1){ B.rm=B.r>1.5?1.5:1; dem=0; bayCo(B); } }   /* máy yếu: giảm độ nét để vẫn mượt */
      tr=n; if(B.t>=f.T){ bayXong(); return; } try{ f.ve(B.t); }catch(e){ bayXong(); return; } requestAnimationFrame(k); })(0); };
  /* phóng toàn màn hình; iPhone và trình duyệt không cho thì phim vẫn phủ kín cửa sổ */
  try{ var fs=el.requestFullscreen||el.webkitRequestFullscreen, pr=fs&&!document.fullscreenElement&&fs.call(el,{navigationUI:'hide'}); if(pr&&pr.then) pr.then(function(){ if(BAY!==B) bayThu(el); },function(){}); }catch(e){}
  bayNap(B,chay); setTimeout(chay,2500);
}
function bayThu(el){ try{ if((document.fullscreenElement||document.webkitFullscreenElement)===el){ var p=(document.exitFullscreen||document.webkitExitFullscreen).call(document); if(p&&p.catch) p.catch(function(){}); } }catch(e){} }
function bayXong(){
  var B=BAY; if(!B) return; BAY=null; window.removeEventListener('resize',B.rs); document.documentElement.classList.remove('trn-on'); if(B.mt) B.mt.content=B.mc;
  if(B.t<B.f.T && SFO){ SFO.disconnect(); SFO=null; }   /* bỏ qua giữa chừng thì tắt luôn tiếng */
  bayThu(B.el); B.el.classList.add('out'); setTimeout(function(){ B.el.remove(); },360); if(B.cb) B.cb();
}
