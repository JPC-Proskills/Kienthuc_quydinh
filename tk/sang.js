/* TK · Hành trang sang Nhật · tk/sang.js · PHIM TRƯỚC CHẶNG SẴN SÀNG: "Ngày đầu tiên đi làm", 15 giây, 8 cảnh quay, màu buổi sáng.
   Chiếu bằng máy chiếu chung trong tk/bay.js. sangVe(t) vẽ đúng một khung ở giây thứ t. Tiếng: TIENG.sang trong tk/pin.js.
   Mốc ở SANGM: bình minh trên khu phố · mở rèm phòng KTX · xếp hành trang vào ba lô · đạp xe dưới hàng hoa anh đào ·
   dừng xe nhường các em nhỏ qua đường · tới cổng Công ty · chào buổi sáng · chụp ảnh chung, hiện tên chặng.
   Đạp xe đúng luật: đội mũ, đi hàng một, đi bên trái, dừng hẳn ở biển 止まれ. */
var SANGM=[0,2.1,3.9,5.6,8.1,9.9,11.4,12.9], SANGT=15.4;

function sangHinh(){
  var H={}, cay=function(k){ return treeDefs()+'<use href="#t'+k+'"/>'; };
  var P=function(d,c,e){ return '<path d="'+d+'" fill="'+c+'"'+(e||'')+'/>'; }, L=function(d,w,c){ return '<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; };
  H.sak=[-22,-42,44,48,3.4,cay('Sak')]; H.mat=[-24,-42,48,48,2.4,cay('Mat')]; H.cay=[-24,-40,48,46,2.2,cay('Cay')];
  H.sakm=H.sak.slice(); H.sakm[4]=.3;
  /* cành hoa mờ sát ống kính, không có thân cây */
  var tan=''; for(var i=0;i<16;i++) tan+='<circle cx="'+(-34+(i*37)%68)+'" cy="'+(-16+(i*23)%30)+'" r="'+(9+(i*7)%7)+'" fill="'+['#F9C6D3','#FBD8E1','#F4AFC2','#FDE6EC'][i%4]+'"/>'; H.tan=[-52,-34,104,66,.32,tan];
  H.may0=[-30,-20,60,34,3.2,P('M-19 8c-9 0-11-10-3-13 1-9 12-11 17-5 5-8 19-8 23 1 8-1 12 6 9 12-1 3-5 5-9 5z','#fff')+P('M-19 8c-5 0-8-3-8-6 8 4 34 4 54 0 0 4-4 6-9 6z','#DCEAF6')];
  H.hac=[-30,-28,60,40,1.6,crane(0,0,1)];
  H.hoa=[-3,-6,14,14,2.6,P('M0 0q4-3 5 1-1 4-5 3-2-2 0-4z','#F09DB6')]; H.hoam=H.hoa.slice(); H.hoam[4]=.5;
  ['hi','cheer'].forEach(function(m){ H['shin_'+m]=[0,0,100,100,2,hau(m).replace('<svg ','<svg x="0" y="0" width="100" height="100" ')]; });
  /* Shin nhìn từ phía sau, ngồi trong giỏ xe */
  H.shinS=[-62,-66,124,146,1.3,P('M-34-4Q-52-16-50-36-44-44-37-36-30-20-22-10ZM34-4Q52-16 50-36 44-44 37-36 30-20 22-10Z','#E08E24',' stroke="#A8641A" stroke-width="2.400" stroke-linejoin="round"')+P('M-6-40Q-14-56-6-62 0-56-1-46 2-60 10-60 12-50 6-40Z','#E08E24',' stroke="#A8641A" stroke-width="2.200"')+P('M0-46Q40-46 44 0 48 48 30 76H-30Q-48 48-44 0-40-46 0-46Z','#F5A93B',' stroke="#A8641A" stroke-width="2.600"')+L('M-30-22Q-20-38-4-38',5,'#FFD08A')+P('M-44 10Q0 24 44 10L45 24Q0 38-45 24Z','#2459A6',' stroke="#173F78" stroke-width="2"')+P('M-6 24Q-20 30-22 46-12 50-6 44L0 30 6 46Q14 50 22 44 18 30 6 24Z','#2F6CC0',' stroke="#173F78" stroke-width="2" stroke-linejoin="round"')];
  /* gương mặt: tâm mặt ở (0,0) */
  var ao='#5E97CC', col=P('M29 62.500l11 9 11-9-4-3-7 6-7-6z','#F4F8FB'), cuoi=P('M34.500 49.500q5.500 1.500 11 0-1 6-5.500 6t-5.500-6z','#8E3A32')+P('M35.500 50q4.500 1.200 9 0l-.500 1.800q-4 .900-8 0z','#fff'), nhe=L('M35.500 50.500q4.500 3.800 9 0',2,'#B5524F');
  var nuT=P('M21.500 37Q16 13 40 12q24 1 18.500 25-2-9-7-13-13 3-22-1-5 4-8 14z','#4A2F28'), nuS=P('M20 52Q13 17 40 12.500q27 4.500 20 39.500-2 8-9 9l-3-15H32l-3 15q-7-1-9-9z','#3D2621'), naT=P('M21.500 37Q17 15 38 12.500 60 10 59.500 30q0 5-1.500 7.500-1.500-8-5-11.500-8 1.500-16-2-9 2.500-11.500 6-1.500 3-4 7z','#2B2220');
  var mu=function(a,b){ return P('M19.500 33Q16 8 40 7.500 64 8 60.500 33 40 26.500 19.500 33Z',a,' stroke="'+b+'" stroke-width="1.600"')+P('M37 9h6l.800 17.500h-7.600zM26.500 13.500q3-2.500 5.500-3.500l-1.500 17.500-5.500 1.300zM53.500 13.500q-3-2.500-5.500-3.500l1.500 17.500 5.500 1.300z',b,' opacity=".55"')+L('M23 40q1 19 17 20 16-1 17-20',1.500,'#5A6B80'); };
  var A={sk:'#F5CFAB',cl:ao,back:nuS,blush:1}, N={sk:'#E9BA90',cl:ao,blush:1}, mat=function(o,x){ var r={},k; for(k in o) r[k]=o[k]; for(k in x) r[k]=x[k]; return '<g transform="translate(-40 -40)">'+FACE_F(r)+'</g>'; }, K=[-28,-36,56,66,2.6];
  var dat=function(k,h){ H[k]=K.concat([h]); };
  dat('hA',mat(A,{hair:nuT+mu('#FF9DB0','#E0708A'),mouth:cuoi})); dat('hB',mat(N,{hair:naT+mu('#FFFFFF','#8FB2D6'),mouth:cuoi}));
  dat('gA',mat(A,{hair:nuT,mouth:nhe,col:col})); dat('gAc',mat(A,{hair:nuT,mouth:cuoi,eye:'cuoi',col:col})); dat('gB',mat(N,{hair:naT,mouth:nhe,col:col})); dat('gBc',mat(N,{hair:naT,mouth:cuoi,eye:'cuoi',col:col}));
  dat('gC',mat({sk:'#F3C9A2',cl:ao,blush:1},{back:P('M21 44Q14 14 40 12q26 2 19 32 3 14-4 17H25q-7-3-4-17z','#54402F'),hair:P('M21.500 38Q17 13 40 12.500q23 .500 18.500 25.500-1-9-6-13-9-3-14-6-8 8-14 8.500-2 4-3 11z','#6A4E38'),mouth:cuoi,eye:'cuoi',col:col}));
  dat('gD',mat({sk:'#EFC49C',cl:ao},{hair:P('M22 36Q17 14 41 12.500 62 13 58 36q-1.500-8-4-11-14-5-21-2-8 3-11 13z','#3B3230'),mouth:cuoi,eye:'cuoi',col:col,x:'<g fill="none" stroke="#3B4A5C" stroke-width="1.700"><circle cx="32.500" cy="40.500" r="6"/><circle cx="47.500" cy="40.500" r="6"/><path d="M38.500 40h3"/></g>'}));
  var ta=function(m){ return '<svg x="-31" y="-34" width="62" height="62" viewBox="0 0 120 120">'+tanaka(m).replace(/^<svg[^>]*>|<\/svg>$/g,'').replace(/<g class="thumb">.*?<\/g>/,'')+'</svg>'; }; H.gT=[-32,-36,64,66,2.6,ta('hi')]; H.gTc=[-32,-36,64,66,2.6,ta('praise')];
  /* thân người đứng, chân ở (0,0) */
  H.than=[-26,-92,52,96,2.4,P('M-17-40H-1.500L-3-3h-12zM1.500-40H17L15-3H3z','#34507E')+P('M-17-5h14v3q0 3-3 3h-10q-4 0-1-6zM3-5h14q3 6-1 6H6Q3 1 3-2z','#F4F6F8',' stroke="#7F93AC" stroke-width="1.200"')+P('M-12-88Q0-82 12-88 22-85 22-70L19-37Q0-33-19-37L-22-70Q-22-85-12-88Z',ao,' stroke="#3F6FA3" stroke-width="1.500"')+L('M0-80V-36',1.300,'rgba(30,60,100,.35)')+P('M6-68h9v8H6z','#7FB0DE',' stroke="#3F6FA3" stroke-width="1"')+P('M-15-68h9v11h-9z','#fff',' stroke="#9DB4CC" stroke-width="1"')+'<circle cx="-10.500" cy="-64" r="2" fill="#EDBE95"/>'+P('M-13.500-60h6v1.500h-6z','#3B85C6')];
  /* hành trang */
  H.the=[-34,-23,68,46,2.4,P('M-32-20q0-2 2-2h60q2 0 2 2v40q0 2-2 2h-60q-2 0-2-2z','#FDF6FA',' stroke="#B983A8" stroke-width="1.600"')+P('M-32-20q0-2 2-2h60q2 0 2 2v6h-64z','#E3B5D3')+'<text x="0" y="-15.500" font-size="5.500" font-weight="700" text-anchor="middle" fill="#6B3E5E" font-family="sans-serif">在留カード</text>'+P('M12-9h15v19H12z','#CFE0EE')+'<circle cx="19.500" cy="-2" r="4" fill="#EDBE95"/>'+P('M13.500 10q0-7 6-7t6 7z',ao)+L('M-26-6h26M-26 1h19M-26 8h24M-26 15h40',2.200,'#A9B4C2')];
  H.so=[-24,-31,48,62,2.4,P('M-20-29h38q4 0 4 4v50q0 4-4 4h-38z','#1F67AE',' stroke="#17467A" stroke-width="1.800"')+P('M-20-29h7v58h-7z','#17508C')+P('M-8-18h24v13H-8z','#FFF8E6')+L('M-4-12h16',2,'#D5553F')+P('M-8 20L2 4 7 11 11 7 17 20z','#9CC8EC')+P('M-2 10.500L2 4 6 9.500 3 9 1 11.500z','#fff')];
  H.com=[-30,-22,60,46,2.4,P('M-27-4h54v18q0 6-6 6h-42q-6 0-6-6z','#E5573F',' stroke="#A8382A" stroke-width="1.800"')+P('M-29-12q0-5 5-5h48q5 0 5 5v9h-58z','#F47C5F',' stroke="#A8382A" stroke-width="1.800"')+P('M-8-17Q-16-27-4-22L0-18 4-22Q16-27 8-17V20H-8z','#FFF1D6')+'<circle cx="-4" cy="2" r="2.500" fill="#F4A9B8"/><circle cx="4" cy="10" r="2.500" fill="#F4A9B8"/><circle cx="3" cy="-7" r="2" fill="#F4A9B8"/>'];
  H.nuoc=[-13,-34,26,68,2.4,P('M-7-32h14v9H-7z','#3B85C6',' stroke="#20558A" stroke-width="1.500"')+P('M-11-17q0-6 5-6H6q5 0 5 6v44q0 5-5 5H-6q-5 0-5-5z','#BFE3F7',' stroke="#4B8EC2" stroke-width="1.700"')+P('M-9.500 0h19v26q0 4-4 4h-11q-4 0-4-4z','#8CC8EE')+L('M-6-14v34',2.500,'#fff')];
  H.balo0=[-62,-60,124,60,2,L('M-20-44Q-20-58 0-58T20-44',6,'#1B4D86')+P('M-52-30Q-46-48 0-48T52-30Q48-16 0-16T-52-30Z','#17406F',' stroke="#123458" stroke-width="2"')];
  H.balo1=[-66,-36,132,124,2,P('M-52-30Q0-10 52-30L58 60Q58 82 40 84H-40Q-58 82-58 60Z','#2F7CC4',' stroke="#1B4D86" stroke-width="2.600" stroke-linejoin="round"')+P('M-52-30Q0-10 52-30L53-20Q0 0-53-20Z','#4E97DA')+P('M-36 22Q0 32 36 22L38 62Q38 70 30 70H-30Q-38 70-38 62Z','#2569AC',' stroke="#1B4D86" stroke-width="2"')+L('M-34 32Q0 42 34 32',2.600,'#F4B63B')+P('M-58 30q-8 2-7 16l2 18 6-2zM58 30q8 2 7 16l-2 18-6-2z','#1F5E9E')+'<circle cx="26" cy="38" r="3" fill="#F4B63B"/>'+L('M26 41v6',2,'#F4B63B')+'<circle cx="26" cy="55" r="8.500" fill="#F5A93B" stroke="#A8641A" stroke-width="1.600"/><circle cx="23" cy="53.500" r="1.300" fill="#3A2A24"/><circle cx="29" cy="53.500" r="1.300" fill="#3A2A24"/>'+P('M24.500 56h3l-1.500 2z','#E5703A')];
  /* em nhỏ đội mũ vàng, đeo cặp, giơ tay khi qua đường */
  var em=function(ao2,cap,nu){ return L('M12-44Q17-58 15-70',5.500,ao2)+'<circle cx="15" cy="-72" r="3.400" fill="#F5CFAB"/>'+P('M-17-46q-7 1-7 8v14q0 5 5 5h6v-27z',cap,' stroke="rgba(60,20,20,.35)" stroke-width="1.200"')+P('M-12-46Q0-52 12-46L13-20H-13z',ao2)+(nu?P('M-13-22h26l4 11h-34z','#35507E'):P('M-12-21H12L11-10H1v-5h-2v5h-10z','#35507E'))+'<circle cy="-62" r="17" fill="#F7D3B0"/>'+(nu?P('M-17-62Q-20-44-13-44L-11-58zM17-62Q20-44 13-44L11-58z','#4A2F28'):'')+P('M-17-64Q-18-84 0-84T17-64Q0-71-17-64Z','#FFD23F')+P('M-21-65Q0-76 21-65 20-61 16-62 0-69-16-62-20-61-21-65Z','#F2B923')+'<circle cx="-5" cy="-58" r="2" fill="#3A2A24"/><circle cx="6" cy="-58" r="2" fill="#3A2A24"/>'+L('M-3-52q3.500 3.500 7 0',1.800,'#B5524F')+'<circle cx="-10" cy="-54" r="2.800" fill="#F08A7C" opacity=".5"/><circle cx="11" cy="-54" r="2.800" fill="#F08A7C" opacity=".5"/>'; };
  H.emA=[-28,-90,54,84,1.8,em('#F47C5F','#D2453A',1)]; H.emB=[-28,-90,54,84,1.8,em('#5FB58C','#3B4A66',0)];
  /* biển dừng lại của Nhật: tam giác ngược màu đỏ */
  H.bien=[-26,-100,52,102,2.6,L('M0-58V0',4,'#9AA9B8')+P('M-22-96h44q4 0 2 4L2-55q-2 3-4 0L-24-92q-2-4 2-4z','#D9322B',' stroke="#fff" stroke-width="2.500" stroke-linejoin="round"')+'<text x="0" y="-78" font-size="12.500" font-weight="800" text-anchor="middle" fill="#fff" font-family="sans-serif">止まれ</text>'];
  return H;
}

function sangVe(t){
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
  var hang=function(ks,cach,cx,y,z,a,k){ var i0=Math.floor((cx-W*.3)/cach)-1, n=Math.ceil(W*1.6/cach)+3; for(var i=i0;i<i0+n;i++){ var r=rnd(i+(k||7)); dan(ks[Math.floor(rnd(i*3+7)*ks.length)],i*cach-cx+r*cach*.35,y+r*4*s,z*(.85+.3*rnd(i+50)),0,a); } };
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
  /* người đạp xe nhìn ngang, đi sang phải; (x,y) là mặt đường, q là góc bánh, dap góc bàn đạp */
  var xe=function(x,y,z,o){ g.save(); g.translate(x,y+Math.sin(t*11+o.k)*.5*z); g.scale(z,z); var q=o.q, i, R=23, cx=-5, cy=-24, hx=-20, hy=-66; g.fillStyle='rgba(30,60,90,.2)'; g.beginPath(); g.ellipse(0,1,66,5,0,0,7); g.fill();
    var chan=function(f,c1,c2){ var a=q*.42+f, px=cx+Math.cos(a)*10, py=cy+Math.sin(a)*10; if(o.dung&&f){ px=12; py=-2; } var dx=px-hx, dy=py-hy, d=Math.min(55,Math.hypot(dx,dy)), an=Math.atan2(dy,dx)-Math.acos(Math.min(1,d/56)); var kx=hx+Math.cos(an)*28, ky=hy+Math.sin(an)*28; net([[cx,cy],[px,py]],3,'#7D8CA0'); net([[hx,hy],[kx,ky],[px,py-3]],11,c1); net([[px-4,py-1],[px+6,py-1]],6,c2); };
    chan(P,'#2A4269','#C9D5E0');
    [-38,38].forEach(function(w){ g.save(); g.translate(w,-R); g.strokeStyle='#33485E'; g.lineWidth=3.6; g.beginPath(); g.arc(0,0,R-1.8,0,7); g.stroke(); g.strokeStyle='#E8EEF4'; g.lineWidth=1.4; g.beginPath(); g.arc(0,0,R-4.5,0,7); g.stroke(); g.rotate(q); g.strokeStyle='rgba(90,110,132,.6)'; g.lineWidth=.9; g.beginPath(); for(i=0;i<8;i++){ g.moveTo(0,0); g.lineTo(Math.cos(i*P/4)*(R-5),Math.sin(i*P/4)*(R-5)); } g.stroke(); tron(0,0,3.5,'#8B9AAE'); tron(R-9,0,2,'#FF9A4D'); g.restore(); });
    net([[-38,-R],[cx,cy],[28,-58],[-14,-54],[-38,-R]],4.6,o.mau); net([[cx,cy],[-16,-62]],4.6,o.mau); net([[38,-R],[27,-68],[20,-74]],4.2,o.mau); net([[-24,-63],[-9,-63]],6,'#3B4656'); net([[-58,-32],[-48,-48],[-28,-47]],3,o.mau); 
    /* giỏ xe và Shin */
    if(o.shin){ dan(o.cheer?'shin_cheer':'shin_hi',25,-113-Math.abs(Math.sin(t*5.5))*2,.42); } g.fillStyle='#D9A75A'; g.strokeStyle='#9C6C2C'; g.lineWidth=1.8; g.beginPath(); g.moveTo(30,-80); g.lineTo(64,-80); g.lineTo(59,-56); g.lineTo(35,-56); g.closePath(); g.fill(); g.stroke(); net([[32,-72],[62,-72]],1.3,'#9C6C2C'); net([[33,-64],[61,-64]],1.3,'#9C6C2C'); for(i=0;i<4;i++) net([[37+i*7,-79],[38.5+i*5.8,-57]],1.2,'#9C6C2C'); tron(33,-50,3.6,'#FFF3B0');
    /* ba lô, thân, tay, đầu */
    g.fillStyle=o.balo; g.strokeStyle='rgba(20,50,90,.55)'; g.lineWidth=1.8; g.save(); g.translate(-24,-88); g.rotate(.2); hop(-15,-17,20,36,8); g.fill(); g.stroke(); g.restore();
    g.fillStyle='#5E97CC'; g.strokeStyle='#3F6FA3'; g.beginPath(); g.moveTo(-31,-64); g.quadraticCurveTo(-26,-98,-10,-106); g.quadraticCurveTo(4,-108,5,-98); g.quadraticCurveTo(2,-78,-6,-62); g.closePath(); g.fill(); g.stroke();
    chan(0,'#34507E','#F4F6F8'); net([[-4,-98],[6,-82],[21,-76]],10,'#3F6FA3'); net([[-4,-98],[6,-82],[21,-76]],7.6,'#6BA3D6'); tron(23,-76,4.6,o.sk); dan(o.m,3,-127+Math.sin(t*5.5+o.k)*.8,1.06,.05); g.restore(); };

  var CANH=[
  /* 1 · bình minh: máy quay hạ từ trời xuống khu phố, hướng vào một ô cửa */
  function(v){ var k=em(kep(-.35,2.3,v)), q=Q, z=.96+.3*k*k, ha=(1-k)*H*.42, i, y; g.save(); g.translate(W/2,H*.62); g.scale(z,z); g.translate(-W/2,-H*.62);
    troi([['#6FB6EA'],['#BFE1F7'],['#FFE9CF'],['#FFF4E4']],H*.7); tron(W*.2,H*.34+ha*.3-k*H*.03,q*.07,'#FFC45C'); dan('may0',W*.72+v*6*s,H*.17+ha*.45,s*3); dan('may0',W*.1+v*9*s,H*.25+ha*.5,s*2.2); dan('may0',W*.95+v*4*s,H*.33+ha*.4,s*1.7,0,.9);
    nui(W*.56,H*.6+ha*.5,Math.min(q*.95,Math.max(W*.56,q*.62))); g.fillStyle=doc(H*.5+ha*.5,H*.62+ha*.5,[['rgba(255,244,228,0)'],['rgba(255,244,228,.85)']]); g.fillRect(-W,H*.5+ha*.5,W*3,H*.14);
    [['#A9D0B4',.03,.6],['#8FC29C',.022,.64]].forEach(function(m,j){ g.fillStyle=m[0]; g.beginPath(); g.moveTo(-W,H*3); for(var x=-W*.2;x<W*1.2;x+=8) g.lineTo(x,H*m[2]+ha*(.62+j*.1)-H*m[1]*(1+Math.sin(x/q*5+j*2)+.4*Math.sin(x/q*11))); g.lineTo(W*2,H*3); g.fill(); });
    var bay=v/2.1; for(i=0;i<3;i++) dan('hac',W*(1.05-bay*.9)+i*q*.13,H*.34-bay*H*.03+Math.abs(i-1)*q*.07+ha*.3,s*(1-.16*i)*1.15,-.08+.05*Math.sin(t*4+i));
    for(y=0;y<3;y++){ var par=.78+y*.16, yy=H*(.7+y*.1)+ha*par, w=q*(.13+.045*y); if(y===1) hang(['sak','cay'],q*.3,900,yy-w*.1,s*1.7,1,3); for(i=-9;i<Math.ceil(W/w)+9;i++){ var xx=W/2+(i-W/w/2)*w*1.22+rnd(i+y*40)*w*.2; if(xx<-w*2||xx>W+w) continue; nha(xx,yy+w*.5,w,w*(.62+.5*rnd(i+y*9+2)),Math.floor(rnd(i+y*20)*12)); } }
    /* KTX ở giữa, một ô cửa đang sáng */
    var kx=W/2-q*.3, ky=H*.89+ha*1.15, kw=q*.6, kh=q*.62; hang(['sak','sak','mat'],q*.33,400,ky+q*.02,s*2.9,1,5); g.fillStyle='#FBF6EC'; g.fillRect(kx,ky-kh,kw,kh+H); g.fillStyle='#3B85C6'; hop(kx-q*.025,ky-kh-q*.05,kw+q*.05,q*.07,q*.02); g.fill(); g.fillStyle='rgba(90,120,160,.12)'; g.fillRect(kx+kw*.82,ky-kh,kw*.18,kh+H);
    for(i=0;i<6;i++){ var a=i%3, b=Math.floor(i/3), wx=kx+q*(.045+a*.18), wy=ky-kh+q*(.08+b*.24), on=i===1&&v>.9; g.fillStyle='#fff'; g.fillRect(wx-q*.01,wy-q*.01,q*.17,q*.16); g.fillStyle=on?'#FFDD8A':'#A6CFEC'; g.fillRect(wx,wy,q*.15,q*.14); g.fillStyle='#fff'; g.fillRect(wx+q*.071,wy,q*.008,q*.14); if(!on){ g.fillStyle='rgba(255,255,255,.6)'; g.fillRect(wx,wy,q*.045,q*.14); } g.fillStyle='#C9D8E6'; g.fillRect(wx-q*.015,wy+q*.15,q*.18,q*.02); }
    g.fillStyle='#1F67AE'; hop(W/2-q*.09,ky-q*.13,q*.18,q*.07,q*.015); g.fill(); chu('KTX',W/2,ky-q*.094,q*.046,'#fff'); dan('sak',W/2-q*.42,ky+q*.05,s*3.4); dan('sak',W/2+q*.44,ky+q*.06,s*3.7);
    g.restore(); dan('tan',W*.02,H*.03-k*H*.05,s*3,.3,.95); hoa(20,.16,v,10); },

  /* 2 · mở rèm, nắng ùa vào phòng */
  function(v){ var q=Q, mo=em(kep(.22,.95,v)), k=em(kep(-.2,1.9,v)), z=1.16-.14*k, i, ww=q*.4, wh=q*.52, cy=-q*.16; g.save(); g.translate(W/2,H*.46); g.scale(z,z);
    g.fillStyle=doc(-H*.6,H*.6,[['#F6E7CC'],['#FFF3DD'],['#FBE4C2']]); g.fillRect(-W*2,-H,W*4,H*3); g.fillStyle='#E2B985'; g.fillRect(-W*2,q*.62,W*4,H*2); g.fillStyle='#F4D9B2'; g.fillRect(-W*2,q*.6,W*4,q*.03);
    for(i=-6;i<7;i++) net([[i*q*.22,q*.63],[i*q*.62,H*1.2]],1.5*s,'rgba(150,100,50,.25)');
    /* ngoài cửa sổ */
    g.save(); g.beginPath(); g.rect(-ww,cy-wh,ww*2,wh*2); g.clip(); g.fillStyle=doc(cy-wh,cy+wh,[['#7FC0EE'],['#CDE8F9'],['#FFF1DC']]); g.fillRect(-ww,cy-wh,ww*2,wh*2); tron(-ww*.55,cy-wh*.55,q*.05,'#FFC45C'); dan('may0',q*.16+v*5*s,cy-wh*.62,q*.006); nui(q*.05,cy+wh*.5,q*.46); g.fillStyle='#A5D0A6'; g.fillRect(-ww,cy+wh*.45,ww*2,wh); for(i=0;i<7;i++) nha(-ww+i*q*.125,cy+wh*.78,q*.1,q*.07+q*.03*rnd(i),i); dan('sak',-q*.3,cy+wh*1.02,q*.0085); dan('sak',q*.33,cy+wh*1.05,q*.0095); for(i=0;i<8;i++) dan('hoa',-ww+du(rnd(i)*ww*2+v*q*.18,ww*2),cy-wh+du(rnd(i+5)*wh*2+v*q*.14,wh*2),q*.0045,v*3+i); g.restore();
    g.strokeStyle='#fff'; g.lineWidth=q*.03; g.strokeRect(-ww,cy-wh,ww*2,wh*2); net([[0,cy-wh],[0,cy+wh]],q*.018,'#fff'); net([[-ww*1.1,cy+wh+q*.02],[ww*1.1,cy+wh+q*.02]],q*.035,'#E8CFA6');
    /* tia nắng trải xuống sàn */
    g.fillStyle='rgba(255,246,205,'+.55*mo+')'; hinhD([[-ww*mo,cy+wh],[ww*mo,cy+wh],[ww*mo*1.5+q*.25,H*.9],[-ww*mo*1.1+q*.1,H*.9]],g.fillStyle); g.fillStyle='rgba(255,250,226,'+.22*mo+')'; hinhD([[-ww*mo,cy-wh],[ww*mo,cy-wh],[q*.9*mo,H],[-q*.3*mo,H]],g.fillStyle);
    /* lịch khoanh đỏ ngày đầu tiên, đồng phục treo sẵn */
    var lx=-q*.72; g.fillStyle='#fff'; hop(lx,-q*.42,q*.22,q*.28,q*.012); g.fill(); g.fillStyle='#E5573F'; g.fillRect(lx,-q*.42,q*.22,q*.07); chu('4月',lx+q*.11,-q*.384,q*.042,'#fff'); g.fillStyle='#B9C7D6'; for(i=0;i<15;i++) g.fillRect(lx+q*(.022+(i%5)*.037),-q*.33+Math.floor(i/5)*q*.055,q*.026,q*.03); g.strokeStyle='#E5573F'; g.lineWidth=q*.01; g.beginPath(); g.arc(lx+q*.072,-q*.315,q*.03,0,P*2*ra(kep(.5,.95,v))); g.stroke();
    net([[q*.5,-q*.5],[q*.92,-q*.5]],q*.014,'#B98A55'); g.save(); g.translate(q*.66,-q*.5); g.rotate(.03*Math.sin(v*3)); net([[0,0],[0,q*.05]],q*.01,'#8795A6'); g.fillStyle='#5E97CC'; g.strokeStyle='#3F6FA3'; g.lineWidth=q*.008; g.beginPath(); g.moveTo(-q*.05,q*.05); g.lineTo(q*.05,q*.05); g.lineTo(q*.15,q*.12); g.lineTo(q*.13,q*.3); g.lineTo(q*.09,q*.29); g.lineTo(q*.09,q*.42); g.lineTo(-q*.09,q*.42); g.lineTo(-q*.09,q*.29); g.lineTo(-q*.13,q*.3); g.lineTo(-q*.15,q*.12); g.closePath(); g.fill(); g.stroke(); net([[0,q*.06],[0,q*.41]],q*.006,'rgba(30,60,100,.4)'); g.fillStyle='#fff'; g.fillRect(-q*.07,q*.15,q*.045,q*.06); g.restore();
    /* hai cánh rèm */
    [-1,1].forEach(function(e){ var x0=e*q*.5, x1=e*q*.5*(1-(1-mo)*1)-e*q*.0, rong=q*.5*(1-.74*mo), n=5; for(i=0;i<n;i++){ var a=x0-e*rong*i/n, b=x0-e*rong*(i+1)/n, du2=Math.sin(v*6+i)*q*.012*(1-Math.abs(mo-.5)); g.fillStyle=i%2?'#9CCBEA':'#B5DBF2'; hinhD([[a,cy-wh-q*.07],[b,cy-wh-q*.07],[b+du2,cy+wh+q*.1],[a+du2,cy+wh+q*.1]],g.fillStyle); } }); net([[-q*.58,cy-wh-q*.075],[q*.58,cy-wh-q*.075]],q*.022,'#C48B4F');
    /* người đứng quay lưng, kéo rèm rồi vươn vai */
    var vv=em(kep(.95,1.35,v)), yx=q*.5-vv*q*.02, kz=q*.0098, ty=function(e){ var xx=e*q*.155, yy=yx-q*.13, tx=e*q*(.08+.3*mo)*(1-vv)+e*q*.21*vv, tyy=(yx-q*.34)*(1-vv)+(yx-q*.56)*vv, mx=e*q*(.25+.04*vv), my=(yy+tyy)/2+q*.02; net([[xx,yy],[mx,my],[tx,tyy]],q*.085,'#E9A7B4'); net([[xx,yy],[mx,my],[tx,tyy]],q*.068,'#FBC7D0'); tron(tx,tyy-q*.012,q*.036,'#F5CFAB'); };
    g.save(); g.translate(-q*.1,0); g.fillStyle='#FBC7D0'; g.strokeStyle='#E9A7B4'; g.lineWidth=q*.01; g.beginPath(); g.moveTo(-q*.2,H); g.lineTo(-q*.19,yx-q*.08); g.quadraticCurveTo(-q*.17,yx-q*.17,-q*.06,yx-q*.18); g.lineTo(q*.06,yx-q*.18); g.quadraticCurveTo(q*.17,yx-q*.17,q*.19,yx-q*.08); g.lineTo(q*.2,H); g.fill(); g.stroke(); for(i=0;i<8;i++) tron((rnd(i+3)-.5)*q*.3,yx+q*(.0+.07*i),q*.012,'#fff'); ty(-1); ty(1);
    g.fillStyle='#F2C8A2'; g.fillRect(-q*.05,yx-q*.24,q*.1,q*.09); g.save(); g.translate(0,yx-q*.35-vv*q*.01); g.rotate(-.06*vv); g.fillStyle='#4A2F28'; g.beginPath(); g.moveTo(-q*.145,q*.02); g.bezierCurveTo(-q*.17,-q*.2,q*.17,-q*.2,q*.145,q*.02); g.bezierCurveTo(q*.16,q*.14,q*.1,q*.17,0,q*.165); g.bezierCurveTo(-q*.1,q*.17,-q*.16,q*.14,-q*.145,q*.02); g.fill(); g.strokeStyle='rgba(255,220,170,.5)'; g.lineWidth=q*.012; g.beginPath(); g.arc(0,-q*.01,q*.115,-2.4,-.9); g.stroke(); g.restore(); g.restore();
    /* Shin nhảy mừng bên đồng hồ */
    var nh=Math.abs(Math.sin(kep(.5,1.9,v)*P*3))*q*.06; g.fillStyle='#C98F52'; hop(q*.14,q*.5,q*.56,q*.06,q*.02); g.fill(); g.fillStyle='#B27A40'; g.fillRect(q*.18,q*.55,q*.03,q*.3); g.fillRect(q*.62,q*.55,q*.03,q*.3); dan(v>.5?'shin_cheer':'shin_hi',q*.2,q*.06-nh,q*.0025); g.fillStyle='#D98B9C'; hop(q*.2,q*.44,q*.25,q*.06,q*.012); g.fill(); g.fillStyle='#4E97DA'; hop(q*.22,q*.385,q*.21,q*.055,q*.012); g.fill(); g.fillStyle='#fff'; g.strokeStyle='#E5573F'; g.lineWidth=q*.012; hop(q*.225,q*.285,q*.19,q*.1,q*.02); g.fill(); g.stroke(); chu('6:30',q*.32,q*.338,q*.06,'#2E4258'); g.restore();
    if(mo>0) { g.fillStyle='rgba(255,250,232,'+.5*Math.exp(-Math.pow((v-.75)*4,2))+')'; g.fillRect(0,0,W,H); } },

  /* 3 · từng món hành trang rơi chậm vào ba lô */
  function(v){ var q=Q, i, mon=[['the',.0,-.16,.5],['so',.3,.12,-.4],['com',.6,-.07,.35],['nuoc',.9,.1,-.5]], dap=0, by=H*.63, z=q*.0068; mon.forEach(function(m){ var d=v-m[1]-.42; if(d>0) dap+=Math.exp(-d*9)*Math.cos(d*22); });
    g.fillStyle=doc(0,H,[['#BFE2F6'],['#FFF2DA'],['#FAD9A8']]); g.fillRect(0,0,W,H); for(i=0;i<12;i++){ g.globalAlpha=.32; tron(W*rnd(i+4)+Math.sin(v+i)*8*s,H*rnd(i+14)*.75,q*(.05+.09*rnd(i+24)),i%3?'#fff':'#FFD9E2'); } g.globalAlpha=1;
    g.fillStyle='rgba(255,255,255,.3)'; [[.1,.34],[.5,.66]].forEach(function(l){ hinhD([[W*l[0]-q*.3,0],[W*l[1]-q*.3,0],[W*l[1]+q*.5,H],[W*l[0]+q*.5,H]],'rgba(255,255,255,.26)'); });
    g.fillStyle='#D9A569'; g.fillRect(0,by+q*.5,W,H); g.fillStyle='#EBC08A'; g.fillRect(0,by+q*.5,W,q*.05);
    g.save(); g.translate(W/2,by+84*z); var zo=1+.05*em(kep(0,1.7,v)); g.scale(zo*(1+dap*.035),zo*(1-dap*.045)); g.translate(0,-84*z); g.fillStyle='rgba(120,70,20,.25)'; g.beginPath(); g.ellipse(0,84*z,q*.5,q*.05,0,0,7); g.fill(); dan('balo0',0,0,z);
    mon.forEach(function(m,j){ var p=kep(m[1]-.22,m[1]+.46,v); if(p<=0) return; if(p>=1){ dan(m[0],q*[-.2,.0,.13,.27][j],-q*[.19,.25,.17,.27][j],q*.0058,[-.25,.1,-.12,.2][j]); return; } var y=-H*.72+(H*.72+q*.1)*(.55*p+.45*p*p*p), an=m[3]*(1-p)*2.2+m[3]*.2; dan(m[0],q*m[2]*(1-p*.3),y,q*(.0098-.0035*p),an); for(i=1;i<4;i++) net([[q*m[2]*(1-p*.3)+(i-2)*q*.07,y-q*(.24+.05*i)],[q*m[2]*(1-p*.3)+(i-2)*q*.07,y-q*(.33+.07*i)]],q*.008,'rgba(255,255,255,'+.75*p+')'); });
    dan('balo1',0,0,z); g.restore();
    mon.forEach(function(m,j){ var p=kep(m[1]+.46,m[1]+1,v); if(p<=0||p>=1) return; for(i=0;i<9;i++){ var a=-P*(.08+.84*i/8), r=q*(.14+.34*ra(p)); g.globalAlpha=1-p; net([[W/2+Math.cos(a)*r,by-q*.2+Math.sin(a)*r*.8],[W/2+Math.cos(a)*r*1.14,by-q*.2+Math.sin(a)*r*.92]],q*.014,i%2?'#FFB52E':'#fff'); g.globalAlpha=1; } });
    /* đủ bốn món: dấu tích */
    var ok=nay(kep(1.3,1.62,v)); if(v>1.3){ tron(W/2+q*.36,by+q*.0,q*.11*ok,'#fff'); tron(W/2+q*.36,by,q*.094*ok,'#1FA971'); net([[W/2+q*.36-q*.042*ok,by+q*.002],[W/2+q*.36-q*.01*ok,by+q*.036*ok],[W/2+q*.36+q*.046*ok,by-q*.034*ok]],q*.024*ok,'#fff'); } },

  /* 4 · đạp xe dưới hàng anh đào: bắt đầu thật gần rồi lùi ra xa, tàu điện chạy song song */
  function(v){ var q=Q, k=em(kep(-.25,2.5,v)), z0=1.5-.62*k, zx=q*.0042*z0, y=H*(.74-.02*k), X=v*q*1.5+300, sg=y-q*.06*z0; g.save(); g.translate(W/2,H/2); g.rotate(-.045*(1-k)); g.scale(1.06,1.06); g.translate(-W/2,-H/2);
    troi([['#6DB8EC'],['#C4E5F8'],['#FFF1E0']],sg); tron(W*.86,H*.16,q*.05,'#FFC45C'); dan('may0',du(W*.3-v*12*s,W*1.4)-W*.2,H*.16,s*3.2); dan('may0',du(W*.95-v*17*s,W*1.4)-W*.2,H*.27,s*2.3);
    var lui=.72+.28*z0; nui(W*.58-v*q*.02,sg-q*.22,q*.62); [['#B2D8BE',.05,.3],['#98CBA4',.08,.24]].forEach(function(m,j){ g.fillStyle=m[0]; g.beginPath(); g.moveTo(-W,H*2); for(var x=-20;x<W+30;x+=8){ var u=(x+X*m[1])/q; g.lineTo(x,sg-q*m[2]-q*.06*Math.sin(u*4+j)-q*.03*Math.sin(u*9)); } g.lineTo(W*2,H*2); g.fill(); });
    /* đường tàu trên cao */
    var ry=sg-q*.3, tx=W*1.25-(v-.35)*W*1.15; g.fillStyle='#DDE6EE'; g.fillRect(-W,ry,W*3,q*.035); for(var i=-1;i<9;i++){ g.fillStyle='#CBD7E2'; g.fillRect(du(i*q*.42-X*.16,q*3.8)-q*.3,ry+q*.03,q*.05,q*.35); } if(v>.2){ g.save(); g.translate(tx,ry); var tl=q*.5; for(i=0;i<4;i++){ g.fillStyle='#FBFDFF'; if(!i){ g.beginPath(); g.moveTo(0,0); g.quadraticCurveTo(q*.03,-q*.12,q*.2,-q*.125); g.lineTo(tl,-q*.125); g.lineTo(tl,0); g.fill(); } else g.fillRect(i*tl+q*.008,-q*.125,tl-q*.008,q*.125); g.fillStyle='#2F7CC4'; g.fillRect(i*tl+(i?q*.008:q*.05),-q*.045,tl-q*.008-(i?0:q*.042),q*.018); g.fillStyle='#6FA8D4'; for(var c=i?0:2;c<6;c++) g.fillRect(i*tl+q*(.03+c*.077),-q*.1,q*.05,q*.036); } g.restore(); }
    for(i=Math.floor(X*.35/(q*.34))-2;i<X*.35/(q*.34)+W/(q*.34)+2;i++) nha(i*q*.34-X*.35,sg,q*.23,q*(.12+.1*rnd(i)),Math.floor(rnd(i+3)*12));
    hang(['sak'],q*.5*lui,X*.62,sg+q*.01,q*.0125*lui,1,4);
    /* lan can, vỉa hè, mặt đường */
    g.fillStyle='#D8E3C0'; g.fillRect(-W,sg-q*.01,W*3,q*.05*z0); var bx=X*.9; for(i=Math.floor(bx/(q*.3))-1;i<(bx+W)/(q*.3)+2;i++) net([[i*q*.3-bx,sg-q*.1*z0],[i*q*.3-bx,sg+q*.02]],q*.014*z0,'#F4F8FB'); net([[-W,sg-q*.095*z0],[W*2,sg-q*.095*z0]],q*.02*z0,'#FFFFFF'); net([[-W,sg-q*.05*z0],[W*2,sg-q*.05*z0]],q*.014*z0,'#EAF1F6');
    g.fillStyle='#E9E4DA'; g.fillRect(-W,sg+q*.02*z0,W*3,q*.04*z0); phu(doc(sg+q*.05*z0,H*1.05,[['#A9B7C6'],['#8C9CB0']]),sg+q*.05*z0); g.fillStyle='#fff'; g.fillRect(-W,sg+q*.075*z0,W*3,q*.012*z0); var vl=q*.95*z0; for(i=-1;i<W/vl+2;i++){ var ox=i*vl-du(X*1.25,vl); hinhD([[ox,y+q*.26*z0],[ox+vl*.5,y+q*.26*z0],[ox+vl*.52,y+q*.3*z0],[ox+vl*.01,y+q*.3*z0]],'#fff'); }
    for(i=0;i<16;i++){ var L=q*(.2+.3*rnd(i)), yy=y+q*(.06+.5*rnd(i+7)), xx=W*1.3-du(X*1.4*(1+rnd(i+3))+rnd(i+9)*W*2,W*1.8); g.fillStyle='rgba(255,255,255,.2)'; g.fillRect(xx,yy,L,2*s); }
    for(i=0;i<22;i++) dan('hoa',du(rnd(i+70)*W*1.4-X*1.1,W*1.4)-W*.2,y+q*(.0+.24*rnd(i+71)),q*.004,i,.85);
    var qb=X*1.35/(23*zx)*1, sx=W/2+q*(.16+.07*k)-(1-k)*q*.12+Math.sin(v*1.7)*q*.02; xe(sx-q*.53*z0,y-q*.005,zx*.97,{q:qb*.98,k:2,m:'hB',sk:'#E9BA90',mau:'#3D9C7C',balo:'#F2A23A'}); xe(sx,y,zx,{q:qb,k:0,m:'hA',sk:'#F5CFAB',mau:'#E5573F',balo:'#2F7CC4',shin:1,cheer:v>.9});
    g.restore(); for(i=0;i<5;i++){ var fx=W*1.6-du(X*2.1+i*q*1.15,W*1.4+q*5); dan('tan',fx,H*.015+rnd(i)*H*.03,q*.0085,.1*Math.sin(i),.92); } hoa(34,.75,v,30); },

  /* 5 · nhìn từ tay lái: dừng hẳn ở biển 止まれ, nhường các em nhỏ qua đường */
  function(v){ var q=Q, p=ra(kep(0,.75,v)), tz=p*2.1, hz=H*.4, F=q*1.05, i, L=[], px=function(x,d){ return W/2+x*F/d; }, py=function(h,d){ return hz+(1.15-h)*F/d; }, giat=v>.6?Math.exp(-(v-.6)*6)*Math.sin((v-.6)*18):0; g.save(); g.translate(0,giat*q*.02);
    troi([['#6DB8EC'],['#C9E7F8'],['#FFF2E2']],hz); tron(W*.2,H*.13,q*.05,'#FFC45C'); dan('may0',W*.74-v*5*s,H*.14,s*3); dan('may0',W*.12+v*3*s,H*.25,s*2); nui(W*.5,hz+q*.01,q*.52); phu('#B9D99C',hz);
    /* mặt đường, vạch dừng, vạch qua đường */
    hinhD([[px(-1.5,40),py(0,40)],[px(1.5,40),py(0,40)],[px(1.5,.5),py(0,.5)],[px(-1.5,.5),py(0,.5)]],'#A3B2C3'); [-1.5,1.5].forEach(function(x){ hinhD([[px(x,40),py(0,40)],[px(x*1.06,40),py(0,40)],[px(x*1.06,.5),py(0,.5)],[px(x,.5),py(0,.5)]],'#F6F3EC'); });
    var zs=4.1-tz; hinhD([[px(-1.4,zs),py(0,zs)],[px(1.4,zs),py(0,zs)],[px(1.4,zs-.16),py(0,zs-.16)],[px(-1.4,zs-.16),py(0,zs-.16)]],'#fff'); for(i=0;i<9;i++){ var x=-1.42+i*.33; hinhD([[px(x,zs+1.5),py(0,zs+1.5)],[px(x+.19,zs+1.5),py(0,zs+1.5)],[px(x+.19,zs+.4),py(0,zs+.4)],[px(x,zs+.4),py(0,zs+.4)]],'#fff'); }
    for(i=0;i<9;i++){ var d=10+i*3-tz; hinhD([[px(-.04,d),py(0,d)],[px(.04,d),py(0,d)],[px(.04,d-1.2),py(0,d-1.2)],[px(-.04,d-1.2),py(0,d-1.2)]],'#fff'); }
    for(i=0;i<11;i++){ L.push([3+i*1.7,'sak',-2.25-.3*rnd(i),.05]); L.push([3.4+i*1.7,'sak',2.3+.3*rnd(i+4),.05]); L.push([4+i*2.4,'n',-4.2,i]); L.push([4.4+i*2.4,'n',3.1,i+5]); } L.push([5.55,'bien',-1.22,.0145]);
    var di=kep(.15,1.95,v), b=Math.abs(Math.sin(v*9)); L.push([5,'emA',-1.45+2.3*di,.0125,b]); L.push([5.15,'emB',-2.05+2.3*di,.0125,1-b]);
    L.sort(function(a,c){ return c[0]-a[0]; }).forEach(function(o){ var d=o[0]-tz; if(d<.8) return; var a=Math.min(1,(d-.8)/.4); if(o[1]==='n'){ var k=F/d; g.globalAlpha=a; nha(px(o[2],d),py(0,d),1.2*k,(1.3+.5*rnd(o[3]))*k,o[3]); g.globalAlpha=1; return; } if(o[4]!=null){ g.fillStyle='rgba(30,60,90,.2)'; g.beginPath(); g.ellipse(px(o[2],d),py(0,d),.24*F/d,.05*F/d,0,0,7); g.fill(); var lc=o[4]*.1; [-1,1].forEach(function(e){ net([[px(o[2],d)+e*.07*F/d,py(.16,d)],[px(o[2],d)+e*(.07+(lc-.05)*1.2)*F/d,py(.03+(e>0?lc*.5:.05-lc*.5),d)]],.06*F/d,'#F7D3B0'); }); dan(o[1],px(o[2],d),py(.03+.05*o[4],d),o[3]*F/d,.04*Math.sin(v*9)); return; } dan(o[1],px(o[2],d),py(0,d),o[3]*F/d,0,a); });
    /* tay lái, hai bàn tay và Shin trong giỏ */
    g.save(); g.translate(W/2+Math.sin(v*3)*q*.008*(1-p),H*.86+giat*q*.03); g.fillStyle='#C98F45'; g.strokeStyle='#8A5E22'; g.lineWidth=q*.012; dan('shinS',0,-q*.16-Math.abs(Math.sin(v*5))*q*.012-(v>.9?Math.abs(Math.sin((v-.9)*7))*q*.03:0),q*.0036,.08*Math.sin(v*4)); hinhD([[-q*.25,-q*.02],[q*.25,-q*.02],[q*.2,q*.3],[-q*.2,q*.3]],'#DBA95C'); for(i=0;i<6;i++) net([[-q*.24+i*q*.096,-q*.01],[-q*.19+i*q*.076,q*.3]],q*.01,'#9C6C2C'); [0,.08,.16].forEach(function(y){ net([[-q*(.25-y*.16),y*q],[q*(.25-y*.16),y*q]],q*.012,'#9C6C2C'); }); net([[-q*.26,-q*.02],[q*.26,-q*.02]],q*.028,'#B47F38');
      net([[-q*.56,q*.07],[-q*.34,q*.02],[-q*.1,q*.18],[q*.1,q*.18],[q*.34,q*.02],[q*.56,q*.07]],q*.034,'#8C9BAE'); [-1,1].forEach(function(e){ net([[e*q*.6,q*.075],[e*q*.4,q*.03]],q*.05,'#3B4656'); net([[e*q*.9,q*.5],[e*q*.56,q*.1]],q*.17,'#3F6FA3'); net([[e*q*.9,q*.5],[e*q*.56,q*.1]],q*.14,'#5E97CC'); g.fillStyle='#F5CFAB'; g.strokeStyle='#C98F68'; g.lineWidth=q*.007; for(i=0;i<4;i++){ hop(e*q*(.43+i*.045)-q*.024,-q*.01+i*q*.006,q*.048,q*.085,q*.022); g.fill(); g.stroke(); } net([[e*q*.42,q*.1],[e*q*.36,q*.0]],q*.016,'#6B7A8E'); }); tron(-q*.3,-q*.01,q*.032,'#F4B63B'); tron(-q*.305,-q*.018,q*.012,'#FFF0C0'); g.restore(); g.restore(); hoa(18,.18,v,60); },

  /* 6 · máy quay lướt tới cổng Công ty, mọi người đứng đón */
  function(v){ var q=Q, k=em(kep(-.3,1.7,v)), tz=k*3.6, hz=H*(.47-.02*k), F=q*1.15, i, L=[], px=function(x,d){ return W/2+x*F/d; }, py=function(h,d){ return hz+(1.25-h)*F/d; };
    troi([['#5FB0E8'],['#BFE2F7'],['#FFF1E0']],hz); dan('may0',W*.16-k*W*.04,H*.14,s*3); dan('may0',W*.86+k*W*.04,H*.2,s*2.5); nui(W*.8,hz+q*.02,q*.5); phu('#B9D99C',hz);
    hinhD([[px(-1.3,40),py(0,40)],[px(1.3,40),py(0,40)],[px(1.3,.5),py(0,.5)],[px(-1.3,.5),py(0,.5)]],'#E8E2D6'); for(i=0;i<16;i++){ var d=i*1.1+1-du(tz,1.1); net([[px(-1.3,d),py(0,d)],[px(1.3,d),py(0,d)]],Math.max(1,.02*F/d),'rgba(150,130,100,.35)'); }
    /* nhà máy */
    var D=9.5-tz, f=F/D, X=function(x){ return px(x,D); }, Y=function(h){ return py(h,D); }; g.fillStyle='#F8FBFD'; g.fillRect(X(-3.4),Y(2.5),6.8*f,2.5*f); for(i=0;i<5;i++) hinhD([[X(-3.4+i*1.36),Y(2.5)],[X(-3.4+i*1.36),Y(3.15)],[X(-2.04+i*1.36),Y(2.5)]],i%2?'#4E97DA':'#3B85C6'); g.fillStyle='#3B85C6'; g.fillRect(X(-3.4),Y(2.5),6.8*f,.1*f); for(i=0;i<8;i++){ if(i===3||i===4) continue; g.fillStyle='#A6D2EF'; g.fillRect(X(-3.15+i*.82),Y(1.95),.56*f,.55*f); g.fillStyle='rgba(255,255,255,.6)'; hinhD([[X(-3.15+i*.82),Y(1.4)],[X(-3.0+i*.82),Y(1.95)],[X(-2.85+i*.82),Y(1.95)],[X(-3.0+i*.82),Y(1.4)]],g.fillStyle); } g.fillStyle='#BFD8EA'; g.fillRect(X(-.72),Y(1.75),1.44*f,1.75*f); net([[X(0),Y(1.75)],[X(0),Y(0)]],.03*f,'#fff');
    /* băng chào mừng giữa hai trụ cổng */
    L.push([7.6,'cong']); for(i=0;i<5;i++){ L.push([3.2+i*1.5,'sak',-2.1-.2*rnd(i),.052]); L.push([3.5+i*1.5,'sak',2.1+.2*rnd(i+4),.052]); }
    [[7.1,-.95,'gC','#F3C9A2',1],[7.15,.95,'gD','#EFC49C',2],[6.9,0,'gTc','#F7D5B5',3]].forEach(function(m){ L.push([m[0],'ng',m[1],m[2],m[3],m[4]]); });
    L.sort(function(a,c){ return c[0]-a[0]; }).forEach(function(o){ var d=o[0]-tz, k2=F/d; if(d<.7) return; if(o[1]==='cong'){ [-1.32,1.32].forEach(function(x){ g.fillStyle='#E9DFCF'; g.fillRect(px(x,d)-.13*k2,py(1.9,d),.26*k2,1.9*k2); g.fillStyle='#C9B896'; g.fillRect(px(x,d)-.16*k2,py(1.98,d),.32*k2,.1*k2); }); var bw=2.5*k2, bx=px(-1.25,d), by=py(2.42,d); g.fillStyle='#E5573F'; g.beginPath(); g.moveTo(bx,by); g.quadraticCurveTo(px(0,d),by+.1*k2+Math.sin(t*4)*.02*k2,bx+bw,by); g.lineTo(bx+bw,by+.44*k2); g.quadraticCurveTo(px(0,d),by+.56*k2+Math.sin(t*4)*.02*k2,bx,by+.44*k2); g.fill(); chu('ようこそ！',px(0,d),by+.28*k2,.3*k2,'#fff'); [-1.25,1.25].forEach(function(x){ net([[px(x,d),by],[px(x*1.05,d),py(1.9,d)]],.03*k2,'#C9B896'); }); return; }
      if(o[1]==='ng'){ nguoi(px(o[2],d),py(0,d),.0108*k2,{m:o[3],v:1,k:o[5]*2,sk:o[4],n:o[5]===1?Math.abs(Math.sin(t*6))*.25:0}); return; } dan(o[1],px(o[2],d),py(0,d),o[3]*k2,0,Math.min(1,(d-.7)/.5)); });
    hoa(26,.14,v,90); },

  /* 7 · chào buổi sáng */
  function(v){ var q=Q, c=em(kep(.18,.48,v))*(1-em(kep(.72,1.0,v))), k=em(kep(-.2,1.7,v)), z=q*.0056*(1+.07*k), y=H*.84, i, x0=W/2; troi([['#8CCBF1'],['#D4ECFA'],['#FFF3E4']],H*.55); nui(W*.5,H*.5,q*.5);
    g.save(); g.globalAlpha=.9; hang(['sakm'],q*.45,200+k*20*s,H*.58,q*.02,1,2); g.restore(); g.fillStyle='#F8FBFD'; g.fillRect(-W,H*.44,W*.0+W*3,0); phu(doc(H*.56,H,[['#CFE6B4'],['#E9E3D2']]),H*.56); hang(['sak'],q*.42,50+k*40*s,H*.6,q*.011,1,9); phu('#EDE6D8',H*.66);
    g.save(); g.translate(x0,y); g.scale(1.02+.03*k,1.02+.03*k); g.translate(-x0,-y);
    nguoi(W/2+q*.36,y-q*.16,z*.86,{m:'gC',sk:'#F3C9A2',v:v>1,k:1}); nguoi(W/2-q*.02,y-q*.17,z*.86,{m:'gD',sk:'#EFC49C',k:4});
    nguoi(W/2+q*.22,y+q*.02,z,{m:v>.7?'gTc':'gT',sk:'#F7D5B5',v:v>.95,k:2}); nguoi(W/2-q*.36,y-q*.02,z*.98,{m:v>.15?'gBc':'gB',sk:'#E9BA90',c:c}); nguoi(W/2-q*.14,y+q*.06,z,{m:v>.15?'gAc':'gA',sk:'#F5CFAB',c:em(kep(.24,.54,v))*(1-em(kep(.76,1.04,v)))});
    dan(v>1?'shin_cheer':'shin_hi',W/2-q*.02,y-q*.08-Math.abs(Math.sin(v*6))*q*.05,q*.0024); g.restore();
    var bong=function(x,by,w,h,p,duoi,c1,c2,m){ if(p<=0) return; var e=nay(p); g.save(); g.translate(duoi,by+h/2+q*.07); g.scale(e,e); g.translate(-duoi,-(by+h/2+q*.07)); g.fillStyle='#fff'; g.strokeStyle=m; g.lineWidth=q*.011; g.beginPath(); g.moveTo(duoi-q*.035,by+h/2-2); g.lineTo(duoi+q*.005,by+h/2+q*.07); g.lineTo(duoi+q*.045,by+h/2-2); g.fill(); g.stroke(); hop(x-w/2,by-h/2,w,h,q*.06); g.fill(); g.stroke(); g.fillStyle='#fff'; g.fillRect(duoi-q*.03,by+h/2-q*.012,q*.07,q*.014); chu(c1,x,by-h*.15,q*.062,'#17324D'); chu(c2,x,by+h*.24,q*.044,'#5B7088',600); g.restore(); };
    bong(W/2-q*.07,y-q*1.33,q*.75,q*.2,kep(.3,.62,v),W/2-q*.22,'おはようございます！','Chào buổi sáng ạ!','#E5573F'); bong(W/2+q*.15,y-q*1.05,q*.56,q*.2,kep(.9,1.2,v),W/2+q*.24,'よろしくね！','Cùng cố gắng nhé!','#2F7CC4'); hoa(20,.12,v,120); },

  /* 8 · chụp ảnh chung, ảnh thu lại thành tấm hình kỷ niệm, hiện tên chặng */
  function(v){ var q=Q, CH=.62, sau=v>=CH, r=em(kep(CH+.05,CH+.75,v)), vv=Math.min(v,CH), i, y=H*.5, hx=q*.72, hy=q*.72, cx=W/2, cy=H*(.5-.12*r), wA=W+(hx-W)*r, hA=H+(hy-H)*r, go=-.05*r;
    if(r>0){ troi([['#7CC3EF'],['#CFEAFA'],['#FFEFF1']],H); tron(W*.14,H*.1,q*.05,'#FFC45C'); dan('may0',W*.82+v*3*s,H*.1,s*2.8); dan('may0',W*.06+v*5*s,H*.66,s*3.2,0,.8); dan('may0',W*.98-v*4*s,H*.9,s*3.6,0,.8); dan('tan',W*1.0,H*.03,q*.0085,.25,.95); dan('tan',W*.02,H*.97,q*.0095,.2,.95); }
    g.save(); g.translate(cx,cy); g.rotate(go); var v2=q*.035*r; if(r>0){ g.shadowColor='rgba(30,60,100,.35)'; g.shadowBlur=22*s*B.r; g.fillStyle='#fff'; g.fillRect(-wA/2-v2,-hA/2-v2,wA+v2*2,hA+v2*2+q*.13*r); g.shadowBlur=0; g.shadowColor='transparent'; } g.beginPath(); g.rect(-wA/2,-hA/2,wA,hA); g.clip();
    /* cảnh chụp chung */
    var zz=1.08-.27*r; g.save(); g.scale(zz,zz); g.translate(-W/2,-(H*.75-q*.35)); troi([['#6DB8EC'],['#C9E7F8'],['#FFF2E2']],H*.6); nui(W*.5,H*.75-q*.27,q*.72); hang(['sak'],q*.3,80,H*.75-q*.24,q*.0105,1,3); phu('#CFE6B4',H*.75-q*.28); phu('#EDE6D8',H*.75-q*.17); dan('sak',W/2-q*.56,H*.75-q*.12,q*.018); dan('sak',W/2+q*.56,H*.75-q*.12,q*.019);
    var N=sau?1:0, nh=function(k){ return sau?.55+.35*rnd(k):Math.abs(Math.sin(v*7+k))*.05; }, z=q*.0047, t0=t; if(sau) t=SANGM[7]+CH; nguoi(W/2+q*.36,H*.75-q*.09,z*.97,{m:'gC',sk:'#F3C9A2',t:N,v:!N,k:1,n:nh(1)}); nguoi(W/2-q*.36,H*.75-q*.09,z*.97,{m:'gD',sk:'#EFC49C',t:N,k:2,n:nh(2)}); nguoi(W/2,H*.75-q*.11,z*1.04,{m:'gTc',sk:'#F7D5B5',t:N,k:3,n:nh(3)*.7}); nguoi(W/2-q*.19,H*.75,z*1.03,{m:'gBc',sk:'#E9BA90',t:N,v:!N,k:4,n:nh(4)}); nguoi(W/2+q*.19,H*.75,z*1.03,{m:'gAc',sk:'#F5CFAB',t:N,v:!N,k:5,n:nh(5)}); dan(sau?'shin_cheer':'shin_hi',W/2-q*.11,H*.75-q*.17-nh(6)*q*.07,q*.0023); t=t0; g.restore();
    for(i=0;i<14;i++) dan('hoa',(rnd(i+5)-.5)*W*.9,(rnd(i+25)-.5)*q*1.1,q*.005,i); g.restore();
    /* khung ngắm của máy ảnh, rồi chớp sáng */
    if(!sau){ var a=kep(.1,.3,v), m=q*(.07+.04*(1-ra(a))), x1=W/2-q*.5+m, x2=W/2+q*.5-m, y1=H*.5-q*.52+m, y2=H*.5+q*.42-m, l=q*.09; g.globalAlpha=a; [[x1,y1,1,1],[x2,y1,-1,1],[x1,y2,1,-1],[x2,y2,-1,-1]].forEach(function(p){ net([[p[0]+p[2]*l,p[1]],[p[0],p[1]],[p[0],p[1]+p[3]*l]],q*.016,'#fff'); }); g.globalAlpha=1; }
    if(r>0){ g.save(); g.translate(cx,cy); g.rotate(go); g.globalAlpha*=kep(.75,1,r); chu('Ngày đầu tiên đi làm',0,hA/2+v2+q*.045,q*.056,'#2E5580',700); g.restore(); var e=nay(kep(CH+.62,CH+1.05,v)); if(e>0){ g.save(); g.translate(W/2,H*.38+q*.66); g.scale(e,e); chu('ĐÍCH',0,0,q*.062,'#D5553F'); chu('Sẵn sàng!',0,q*.115,q*.145,'#17406F'); g.restore(); } hoa(30,.1,v,150); }
    var f=sau?1-kep(0,.34,v-CH):0; if(f>0){ g.fillStyle='rgba(255,255,255,'+f+')'; g.fillRect(0,0,W,H); } }
  ];

  /* chọn cảnh; cảnh sau hiện chồng lên cảnh trước để chuyển cho êm */
  var k=0, M=SANGM, CH=[0,.34,.26,.3,.24,.32,.26,.24]; while(k<7&&t>=M[k+1]) k++;
  var chieu=function(i){ g.save(); CANH[i](t-M[i]); g.restore(); };
  g.setTransform(B.r,0,0,B.r,0,0); g.globalAlpha=1;
  var h=CH[k]?(t-M[k])/CH[k]:1;
  if(h<1){ chieu(k-1); g=B.g2; g.setTransform(B.r,0,0,B.r,0,0); g.globalAlpha=1; chieu(k); g=B.g; g.globalAlpha=em(h); g.drawImage(B.c2,0,0,W,H); g.globalAlpha=1; } else chieu(k);
  if(!B.vg){ B.vg=g.createRadialGradient(W/2,H*.47,Math.min(W,H)*.5,W/2,H*.47,Math.sqrt(W*W+H*H)*.58); B.vg.addColorStop(0,'rgba(20,60,110,0)'); B.vg.addColorStop(1,'rgba(20,60,110,.13)'); } g.fillStyle=B.vg; g.fillRect(0,0,W,H);
  var c=em(kep(.35,.85,t))*(1-kep(1.75,2.1,t)); chuS('NGÀY ĐẦU TIÊN',c,H*.12,32*s); chuS('đi làm ở Nhật',c,H*.12+36*s,22*s);
  var m=Math.max(1-kep(0,.4,t),em(kep(SANGT-.4,SANGT,t))); if(m>0){ g.globalAlpha=m; g.fillStyle='#F4FAFE'; g.fillRect(0,0,W,H); g.globalAlpha=1; }
}
BAYF[8]={T:SANGT, ve:sangVe, hinh:sangHinh, tieng:'sang', mau:'#8CCBF1', ten:'Phim ngắn: Ngày đầu tiên đi làm', lai:'Xem lại phim Ngày đầu tiên đi làm'};
