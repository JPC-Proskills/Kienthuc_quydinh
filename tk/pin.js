/* Huy hiệu cài áo và âm thanh hộp nhạc của khóa.
   pinSVG(n, cỡ): n = số trạm 1 đến 7, 8 là đích, 0 là huy hiệu Shin khi xong một chặng. Màu lấy theo `col` của trạm. */
/* Hình trên huy hiệu, khung 64x64. p = {k đậm, m chính, l nhạt, x nhấn, w giấy} */
var PINH={
1:function(p){return '<path d="M4 56q3-7 10-5 3-8 12-5 8 1 8 6 6-1 7 4Z" fill="'+p.l+'"/><g transform="rotate(-20 32 32)"><path d="M33 30L25 16q5-1 8 2l11 12Z" fill="'+p.x+'"/><path d="M9 32L3 19q5-1 8 2l9 10Z" fill="'+p.x+'"/><path d="M5 33q3-5 14-5h27q13 1 15 7-3 6-15 6H19Q8 41 5 33Z" fill="'+p.m+'"/><path d="M51 30.500q6 1.500 8 4h-9q-2-2 1-4Z" fill="'+p.w+'"/><g fill="'+p.w+'"><circle cx="24" cy="33.500" r="1.700"/><circle cx="30" cy="33.500" r="1.700"/><circle cx="36" cy="33.500" r="1.700"/><circle cx="42" cy="33.500" r="1.700"/></g><path d="M26 37q8-1 15 0L27 55q-4 1-7 0Z" fill="'+p.k+'"/></g>'},
2:function(p){return '<rect x="6" y="15" width="52" height="35" rx="6" fill="'+p.w+'" stroke="'+p.m+'" stroke-width="3"/><path d="M6 24v-3q0-6 6-6h40q6 0 6 6v3Z" fill="'+p.m+'"/><rect x="38" y="28" width="15" height="18" rx="4" fill="'+p.l+'"/><circle cx="45.500" cy="35" r="4" fill="'+p.x+'"/><path d="M39 46q1-7 6.500-7t6.500 7Z" fill="'+p.k+'"/><path d="M12 31h19M12 37h14M12 43h17" stroke="'+p.x+'" stroke-width="3" stroke-linecap="round"/>'},
3:function(p){return '<path d="M45 8q5 3 1 7t2 8" fill="none" stroke="'+p.l+'" stroke-width="3" stroke-linecap="round"/><path d="M14 31h36v19q0 4-4 4H18q-4 0-4-4Z" fill="'+p.l+'"/><path d="M4 33q18-5 28-21 10 16 28 21-2 5-8 4-12-3-20-11-8 8-20 11-6 1-8-4Z" fill="'+p.m+'"/><path d="M19 54V43q0-5 5-5t5 5v11Z" fill="'+p.k+'"/><rect x="34" y="38" width="12" height="10" rx="3" fill="'+p.x+'"/><path d="M40 38v10M34 43h12" stroke="'+p.w+'" stroke-width="2"/>'},
4:function(p){return '<path d="M10 41q-1-26 22-26t22 26Z" fill="'+p.m+'"/><path d="M26 16q6-4 12 0l1 14q-7 3-14 0Z" fill="'+p.l+'"/><path d="M15 33q2-10 8-13" fill="none" stroke="'+p.w+'" stroke-width="2.500" stroke-linecap="round"/><path d="M6 41q26-6 52 0 4 7-5 8-21-4-42 0-9-1-5-8Z" fill="'+p.k+'"/><path d="M29 21h6v4h4v6h-4v4h-6v-4h-4v-6h4Z" fill="'+p.x+'" stroke="'+p.w+'" stroke-width="1.500" stroke-linejoin="round"/>'},
5:function(p){return '<g fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="43" r="11" stroke="'+p.k+'" stroke-width="3.500"/><circle cx="48" cy="43" r="11" stroke="'+p.k+'" stroke-width="3.500"/><path d="M16 43q4-10 9-16 10 2 18 0 3 8 5 16M25 27q2 10 7 16 7-7 11-16M16 43h16" stroke="'+p.m+'" stroke-width="3.500"/><path d="M43 27q-1-6-3-8h-5M23 22l2 5" stroke="'+p.k+'" stroke-width="3"/></g><path d="M17 21q6-3 12 0-2 3-6 3t-6-3Z" fill="'+p.k+'"/><path d="M44 21h13l-2 9q-4 2-9 0Z" fill="'+p.x+'"/><circle cx="48" cy="18" r="3.500" fill="'+p.l+'"/><circle cx="53.500" cy="18.500" r="3" fill="'+p.m+'"/>'},
6:function(p){return '<path d="M41 41l13 13" stroke="'+p.k+'" stroke-width="7" stroke-linecap="round"/><circle cx="27" cy="27" r="20" fill="'+p.w+'" stroke="'+p.m+'" stroke-width="4"/><path d="M16 26h22v11q0 2-2 2H18q-2 0-2-2Z" fill="'+p.x+'"/><rect x="14" y="21" width="26" height="7" rx="2.500" fill="'+p.m+'"/><path d="M25 21h4v18h-4Z" fill="'+p.l+'"/><path d="M27 21q-9 0-7-6 4-2 7 6 3-8 7-6 2 6-7 6Z" fill="'+p.m+'"/><path d="M14 17q3-4 6-5" stroke="'+p.l+'" stroke-width="2.500" stroke-linecap="round" fill="none"/>'},
7:function(p){return '<circle cx="42" cy="17" r="11" fill="'+p.x+'"/><circle cx="42" cy="17" r="3.500" fill="'+p.w+'"/><circle cx="42" cy="17" r="7.500" fill="none" stroke="'+p.w+'" stroke-width="1.500"/><path d="M12 30q-8 9-5 18 3 8 25 8t25-8q3-9-5-18Z" fill="'+p.m+'"/><path d="M10 31q22-8 44 0" fill="none" stroke="'+p.k+'" stroke-width="5" stroke-linecap="round"/><circle cx="28.500" cy="23" r="3.500" fill="'+p.k+'"/><circle cx="35" cy="22.500" r="3.500" fill="'+p.k+'"/><g fill="'+p.l+'"><circle cx="20" cy="42" r="3"/><circle cx="32" cy="47" r="3"/><circle cx="44" cy="42" r="3"/></g>'},
8:function(p){var h='<path d="M24 16v-6q0-4 8-4t8 4v6" fill="none" stroke="'+p.k+'" stroke-width="4" stroke-linecap="round"/><circle cx="19" cy="57" r="3.500" fill="'+p.k+'"/><circle cx="45" cy="57" r="3.500" fill="'+p.k+'"/><rect x="9" y="15" width="46" height="41" rx="9" fill="'+p.m+'"/><path d="M17 16v39M47 16v39" stroke="'+p.l+'" stroke-width="3"/>';
  for(var i=0;i<5;i++) h+='<path transform="rotate('+(i*72)+' 32 36)" d="M32 36q-6-5-3-11l3 2 3-2q3 6-3 11Z" fill="'+p.w+'"/>'; return h+'<circle cx="32" cy="36" r="2.500" fill="'+p.x+'"/>';}
};
var PINC=0;
function pinMix(a,b,t){ return '#'+[1,3,5].map(function(i){ var v=Math.round(parseInt(a.substr(i,2),16)*(1-t)+parseInt(b.substr(i,2),16)*t).toString(16); return v.length<2?'0'+v:v; }).join(''); }
function pinSVG(n, sz){
  var a=n?aiOf(n):null, c=a?a.col:'#3B85C6', u='pin'+(++PINC), p={k:'#1D3F66',m:pinMix(c,'#1A2B42',.1),l:'#FFE6A3',x:'#F4B63B',w:'#FFFFFF'};
  return '<svg class="hhieu" width="'+sz+'" height="'+sz+'" viewBox="0 0 120 120" aria-hidden="true"><defs><linearGradient id="'+u+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FFE9A8"/><stop offset=".5" stop-color="#D9A437"/><stop offset="1" stop-color="#F7D982"/></linearGradient></defs>'+
    '<ellipse cx="62" cy="114" rx="38" ry="4" fill="#1A2B42" opacity=".14"/><circle cx="60" cy="58" r="54" fill="url(#'+u+')"/><circle cx="60" cy="58" r="47.500" fill="'+pinMix(c,'#FFFFFF',.66)+'"/>'+
    (n?'<g transform="translate(24 22) scale(1.120)">'+PINH[n](p)+'</g>':hau('cheer').replace('<svg ','<svg x="24" y="20" width="74" height="74" '))+
    '<path d="M24 40q8-18 26-24" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/></svg>';
}
/* huy hiệu thành ảnh để vẽ lên canvas: gọi cb([ảnh trạm 1..7]) khi đã nạp đủ */
function pinImgs(cb){
  var out=[], left=7;
  [1,2,3,4,5,6,7].forEach(function(n,i){ var m=new Image(); out[i]=m; m.onload=m.onerror=function(){ if(!--left) cb(out); };
    m.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(pinSVG(n,240).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ')); });
}
/* giấy màu bay khi xong trạm */
function hoaGiay(n){ var h='', c=['#F4B63B','#E0558E','#14A874','#3B85C6','#F5B6C8']; for(var j=0;j<(n||26);j++) h+='<i style="left:'+(j*100/(n||26)+1).toFixed(1)+'%;background:'+c[j%5]+';animation-delay:'+(.3+(j*7%11)/10).toFixed(1)+'s"></i>'; return '<div class="giay" aria-hidden="true">'+h+'</div>'; }

/* ---------- Âm thanh: tiếng hộp nhạc, tạo bằng Web Audio, không cần tệp ---------- */
var TIENG=(function(){
  var n=function(s){var m=/^([A-G])(#?)(\d)$/.exec(s),k={C:-9,D:-7,E:-5,F:-4,G:-2,A:0,B:2}[m[1]]+(m[2]?1:0);return 440*Math.pow(2,(k+(m[3]-4)*12)/12);};
  function s(c,o,f,t,d,v,ty,at,f2){var a=c.createOscillator(),g=c.createGain(),T=c.currentTime+t+.02;a.type=ty||'sine';a.frequency.setValueAtTime(f,T);if(f2)a.frequency.exponentialRampToValueAtTime(f2,T+d*.7);
    g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(v,T+(at||.004));g.gain.exponentialRampToValueAtTime(.0001,T+d);a.connect(g);g.connect(o);a.start(T);a.stop(T+d+.03);}
  function z(c,o,t,d,f,v,q,f2){var N=Math.ceil(c.sampleRate*d),b=c.createBuffer(1,N,c.sampleRate),x=b.getChannelData(0),i,r=c.createBufferSource(),k=c.createBiquadFilter(),g=c.createGain(),T=c.currentTime+t+.02;for(i=0;i<N;i++)x[i]=Math.random()*2-1;
    r.buffer=b;k.type='bandpass';k.Q.value=q||.8;k.frequency.setValueAtTime(f,T);if(f2)k.frequency.exponentialRampToValueAtTime(f2,T+d);g.gain.setValueAtTime(.0001,T);g.gain.exponentialRampToValueAtTime(v,T+Math.min(.02,d/4));g.gain.exponentialRampToValueAtTime(.0001,T+d);r.connect(k);k.connect(g);g.connect(o);r.start(T);}
  var hop=function(c,o,f,t,v){v=v||1;s(c,o,f,t,.8,.2*v,'triangle');s(c,o,f*2,t,.5,.1*v);s(c,o,f*5.4,t,.12,.05*v);};
  var lap=function(c,o,t){for(var i=0;i<5;i++)s(c,o,2093*Math.pow(1.19,i),t+i*.05,.25,.05);};
  var hat=function(c,o,nc,L,b,t){L.forEach(function(e){nc(c,o,n(e[0]),t+e[1]*b,e[2]||1);});};
  var tach=function(c,o,t){ s(c,o,2400,t||0,.05,.18,'triangle'); z(c,o,t||0,.03,3000,.3); };   /* tiếng cài huy hiệu */
  return {
    tap:function(c,o){hop(c,o,n('E6'),0,.45);},
    ok:function(c,o){hop(c,o,n('G5'),0,.9);hop(c,o,n('D6'),.1);lap(c,o,.16);},
    no:function(c,o){hop(c,o,n('A4'),0,.9);hop(c,o,n('F4'),.18,.9);},
    whoosh:function(c,o){z(c,o,0,.22,2200,.14,.7,5200);hop(c,o,n('A5'),.08,.3);},
    stamp:function(c,o){s(c,o,2400,0,.05,.18,'triangle');z(c,o,0,.03,3000,.3);lap(c,o,.08);hat(c,o,hop,[['C6',0],['B5',1],['C6',2],['G6',3]],.12,.25);},
    badge:function(c,o){var b=.16,t=.25;s(c,o,2400,0,.05,.18,'triangle');hat(c,o,hop,[['G5',0],['C6',2],['E6',3],['D6',4],['C6',5],['A5',6],['C6',8],['G5',9],['C6',11],['E6',12],['G6',13],['C6',14]],b,t);
      [['C4',0],['E4',1],['G4',2],['F4',6],['A4',7],['C5',8],['G4',9],['B4',10],['C4',12],['E4',13],['C5',14]].forEach(function(e){hop(c,o,n(e[0]),t+e[1]*b,.5);});lap(c,o,t+15*b);},
    open:function(c,o){hat(c,o,hop,[['C5',0,.7],['G5',1,.7],['E6',2,.8]],.1,0);z(c,o,.1,.25,2600,.07,.7,5600);},
    pin:function(c,o){tach(c,o);lap(c,o,.08);hop(c,o,n('G6'),.3,.5);},
    bay:function(c,o){   /* phim chuyến bay 15 giây, mốc theo BAYM trong tk/bay.js */
      var nen=function(L,t,d,v){L.forEach(function(x){s(c,o,n(x),t,d,v||.05,'triangle',d*.35);s(c,o,n(x)*1.004,t,d,(v||.05)*.6,'sine',d*.35);});};
      hop(c,o,n('G5'),.2,.5);hop(c,o,n('C6'),.5,.5);hop(c,o,n('E6'),.85,.5);
      z(c,o,.9,2.2,180,.42,.6,1300);s(c,o,58,1,2,.16,'triangle',.9,170);z(c,o,2.3,1.1,700,.3,.5,3600);      /* động cơ, chạy đà, rời đất */
      nen(['C4','G4','E5'],2.6,2.6);s(c,o,65.4,2.5,2.4,.18,'sine',.5);z(c,o,4.5,1.1,1200,.24,.5,4800);        /* toàn cảnh, xuyên mây */
      nen(['F4','A4','C5'],4.9,2.5,.06);s(c,o,87.3,4.9,2.3,.17,'sine',.3);
      hat(c,o,hop,[['C6',0],['F6',1],['E6',2],['C6',3],['A5',5],['C6',6]],.3,5.1);
      z(c,o,7,2.7,320,.07,.5,300);nen(['A4','C5','E5'],7.1,2.8,.04);hat(c,o,hop,[['E6',0,.6],['D6',2,.6],['C6',3,.6],['A5',5,.6],['G5',6,.6]],.33,7.3);   /* trong khoang, êm lại */
      z(c,o,9.1,1,600,.3,.5,4200);nen(['G4','B4','D5','G5'],9.8,2.2,.055);s(c,o,98,9.8,2,.18,'sine',.3);hat(c,o,hop,[['G5',0],['B5',1],['D6',2],['G6',3],['D6',5],['G6',6]],.27,10);
      z(c,o,12.13,.17,2100,.36,2,900);z(c,o,12.15,1.3,520,.34,.5,150);s(c,o,70,12.13,.35,.22,'sine',.005,42);      /* bánh chạm đường băng */
      nen(['C4','E4','G4','C5','E5'],12.8,2.3,.05);hat(c,o,hop,[['G5',0],['C6',1],['E6',2],['G6',4],['C6',5.5]],.24,12.9);hop(c,o,n('E6'),14.35,.7);hop(c,o,n('C6'),14.62,.7);},
    dem:function(c,o){   /* phim Tin nhắn lúc nửa đêm, mốc theo DEMM trong tk/dem.js */
      z(c,o,0,5,3400,.1,.35,2600);z(c,o,4.5,3.4,900,.05,.4,700);s(c,o,49,0,6.4,.14,'sine',1.2);      /* mưa ngoài phố, rồi mưa nghe từ trong phòng */
      [.15,.28,.47,.58,.74,.9,1.02].forEach(function(t){z(c,o,t,.03,2600,.16,3);});s(c,o,116.5,.1,2.2,.06,'triangle',.9,110);s(c,o,123.5,.3,2,.05,'triangle',.9,116);      /* gõ phím, hai nốt chói nhau */
      hop(c,o,n('E6'),1.28,.8);hop(c,o,n('A6'),1.36,.7);z(c,o,1.3,.8,500,.34,.6,5200);      /* bấm gửi, tin bay vút đi */
      z(c,o,2.5,1.9,130,.55,.7,55);z(c,o,2.1,2.5,700,.12,.5,2400);hat(c,o,hop,[['A4',0,.5],['C5',1,.5],['E5',2,.6],['F5',3,.6],['E5',4,.6],['A5',5,.7],['C6',6,.7]],.34,2.05);z(c,o,3.9,.9,400,.26,.6,3600);
      var rg=function(t,v){for(var i=0;i<2;i++){s(c,o,155,t+i*.15,.12,.14*(v||1),'square',.01,150);z(c,o,t+i*.15,.11,420,.1,2);}};      /* điện thoại rung */
      rg(5.33);hop(c,o,n('E6'),5.33,.8);hop(c,o,n('B6'),5.45,.7);z(c,o,6.4,.32,700,.18,.7,2600);s(c,o,880,6.5,.9,.035,'sine',.3,932);
      [7.82,8.54,9.22].forEach(function(t,i){rg(t,.9);hop(c,o,n(['E6','F6','G#6'][i]),t,.65);});hop(c,o,n('D#6'),9.56,.5);[9.3,9.63,9.96,10.3,10.63,10.96,11.3].forEach(function(t){s(c,o,1900,t,.03,.05,'triangle');});
      s(c,o,98,7.5,4.2,.07,'triangle',3,147);s(c,o,104,8.8,2.9,.07,'triangle',2.2,156);s(c,o,233,10.2,1.5,.05,'sine',1.2,311);z(c,o,10.3,1.4,300,.2,.6,1500);
      [.15,.62,1.02,1.36,1.6].forEach(function(t,i){t+=10;s(c,o,62,t,.17,.3+i*.03,'sine',.008,44);s(c,o,56,t+.17,.14,.2,'sine',.008,40);});      /* nhịp tim dồn dần */
      for(var xi=0;xi<9;xi++){var tx=10.42+xi*.11+(xi%3)*.02;s(c,o,2300+(xi%4)*310,tx,.07,.05,'triangle',.002,1900);z(c,o,tx,.04,5200,.09,4);}s(c,o,190,10.45,1.1,.05,'sawtooth',.3,330);s(c,o,1250,11.3,.35,.07,'triangle',.003,1180);      /* xích lách cách, lò xo bẫy căng ra */
      z(c,o,11.42,.42,500,.3,.6,5000);z(c,o,11.85,.5,1700,.42,.6,240);s(c,o,96,11.85,.5,.34,'sine',.005,40);lap(c,o,11.9);hop(c,o,n('G5'),11.95);hop(c,o,n('C6'),12.03);hop(c,o,n('E6'),12.11);hop(c,o,n('G6'),12.2);
      tach(c,o,12.5);s(c,o,130,12.54,.2,.26,'sine',.004,70);
      s(c,o,1900,13.1,.22,.07,'sine',.004,140);hat(c,o,hop,[['C5',0,.7],['E5',1,.7],['G5',2,.8],['C6',3.5],['E6',5,.8]],.16,13.5);lap(c,o,14.3);},
    dich:function(c,o){   /* phim Bay lại cả hành trình, mốc theo DICHM trong tk/dich.js; nối giai điệu của TIENG.bay */
      var nen=function(L,t,d,v){L.split(' ').forEach(function(x){s(c,o,n(x),t,d,v||.045,'triangle',d*.3);s(c,o,n(x)*1.004,t,d,(v||.045)*.6,'sine',d*.3);});}, tram=function(f,t,d){s(c,o,n(f),t,d||.9,.17,'sine',.04);}, vo=function(a,b,v){for(var x=a;x<b;x+=.42)z(c,o,x,.2,420,v||.1,1,900);}, hh=function(f,t,v){hop(c,o,n(f),t,v||.75);s(c,o,n(f)*3,t+.02,.3,.03);}, nhip=function(a,b,d){for(var x=a,i=0;x<b;x+=d,i++)z(c,o,x,.04,i%2?4200:1800,i%2?.05:.1,2);};
      nen('C4 G4 E5',0,2.7,.04);['C5','D5','E5','G5','A5','C6','D6','E6'].forEach(function(x,i){var t=.18+i*.224;hop(c,o,n(x),t,.55);z(c,o,t,.05,1500,.08,2,2600);});z(c,o,1.75,.95,500,.26,.6,4200);      /* hình nổi bật dậy từng trạm */
      nen('C4 E4 G4 C5',2.7,1.35,.05);nen('F4 A4 C5',3.95,1.3,.05);tram('C2',2.7,1.2);tram('F2',3.95,1.2);vo(2.8,5,.09);hat(c,o,hop,[['C6',0],['F6',1],['E6',2],['C6',3],['A5',5],['C6',6],['E6',7]],.26,2.85);hh('G6',4.72);      /* bay khỏi Việt Nam, giai điệu của chuyến bay đầu */
      nen('F4 A4 C5',5.2,1.8,.055);tram('F2',5.2,1.5);vo(5.2,6.8,.2);z(c,o,5.2,1.7,700,.1,.5,1200);hat(c,o,hop,[['A5',0],['C6',1],['F6',2],['G6',3.6]],.3,5.35);
      z(c,o,6.9,2.3,320,.12,.5,520);nen('A3 E4 A4 C5',6.9,2.3,.045);tram('A1',6.9,2);hat(c,o,hop,[['E6',0,.6],['D6',2,.6],['C6',3,.6],['A5',4,.6],['B5',5,.6]],.3,7.05);hh('A6',8.9);      /* trên biển, êm lại */
      [['F4 A4 C5','F2'],['G4 B4 D5','G2'],['A4 C5 E5','A2'],['F4 A4 C5 F5','F2'],['G4 B4 D5 G5','G2']].forEach(function(x,i){nen(x[0],9.2+i*.8,.9,.048);tram(x[1],9.2+i*.8,.75);});nhip(9.2,13.1,.2);
      hat(c,o,hop,[['C6',0],['A5',1],['C6',2],['F6',3],['D6',4],['B5',5],['D6',6],['G6',7],['E6',8],['C6',9],['E6',10],['A6',11],['F6',12],['C6',13],['F6',14],['A6',15],['G6',16],['D6',17],['G6',18]],.2,9.25,.8);
      ['C6','D6','E6','G6','A6'].forEach(function(x,i){hh(x,9.2+(.34+i*.552+.45)/.725,.8);});      /* mỗi trạm một huy hiệu */
      nen('C4 G4 C5 E5',13.2,1.4,.045);nen('A3 E4 A4 C5',14.5,1.3,.045);tram('C2',13.2,1.3);tram('A1',14.5,1.2);z(c,o,13.2,2.5,260,.09,.5,420);z(c,o,13.95,1.5,2400,.11,.7,3600);hat(c,o,hop,[['G6',0,.6],['E6',1.5,.6],['C6',3,.6],['D6',4,.6],['E6',5,.7],['A6',7,.7],['G6',8.5,.6]],.25,13.35);      /* mặt hồ, nước rẽ dưới cánh */
      z(c,o,15.55,1.5,400,.42,.6,5200);s(c,o,110,15.7,1.3,.14,'triangle',1,330);nen('G4 D5 G5',15.7,1.3,.05);lap(c,o,16.25);      /* lao tới ống kính */
      ['C5','D5','E5','G5','A5','C6','E6'].forEach(function(x,i){var t=17.05+(.34+i*.13)/.84;s(c,o,1400,t,.04,.15,'triangle',.002,700);s(c,o,190,t,.09,.2,'sine',.003,110);hop(c,o,n(x),t,.7);});lap(c,o,18.5);nen('C4 E4 G4',17.05,1.9,.04);      /* huy hiệu gắn lên ba lô */
      s(c,o,98,19.25,1,.1,'triangle',.5,147);z(c,o,19.3,1.4,600,.22,.6,3800);nen('F4 A4 C5',18.95,1.2,.05);tram('F2',18.95,1.1);nen('G4 B4 D5',20.1,1.1,.05);tram('G2',20.1,1);nen('C4 E4 G4 C5 E5',21.2,3,.055);tram('C2',21.2,2.8);z(c,o,20.1,1.3,500,.2,.5,2600);      /* cổng mở, đi ra con đường lớn */
      hat(c,o,hop,[['F5',0],['A5',1],['C6',2],['F6',3],['G5',5],['B5',6],['D6',7],['G6',8],['E6',10],['C6',11],['E6',12],['G6',13],['C7',15]],.22,19.05);lap(c,o,21.85);hop(c,o,n('G6'),22.9,.6);hop(c,o,n('E6'),23.2,.6);hop(c,o,n('C6'),23.5,.7);},
    vao:function(c,o){hat(c,o,hop,[['C5',0,.6],['E5',1,.6],['G5',2,.6],['C6',3,.7]],.15,.15);},
    not:function(c,o,i){hop(c,o,n(['C5','D5','E5','G5','A5','C6'][i%6]),0,.7);}
  };
})();
var SFO=null;
function sfx(k,i){
  if(!sndOn()) return; var c=ac(); if(!c) return;
  if(k==='badge'||k==='stamp'||k==='bay'||k==='dem'||k==='dich'){ if(SFO) SFO.disconnect(); SFO=null; }   /* nhạc dài: tắt tiếng đang chạy để không chồng lên nhau */
  if(!SFO){ SFO=c.createGain(); SFO.gain.value=.6; SFO.connect(c.destination); }
  (TIENG[k]||TIENG.tap)(c,SFO,i);
}
