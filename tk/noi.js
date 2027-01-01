/* Tập nói lời từ chối: bước `write` khi có s.noi = {luot:[{ask lời người bạn, viec việc cần làm, vd câu mẫu, re bạn đáp lại}], tick:[], ket, luat, src}.
   Lưu: x.noi[i]=1 lượt đã nói, x.cach 'viet'|'noi', x.tick, x.tuchoi câu tự ghi (giữ khóa cũ nên bài đã viết vẫn dùng được).
   Bản ghi âm chỉ nằm trong bộ nhớ của trang (NO.url), không lưu, không gửi đi đâu; đóng trang là mất. */
var NO={id:'',at:null,st:'',url:[],fb:'',no:0};
var NOIV=(function(){
  var K=CMX.kit, L=K.L, P=K.P, G=K.G, AO='#E07B39', DA='#EAB88A';
  var tay=function(d,x,y){ return L(d,14.500,'#C4642A')+L(d,12,AO)+'<circle cx="'+x+'" cy="'+y+'" r="6.500" fill="'+DA+'"/>'; };
  var bi=function(r){ return '<g transform="rotate(-10)">'+P('M-4-13h30v20H-4z','#FFF7E3',' stroke="#C98A12" stroke-width="1.300"')+L('M-4-13l15 11 15-11',1.300,'#C98A12')+K.chu(11,5,8,'3 man','#B23A28')+'</g>'; };
  var ban=function(r,xong){   /* r lượt, xong = đã nghe lời từ chối */
    var vui=xong&&r===2, c=xong?(vui?tay('M62 78q16 14 2 28',62,104)+tay('M17 78Q4 92 12 108',13,108):tay('M17 78Q6 94 12 110',12,110)+(r===1?G(0,112,.9,bi()):''))
      :r===0?tay('M17 78Q4 96-14 88',-16,86):r===1?G(-41,82,1,bi())+tay('M17 78Q4 98-10 88',-12,87):tay('M17 80Q14 100 33 92',34,90)+tay('M63 80Q66 100 47 92',45,90);
    return K.W({sk:DA,cl:AO,col:L('M32.500 62.500q7.500 7 15 0',3,'#fff'),blush:vui||!xong&&r<2?1:0,eye:vui||(!xong&&r===0)?'cuoi':0,
      mouth:vui||(!xong&&r<2)?K.mo:xong&&r===0?'<ellipse cx="40" cy="51.500" rx="3" ry="3.500" fill="#8E3A32"/>':K.ko,brow:vui||(!xong&&r<2)?'M28.500 33.500q3.500-3 7-1M44.500 32.500q3.500-2 7 1':K.lo,
      hair:P('M22 36Q17 17 27 14l2-4 5 2.500 5-4 4 3.500 6-2 1.500 4Q62 18 58 36q-1-8-4.500-11.500l-5 2-4.500-3-5 3.500-5-3-4.500 3Q24 29 22 36z','#33261F')})+c+
      (!xong&&r===2?P('M62 24q5 7 0 9-5-2 0-9z','#7CC0E4',' class="no__mo"'):'');
  };
  var canh='<rect y="-26" width="320" height="202" fill="#FCE7D2"/><circle cx="286" cy="66" r="11" fill="#F6BE78"/>'+P('M0 92q50-26 104-6 60-24 110 0 56-18 106 2v60H0z','#E9CDB8')+
    P('M8 92l34-18 34 18v46H8z','#C98F76')+P('M14 94h56v44H14z','#F7E6CF')+P('M22 102h16v14H22zM46 102h16v14H46z','#FFD98A')+
    L('M98 50v90M88 58h20M0 62q50 10 98-4 110 20 222-6',1.800,'#9C8577')+
    P('M268 88h36q4 0 4 4v52h-44V92q0-4 4-4z','#3F86BE')+P('M269 94h28v22h-28z','#FFF8DF',' class="no__den"')+P('M273 97h4v8h-4zM281 97h4v8h-4zM289 97h4v8h-4zM273 107h4v7h-4zM281 107h4v7h-4zM289 107h4v7h-4z','#E0785B')+P('M270 124h26v9h-26z','#2C5F89')+P('M301 98h3v12h-3z','#DDEBF5')+
    P('M0 138h320v38H0z','#CDB9A6')+P('M0 138h320v4H0z','#DECDBC');
  var minh=P('M8 176q2-34 38-38h16q34 4 40 38z','#5B8FBE')+P('M43 126h22v16q-11 8-22 0z','#E2AC80')+'<circle cx="28" cy="112" r="5" fill="#EDBE95"/><circle cx="80" cy="112" r="5" fill="#EDBE95"/>'+P('M28 112Q24 80 54 79q30 1 26 33-2 20-13 24-13 4-26 0-11-4-13-24z','#3A2A24')+L('M54 84q-12 6-15 22M58 85q10 7 12 20',2,'#5A453C');
  return function(r,xong,cls){ return '<svg viewBox="0 -26 320 202" class="no__v '+(cls||'')+'" aria-hidden="true">'+canh+
    '<g class="no__b"><g class="no__t">'+G(166,52,1.040,ban(r,xong))+'</g></g><g class="no__s">'+['M104 100q8 12 0 24','M116 92q14 20 0 40','M129 84q19 28 0 56'].map(function(d,i){ return '<g class="no__s'+i+'">'+L(d,4.500,'#1F67AE')+'</g>'; }).join('')+'</g><g class="no__m">'+minh+'</g></svg>'; };
})();
function noiViet(s,x){ return x.cach==='viet'||(!x.cach&&!x.noi&&words(x[s.fields[0].key])>=(s.fields[0].min||4)); }
function noiAt(s,x){ var n=x.noi||[]; return NO.at!=null?NO.at:s.noi.luot.findIndex(function(l,i){ return !n[i]; }); }
function noiHTML(s,x){
  if(NO.id!==CUR.id+CUR.i){ noiTat(); NO.url.forEach(function(u){ if(u) URL.revokeObjectURL(u); }); NO={id:CUR.id+CUR.i,at:null,st:'',url:[],fb:'',no:NO.no}; }
  if(noiViet(s,x)) return STEP.write.viewV(s,x)+'<div class="no__k"><button data-act="noi" data-j="noi">'+icon('mic',16)+' Tập nói thay vì viết</button></div>';
  var D=s.noi, N=D.luot.length, r=noiAt(s,x), n=(x.noi||[]).filter(Boolean).length;
  var bong=function(t){ return '<div class="no__q"><b>Quân</b> <span id="noq">'+esc(t)+'</span></div>'; };
  if(r<0){
    var o=s.opt;
    return '<div id="noi"><div class="one__c no__c" id="noc">'+NOIV(N-1,1,'xem')+bong(D.luot[N-1].re)+'</div><div class="chat__good one__w"><b>'+icon('check',18,3)+' '+esc(D.ket[0])+'</b><p>'+esc(D.ket[1])+'</p></div>'+
      '<div class="no__2 one__w"><button class="no__p" data-act="noi" data-j="ca" id="nop">'+icon('play',17)+' '+(NO.url.some(Boolean)?'Nghe lại hết':'Xem lại từ đầu')+'</button><button class="no__p" data-act="noi" data-j="lai">'+icon('mic',17)+' Tập lại</button></div>'+
      '<p class="chat__q one__w">Bạn tự chấm nhé:</p><div class="no__tk one__w">'+D.tick.map(function(t,i){ var on=(x.tick||[])[i]; return '<button data-act="noi" data-j="t'+i+'" aria-pressed="'+!!on+'"'+(on?' class="on"':'')+'><i>'+(on?icon('check',15,3):'')+'</i>'+esc(t)+'</button>'; }).join('')+'</div>'+
      '<div class="wfield one__w no__w"><label for="nota">Ghi lại câu bạn thấy hay nhất <small>(không bắt buộc)</small></label><textarea id="nota" class="inp" data-w="'+o.key+'" placeholder="'+esc(o.ph)+'">'+esc(x[o.key]||'')+'</textarea><div class="wc" id="wc_'+o.key+'"></div></div>'+
      '<details class="chat__d one__w"><summary>Xem luật</summary><p>'+esc(D.luat)+'</p>'+srcLine(D.src)+'</details></div>';
  }
  var l=D.luot[r], xong=NO.st==='xong';
  var h='<div id="noi"><div class="one__n"><b>'+(r+1)+'/'+N+'</b><span><i style="width:'+Math.round(n/N*100)+'%"></i></span></div><div class="one__c no__c" id="noc">'+NOIV(r,xong,xong?'lui':NO.sai?'':'toi')+bong(xong?l.re:l.ask)+'<p>'+esc(l.viec)+'</p></div>';
  if(xong) return h+'<div class="'+(NO.nho?'gd__fb':'chat__good')+' one__w" role="status">'+(NO.nho?'':'<b>'+icon('check',18,3)+' ')+esc(NO.fb)+(NO.nho?'':'</b>')+'</div><div class="no__2 one__w'+(NO.url[r]?'':' mot')+'">'+(NO.url[r]?'<button class="no__p" data-act="noi" data-j="nghe" id="nop">'+icon('play',17)+' Nghe lại</button>':'')+'<button class="no__p" data-act="noi" data-j="nl">'+icon('mic',17)+' Nói lại</button></div><button class="btn btn--gold btn--full one__w" data-act="noi" data-j="tiep">'+(n<N?'Tiếp theo':'Xem kết quả')+'</button></div>';
  return h+(NO.fb?'<div class="gd__fb one__w" role="status">'+esc(NO.fb)+'</div>':'')+'<p class="no__e one__w"><small>Câu mẫu</small>'+esc(l.vd)+'</p>'+
    '<button class="no__g" data-act="noi" data-j="'+(NO.no?'kg':'ghi')+'" id="nog"><i>'+icon(NO.no?'speaker':'mic',28)+'</i><b id="nogt" aria-live="polite">'+(NO.no?'Bấm rồi nói to':'Bấm để nói')+'</b></button>'+
    '<div class="no__k" id="nok">'+(NO.no?'<button data-act="noi" data-j="mo">Thử lại micro</button>':'<button data-act="noi" data-j="kg">Nói mà không ghi âm</button>')+'<button data-act="noi" data-j="viet">Tôi muốn viết</button></div>'+
    (NO.no?'':'<p class="no__r">Bản ghi chỉ nằm trên máy của bạn, không gửi cho ai. Đóng trang là mất.</p>')+'</div>';
}
/* dừng mọi thứ đang chạy: micro, bản ghi, âm thanh phát lại */
function noiTat(){
  clearInterval(NO.iv); clearTimeout(NO.to); NO.chay=0;
  if(NO.mr&&NO.mr.state!=='inactive'){ NO.mr.onstop=null; try{ NO.mr.stop(); }catch(e){} }
  if(NO.ms) NO.ms.getTracks().forEach(function(t){ t.stop(); });
  if(NO.ax) try{ NO.ax.close(); }catch(e){}
  if(NO.au){ NO.au.onended=NO.au.onerror=null; NO.au.pause(); }
  NO.mr=NO.ms=NO.ax=NO.au=null; if(NO.st==='ghi'||NO.st==='xin') NO.st='';
}
function noiNoi(on){ var v=$('#noc .no__v'); if(v) v.classList.toggle('noi',!!on); }
function noiDang(t){   /* đang nói: đổi nút tại chỗ để cảnh không vẽ lại */
  NO.st='ghi'; NO.t0=Date.now(); noiNoi(1);
  var g=$('#nog'); if(g){ g.classList.add('on'); g.setAttribute('data-j','dung'); $('#nogt').textContent=t; } if($('#nok')) $('#nok').style.visibility='hidden';
}
function noiGhi(){
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia||!window.MediaRecorder) return noiKhong();
  noiTat(); NO.st='xin'; NO.fb=''; $('#nogt').textContent='Đang mở micro…'; var ma=NO.ma=(NO.ma||0)+1, AC=window.AudioContext||window.webkitAudioContext, ax=null;
  try{ ax=AC?new AC():null; if(ax&&ax.resume) ax.resume(); }catch(e){}
  navigator.mediaDevices.getUserMedia({audio:true}).then(function(ms){
    if(ma!==NO.ma||NO.st!=='xin'||!$('#nog')){ ms.getTracks().forEach(function(t){ t.stop(); }); if(ax) ax.close(); return; }
    var mr, c=[]; NO.ms=ms; NO.ax=ax; NO.to_=0; NO.mau=0; NO.dinh=0;
    try{ mr=NO.mr=new MediaRecorder(ms); }catch(e){ noiTat(); return noiKhong(); }
    mr.ondataavailable=function(e){ if(e.data&&e.data.size) c.push(e.data); };
    mr.onstop=function(){ var b=new Blob(c,{type:mr.mimeType||'audio/webm'}), t=NO.to_, m=NO.mau, d=NO.dinh, giay=(Date.now()-NO.t0)/1000; noiTat(); noiXong(b,giay,m>5?t:null,d); };
    var an=null, buf; if(ax) try{ an=ax.createAnalyser(); an.fftSize=1024; buf=new Uint8Array(1024); ax.createMediaStreamSource(ms).connect(an); }catch(e){ an=null; }
    mr.start(); noiDang('Bạn nói đi. Xong thì bấm lại');
    NO.iv=setInterval(function(){
      var o=$('#noi'); if(!o||!$('#nog')) return noiTat();
      if(an&&ax.state==='running'){ an.getByteTimeDomainData(buf); var s=0; for(var i=0;i<buf.length;i++){ var q=(buf[i]-128)/128; s+=q*q; } s=Math.sqrt(s/buf.length); NO.mau++; if(s>.015) NO.to_+=60; NO.dinh=Math.max(NO.dinh,s); o.style.setProperty('--v',Math.min(1,s*7).toFixed(2)); } else o.style.setProperty('--v',.6);
      if(Date.now()-NO.t0>15000) noiDung();
    },60);
  }).catch(function(){ if(ax) try{ ax.close(); }catch(e){} if(ma===NO.ma&&$('#nog')) noiKhong(); });
}
function noiKhong(){ noiTat(); NO.no=1; NO.st=''; NO.sai=1; NO.fb='Máy chưa cho dùng micro. Không sao, bạn bấm nút rồi cứ nói to nhé.'; drawStep(); }
function noiDung(){ if(NO.mr&&NO.mr.state!=='inactive') NO.mr.stop(); else { clearInterval(NO.iv); noiXong(null,(Date.now()-NO.t0)/1000,null,1); } }
/* to = số mili giây nghe thấy tiếng, null = máy không đo được */
function noiXong(b,giay,to,dinh){
  var s=CUR.s, x=xs(CUR.id,CUR.i), r=noiAt(s,x); if(!s.noi||r<0||!$('#nog')) return;
  if(giay<.8||(to!=null&&to<240)){ NO.st=''; NO.sai=1; NO.fb=giay<.8?'Bạn bấm dừng hơi nhanh. Bấm nút, nói hết câu rồi mới bấm lại.':'Máy chưa nghe thấy tiếng bạn. Đưa điện thoại lại gần và nói to hơn nhé.'; sfx('no'); return drawStep(); }
  if(NO.url[r]) URL.revokeObjectURL(NO.url[r]); NO.url[r]=b?URL.createObjectURL(b):null;
  NO.st='xong'; NO.at=r; NO.sai=0; NO.nho=to!=null&&dinh<.05; NO.fb=NO.nho?'Giọng bạn hơi nhỏ. Nói nhỏ thì người ta tưởng bạn còn phân vân, thử nói lại to hơn nhé.':s.noi.luot[r].khen;
  x.noi=x.noi||[]; x.noi[r]=1; x.cach='noi'; addXP('noi.'+CUR.id+'.'+r,3,true); sfx('ok'); save(); drawStep(); slGo('#noc');
}
function noiPhat(r,xong){   /* phát bản ghi lượt r; không có bản ghi thì chỉ cho sóng chạy */
  noiNoi(1); $('#noi').style.setProperty('--v',.7); var het=function(){ clearTimeout(NO.to); noiNoi(0); if(NO.au){ NO.au.onended=NO.au.onerror=null; NO.au=null; } xong(); };
  if(!NO.url[r]){ NO.to=setTimeout(het,1500); return; }
  var a=NO.au=new Audio(NO.url[r]); a.onended=a.onerror=het; NO.to=setTimeout(het,17000); var p=a.play(); if(p&&p.catch) p.catch(het);
}
function noiCa(){   /* diễn lại cả cuộc nói chuyện */
  var s=CUR.s, L=s.noi.luot, i=0; NO.chay=1; $('#nop').innerHTML=icon('pause',17)+' Dừng'; slGo('#noc',1);
  var canh=function(r,xong,c){ $('#noc .no__v').outerHTML=NOIV(r,xong,c); $('#noq').textContent=xong?L[r].re:L[r].ask; };
  var di=function(){ if(!NO.chay||!$('#noc')) return noiTat(); if(i>=L.length){ NO.chay=0; $('#nop').innerHTML=icon('play',17)+' Xem lại lần nữa'; return; }
    canh(i,0,'toi'); NO.to=setTimeout(function(){ if(!$('#noc')) return noiTat(); noiPhat(i,function(){ if(!NO.chay||!$('#noc')) return noiTat(); canh(i,1,'lui'); i++; NO.to=setTimeout(di,1700); }); },2000); };
  di();
}
function noiDo(j){
  var s=CUR.s, x=xs(CUR.id,CUR.i), m;
  if(!s.noi) return;
  if(j==='ghi'){ if(NO.st!=='xin') noiGhi(); }
  else if(j==='kg'){ noiTat(); NO.fb=''; noiDang('Nói to lên. Xong thì bấm lại'); $('#noi').style.setProperty('--v',.7); NO.iv=setInterval(function(){ if(!$('#nog')) noiTat(); },500); }
  else if(j==='mo'){ NO.no=0; NO.fb=''; drawStep(); noiGhi(); }
  else if(j==='dung') noiDung();
  else if(j==='nghe'){ if(NO.au){ noiTat(); noiNoi(0); $('#nop').innerHTML=icon('play',17)+' Nghe lại'; return; } $('#nop').innerHTML=icon('pause',17)+' Dừng'; noiPhat(noiAt(s,x),function(){ if($('#nop')) $('#nop').innerHTML=icon('play',17)+' Nghe lại'; }); }
  else if(j==='ca'){ if(NO.chay){ noiTat(); drawStep(); } else noiCa(); }
  else if(j==='nl'){ noiTat(); NO.st=''; NO.fb=''; NO.sai=1; drawStep(); }
  else if(j==='tiep'){ noiTat(); NO.at=null; NO.st=''; NO.fb=''; NO.sai=0; drawStep(); slGo('#noc',1); }
  else if(j==='lai'){ noiTat(); NO.url.forEach(function(u){ if(u) URL.revokeObjectURL(u); }); NO.url=[]; x.noi=[]; NO.at=null; NO.st=''; NO.fb=''; save(); drawStep(); slGo('#noc',1); }
  else if(j==='viet'||j==='noi'){ noiTat(); x.cach=j; if(j==='noi'&&!x.noi) x.noi=[]; NO.at=null; NO.st=''; NO.fb=''; save(); drawStep(); }
  else if((m=/^t(\d)$/.exec(j))){ x.tick=x.tick||[]; x.tick[m[1]]=x.tick[m[1]]?0:1; sfx('tap'); save(); drawStep(); }
}
document.addEventListener('visibilitychange',function(){ if(document.hidden&&(NO.st==='ghi'||NO.au||NO.chay)){ var g=NO.st==='ghi'; noiTat(); if($('#noi')&&CUR&&CUR.s&&CUR.s.noi&&(g||$('#nop'))) drawStep(); } });
/* gắn vào bước `write` */
(function(){
  var W=STEP.write, st=W.state; W.viewV=W.view;
  W.view=function(s,x){ return s.noi?noiHTML(s,x):W.viewV(s,x); };
  W.state=function(s,x){ if(!s.noi||noiViet(s,x)) return st(s,x); var n=s.noi.luot.filter(function(l,i){ return !(x.noi||[])[i]; }).length; return n?{ok:false,msg:'Còn '+n+' câu chưa nói',q:'#noi'}:{ok:true}; };
})();
