/* TK · Hành trang sang Nhật · tk/dich.js · PHIM TRƯỚC ĐÍCH: "Bay lại cả hành trình", 16 giây, 8 cảnh quay, nối tiếp phim Trạm 02 (cùng bảng màu).
   Chiếu bằng máy chiếu chung trong tk/bay.js. dichVe(t) vẽ đúng một khung ở giây thứ t. Tiếng: TIENG.dich trong tk/pin.js.
   Mốc ở DICHM: trang bản đồ bung thành hình nổi (cận, lia máy) · bay lên khỏi Việt Nam (toàn cảnh) · cận cảnh Shin vỗ cánh ·
   nhìn thẳng từ trên cao xuống biển · nhìn từ sau lưng Shin qua các trạm ở Nhật · Shin và bảy huy hiệu lao về phía ống kính ·
   cận cảnh huy hiệu gắn lên ba lô · cổng Đích mở ra. Huy hiệu lấy từ pinSVG, hình trạm lấy từ lmArt. */
var DICHM=[0,2.3,4.2,5.7,7.4,10.3,11.5,13.1], DICHT=16.5;

function dichHinh(){
  var H={}, cay=function(k){ return treeDefs()+'<use href="#t'+k+'"/>'; }, i;
  var P=function(d,c,e){ return '<path d="'+d+'" fill="'+c+'"'+(e||'')+'/>'; }, L=function(d,w,c){ return '<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; };
  H.sak=[-22,-42,44,48,3.4,cay('Sak')]; H.mat=[-24,-42,48,48,2.4,cay('Mat')]; H.cay=[-24,-40,48,46,2.2,cay('Cay')];
  H.sakm=H.sak.slice(); H.sakm[4]=.3;
  /* cành hoa mờ sát ống kính, không có thân cây */
  var tan=''; for(var i=0;i<16;i++) tan+='<circle cx="'+(-34+(i*37)%68)+'" cy="'+(-16+(i*23)%30)+'" r="'+(9+(i*7)%7)+'" fill="'+['#F9C6D3','#FBD8E1','#F4AFC2','#FDE6EC'][i%4]+'"/>'; H.tan=[-52,-34,104,66,.32,tan];
  H.may0=[-30,-20,60,34,3.2,P('M-19 8c-9 0-11-10-3-13 1-9 12-11 17-5 5-8 19-8 23 1 8-1 12 6 9 12-1 3-5 5-9 5z','#fff')+P('M-19 8c-5 0-8-3-8-6 8 4 34 4 54 0 0 4-4 6-9 6z','#DCEAF6')];
  H.hac=[-30,-28,60,40,1.6,crane(0,0,1)];
  H.shin_to=[0,0,100,100,6,hau('cheer').replace('<svg ','<svg x="0" y="0" width="100" height="100" ')];
  H.hoa=[-3,-6,14,14,2.6,P('M0 0q4-3 5 1-1 4-5 3-2-2 0-4z','#F09DB6')]; H.hoam=H.hoa.slice(); H.hoam[4]=.5;
  ['hi','cheer'].forEach(function(m){ H['shin_'+m]=[0,0,100,100,2,hau(m).replace('<svg ','<svg x="0" y="0" width="100" height="100" ')]; });
  H.tre=[-28,-58,56,64,2.4,cay('Tre')]; H.buom=[-32,-44,64,58,2.4,sail()];
  H.ca=[-20,-9,46,20,2.2,P('M10-1L23-6 21 1 24 7 10 2z','#4F7FB8')+P('M-18 0Q-4-10 14-.5L14 2Q-4 9-18 0z','#4F7FB8')+P('M-4 3l3 4 4-4z','#3A6699')];
  for(i=0;i<8;i++) H['tr'+i]=[-76,-100,152,142,1.9,mapDefs()+'<g>'+lmArt(i)+'</g>'];
  for(i=1;i<8;i++) H['hh'+i]=[-60,-60,120,120,1.3,pinSVG(i,120).replace('<svg ','<svg x="-60" y="-60" ')];
  /* Shin: nhìn từ sau lưng, nhìn nghiêng khi bay, cánh vẽ rời để vỗ được */
  var vien=' stroke="#A8641A" stroke-width="2.400" stroke-linejoin="round"';
  H.shinL=[-52,-66,104,146,2,P('M-6-40Q-14-56-6-62 0-56-1-46 2-60 10-60 12-50 6-40Z','#E08E24',vien)+P('M0-46Q40-46 44 0 48 48 30 76H-30Q-48 48-44 0-40-46 0-46Z'.replace('76H-30','62 0 74-30 62'),'#F5A93B',vien)+L('M-30-22Q-20-38-4-38',5,'#FFD08A')+P('M-44 10Q0 24 44 10L45 24Q0 38-45 24Z','#2459A6',' stroke="#173F78" stroke-width="2"')+P('M-12 64Q-10 78 0 78T12 64Z','#E08E24',vien)];
  H.canh=[-66,-36,74,62,2,P('M4-11Q-18-16-42-27-60-33-62-25-62-19-54-16-66-14-64-7-62-2-53-2-60 2-56 8-51 13-42 9-42 17-32 17-14 19 4 12Z','#E8962A',vien)+L('M-48-15Q-30-7-12-3M-46-1Q-28 4-12 4',2,'#B9701C')];
  H.shinN=[-62,-58,120,104,3,P('M-34 4Q-54-4-58 2-52 8-56 14-46 18-32 16Z','#E08E24',vien)+P('M-8-34Q-20-48-12-54-4-50-2-40 0-54 9-52 10-44 4-34Z','#E08E24',vien)+P('M-38 6Q-40-26-4-35 30-38 39-8 42 24 8 33-30 34-38 6Z','#F5A93B',vien)+P('M4 31Q34 28 37 6 26 4 12 12 2 20 4 31Z','#FFE3B0')+L('M-24-16Q-14-27 0-29',4.500,'#FFD08A')+P('M35-10Q50-8 53-3 46 3 36 2 33-4 35-10Z','#EE7A2E',' stroke="#A9501A" stroke-width="2" stroke-linejoin="round"')+L('M37-3.500Q44-4 50-3',1.600,'#A9501A')+'<circle cx="18" cy="-1" r="5" fill="#F08A6A" opacity=".55"/>'+P('M-31 20Q2 30 39 10L38 19Q4 40-26 28Z','#2459A6',' stroke="#173F78" stroke-width="2"')+L('M-4 33l-7 6M6 33l-6 7',3,'#E5862A')];
  /* ba lô đã đóng, nhìn từ phía sau người đeo */
  H.balo=[-66,-74,132,166,2.6,L('M-16-58Q-16-70 0-70T16-58',6,'#1B4D86')+P('M-54-22Q-54-60 0-60T54-22L58 62Q58 86 40 88H-40Q-58 86-58 62Z','#2F7CC4',' stroke="#1B4D86" stroke-width="2.600"')+P('M-54-20Q0 2 54-20L55-8Q0 14-55-8Z','#2569AC')+L('M-52-17Q0 5 52-17',2.400,'#F4B63B')+P('M-58 30q-8 2-7 16l2 20 6-2zM58 30q8 2 7 16l-2 20-6-2z','#1F5E9E')+P('M-44 82H44q-2 5-8 6H-36q-6-1-8-6z','#1F5E9E')+L('M-40-38Q-28-52-8-53',5,'rgba(255,255,255,.35)')];
  H.ngC=[-16,-50,32,52,1.6,L('M6-22Q12-28 12-37',4,'#E0558E')+P('M-4 0v-12h8V0z','#3F4E6B')+P('M-7-10Q-8-25 0-26 8-25 7-10 0-8-7-10Z','#E0558E')+'<circle cx="12" cy="-39" r="2.600" fill="#F0BF95"/><circle cy="-32" r="7" fill="#F0BF95"/>'+P('M-12-33Q-4-41 0-46 4-41 12-33 0-29-12-33Z','#F1DDA6',' stroke="#B59A5A" stroke-width="1"')];
  /* gương mặt: tâm mặt ở (0,0) */
  var ao='#5E97CC', col=P('M29 62.500l11 9 11-9-4-3-7 6-7-6z','#F4F8FB'), cuoi=P('M34.500 49.500q5.500 1.500 11 0-1 6-5.500 6t-5.500-6z','#8E3A32')+P('M35.500 50q4.500 1.200 9 0l-.500 1.800q-4 .900-8 0z','#fff'), nhe=L('M35.500 50.500q4.500 3.800 9 0',2,'#B5524F');
  var nuT=P('M21.500 37Q16 13 40 12q24 1 18.500 25-2-9-7-13-13 3-22-1-5 4-8 14z','#4A2F28'), nuS=P('M20 52Q13 17 40 12.500q27 4.500 20 39.500-2 8-9 9l-3-15H32l-3 15q-7-1-9-9z','#3D2621'), naT=P('M21.500 37Q17 15 38 12.500 60 10 59.500 30q0 5-1.500 7.500-1.500-8-5-11.500-8 1.500-16-2-9 2.500-11.500 6-1.500 3-4 7z','#2B2220');
  var mu=function(a,b){ return P('M19.500 33Q16 8 40 7.500 64 8 60.500 33 40 26.500 19.500 33Z',a,' stroke="'+b+'" stroke-width="1.600"')+P('M37 9h6l.800 17.500h-7.600zM26.500 13.500q3-2.500 5.500-3.500l-1.500 17.500-5.500 1.300zM53.500 13.500q-3-2.500-5.500-3.500l1.500 17.500 5.500 1.300z',b,' opacity=".55"')+L('M23 40q1 19 17 20 16-1 17-20',1.500,'#5A6B80'); };
  var A={sk:'#F5CFAB',cl:ao,back:nuS,blush:1}, N={sk:'#E9BA90',cl:ao,blush:1}, mat=function(o,x){ var r={},k; for(k in o) r[k]=o[k]; for(k in x) r[k]=x[k]; return '<g transform="translate(-40 -40)">'+FACE_F(r)+'</g>'; }, K=[-28,-36,56,66,2.6];
  var dat=function(k,h){ H[k]=K.concat([h]); };
  var ta=function(m){ return '<svg x="-31" y="-34" width="62" height="62" viewBox="0 0 120 120">'+tanaka(m).replace(/^<svg[^>]*>|<\/svg>$/g,'').replace(/<g class="thumb">.*?<\/g>/,'')+'</svg>'; }; H.gT=[-32,-36,64,66,2.6,ta('hi')]; H.gTc=[-32,-36,64,66,2.6,ta('praise')];
  /* thân người đứng, chân ở (0,0) */
  H.than=[-26,-92,52,96,2.4,P('M-17-40H-1.500L-3-3h-12zM1.500-40H17L15-3H3z','#34507E')+P('M-17-5h14v3q0 3-3 3h-10q-4 0-1-6zM3-5h14q3 6-1 6H6Q3 1 3-2z','#F4F6F8',' stroke="#7F93AC" stroke-width="1.200"')+P('M-12-88Q0-82 12-88 22-85 22-70L19-37Q0-33-19-37L-22-70Q-22-85-12-88Z',ao,' stroke="#3F6FA3" stroke-width="1.500"')+L('M0-80V-36',1.300,'rgba(30,60,100,.35)')+P('M6-68h9v8H6z','#7FB0DE',' stroke="#3F6FA3" stroke-width="1"')+P('M-15-68h9v11h-9z','#fff',' stroke="#9DB4CC" stroke-width="1"')+'<circle cx="-10.500" cy="-64" r="2" fill="#EDBE95"/>'+P('M-13.500-60h6v1.500h-6z','#3B85C6')];
  return H;
}

function dichVe(t){
  var B=BAY; if(!B) return; var g=B.g, W=B.W, H=B.H, s=B.s, P=Math.PI, Q=Math.min(W,H*.56);
  var kep=function(a,b,x){ x=(x-a)/(b-a); return x<0?0:x>1?1:x; }, em=function(x){ return x*x*x*(x*(x*6-15)+10); }, ra=function(x){ return 1-Math.pow(1-x,3); }, nay=function(x){ return x<=0?0:x>=1?1:1+Math.pow(2,-9*x)*Math.sin((x*9-.75)*2.1)*-1; };
  var rnd=function(i){ var v=Math.sin(i*127.1+11.7)*43758.5453; return v-Math.floor(v); }, du=function(a,b){ return ((a%b)+b)%b; };
  var dan=function(k,x,y,z,q,a,zx){ var h=B.h[k]; if(!h) return; g.save(); g.translate(x,y); if(q) g.rotate(q); g.scale(zx||z,z); if(a!=null) g.globalAlpha*=Math.max(0,a); g.drawImage(h.v,h.x,h.y,h.w,h.c); g.restore(); };
  var doc=function(y0,y1,a){ var r=g.createLinearGradient(0,y0,0,y1); a.forEach(function(c,i){ r.addColorStop(c[1]==null?i/(a.length-1):c[1],c[0]); }); return r; };
  var phu=function(f,y,c){ g.fillStyle=f; g.fillRect(-W,y,W*3,c||H*3); }, troi=function(a,y){ phu(a[0][0],-H*2); phu(doc(0,y,a),0); };
  var tron=function(x,y,r,f){ g.fillStyle=f; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); };
  var hop=function(x,y,w,h,r){ g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r); g.arcTo(x+w,y+h,x,y+h,r); g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath(); };
  var net=function(d,w,c){ g.strokeStyle=c; g.lineWidth=w; g.lineCap='round'; g.lineJoin='round'; g.beginPath(); d.forEach(function(p,i){ g[i?'lineTo':'moveTo'](p[0],p[1]); }); g.stroke(); };
  var hinhD=function(d,c){ g.fillStyle=c; g.beginPath(); d.forEach(function(p,i){ g[i?'lineTo':'moveTo'](p[0],p[1]); }); g.closePath(); g.fill(); };
  var chu=function(c,x,y,f,m,d){ g.font=(d||800)+' '+f+'px "Be Vietnam Pro","Noto Sans JP","Hiragino Sans","Yu Gothic",sans-serif'; g.fillStyle=m; g.textAlign='center'; g.textBaseline='middle'; g.fillText(c,x,y); };
  var chuS=function(c,a,y,f){ if(a<=0) return; g.save(); g.globalAlpha*=a; if('letterSpacing' in g) g.letterSpacing=(1+1.5*a)*s+'px'; g.shadowColor='rgba(18,58,104,.55)'; g.shadowBlur=14*s*B.r; chu(c,W/2,y,f,'#fff'); g.shadowBlur=4*s*B.r; chu(c,W/2,y,f,'#fff'); g.restore(); };
  /* cánh hoa bay theo gió, gio là tốc độ ngang */
  var hoa=function(n,gio,v,k){ for(var i=0;i<n;i++){ var to=i%7===0, x=du(rnd(i+k)*W*1.3-v*W*gio*(.7+.6*rnd(i+k+3))*(to?1.6:1)+Math.sin(v*2+i)*12*s,W*1.3)-W*.15, y=du(rnd(i+k+9)*H*1.1+v*H*(.08+.1*rnd(i+5)),H*1.1)-H*.05; dan(to?'hoam':'hoa',x,y,s*(to?4.2:1.1+.9*rnd(i+2)),v*2.4+i,.92); } };
  var quang=function(x,y,r,c,a){ if(r<=0||a<=0) return; var e=g.createRadialGradient(x,y,0,x,y,r); e.addColorStop(0,'rgba('+c+','+a+')'); e.addColorStop(1,'rgba('+c+',0)'); g.fillStyle=e; g.fillRect(x-r,y-r,r*2,r*2); };
  /* núi Phú Sĩ: tuyết viền răng cưa. x, y chân núi giữa; r nửa chiều rộng */
  var nui=function(x,y,r){ var h=r*.62, pt=function(u){ return [x+u*r,y-h*Math.pow(1-Math.abs(u),1.55)]; }, d=[[x-r,y]], i; for(i=-20;i<=20;i++) if(Math.abs(i)>1||1) d.push(pt(i/20*.999*(Math.abs(i)<2?1:1))); d=d.filter(function(p){ return p[1]>y-h*.9; }); d.push([x+r,y]); hinhD(d,'#8FB6DC');
    var top=d.filter(function(p){ return p[1]<y-h*.5; }), a=top[0], b=top[top.length-1], z=top.slice(), m=9; for(i=0;i<=m;i++){ var u=i/m; z.push([b[0]+(a[0]-b[0])*u,y-h*(.5+(i%2?.17:-.05)*(i===0||i===m?0:1)-.04*Math.sin(u*P))]); } g.save(); g.beginPath(); d.forEach(function(p,i){ g[i?'lineTo':'moveTo'](p[0],p[1]); }); g.clip(); hinhD(z,'#FAFDFF'); g.restore(); hinhD([pt(.12),[x+r*.11,y-h*.66],[x+r*.07,y-h*.5],[x+r*.24,y-h*.42],[x+r*.5,y],[x+r,y]].concat(d.filter(function(p){ return p[0]>x+r*.1; }).reverse()),'rgba(70,112,166,.16)'); };
  /* nhà phố Nhật mái dốc */
  var nha=function(x,y,w,h,i){ var m=['#F7EFE2','#F3E4D2','#E9F0F4','#FBF3DC'][i%4], r=['#D9735C','#5C86B0','#C8864A','#6FA38C'][(i*3)%4]; g.fillStyle=m; g.fillRect(x,y-h,w,h+4); hinhD([[x-w*.09,y-h+1],[x+w*.18,y-h-w*.3],[x+w*.82,y-h-w*.3],[x+w*1.09,y-h+1]],r); g.fillStyle='rgba(255,255,255,.22)'; hinhD([[x-w*.09,y-h+1],[x+w*.18,y-h-w*.3],[x+w*.3,y-h-w*.3],[x+w*.07,y-h+1]],'rgba(255,255,255,.22)'); for(var a=0;a<2;a++) for(var b=0;b<Math.max(1,Math.floor(h/w*2));b++){ g.fillStyle=(i+a+b)%3?'#A9D3EE':'#FFE6A6'; g.fillRect(x+w*(.14+a*.42),y-h+w*(.14+b*.42),w*.3,w*.24); g.fillStyle='#fff'; g.fillRect(x+w*(.28+a*.42),y-h+w*(.14+b*.42),w*.02,w*.24); } };
  /* tay hai khúc, từ vai (x,y); a, b là góc từng khúc */
  var tay=function(x,y,a,b,z,c,sk){ var x1=x+Math.cos(a)*17*z, y1=y+Math.sin(a)*17*z, x2=x1+Math.cos(b)*16*z, y2=y1+Math.sin(b)*16*z; net([[x,y],[x1,y1],[x2,y2]],10.5*z,'#3F6FA3'); net([[x,y],[x1,y1],[x2,y2]],8*z,c||'#5E97CC'); tron(x2+Math.cos(b)*4*z,y2+Math.sin(b)*4*z,5*z,sk||'#F2C8A2'); return [x2,y2]; };
  /* người đứng: o.m mặt, o.v vẫy tay, o.n nhảy, o.c cúi chào 0..1, o.t hai tay giơ cao, o.g giơ ngón cái */
  var nguoi=function(x,y,z,o){ var c=o.c||0, k=o.k||0, n=o.n||0; g.fillStyle='rgba(30,60,90,'+.2/(1+n*3)+')'; g.beginPath(); g.ellipse(x,y+1*z,25*z*(1-n*.3),5*z,0,0,7); g.fill(); y-=n*20*z; var vx=18*z, vy=y-(78-c*12)*z;
    if(!o.t) tay(x-vx,vy,P*.6-c*.1,P*.55,z,0,o.sk); if(!o.v&&!o.t) tay(x+vx,vy,P*.4+c*.1,P*.45,z,0,o.sk);
    if(o.t){ tay(x-vx,vy,-P*.6+.06*Math.sin(t*9+k),-P*.5,z,0,o.sk); tay(x+vx,vy,-P*.4+.06*Math.sin(t*9+k+2),-P*.5,z,0,o.sk); }
    dan('than',x,y,z*(1-c*.1),0,1,z); if(o.v){ var w=Math.sin(t*10+k)*.38; tay(x+vx,vy,-P*.2,-P*.42+w,z,0,o.sk); }
    dan(o.m,x+(o.v?1.5*Math.sin(t*5+k):0)*z,y-(108-c*36)*z,z*1.1,(o.v||o.t?.05*Math.sin(t*5+k):0)); };

  /* khăn bay theo gió, từ (x,y) kéo về phía góc a */
  var khan=function(x,y,a,z,k){ g.save(); g.translate(x,y); g.rotate(a); g.fillStyle='#2F6CC0'; g.strokeStyle='#173F78'; g.lineWidth=2*z; g.lineJoin='round'; var n=9, i, L=54*z, y0=function(u){ return Math.sin(t*13-u*5+k)*9*z*u; }; g.beginPath(); g.moveTo(0,-6*z); for(i=1;i<=n;i++) g.lineTo(i/n*L,y0(i/n)-6*z*(1+.4*i/n)); g.lineTo(L*.88,y0(1)+1*z); for(i=n;i>=0;i--) g.lineTo(i/n*L,y0(i/n)+6*z*(1+.4*i/n)); g.closePath(); g.fill(); g.stroke(); g.restore(); };
  /* Shin từ sau lưng, hai cánh vỗ */
  var shinLung=function(x,y,z,q){ var f=Math.sin(t*15)*.55; g.save(); g.translate(x,y+Math.sin(t*15+2)*3*z); g.rotate(q||0); [-1,1].forEach(function(e){ g.save(); g.translate(e*34*z,-4*z); g.scale(-e,1); g.rotate(f); dan('canh',0,0,z*1.25); g.restore(); }); dan('shinL',0,0,z); khan(-4*z,20*z,P*.5+.25,z*.8,0); khan(5*z,20*z,P*.5-.2,z*.8,2); g.restore(); };
  var shinNgang=function(x,y,z,q,nham){ var f=Math.sin(t*15); g.save(); g.translate(x,y+Math.sin(t*15+2)*2.5*z); g.rotate(q||0); khan(-30*z,24*z,P-.1,z,0); khan(-28*z,26*z,P+.28,z*.85,2); dan('shinN',0,0,z); var ex=18*z, ey=-13*z; if(nham){ g.strokeStyle='#3A2A24'; g.lineWidth=3*z; g.lineCap='round'; g.beginPath(); g.arc(ex,ey+2*z,5*z,P*1.15,P*1.85); g.stroke(); } else { tron(ex,ey,5.4*z,'#2B1C18'); tron(ex+1.8*z,ey-1.8*z,1.9*z,'#fff'); } g.restore(); g.save(); g.translate(x,y+Math.sin(t*15+2)*2.5*z); g.rotate((q||0)+.5+f*.75); dan('canh',2*z,2*z,z*1.08); g.restore(); };
  /* huy hiệu bay: sáng nhẹ ở viền, xoay nghiêng như đồng xu */
  var hh=function(i,x,y,c,lat){ var k=lat==null?1:Math.cos(lat); if(Math.abs(k)<.08) k=.08; quang(x,y,c*.95,'255,236,170',.5); dan('hh'+i,x,y,c/120,0,1,c/120*Math.abs(k)); };
  /* ánh sáng bật lên khi bay qua một trạm */
  var bat=function(x,y,r,p){ if(p<=0||p>=1) return; quang(x,y-r*.3,r*1.5,'255,232,150',.75*(1-p)); g.strokeStyle='rgba(255,255,255,'+(1-p)+')'; g.lineWidth=r*.09*(1-p)+1; g.beginPath(); g.ellipse(x,y,r*(.35+ra(p)),r*.32*(.35+ra(p)),0,0,7); g.stroke(); for(var i=0;i<9;i++){ var a=-P*(.05+.9*i/8), r0=r*(.5+.7*ra(p)); net([[x+Math.cos(a)*r0,y-r*.25+Math.sin(a)*r0],[x+Math.cos(a)*r0*1.17,y-r*.25+Math.sin(a)*r0*1.17]],r*.045*(1-p)+.5,i%2?'#FFD257':'#fff'); } };
  /* phối cảnh mặt đất: o.hz đường chân trời, o.F tiêu cự, o.h độ cao máy quay, o.tz đã bay tới đâu, o.ox lệch ngang */
  var canhX=function(o){ return {x:function(x,d){ return W/2+(x-o.ox)*o.F/d; }, y:function(h,d){ return o.hz+(o.h-h)*o.F/d; }}; };
  var vet=function(n,x,y,a,k){ for(var i=0;i<n;i++){ var go=rnd(i+k)*P*2, r0=Math.max(W,H)*(.28+.3*rnd(i+k+9)), p=du(rnd(i+k+3)+t*2.6,1), r1=r0+p*Math.max(W,H)*.5, L=Q*(.1+.3*p); g.strokeStyle='rgba(255,255,255,'+a*Math.sin(p*P)+')'; g.lineWidth=(1+2.5*p)*s; g.lineCap='round'; g.beginPath(); g.moveTo(x+Math.cos(go)*r1,y+Math.sin(go)*r1); g.lineTo(x+Math.cos(go)*(r1+L),y+Math.sin(go)*(r1+L)); g.stroke(); } };
  var tenT=function(c,a,y,f){ if(a<=0) return; g.save(); g.globalAlpha*=a; if('letterSpacing' in g) g.letterSpacing=(1+1.5*a)*s+'px'; g.shadowColor='rgba(18,58,104,.6)'; g.shadowBlur=16*s*B.r; chu(c,W/2,y,f,'#fff'); g.shadowBlur=5*s*B.r; chu(c,W/2,y,f,'#fff'); g.restore(); };
  /* người nhìn từ phía sau, đeo ba lô, đang bước; nu=1 là bạn nữ */
  var nguoiL=function(x,y,z,nu,k){ var b=Math.sin(t*8+k), i; g.save(); g.translate(x,y); g.scale(z,z); g.fillStyle='rgba(30,60,90,.2)'; g.beginPath(); g.ellipse(0,1,26,5,0,0,7); g.fill(); [-1,1].forEach(function(e){ var n=Math.max(0,b*e)*7; net([[e*8,-40],[e*8.5,-5-n]],12,'#34507E'); net([[e*6,-3-n],[e*11,-3-n]],7,'#F4F6F8'); }); g.translate(0,-Math.abs(b)*2); [-1,1].forEach(function(e){ tay(e*19,-78,P*.5-e*.22+b*e*.12,P*.5-e*.12+b*e*.2,1,0,nu?'#F5CFAB':'#E9BA90'); });
    g.fillStyle='#5E97CC'; g.strokeStyle='#3F6FA3'; g.lineWidth=1.5; g.beginPath(); g.moveTo(-12,-88); g.quadraticCurveTo(0,-84,12,-88); g.quadraticCurveTo(22,-85,22,-70); g.lineTo(19,-36); g.quadraticCurveTo(0,-32,-19,-36); g.lineTo(-22,-70); g.quadraticCurveTo(-22,-85,-12,-88); g.fill(); g.stroke();
    { dan('balo',0,-64,.34); for(i=0;i<7;i++) dan('hh'+(i+1),(i<3?-9+i*9:-12+(i-3)*8),i<3?-58:-47,.068); }
    g.fillStyle=nu?'#F2C8A2':'#E0AE84'; g.fillRect(-5,-96,10,10); g.fillStyle=nu?'#F5CFAB':'#E9BA90'; tron(-18,-108,4,g.fillStyle); tron(18,-108,4,g.fillStyle); g.fillStyle=nu?'#4A2F28':'#2B2220'; g.beginPath(); if(nu){ g.moveTo(-19,-106); g.bezierCurveTo(-22,-134,22,-134,19,-106); g.bezierCurveTo(22,-90,14,-86,0,-86); g.bezierCurveTo(-14,-86,-22,-90,-19,-106); } else { g.moveTo(-18,-106); g.bezierCurveTo(-21,-134,21,-134,18,-106); g.quadraticCurveTo(14,-93,0,-94); g.quadraticCurveTo(-14,-93,-18,-106); } g.fill(); g.strokeStyle='rgba(255,220,170,.4)'; g.lineWidth=2; g.beginPath(); g.arc(0,-110,13,-2.4,-.9); g.stroke(); g.restore(); };
  /* vị trí huy hiệu quay quanh Shin */
  var quy=function(i,x,y,rx,ry){ var a=i*P*2/7+t*2.3; return [x+Math.cos(a)*rx,y+Math.sin(a)*ry,Math.sin(a)]; };

  var CANH=[
  /* 1 · cận cảnh trang bản đồ trong sổ: máy quay lia theo đường đi, từng trạm bật dậy như sách hình nổi */
  function(v){ var q=Q, k=em(kep(-.15,1.55,v)), lao=Math.pow(kep(1.72,2.5,v),2.2), Z=2.15-.75*k+lao*2.4, fx=-.52+.56*k-.5*lao, fy=.3-.25*k, vy=W<H?q*.68:q*.42, i;
    var pj=function(u,w){ var c=1/(1-.3*w); return [u*q*.56*c,w*vy*c,c]; }, f0=pj(fx,fy), da=function(pts,m){ hinhD(pts.map(function(p){ return pj(p[0],p[1]); }),m); };
    g.fillStyle=doc(0,H,[['#FBE8CC'],['#EBC795'],['#D5A467']]); g.fillRect(0,0,W,H); for(i=0;i<9;i++) net([[-W*.2,H*(.05+i*.13)],[W*1.2,H*(.02+i*.135)]],1.5*s,'rgba(140,90,40,.14)'); quang(W*.15,H*.1,q*1.2,'255,252,235',.75);
    g.save(); g.translate(W/2,H*.5); g.rotate(-.1+.08*k); g.scale(Z,Z); g.translate(-f0[0],-f0[1]);
    /* quyển sổ */
    da([[-1.06,-1.0],[1.06,-1.0],[1.07,1.07],[-1.07,1.07]],'rgba(90,55,20,.25)'); da([[-1.05,-1.04],[1.05,-1.04],[1.05,1.04],[-1.05,1.04]],'#1F67AE'); da([[-1,-1],[0,-.985],[1,-1],[1,1],[0,1.0],[-1,1]],'#FFF8E8'); da([[-.95,-.94],[-.03,-.94],[-.03,.94],[-.95,.94]],'#BFE0F3'); da([[.03,-.94],[.95,-.94],[.95,.94],[.03,.94]],'#BFE0F3');
    for(i=0;i<46;i++){ var wu=-.9+1.8*rnd(i+2), ww=-.88+1.76*rnd(i+52), wp=pj(wu,ww), r1=q*.014*wp[2]; g.strokeStyle='rgba(255,255,255,.8)'; g.lineWidth=q*.0035; g.beginPath(); g.arc(wp[0]-r1,wp[1],r1,P,0); g.arc(wp[0]+r1,wp[1],r1,P,0); g.stroke(); }
    var dao=function(cx,cy,rx,ry,k2,ho){ return [[1.13,'#DDF1FB'],[1.06,'#F7EBC4'],[1,'#CFE0A4']].forEach(function(m){ var p=[], a; for(a=0;a<48;a++){ var g1=a/48*P*2, r=1+.1*Math.sin(g1*3+k2)+.06*Math.sin(g1*5+k2*2); var X=cx+Math.cos(g1)*rx*r*m[0], Y=cy+Math.sin(g1)*ry*r*m[0]; p.push([Math.max(ho[0],Math.min(ho[1],X)),Math.max(-.94,Math.min(.94,Y))]); } da(p,m[1]); }); };
    dao(-.72,.1,.36,.72,1,[-.95,-.03]); dao(.56,.0,.34,.8,3,[.03,.95]);
    /* đường đi chấm đỏ hiện dần */
    var ST=[[-.72,.5],[-.56,-.02],[.36,.52],[.7,.36],[.42,.1],[.72,-.1],[.42,-.34],[.68,-.56]], duong=[], n; for(n=0;n<7;n++) for(i=0;i<10;i++){ var u=i/10, a1=ST[n], a2=ST[n+1]; duong.push([a1[0]+(a2[0]-a1[0])*u+Math.sin(u*P)*.05*(n%2?1:-1),a1[1]+(a2[1]-a1[1])*u-(n===1?Math.sin(u*P)*.22:0)]); } var so=kep(.1,1.65,v)*duong.length; for(i=0;i<so;i++){ var dp=pj(duong[i][0],duong[i][1]); g.fillStyle='#E5573F'; g.beginPath(); g.ellipse(dp[0],dp[1],q*.0075*dp[2],q*.0052*dp[2],0,0,7); g.fill(); }
    net([pj(0,-.985).slice(0,2),pj(0,1).slice(0,2)],q*.008,'rgba(120,90,50,.28)');
    /* hình nổi bật dậy, từ xa tới gần */
    var vat=ST.map(function(p,j){ return [p[1],'tr'+j,p[0],.00125,.12+j*.19]; }).concat([[-.3,'tre',-.86,.0022,.1],[.3,'tre',-.46,.002,.3],[-.5,'cay',-.66,.0022,.35],[.78,'cay',-.84,.0023,.05],[.3,'sak',.9,.0024,1.0],[-.1,'sak',.3,.0022,1.05],[-.72,'sak',.42,.0022,1.5],[.74,'sak',.62,.0024,.9],[-.32,'mat',.86,.0022,1.3],[.25,'buom',-.14,.0021,.6]]); vat.sort(function(a,b){ return a[0]-b[0]; }).forEach(function(o){ var e=nay(kep(o[4],o[4]+.5,v)); if(e<=0) return; var p=pj(o[2],o[0]), z=o[3]*q*p[2]; g.save(); g.translate(p[0],p[1]); g.fillStyle='rgba(60,90,60,.16)'; g.beginPath(); g.ellipse(q*.012,0,q*.05*p[2]*e*(o[1].charAt(1)==='r'&&o[1].length===3&&o[1]!=='tre'?1.5:.7),q*.014*p[2],0,0,7); g.fill(); g.scale(z*(.85+.15*e),z*e); var h=B.h[o[1]]; if(h) g.drawImage(h.v,h.x,h.y-(o[1].charAt(0)==='t'&&o[1]!=='tre'?26:0),h.w,h.c); g.restore(); });
    g.restore();
    /* bóng Shin lướt qua trang giấy, rồi Shin bay vút lên trước ống kính */
    var sp=kep(.95,2.2,v); if(sp>0&&sp<1){ var xx=W*(-.3+1.05*sp), yy=H*(.9-.62*em(sp)); g.fillStyle='rgba(70,60,40,'+.18*(1-sp)+')'; g.beginPath(); g.ellipse(xx+q*.1,yy+q*(.2+.5*sp),q*.2,q*.07,-.2,0,7); g.fill(); shinNgang(xx,yy,q*(.0042+.0028*sp),-.42+.2*sp); }
    if(lao>0){ g.fillStyle='rgba(255,250,236,'+.9*Math.pow(kep(.45,1,lao),1.5)+')'; g.fillRect(0,0,W,H); } },

  /* 2 · toàn cảnh: bay lên khỏi Việt Nam, ra phía biển */
  function(v){ var q=Q, u=kep(-.1,2.1,v), e=em(u), o={hz:H*(.5-.14*e),F:H*.62,h:.55+.75*e,tz:v*1.55+v*v*.25,ox:.18*Math.sin(v*1.3)}, C=canhX(o), i, L=[]; g.save(); g.translate(W/2,H/2); g.rotate(.05-.09*e); g.scale(1.09,1.09); g.translate(-W/2,-H/2);
    troi([['#5E9BD0'],['#A9CBE2'],['#FBD9AE'],['#FFEACB']],o.hz); tron(W*.8,o.hz-q*.2,q*.06,'#FFD27A'); dan('may0',W*.2-v*5*s,H*.15,s*3.2); dan('may0',W*.72+v*6*s,H*.24,s*2.2); dan('may0',W*.05,H*.3,s*1.7,0,.85);
    phu(doc(o.hz,o.hz+H*.2,[['#E4F2FB'],['#9CCBEE'],['#79B6E6']]),o.hz); for(i=0;i<60;i++){ var d=du(rnd(i)*12-o.tz,12)+2, X=C.x((rnd(i+30)-.5)*16,d), Y=C.y(0,d), w=.07*o.F/d; if(d+o.tz<8.4) continue; g.strokeStyle='rgba(255,255,255,.75)'; g.lineWidth=Math.max(.8,w*.1); g.beginPath(); g.moveTo(X-w,Y); g.quadraticCurveTo(X-w/2,Y-w*.5,X,Y); g.quadraticCurveTo(X+w/2,Y+w*.5,X+w,Y); g.stroke(); }
    [[.45,'#E4F4FC'],[.16,'#F7EBC4'],[0,'#BBD493']].forEach(function(m){ g.fillStyle=m[1]; g.beginPath(); g.moveTo(-W,H*3); for(var x=-9;x<=9;x+=.3){ var d=Math.max(.35,7.6+.35*Math.sin(x*1.7)+.2*Math.sin(x*3.9)+m[0]-o.tz); g.lineTo(C.x(x,d),C.y(0,d)); } g.lineTo(W*2,H*3); g.fill(); });
    /* ruộng lúa và con đường làng */
    for(i=0;i<14;i++){ var z0=1+Math.floor(i/2)*1.05-o.tz, x0=i%2?.75:-2.6, z1=z0+.85; if(z1<.4||z0+o.tz>6.6) continue; z0=Math.max(.35,z0); hinhD([[C.x(x0,z0),C.y(0,z0)],[C.x(x0+1.7,z0),C.y(0,z0)],[C.x(x0+1.7,z1),C.y(0,z1)],[C.x(x0,z1),C.y(0,z1)]],['#A9CB7C','#C9DD92','#B6D487','#D8E39C'][i%4]); }
    for(i=0;i<22;i++){ var da=i*.34-o.tz+.2, db=da+.36, xa=function(z){ return .28*Math.sin((z+o.tz)*.9); }; if(db<.4) continue; da=Math.max(.38,da); if(da+o.tz>7.5) break; hinhD([[C.x(xa(da)-.13,da),C.y(0,da)],[C.x(xa(da)+.13,da),C.y(0,da)],[C.x(xa(db)+.13,db),C.y(0,db)],[C.x(xa(db)-.13,db),C.y(0,db)]],'#EAD6A6'); }
    L.push([2.9,'tr0',-1.0,.0088]); L.push([5.0,'tr1',.85,.0086]); [[2,1.1],[2.5,-1.9],[3.4,1.6],[4.1,-1.5],[4.5,-.65],[5.7,-.9],[6.3,1.6],[6.6,.3],[3.0,.62],[6.0,-1.9]].forEach(function(p,j){ L.push([p[0],j%3===2?'cay':'tre',p[1],.0125]); }); L.push([3.5,'ngC',.45,.0085]); L.push([3.75,'ngC',-.38,.0082]); L.push([10,'buom',-.8,.014]); L.push([11.5,'buom',1.5,.013]);
    L.sort(function(a,b){ return b[0]-a[0]; }).forEach(function(p){ var d=p[0]-o.tz; if(d<.55) return; dan(p[1],C.x(p[2],d),C.y(p[1].length===3&&p[1]!=='tre'&&p[1]!=='cay'&&p[1]!=='ngC'?.22:0,d),p[3]*o.F/d,0,Math.min(1,(d-.55)/.5)); });
    /* Shin từ sát ống kính bay ra xa, huy hiệu Trạm 01 bay theo */
    var ex=ra(kep(0,1.5,v)), sx=W*(.2+.3*ex)+Math.sin(v*2.4)*q*.05, sy=H*(1.02-.56*ex), sz=q*(.0098-.0068*ex), d1=5-o.tz, tx=C.x(.85,Math.max(.6,d1)), ty=C.y(.3,Math.max(.6,d1)); bat(tx,C.y(0,Math.max(.6,d1)),q*.26,kep(.85,1.5,v)); shinLung(sx,sy,sz,.16*Math.sin(v*2.4)); var p1=em(kep(.9,1.5,v)); if(p1>0) hh(1,tx+(sx+q*.17-tx)*p1,ty+(sy-q*.02-ty)*p1-Math.sin(p1*P)*q*.2,q*.13,(1-p1)*9);
    g.restore(); for(i=0;i<3;i++){ var mp=du(v*.75+i*.37,1.1); dan('may0m',W*(i%2?1.05:-.05)+(i%2?1:-1)*mp*q*.7,H*(.3+.55*mp),s*(3+mp*9),0,.55*Math.sin(Math.min(1,mp)*P)); } },

  /* 3 · cận cảnh: Shin vỗ cánh trên biển mây, khăn bay phần phật */
  function(v){ var q=Q, k=em(kep(-.2,1.6,v)), i, z=q*(.0098-.0018*k), x=W*(.47+.05*k)+Math.sin(v*2)*q*.02, y=H*(.47-.02*k); troi([['#3F86C8'],['#8FC2E8'],['#FCE3BD']],H*.8); tron(W*.16,H*.2,q*.08,'#FFDF9A');
    for(i=0;i<6;i++) dan('may0',W*1.4-du(v*W*.35+rnd(i)*W*2,W*1.9),H*(.08+.11*i)+rnd(i+3)*20*s,s*(1.5+rnd(i+6)*1.4),0,.75); for(i=0;i<7;i++) dan('may0',W*1.6-du(v*W*1.1+i*W*.37,W*2.5),H*(.8+.05*(i%3)),s*(5+rnd(i)*2.5),0,.95); phu(doc(H*.86,H,[['rgba(247,250,253,0)'],['rgba(247,250,253,.95)']]),H*.86);
    for(i=0;i<14;i++){ var yy=H*rnd(i+5), L=q*(.2+.4*rnd(i+8)), xx=W*1.5-du(v*W*3.4+rnd(i+11)*W*2,W*2.3); g.fillStyle='rgba(255,255,255,.5)'; g.fillRect(xx,yy,L,1.8*s); }
    var a=-.9+v*4.2, bx=x+Math.cos(a)*q*.42, by=y+q*.02+Math.sin(a)*q*.2, sau=Math.sin(a)<0; if(sau) hh(1,bx,by,q*.16,v*5); g.save(); shinNgang(x,y,z,-.1+.05*Math.sin(v*3),v>.85&&v<1.3); g.restore(); if(!sau) hh(1,bx,by,q*.19,v*5);
    for(i=0;i<3;i++) dan('may0m',W*2-du(v*W*2.6+i*W*1.3,W*3.9),H*(i===1?.1:.93),s*13,0,.75); },

  /* 4 · nhìn thẳng từ trên cao xuống: bóng Shin lướt trên mặt biển, bờ biển Nhật hiện ra */
  function(v){ var q=Q, k=em(kep(-.15,1.9,v)), cu=v*H*.62, i, x, y; g.save(); g.translate(W/2,H/2); g.rotate(.22-.3*k); var zo=1.35-.12*k; g.scale(zo,zo); g.translate(-W/2,-H/2);
    g.fillStyle=doc(-H*.2,H*1.2,[['#8CC4EB'],['#6DAFE2'],['#5C9FD8']]); g.fillRect(-W,-H,W*3,H*3); for(i=0;i<80;i++){ x=W*(-.4+1.8*rnd(i)); y=du(rnd(i+90)*H*1.6+cu,H*1.6)-H*.3; var w=q*.026*(1+.5*rnd(i+7)); g.strokeStyle='rgba(255,255,255,'+(.35+.35*Math.sin(t*3+i))+')'; g.lineWidth=2*s; g.beginPath(); g.moveTo(x-w,y); g.quadraticCurveTo(x-w/2,y-w*.55,x,y); g.quadraticCurveTo(x+w/2,y+w*.55,x+w,y); g.stroke(); }
    var by=-H*.22+v*H*.38, bo=function(x){ return by+q*.1*Math.sin(x/q*4+1)+q*.05*Math.sin(x/q*9)+(x-W/2)*.16; }; [[.16,'rgba(228,244,252,.75)'],[.1,'#E9F6FC'],[.06,'#F7EBC4'],[0,'#CFE0A4']].forEach(function(m){ g.fillStyle=m[1]; g.beginPath(); g.moveTo(-W,-H*3); for(x=-W*.6;x<W*1.6;x+=8) g.lineTo(x,bo(x)+q*(m[0]+(m[0]>.09?.014*Math.sin(t*3+x/q*6):0))); g.lineTo(W*2,-H*3); g.fill(); });
    for(i=0;i<15;i++){ x=W*(-.25+.11*i)+rnd(i)*q*.06; if(Math.abs(x-W*.66)<q*.3&&i%2) continue; dan(i%3?'sak':'mat',x,bo(x)-q*(.1+.3*rnd(i+4)),q*.0052); } dan('tr2',W*.66,bo(W*.66)-q*.2,q*.0044); dan('tr3',W*.12,bo(W*.1)-q*.62,q*.0034);
    /* thuyền buồm rẽ sóng, cá nhảy */
    var bx=W*.24+v*q*.06, byy=-H*.02+cu*.9; net([[bx-q*.03,byy],[bx-q*.17,byy+q*.1]],q*.012,'rgba(255,255,255,.65)'); net([[bx+q*.01,byy+q*.015],[bx-q*.1,byy+q*.15]],q*.01,'rgba(255,255,255,.5)'); dan('buom',bx,byy,q*.0046); [[.72,.34,0],[.8,.37,.3]].forEach(function(c){ var j=du(v*.9+c[2],1.3); if(j<1) dan('ca',W*c[0]+j*q*.12,H*c[1]-H*.25+cu*.5-Math.sin(j*P)*q*.05,q*.0036,(j-.5)*1.6,Math.sin(j*P)*3); });
    var sx=W*(.52+.03*Math.sin(v*2.2)), sy=H*(.66-.12*k); g.save(); g.globalAlpha=.2; g.fillStyle='#12365C'; g.beginPath(); g.ellipse(sx+q*.17,sy+q*.25,q*.065,q*.09,0,0,7); g.fill(); g.beginPath(); g.ellipse(sx+q*.17,sy+q*.235,q*(.15+.04*Math.sin(t*15)),q*.04,0,0,7); g.fill(); g.restore();
    dan('may0m',W*.1,H*.2+cu*1.3,q*.022,0,.5); var tx=W*.66, ty=bo(W*.66)-q*.2, p=em(kep(1.02,1.55,v)); bat(tx,ty+q*.08,q*.26,kep(.95,1.6,v)); var h1=quy(0,sx,sy,q*.2,q*.16); if(h1[2]<0) hh(1,h1[0],h1[1],q*.12,v*4); shinLung(sx,sy,q*.0025,.12*Math.sin(v*2.2)); if(h1[2]>=0) hh(1,h1[0],h1[1],q*.12,v*4); if(p>0){ var h2=quy(3.5,sx,sy,q*.2,q*.16); hh(2,tx+(h2[0]-tx)*p,ty+(h2[1]-ty)*p,q*(.12+.08*Math.sin(p*P)),(1-p)*9); } g.restore();
    dan('may0m',W*(.95-.2*v),H*(-.1+v*.75),s*19,0,.6); dan('may0m',W*.0,H*(-.5+v*.8),s*16,0,.55); },

  /* 5 · nhìn từ sau lưng Shin: lượn theo con đường, mỗi trạm sáng lên rồi tặng một huy hiệu */
  function(v){ var q=Q, V0=2.9, tz=v*V0, dx=function(z){ return .62*Math.sin(z*.62+.4)+.2*Math.sin(z*1.3); }, lx=dx(tz+1.6), ng=(dx(tz+2.4)-dx(tz+.8))*.2, o={hz:H*(.36+.02*Math.sin(v*2)),F:H*.66,h:.95+.12*Math.sin(v*1.7),tz:tz,ox:lx*.85}, C=canhX(o), i, L=[], TR=[[2.9,3,-1],[4.5,4,1],[6.1,5,-1],[7.7,6,1],[9.3,7,-1]];
    g.save(); g.translate(W/2,H*.5); g.rotate(-ng*.9); g.scale(1.13,1.13); g.translate(-W/2,-H*.5); troi([['#78B8E8'],['#CFE7F6'],['#FFE3E0']],o.hz); tron(W*.14,o.hz*.35,q*.05,'#FFC96B'); dan('may0',W*.82-lx*q*.1,o.hz*.3,s*3); dan('may0',W*.3-lx*q*.1,o.hz*.5,s*2.2); dan('may0',W*1.02-lx*q*.1,o.hz*.72,s*2);
    nui(W*.5-lx*q*.22,o.hz+2,q*(.5+.03*v)); [['#BCD4E8',.07],['#A3C6D2',.045]].forEach(function(m,j){ g.fillStyle=m[0]; g.beginPath(); g.moveTo(-W,H*3); for(var x=-W*.3;x<W*1.3;x+=8){ var uu=(x+lx*q*.3)/q; g.lineTo(x,o.hz-q*m[1]*(1+.6*Math.sin(uu*6+j*2)+.3*Math.sin(uu*13))); } g.lineTo(W*2,H*3); g.fill(); }); phu(doc(o.hz,H,[['#DCE9B8'],['#CFE0A4'],['#BBD58F']]),o.hz);
    for(i=0;i<40;i++){ var d=du(rnd(i+5)*12-tz,12)+.5; g.fillStyle=i%2?'rgba(255,255,255,.28)':'rgba(140,180,90,.25)'; g.beginPath(); g.ellipse(C.x((rnd(i+45)-.5)*9+lx,d),C.y(0,d),.35*o.F/d,.07*o.F/d/Math.max(.6,d*.6),0,0,7); g.fill(); }
    /* con đường và chấm đỏ như trên bản đồ */
    for(i=44;i>=0;i--){ var za=.42+i*.3, zb=za+.33, A=dx(za+tz), D=dx(zb+tz), rr=.17; hinhD([[C.x(A-rr*1.25,za),C.y(0,za)],[C.x(A+rr*1.25,za),C.y(0,za)],[C.x(D+rr*1.25,zb),C.y(0,zb)],[C.x(D-rr*1.25,zb),C.y(0,zb)]],'#FFF8E6'); hinhD([[C.x(A-rr,za),C.y(0,za)],[C.x(A+rr,za),C.y(0,za)],[C.x(D+rr,zb),C.y(0,zb)],[C.x(D-rr,zb),C.y(0,zb)]],'#F0DCAE'); } for(i=0;i<40;i++){ var zd=i*.36-du(tz,.36)+.5; g.fillStyle='#E5573F'; g.beginPath(); g.ellipse(C.x(dx(zd+tz),zd),C.y(0,zd),.032*o.F/zd,.016*o.F/zd,0,0,7); g.fill(); }
    for(i=0;i<34;i++){ var tzz=1.3+i*.42, e=i%2?1:-1, xx=dx(tzz)+e*(1.35+1.1*rnd(i+3)+(i%5===0?-.5:0)); if(TR.some(function(r){ return Math.abs(r[0]-tzz)<.45&&r[2]===e; })) xx+=e*.9; L.push([tzz,i%4===1?'mat':'sak',xx,.0115]); } TR.forEach(function(r){ L.push([r[0],'tr'+r[1],dx(r[0])+r[2]*.78,.0078]); });
    L.sort(function(a,b){ return b[0]-a[0]; }).forEach(function(p){ var d=p[0]-tz; if(d<.5||d>13) return; dan(p[1],C.x(p[2],d),C.y(p[1].charAt(0)==='t'?.2:0,d),p[3]*o.F/d,0,Math.min(1,(d-.5)/.4)*Math.min(1,(13-d)/2)); });
    var sx=W*.5+ng*q*.5, sy=H*.68+Math.sin(v*3)*q*.012, truoc=[], dt=1.25; TR.forEach(function(r){ var tt=(r[0]-dt)/V0, p=(v-tt)/.5, d=Math.max(.75,r[0]-tz), x=C.x(dx(r[0])+r[2]*.78,d), y=C.y(.25,d); if(p>-.15&&p<1.2) bat(x,C.y(0,d),q*.3,kep(-.15,1.2,p)); truoc.push([r[1],p,x,y]); });
    var ve=function(tr){ [[1,2],[2,2]].concat(truoc).forEach(function(b){ var p=em(kep(0,1,b[1])); if(p<=0) return; var h=quy(b[0]-1,sx,sy-q*.02,q*.36,q*.17); if((h[2]>=0)!==tr) return; if(b[1]>=1) hh(b[0],h[0],h[1],q*(.125+.025*h[2]),0); else hh(b[0],b[2]+(h[0]-b[2])*p,b[3]+(h[1]-b[3])*p-Math.sin(p*P)*q*.14,q*(.12+.09*Math.sin(p*P)),(1-p)*9); }); }; ve(false); shinLung(sx,sy,q*.0037,-ng*1.4); ve(true); g.restore(); vet(16,W/2,H*.42,.55,40);
    for(i=0;i<22;i++){ var hp=du(rnd(i+70)+v*(.9+.5*rnd(i)),1), ga=rnd(i+71)*P*2; dan(i%5?'hoa':'hoam',W/2+Math.cos(ga)*hp*hp*W*.9,H*.42+Math.sin(ga)*hp*hp*H*.7,s*(.5+hp*hp*(i%5?2.6:6)),v*5+i,Math.min(1,hp*3)); } },

  /* 6 · đối diện ống kính: Shin và bảy huy hiệu lao thẳng tới */
  function(v){ var q=Q, u=kep(-.1,1.25,v), e=Math.pow(u,2.6), i, x=W/2+Math.sin(v*4)*q*.05*(1-e), y=H*(.6-.14*em(kep(0,.9,v))), r=q*(.2+.3*u+1.7*e), z=q*(.0021+.0032*u+.02*e); g.save(); g.translate(W/2,H/2); g.rotate(-.08+.14*u); g.scale(1.12,1.12); g.translate(-W/2,-H/2); troi([['#5FAAE2'],['#BFE0F4'],['#FFE3E0']],H*.78); tron(W*.82,H*.14,q*.055,'#FFC96B'); nui(W*.5,H*.8,q*.66); phu('#CFE0A4',H*.79); for(i=0;i<16;i++) dan(i%4?'sak':'mat',W*(-.1+.08*i),H*(.82+.1*rnd(i))+e*H*.2,s*(1.3+1.1*rnd(i+4))*(1+e)); for(i=0;i<6;i++) dan('may0',W*(i%2?.9:.1)+(i%2?1:-1)*e*W*.5*rnd(i+2),H*(.1+.11*i),s*(2+i*.3)*(1+e)); g.restore();
    vet(40,x,y,.5+.4*u,10); quang(x,y,r*1.7,'255,244,200',.55); var ds=[]; for(i=0;i<7;i++){ var a=i*P*2/7+v*3.4, sa=Math.sin(a*1+1); ds.push([i+1,x+Math.cos(a)*r,y+Math.sin(a)*r*.95,q*(.11+.1*u+.55*e)*(1+.12*sa)]); } ds.forEach(function(b){ hh(b[0],b[1],b[2],b[3],0); }); var f=Math.sin(t*15)*.1; dan('shin_to',x-50*z*(1+f*.3),y-52*z,z,f*.5); hoa(24,.5,v,33); var tr=kep(1.02,1.22,v); if(tr>0){ g.fillStyle='rgba(255,252,240,'+tr*.95+')'; g.fillRect(0,0,W,H); } },

  /* 7 · cận cảnh: từng huy hiệu gắn lên ba lô của bạn học viên */
  function(v){ var q=Q, k=em(kep(-.2,1.8,v)), z=q*.0074, i, rung=0, VT=[[-31,24],[0,30],[31,24],[-39,58],[-13,63],[13,63],[39,58]]; for(i=0;i<7;i++){ var d=v-(.3+i*.13); if(d>0) rung+=Math.exp(-d*16)*Math.cos(d*50); }
    troi([['#8CC8EE'],['#D9EDF8'],['#FFE9E6']],H); for(i=-7;i<8;i++) dan('sakm',W/2+i*q*.3+Math.sin(v+i)*3*s,H*.79+rnd(i+9)*q*.05,q*(.0165+.004*rnd(i+30)),0,.9); phu('#CFE0A4',H*.78); for(i=0;i<8;i++){ g.globalAlpha=.35; tron(W*rnd(i+3),H*(.5+.4*rnd(i+8)),q*.06*(1+rnd(i)),'#fff'); g.globalAlpha=1; }
    g.save(); g.translate(W/2,H*.52+rung*q*.006); g.rotate(-.09+.07*k); var zo=1.22-.24*k; g.scale(zo*(1+rung*.006),zo*(1-rung*.006)); var nhun=Math.sin(v*5)*q*.006; g.translate(0,nhun);
    /* lưng bạn học viên */
    g.fillStyle='#5E97CC'; g.strokeStyle='#3F6FA3'; g.lineWidth=q*.01; g.beginPath(); g.moveTo(-q*.62,H); g.lineTo(-q*.56,-q*.24); g.quadraticCurveTo(-q*.5,-q*.46,-q*.18,-q*.5); g.lineTo(q*.18,-q*.5); g.quadraticCurveTo(q*.5,-q*.46,q*.56,-q*.24); g.lineTo(q*.62,H); g.fill(); g.stroke(); g.fillStyle='#F2C8A2'; g.fillRect(-q*.1,-q*.62,q*.2,q*.16); g.fillStyle='#F4F8FB'; g.beginPath(); g.moveTo(-q*.2,-q*.5); g.quadraticCurveTo(0,-q*.56,q*.2,-q*.5); g.lineTo(q*.17,-q*.44); g.quadraticCurveTo(0,-q*.49,-q*.17,-q*.44); g.fill();
    g.fillStyle='#4A2F28'; g.beginPath(); g.moveTo(-q*.33,-q*.86); g.bezierCurveTo(-q*.4,-q*1.36,q*.4,-q*1.36,q*.33,-q*.86); g.bezierCurveTo(q*.38,-q*.6,q*.24,-q*.54,0,-q*.54); g.bezierCurveTo(-q*.24,-q*.54,-q*.38,-q*.6,-q*.33,-q*.86); g.fill(); g.strokeStyle='rgba(255,220,170,.45)'; g.lineWidth=q*.024; g.lineCap='round'; g.beginPath(); g.arc(0,-q*.92,q*.24,-2.5,-1.3); g.stroke();
    [-1,1].forEach(function(e){ net([[e*q*.3,-q*.42],[e*q*.33,-q*.2]],q*.085,'#1B4D86'); }); dan('balo',0,0,z);
    VT.forEach(function(p,j){ var t0=.16+j*.13, u=kep(t0,t0+.18,v); if(u<=0) return; var X=p[0]*z, Y=p[1]*z, e=u*u, c=26*z; if(u<1){ var g0=j*P*2/7-P/2; hh(j+1,X+Math.cos(g0)*q*.8*(1-e),Y+Math.sin(g0)*q*1.0*(1-e),c*(1+2.2*(1-e)),(1-u)*6); return; } g.fillStyle='rgba(12,40,80,.35)'; g.beginPath(); g.ellipse(X+c*.05,Y+c*.1,c*.47,c*.47,0,0,7); g.fill(); dan('hh'+(j+1),X,Y,c/120); var b=kep(t0+.18,t0+.5,v); if(b<1){ g.strokeStyle='rgba(255,246,200,'+(1-b)+')'; g.lineWidth=c*.13*(1-b); g.beginPath(); g.arc(X,Y,c*(.5+.55*ra(b)),0,7); g.stroke(); } });
    /* ánh sáng quét qua hàng huy hiệu */
    var qs=kep(1.2,1.55,v); if(qs>0&&qs<1){ g.save(); g.beginPath(); VT.forEach(function(p){ g.moveTo(p[0]*z+12*z,p[1]*z); g.arc(p[0]*z,p[1]*z,12*z,0,7); }); g.clip(); g.fillStyle='rgba(255,255,255,.6)'; var qx=(-70+150*qs)*z; hinhD([[qx,-q],[qx+12*z,-q],[qx-14*z,q],[qx-26*z,q]],'rgba(255,255,255,.6)'); g.restore(); }
    var sh=kep(1.0,1.3,v); if(sh>0){ var yy=-104*z-(1-ra(sh))*q*.5+Math.sin(sh*P)*0-Math.abs(Math.sin(kep(1.3,1.7,v)*P*2))*q*.02; dan('shin_cheer',20*z,yy+4*z,q*.0034,.06); } g.restore(); hoa(16,.14,v,55); },

  /* 8 · cổng Đích mở ra, nắng và phố Nhật phía sau; hai bạn bước qua, máy quay đi theo */
  function(v){ var q=Q, mo=em(kep(.25,1.15,v)), lao=em(kep(.7,1.95,v)), hz=H*.5, i, L=[], tz=lao*1.1+v*.12, o={hz:hz,F:q*1.1,h:1.15,tz:tz,ox:0}, C=canhX(o);
    troi([['#78B8E8'],['#CFE7F6'],['#FFE3E0']],hz); tron(W*.2,H*.27,q*.055,'#FFC96B'); dan('may0',W*.84-v*3*s,H*.3,s*2.8); dan('may0',W*.06+v*4*s,H*.38,s*2.2); dan('may0',W*.6+v*3*s,H*.07,s*2.4,0,.9); nui(W*.5,hz+2,q*(.56+.05*lao)); g.fillStyle='#A3C6D2'; g.beginPath(); g.moveTo(-W,H*3); for(var x=-20;x<W+30;x+=8) g.lineTo(x,hz-q*.03*(1+.7*Math.sin(x/q*7)+.3*Math.sin(x/q*15))); g.lineTo(W*2,H*3); g.fill(); phu(doc(hz,H,[['#DCE9B8'],['#CFE0A4'],['#BBD58F']]),hz);
    hinhD([[C.x(-.12,30),C.y(0,30)],[C.x(.12,30),C.y(0,30)],[C.x(.95,.5),C.y(0,.5)],[C.x(-.95,.5),C.y(0,.5)]],'#F0DCAE'); hinhD([[C.x(-.12,30),C.y(0,30)],[C.x(-.14,30),C.y(0,30)],[C.x(-1.03,.5),C.y(0,.5)],[C.x(-.95,.5),C.y(0,.5)]],'#FFF8E6'); hinhD([[C.x(.12,30),C.y(0,30)],[C.x(.14,30),C.y(0,30)],[C.x(1.03,.5),C.y(0,.5)],[C.x(.95,.5),C.y(0,.5)]],'#FFF8E6');
    for(i=0;i<9;i++){ L.push([3.6+i*1.25,'sak',-1.55-.35*rnd(i),.04]); L.push([3.9+i*1.25,'sak',1.55+.35*rnd(i+4),.04]); } L.push([11,'tr3',-3.4,.02]); L.push([10,'tr5',3.3,.02]); L.push([14,'tr4',-2.6,.021]); L.push([15,'tr7',3.2,.02]); L.sort(function(a,b){ return b[0]-a[0]; }).forEach(function(p){ var d=p[0]-tz; if(d<.8) return; dan(p[1],C.x(p[2],d),C.y(p[1].charAt(0)==='t'?.5:0,d),p[3]*o.F/d,0,Math.min(1,(d-.8)/.5)); });
    if(mo<1||lao<1) quang(W/2,hz,q*.9,'255,250,225',.55*(1-lao)*mo);
    /* cổng, hàng rào, hai cánh cửa; máy quay đi xuyên qua */
    var mt=1-kep(.55,.95,lao); if(mt>0){ var gy=H*.72, zz=1+lao*1.35, gw=q*.35, gh=q*.72; g.save(); g.globalAlpha*=mt; g.translate(W/2,gy-gh*.45); g.scale(zz,zz); g.translate(0,gh*.45);
      g.save(); g.beginPath(); g.rect(-W*2,-H*2,W*4,H*4); g.moveTo(-gw,0); g.lineTo(-gw,-gh); g.lineTo(gw,-gh); g.lineTo(gw,0); g.closePath(); g.clip('evenodd'); g.fillStyle=doc(-gy,0,[['#78B8E8'],['#CFE7F6'],['#FFE3E0']]); g.fillRect(-W*2,-H*2,W*4,H*2+2); dan('may0',q*.34,-gy+H*.1,s*3); dan('may0',-q*.38,-gy+H*.19,s*2.3); dan('may0',q*.1,-gy+H*.25,s*1.6,0,.8);
      for(i=-8;i<9;i++){ if(Math.abs(i)<2) continue; dan('sak',i*q*.2,-q*.03,q*.0098*(1+.2*rnd(i+20))); } g.fillStyle='#CFE0A4'; g.fillRect(-W*2,-q*.04,W*4,H*2); for(i=-14;i<15;i++){ g.fillStyle='#FFFDF6'; if(Math.abs(i*q*.1)>gw+q*.1) { hop(i*q*.1-q*.03,-q*.26,q*.06,q*.28,q*.02); g.fill(); } } g.fillStyle='#F4EEDF'; g.fillRect(-W*2,-q*.2,W*2-gw,q*.03); g.fillRect(gw,-q*.2,W*2,q*.03); g.fillRect(-W*2,-q*.09,W*2-gw,q*.03); g.fillRect(gw,-q*.09,W*2,q*.03);
      hinhD([[-gw,0],[gw,0],[q*.9,H],[-q*.9,H]],'#F0DCAE'); hinhD([[-gw,0],[-gw-q*.03,0],[-q*.99,H],[-q*.9,H]],'#FFF8E6'); hinhD([[gw,0],[gw+q*.03,0],[q*.99,H],[q*.9,H]],'#FFF8E6'); g.fillStyle='rgba(255,246,205,'+.75*mo+')'; hinhD([[-gw*mo,0],[gw*mo,0],[q*.9*mo,H],[-q*.9*mo,H]],g.fillStyle); g.restore();
      /* cánh cửa gỗ xoay vào trong */
      [-1,1].forEach(function(e){ var c=Math.cos(mo*1.42), xa=e*gw, xb=e*gw*(1-c), hp=gh*(1-.16*Math.sin(mo*1.42)), yb=-gh+(gh-hp)*.75, yc=-(gh-hp)*.25; if(c<.02) return; hinhD([[xa,-gh],[xb,yb],[xb,yc],[xa,0]],'#3F82C4'); hinhD([[xa+(xb-xa)*.12,-gh*.93],[xa+(xb-xa)*.88,yb+gh*.06],[xa+(xb-xa)*.88,-gh*.52],[xa+(xb-xa)*.12,-gh*.52]],'#6FA9DC'); hinhD([[xa+(xb-xa)*.12,-gh*.45],[xa+(xb-xa)*.88,-gh*.45],[xa+(xb-xa)*.88,yc-gh*.06],[xa+(xb-xa)*.12,-gh*.07]],'#6FA9DC'); tron(xa+(xb-xa)*.9,-gh*.485,q*.014,'#F4B63B'); });
      if(mo<.06){ quang(0,-gh*.5,q*.02+q*.25*mo*16,'255,250,210',.8); }
      [-1,1].forEach(function(e){ g.fillStyle='#F2DFB6'; g.strokeStyle='#8C7350'; g.lineWidth=q*.008; hop(e*gw+(e<0?-q*.1:0),-gh-q*.04,q*.1,gh+q*.06,q*.02); g.fill(); g.stroke(); }); g.fillStyle='#2B5596'; g.strokeStyle='#1F3F73'; g.beginPath(); g.moveTo(-q*.56,-gh+q*.01); g.quadraticCurveTo(-q*.3,-gh-q*.15,0,-gh-q*.16); g.quadraticCurveTo(q*.3,-gh-q*.15,q*.56,-gh+q*.01); g.quadraticCurveTo(q*.57,-gh+q*.05,q*.52,-gh+q*.05); g.quadraticCurveTo(q*.3,-gh-q*.045,0,-gh-q*.05); g.quadraticCurveTo(-q*.3,-gh-q*.045,-q*.52,-gh+q*.05); g.quadraticCurveTo(-q*.57,-gh+q*.05,-q*.56,-gh+q*.01); g.fill(); g.stroke(); g.fillStyle='#FFFBF0'; g.strokeStyle='#8C7350'; hop(-q*.17,-gh-q*.115,q*.34,q*.15,q*.03); g.fill(); g.stroke(); chu('出発',0,-gh-q*.037,q*.1,'#1F4FA8');
      nguoi(-q*.39,q*.07,q*.0031,{m:'gTc',sk:'#F7D5B5',v:1,k:1}); g.restore(); }
    /* hai bạn và Shin */
    var bx=q*.15, yy=H*(.9-.1*kep(0,2.6,v)), nz=q*(.0052-.0014*kep(0,2.8,v)); nguoiL(W/2+bx*1.1,yy-q*.012,nz,0,2); nguoiL(W/2-bx,yy,nz,1,0); dan('shin_cheer',W/2-q*.07+q*.0,yy-nz*178-Math.abs(Math.sin(v*6))*q*.025,nz*.42); hoa(30,.16,v,77);
    var tt=em(kep(1.6,2.05,v)); tenT('ĐÍCH',tt,H*.125,20*s); tenT('SẴN SÀNG',tt,H*.125+34*s,38*s); }
  ];

  /* chọn cảnh; cảnh sau hiện chồng lên cảnh trước để chuyển cho êm */
  var k=0, M=DICHM, CH=[0,.3,.28,.3,.32,.24,.2,.34]; while(k<7&&t>=M[k+1]) k++;
  var chieu=function(i){ g.save(); CANH[i](t-M[i]); g.restore(); };
  g.setTransform(B.r,0,0,B.r,0,0); g.globalAlpha=1;
  var h=CH[k]?(t-M[k])/CH[k]:1;
  if(h<1){ chieu(k-1); g=B.g2; g.setTransform(B.r,0,0,B.r,0,0); g.globalAlpha=1; chieu(k); g=B.g; g.globalAlpha=em(h); g.drawImage(B.c2,0,0,W,H); g.globalAlpha=1; } else chieu(k);
  if(!B.vg){ B.vg=g.createRadialGradient(W/2,H*.47,Math.min(W,H)*.45,W/2,H*.47,Math.sqrt(W*W+H*H)*.56); B.vg.addColorStop(0,'rgba(14,34,62,0)'); B.vg.addColorStop(1,'rgba(14,34,62,.2)'); } g.fillStyle=B.vg; g.fillRect(0,0,W,H);
  var m=Math.max(1-kep(0,.35,t),em(kep(DICHT-.45,DICHT,t))); if(m>0){ g.globalAlpha=m; g.fillStyle='#F4FAFE'; g.fillRect(0,0,W,H); g.globalAlpha=1; }
}
BAYF[8]={T:DICHT, ve:dichVe, hinh:dichHinh, tieng:'dich', mau:'#8CC6EC', ten:'Phim ngắn: Bay lại cả hành trình', lai:'Xem lại phim Bay lại cả hành trình'};
