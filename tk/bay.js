/* TK · Hành trang sang Nhật · tk/bay.js · CHUYẾN BAY từ Trạm 01 sang Trạm 02, khoảng 9 giây.
   Vẽ trên canvas theo thời gian: bayVe(t) vẽ đúng một khung ở giây thứ t, nên muốn xem khung nào cũng được.
   0–2,9 cất cánh ở Việt Nam · 2,9–6,3 bay trên biển, nhìn từ trên cao · 6,3–9,2 hạ cánh ở Nhật Bản.
   Chỉ tự hiện một lần, khi vào Trạm 02 lần đầu (xem go() trong tk/engine.js). */
var BAY=null, BAYT=9.2, BAYC=[2.9,6.3];

/* ---------- Hình: mỗi hình [khung x, y, rộng, cao, cỡ vẽ lớn nhất, nội dung SVG] ---------- */
function bayHinh(){
  var H={}, cay=function(k){ return treeDefs()+'<use href="#t'+k+'"/>'; }, lm=function(n){ return '<g>'+lmArt(n)+'</g>'; };
  var cua=''; for(var i=0;i<8;i++) cua+='<path d="M'+(-72+i*14)+'-9q3.500-2.500 7 0 .8 4 0 7.500-3.500 1.500-7 0-.8-3.500 0-7.500z" fill="#7DB4E0"/>';
  /* máy bay nhìn ngang, mũi quay sang phải, Shin ngồi ở cửa sổ lớn */
  H.may=[-132,-68,264,112,1.25,
    '<path d="M20-20Q4-44-10-55-20-57-27-53-18-36-14-20Z" fill="#B9CBE0" stroke="#3E5488" stroke-width="2" stroke-linejoin="round"/>'+
    '<path d="M-62-20Q-84-52-100-63-113-65-123-59-112-34-106-10Z" fill="#D5553F" stroke="#8C2F20" stroke-width="2" stroke-linejoin="round"/><circle cx="-102" cy="-42" r="6.500" fill="#FFE3A0"/>'+
    '<path d="M-118-8Q-100-23-58-25H58Q98-23 117-3 121 5 106 10 82 18 40 19H-50Q-96 13-118-8Z" fill="#fff" stroke="#3E5488" stroke-width="2.200" stroke-linejoin="round"/>'+
    '<path d="M-106 1Q-40 9 30 9T117 2Q115 7 106 10 82 18 40 19H-50Q-84 15-106 1Z" fill="#3B85C6" opacity=".9"/><path d="M-92-16Q-60-21 50-21" stroke="#fff" stroke-width="3" stroke-linecap="round" fill="none"/>'+cua+
    '<path d="M87-17Q101-13 108-4 99-1 86-4 84-11 87-17Z" fill="#33506F"/><path d="M92-13q6 2 9 5" stroke="#9CC8EC" stroke-width="2" stroke-linecap="round" fill="none"/>'+
    '<clipPath id="bcs"><circle cx="60" cy="-5" r="13.500"/></clipPath><circle cx="60" cy="-5" r="14.500" fill="#CDE6F8"/><g clip-path="url(#bcs)">'+hau('cheer').replace('<svg ','<svg x="42" y="-20" width="36" height="36" ')+'</g><circle cx="60" cy="-5" r="14.500" fill="none" stroke="#3E5488" stroke-width="2.600"/>'+
    '<path d="M-82-7Q-104-5-121 3-124 7-117 8-96 6-74-1Z" fill="#E58672" stroke="#8C2F20" stroke-width="1.800" stroke-linejoin="round"/>'+
    '<path d="M-6 13q14-4 30 0 3 7 0 14-16 4-30 0-5-7 0-14z" fill="#2B5596" stroke="#1F3F73" stroke-width="1.800"/><path d="M24 13q5 7 0 14-4-7 0-14z" fill="#9CC8EC"/>'+
    '<path d="M16 5Q-10 26-34 36-46 39-54 35-40 20-28 5Q-8 1 16 5Z" fill="#E3ECF6" stroke="#3E5488" stroke-width="2" stroke-linejoin="round"/><path d="M-34 36Q-46 39-54 35L-47 27Q-36 31-26 32Z" fill="#D5553F"/>'];
  var banh=function(x){ return '<path d="M'+x+' 0V13" stroke="#5B6C86" stroke-width="4" stroke-linecap="round"/><circle cx="'+x+'" cy="17" r="6.500" fill="#2F3A4D"/><circle cx="'+x+'" cy="17" r="2.400" fill="#C9D5E2"/>'; };
  H.banh=[-34,-2,126,28,1.25,banh(-24)+banh(-12)+banh(80)];
  /* máy bay nhìn từ phía sau và trên cao */
  var canh='<path d="M10-24Q60-2 102 21 108 27 103 34 58 20 10 17Z" fill="#EDF3F9" stroke="#3E5488" stroke-width="2" stroke-linejoin="round"/><path d="M88 13Q96 17 102 21 108 27 103 34L90 30Z" fill="#D5553F"/><path d="M38-16q7-4 13 0 2 12 0 24-7 3-13 0-2-12 0-24z" fill="#2B5596" stroke="#1F3F73" stroke-width="1.600"/><path d="M6 43Q26 50 40 60 42 66 37 69 20 64 6 62Z" fill="#E58672" stroke="#8C2F20" stroke-width="1.800" stroke-linejoin="round"/>';
  H.lung=[-112,-82,224,160,1.1,canh+'<g transform="scale(-1 1)">'+canh+'</g>'+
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
  H.hoa=[-1,-4,10,10,2.5,'<path d="M0 0q4-3 5 1-1 4-5 3-2-2 0-4z" fill="#F09DB6"/>'];
  return H;
}
/* đổi SVG thành ảnh điểm sẵn, mỗi khung hình chỉ còn dán ảnh nên máy yếu vẫn mượt */
function bayNap(B, cb){
  var H=bayHinh(), ks=Object.keys(H), left=ks.length;
  ks.forEach(function(k){ var h=H[k], r=B.s*B.r*h[4], m=new Image(), w=Math.ceil(h[2]*r), c=Math.ceil(h[3]*r);
    m.onload=function(){ try{ var v=document.createElement('canvas'); v.width=w; v.height=c; v.getContext('2d').drawImage(m,0,0,w,c); B.h[k]={v:v,x:h[0],y:h[1],w:h[2],c:h[3]}; }catch(e){} if(!--left) cb(); };
    m.onerror=function(){ if(!--left) cb(); };
    m.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+c+'" viewBox="'+h.slice(0,4).join(' ')+'">'+h[5]+'</svg>'); });
}

/* ---------- Vẽ một khung ---------- */
function bayVe(t){
  var B=BAY; if(!B) return; var g=B.g, W=B.W, H=B.H, s=B.s, P=Math.PI;
  var kep=function(a,b,x){ x=(x-a)/(b-a); return x<0?0:x>1?1:x; }, em=function(x){ return x*x*(3-2*x); };
  var rnd=function(i){ var v=Math.sin(i*127.1+11.7)*43758.5453; return v-Math.floor(v); };
  var dan=function(k,x,y,z,q,a){ var h=B.h[k]; if(!h) return; g.save(); g.translate(x,y); if(q) g.rotate(q); g.scale(z,z); if(a!=null) g.globalAlpha*=a; g.drawImage(h.v,h.x,h.y,h.w,h.c); g.restore(); };
  var nen=function(a,y){ var r=g.createLinearGradient(0,0,0,y); a.forEach(function(c,i){ r.addColorStop(i/(a.length-1),c); }); g.fillStyle=r; g.fillRect(-W,-H,W*3,H+y); g.fillRect(-W,0,W*3,H*2); };
  /* hàng hình lặp lại theo chiều ngang, trôi theo máy quay */
  var hang=function(ks,cach,par,cx,y,z){ var d=cach*s, o=cx*par*s, i0=Math.floor((o-W*.2)/d)-1, i, n=Math.ceil(W*1.4/d)+3;
    for(i=i0;i<i0+n;i++){ var r=rnd(i+cach); dan(ks[Math.floor(rnd(i*3+7)*ks.length)],i*d-o+r*d*.5,y+r*4*s,z*s*(.8+.4*rnd(i+50))); } };
  var may=function(x,y,q,bx,a){ g.save(); g.translate(x,y); g.rotate(q); if(bx>0){ g.save(); g.translate(0,14*s*a); dan('banh',0,0,s*a,0,bx); g.restore(); } dan('may',0,0,s*a); g.restore(); };
  var duong=function(y,cx,co,co2){ /* bãi cỏ, đường băng */
    g.fillStyle=co; g.fillRect(-W,y-30*s,W*3,H*3); g.fillStyle=co2; g.fillRect(-W,y+46*s,W*3,H*3);
    g.fillStyle='#F3F6EE'; g.fillRect(-W,y-7*s,W*3,48*s); g.fillStyle='#8E9BB0'; g.fillRect(-W,y-4*s,W*3,42*s);
    g.fillStyle='#fff'; var d=70*s, o=((cx*s)%d+d)%d; for(var i=-1;i<W/d+2;i++) g.fillRect(i*d-o,y+19*s,36*s,4*s);
    var e=46*s, u=((cx*s)%e+e)%e; for(i=-1;i<W/e+2;i++){ g.fillStyle='#F4B63B'; g.beginPath(); g.arc(i*e-u,y+44*s,2.600*s,0,7); g.fill(); } };
  g.setTransform(B.r,0,0,B.r,0,0); g.globalAlpha=1;

  if(t<BAYC[0]){ /* ----- Cất cánh ----- */
    var cx=90*Math.pow(Math.max(0,t-.45),2.35), cao=t>1.55?150*Math.pow(t-1.55,2):0, q=-em(kep(1.35,2.1,t))*.27, cy=cao*.62*s, y=H*.7+cy, z=Math.min(1,W/s/330)*.95;
    nen(['#8CC6EC','#CFE8F7','#FFF3DC'],H*.72);
    g.fillStyle='#FFD987'; g.beginPath(); g.arc(W*.82,H*.2+cy*.1,20*s,0,7); g.fill();
    hang(['may0'],170,.1,cx+200,H*.2+cy*.25,1.5); hang(['may0'],260,.18,cx,H*.37+cy*.35,2.1); dan('hac',W*(.95-t*.13),H*.28+Math.sin(t*3)*4*s+cy*.2,s*1.15);
    hang(['nui'],210,.16,cx,y-26*s-cy*.35,.95); 
    g.fillStyle='#C3DCA4'; g.fillRect(-W,y-44*s-cy*.2,W*3,H*2);
    hang(['tre','cay','cay'],74,.5,cx,y-30*s-cy*.1,1.35);
    duong(y,cx,'#B4D08A','#A3C47C');
    var gx=W*.5-cx*s; dan('ga',gx-10*s,y-22*s,s*1.05);
    [['ngB',-40,0],['ngA',-16,.7],['ngC',8,1.4]].forEach(function(n){ dan(n[0],gx+(n[1]+150)*s,y-8*s,s*.9,Math.sin(t*9+n[2])*.07); });
    hang(['tre','cay'],190,1.25,cx+60,y+120*s,2);
    var mx=W*(.36+.1*em(kep(.5,2.6,t)))+Math.sin(t*40)*(t<1.55&&t>.5?.5:0)*s;
    g.fillStyle='rgba(26,43,66,.2)'; g.beginPath(); g.ellipse(mx,y+9*s,92*s*z*(1-kep(0,160,cao)*.5),6*s,0,0,7); g.fill();
    if(t>.5&&t<2.4) for(var i=0;i<7;i++){ var k=(t*2.2+i/7)%1; g.fillStyle='rgba(255,255,255,'+(.5*(1-k))+')'; g.beginPath(); g.arc(mx-(60+k*130)*s*z,y-(cao-cao*.62)*s-10*s-rnd(i)*12*s,(4+k*13)*s,0,7); g.fill(); }
    may(mx,y-cao*s-24*s*z,q,1-kep(2,2.6,t),z);
  } else if(t<BAYC[1]){ /* ----- Bay trên biển ----- */
    var u=(t-BAYC[0])/(BAYC[1]-BAYC[0]), ngh=Math.sin((u*1.5+.1)*P*1.3)*.13, hz=H*.17, F=H*.95, tz=13.5*(u*.85+.15*u*u), ox=Math.sin(u*P*2)*.16;
    var px=function(x,d){ return W/2+(x-ox)*F/d; }, py=function(d,h){ return hz+(1-(h||0))*F/d; };
    g.save(); g.translate(W/2,H*.5); g.rotate(ngh*.5); g.translate(-W/2,-H*.5);
    nen(['#9CD0F0','#DDF0FA'],hz); hang(['may0'],120,.05,u*300,hz-6*s,1.1);
    var b=g.createLinearGradient(0,hz,0,H); b.addColorStop(0,'#D9EEFB'); b.addColorStop(.12,'#BBDDF6'); b.addColorStop(1,'#7FB8E8'); g.fillStyle=b; g.fillRect(-W,hz,W*3,H*2);
    var bo=function(x,c){ return c+.16*Math.sin(x*2.3+c)+.09*Math.sin(x*5.1+1)+.35*Math.sin(x*.7+c*2); };
    var dat=function(c,huong,le,mau){ var x,d,a=[]; for(x=-14;x<=14;x+=(Math.abs(x)<2?.08:.4)){ d=Math.max(.5,bo(x,c)-tz+huong*le); a.push([px(x,d),py(d)]); }
      g.fillStyle=mau; g.beginPath(); a.forEach(function(p,i){ i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]); }); if(huong<0){ g.lineTo(W*3,hz); g.lineTo(-W*2,hz); } else { g.lineTo(W*3,H*3); g.lineTo(-W*2,H*3); } g.closePath(); g.fill(); };
    var i2, V=[], them=function(k,x,zz,co,h,a,f){ var d=zz-tz; if(d>.62&&d<15) V.push([d,k,x,co,h||0,a==null?1:a,f||0]); };
    /* sóng */
    g.lineCap='round'; for(i2=0;i2<130;i2++){ var d=rnd(i2)*17-tz, x=(rnd(i2+300)-.5)*(1.2+Math.max(d,0)*1.1)*1.5; if(d<.8||d>8) continue; var w=.055*F/d, X=px(x,d), Y=py(d)+Math.sin(t*3+i2)*1.5*s; g.strokeStyle='rgba(255,255,255,'+Math.min(.85,1.1-d/8)+')'; g.lineWidth=Math.max(.8,w*.11); g.beginPath(); g.moveTo(X-w,Y); g.quadraticCurveTo(X-w/2,Y-w*.5,X,Y); g.quadraticCurveTo(X+w/2,Y+w*.5,X+w,Y); g.stroke(); }
    /* đảo nhỏ */
    [[-.75,5.1,.34],[.95,7.6,.42],[-1.1,9.6,.5]].forEach(function(r,j){ var d=r[1]-tz; if(d<.7) return; [['#E4F4FC',1.35],['#F7EBC4',1.14],['#C9DD9C',1]].forEach(function(m){ g.fillStyle=m[0]; g.beginPath(); g.ellipse(px(r[0],d),py(d),r[2]*m[1]*F/d,r[2]*m[1]*.34*F/d/d*1.9,0,0,7); g.fill(); }); them(j?'mat':'cay',r[0]-.1,r[1],.0062); them('cay',r[0]+.12,r[1]-.03,.0052); });
    if(tz<4.4){ dat(3.5,1,.2,'#E4F4FC'); dat(3.5,1,.07,'#F7EBC4'); dat(3.5,1,0,'#CFE0A4'); }
    dat(12.4,-1,.3,'#E4F4FC'); dat(12.4,-1,.1,'#F7EBC4'); dat(12.4,-1,0,'#D3E3A9');
    [['tre',-.5,3],['cay',.45,3.15],['tre',.3,2.7],['cay',-.25,2.8],['cay',-.95,3.2],['tre',1,3.1],['cay',.12,3.05]].forEach(function(c){ them(c[0],c[1],c[2],.0052); });
    for(i2=0;i2<34;i2++){ var xa=(rnd(i2+80)-.5)*7, zj=12.95+rnd(i2+9)*5+Math.abs(Math.sin(xa*.7+24.8))*.35; them(i2%3?'sak':'mat',xa,zj,.0066); }
    them('nha',-.62,13.9,.0052); them('pho',.72,14.6,.006); them('xuong',-1.9,15,.0055);
    them('buom',.42,5.9,.0068); them('buom',-.9,8.4,.006);
    [[-.34,4.3,0],[-.2,4.55,.35],[.5,9.3,.9]].forEach(function(f){ var j=((t*.8+f[2])%1.3)/.8; if(j<1) them('ca',f[0]+j*.16,f[1],.0042,Math.sin(j*P)*.11,1,(j-.5)*1.7); });
    [[-.95,4,.42],[1.05,5.3,.5],[-1.2,7.2,.5],[.9,8.6,.45],[-.8,10.6,.5],[1.3,12,.55]].forEach(function(c){ them('may0',c[0],c[1],.016,c[2],.93); });
    V.sort(function(a,c){ return c[0]-a[0]; }).forEach(function(v){ var mo=Math.min(1,(15-v[0])/2)*Math.min(1,(v[0]-.62)/.35); dan(v[1],px(v[2],v[0]),py(v[0],v[4]),v[3]*F/v[0],v[6],v[5]*mo); });
    var sg=g.createLinearGradient(0,hz-10*s,0,hz+H*.16); sg.addColorStop(0,'rgba(232,245,252,0)'); sg.addColorStop(.12,'rgba(232,245,252,.85)'); sg.addColorStop(1,'rgba(232,245,252,0)'); g.fillStyle=sg; g.fillRect(-W,hz-10*s,W*3,H*.17);
    g.restore();
    /* bóng, vệt khói, máy bay */
    var ax=W/2+Math.sin(u*P*2+.4)*W*.07, ay=H*(.66-.05*Math.sin(u*P))+Math.sin(t*3.2)*3*s, az=s*Math.min(1,W/s/360)*(.96+.06*Math.sin(u*P));
    g.save(); g.translate(ax+34*s,ay+H*.15); g.rotate(ngh*1.5); g.scale(az*.62,az*.4); g.globalAlpha=.16; if(B.h.bong) g.drawImage(B.h.bong,-112,-82,224,160); g.restore();
    g.save(); g.translate(ax,ay); g.rotate(ngh*1.7); g.scale(1,.8);
    [-1,1].forEach(function(e){ var r=g.createLinearGradient(0,20*az,0,190*az); r.addColorStop(0,'rgba(255,255,255,.75)'); r.addColorStop(1,'rgba(255,255,255,0)'); g.fillStyle=r; g.beginPath(); g.moveTo(e*41*az,12*az); g.lineTo(e*47*az,12*az); g.lineTo(e*66*az,190*az); g.lineTo(e*46*az,190*az); g.fill(); });
    dan('lung',0,0,az); g.restore();
  } else { /* ----- Hạ cánh ----- */
    var cham=7.55, dung=8.85, con=Math.pow(1-kep(BAYC[1],dung,t),2.3)*880, cx3=-con, al=t<cham?170*Math.pow(kep(cham,BAYC[1]-.25,t),1.5):0, cy3=al*.45*s, y3=H*.72+cy3, z3=Math.min(1,W/s/330)*.95;
    nen(['#9ED0F0','#DCEFF9','#FFEDEA'],H*.74);
    hang(['may0'],190,.1,cx3+900,H*.19+cy3*.2,1.4); hang(['may0'],270,.16,cx3+400,H*.36+cy3*.3,2.2);
    /* núi xa, nhiều lớp */
    [['#B9D3E6',.1,92,.011],['#A5C9CF',.2,62,.017]].forEach(function(m,j){ g.fillStyle=m[0]; g.beginPath(); g.moveTo(-10,H*2); for(var x=-10;x<=W+14;x+=6){ var v=(x/s+cx3*m[1]+j*140)*m[3]; g.lineTo(x,y3-30*s-cy3*(.4-j*.15)-(m[2]*.55+m[2]*.3*Math.sin(v)+m[2]*.15*Math.sin(v*2.3+1))*s); } g.lineTo(W+14,H*2); g.fill(); });
    g.fillStyle='#CFE2AE'; g.fillRect(-W,y3-74*s-cy3*.1,W*3,H*2);
    hang(['sak','mat','sak','sak'],66,.5,cx3+1000,y3-58*s,1.6);
    duong(y3,cx3+2000,'#C0D896','#AECB86');
    var sx=W*.5-cx3*s; dan('sak',sx-142*s,y3-20*s,s*2.1); dan('sak',sx+150*s,y3-18*s,s*2.3); dan('tram',sx+14*s,y3-92*s,s*1.85);
    hang(['sak','mat'],230,1.25,cx3+1540,y3+128*s,2.300);
    var mx3=W*(.3+.15*em(kep(BAYC[1],dung,t))), q3=t<cham?-.13+.05*kep(6.3,7.3,t):-.08*(1-em(kep(cham,cham+.45,t))), nhun=t>cham?Math.sin((t-cham)*16)*3*Math.exp(-(t-cham)*6)*s:0;
    g.fillStyle='rgba(26,43,66,.2)'; g.beginPath(); g.ellipse(mx3,y3+9*s,92*s*z3*(1-kep(0,200,al)*.5),6*s,0,0,7); g.fill();
    may(mx3,y3-al*s-24*s*z3+nhun,q3,kep(6.3,6.6,t),z3);
    if(t>cham) for(var n=0;n<12;n++){ var p=(t-cham-rnd(n)*.35)/.9; if(p<0||p>1) continue; g.fillStyle='rgba(255,255,255,'+(.8*(1-p))+')'; g.beginPath(); g.arc(mx3-(20+p*(70+rnd(n+5)*90))*s,y3+4*s-p*rnd(n+9)*34*s,(4+p*15)*s,0,7); g.fill(); }
    for(n=0;n<20;n++){ var f=(rnd(n)+t*(.13+.08*rnd(n+4)))%1; dan('hoa',((rnd(n+20)*1.3-f*.35+Math.sin(t*2+n)*.02)*W-cx3*s*.3)%(W*1.15),f*H*.95,s*(1.300+rnd(n+2)),t*2+n,.9); }
  }

  /* màn mây khép lại rồi mở ra giữa hai cảnh */
  BAYC.forEach(function(c){ var a=Math.abs(t-c)/.48; if(a>=1) return; var k=em(1-a);
    g.globalAlpha=kep(.55,1,k); g.fillStyle='#F4FAFE'; g.fillRect(0,0,W,H); g.globalAlpha=1;
    for(var i=0;i<14;i++){ var tr=i%2?1:-1, yy=(Math.floor(i/2)+.5)/7*H, zz=Math.max(W/60*.95,H/7/34*1.9); dan('may0',W/2+tr*(W*.27+(1-k)*W*(1.05+.25*rnd(i))),yy+(rnd(i+3)-.5)*30*s,zz*(.95+.3*rnd(i+1))); } });
  /* tên nước */
  var ten=t<2.5?['VIỆT NAM',kep(.15,.5,t)*(1-kep(2.05,2.4,t))]:t>6.8?['NHẬT BẢN',kep(6.9,7.3,t)]:null;
  if(ten&&ten[1]>0){ g.globalAlpha=ten[1]; g.font='800 '+Math.round(26*s)+'px "Be Vietnam Pro",sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.lineJoin='round'; g.lineWidth=7*s; g.strokeStyle='#fff'; var ty=H*.13-(1-ten[1])*12*s; g.strokeText(ten[0],W/2,ty); g.fillStyle=MNAVY; g.fillText(ten[0],W/2,ty); g.globalAlpha=1; }
  /* mở đầu và kết thúc */
  var m=Math.max(1-kep(0,.3,t),kep(BAYT-.3,BAYT,t)); if(m>0){ g.globalAlpha=m; g.fillStyle='#F4FAFE'; g.fillRect(0,0,W,H); g.globalAlpha=1; }
}

/* ---------- Chiếu ---------- */
function bayCo(B){ var c=B.c; B.W=window.innerWidth; B.H=window.innerHeight; B.r=Math.min(2,window.devicePixelRatio||1); B.s=Math.max(.7,Math.min(1.7,Math.min(B.W/380,B.H/720))); c.width=Math.round(B.W*B.r); c.height=Math.round(B.H*B.r); }
function bayChieu(cb){
  if(BAY) return;
  var el=document.createElement('div'); el.className='bay'; el.setAttribute('role','dialog'); el.setAttribute('aria-modal','true'); el.setAttribute('aria-label','Chuyến bay từ Việt Nam sang Nhật Bản');
  el.innerHTML='<canvas aria-hidden="true"></canvas><button type="button" class="bay__bo" data-act="bayBo">Bỏ qua '+icon('next',15)+'</button>';
  document.body.appendChild(el); document.documentElement.classList.add('trn-on');
  var B=BAY={el:el,c:el.firstChild,h:{},cb:cb,t:0}; B.g=B.c.getContext('2d'); bayCo(B);
  B.rs=function(){ bayCo(B); if(B.san) bayVe(B.t); }; window.addEventListener('resize',B.rs);
  B.mt=document.querySelector('meta[name=theme-color]'); if(B.mt){ B.mc=B.mt.content; B.mt.content='#8CC6EC'; }   /* thanh trên cùng của điện thoại cùng màu trời */
  el.querySelector('.bay__bo').focus({preventScroll:true});
  var chay=function(){ if(BAY!==B||B.san) return; B.san=1;
    var l=B.h.lung; if(l){ var v=document.createElement('canvas'); v.width=l.v.width; v.height=l.v.height; var x=v.getContext('2d'); x.drawImage(l.v,0,0); x.globalCompositeOperation='source-in'; x.fillStyle='#16324F'; x.fillRect(0,0,v.width,v.height); B.h.bong=v; }
    sfx('bay'); var tr=0;
    (function k(n){ if(BAY!==B) return; if(tr) B.t+=Math.min(.1,(n-tr)/1000); tr=n; if(B.t>=BAYT){ bayXong(); return; } try{ bayVe(B.t); }catch(e){ bayXong(); return; } requestAnimationFrame(k); })(0); };
  bayNap(B,chay); setTimeout(chay,2500);
}
function bayXong(){
  var B=BAY; if(!B) return; BAY=null; window.removeEventListener('resize',B.rs); document.documentElement.classList.remove('trn-on'); if(B.mt) B.mt.content=B.mc;
  if(B.t<BAYT && SFO){ SFO.disconnect(); SFO=null; }   /* bỏ qua giữa chừng thì tắt luôn tiếng */
  B.el.classList.add('out'); setTimeout(function(){ B.el.remove(); },360); if(B.cb) B.cb();
}
