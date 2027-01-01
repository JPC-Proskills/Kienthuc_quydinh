/* Khám chiếc xe lạ: bước `xela` (thay bước `vehicles`, x.a của bài cũ vẫn để nguyên trong bài đã lưu).
   Ba phần: chạm vào xe tìm điểm lạ, giữ nút để vặn thử tay ga, rồi khuyên Linh có mua hay không.
   s.diem = [{k, x, y (theo khung hình 320x190), la: điểm lạ hay bình thường, t, p}], s.loai, s.mua = {v cảnh, t, q, o:[[câu, đúng?, lời nhắc]]}.
   x.d {mã:1}, x.ga đã vặn ga, x.lok, x.w câu sai đang giữ, x.xong */
var XL={id:'',at:'',fb:'',moi:0,v:0,t:null,giu:0};
var XLV=(function(){
  var K=CMX.kit, L=K.L, P=K.P, G=K.G, C=K.chu;
  var H=function(d,h){ return '<g class="hs-h" style="--d:'+d+'s">'+h+'</g>'; };
  var banh=function(x,c){ var h=''; for(var i=0;i<6;i++) h+='<path d="M0-25V25" transform="rotate('+(i*30)+')" stroke="#B9C6D0" stroke-width="1.300"/>'; return '<g transform="translate('+x+' 142)"><circle r="31" fill="none" stroke="#2E3A48" stroke-width="8"/><circle r="26" fill="none" stroke="#8FA1AF" stroke-width="2.500"/><g class="'+(c||'')+'">'+h+'<path d="M0-26q9 1 14 7" stroke="#F4B63B" stroke-width="3" fill="none" stroke-linecap="round"/></g></g>'; };
  /* xe: o.ga có tay ga, o.tem có tem TS, o.so số trên màn hình, o.q bánh sau đang quay */
  var xe=function(o){ var m=o.c||'#3E6E9E';
    return banh(82,o.ga?'xl-w':'')+banh(240,'')+(o.ga?'<circle cx="82" cy="142" r="12" fill="#56697C"/><circle cx="82" cy="142" r="5" fill="#9AAAB8"/>':'<circle cx="82" cy="142" r="5" fill="#56697C"/>')+
      L('M82 142q36-4 76 2M82 142q22-40 44-50',6,m)+L('M126 92q14 30 32 52 30-20 50-62',8,m)+L('M126 92q40-10 84-12',6,m)+L('M212 62q10 42 28 80',7,'#56697C')+L('M126 92l-6-20',5,'#56697C')+
      P('M96 66q12-6 24-2 14 0 18 4-2 7-14 7-20 2-28-9z','#2E3A48')+
      P('M44 104q20-14 50-8','none',' stroke="#2E3A48" stroke-width="5" stroke-linecap="round"')+P('M50 84h44q4 0 4 4t-4 4H50q-4 0-4-4t4-4z','#56697C')+
      '<g transform="rotate(-52 184 118)">'+P('M162 109h44q5 0 5 5v9q0 5-5 5h-44q-5 0-5-5v-9q0-5 5-5z','#2E3A48')+P('M186 111l-6 8h5l-3 7 8-9h-5l3-6z','#F4C542')+'</g>'+
      '<circle cx="158" cy="144" r="11" fill="#8FA1AF"/><circle cx="158" cy="144" r="5" fill="#56697C"/>'+L('M158 144l9 17',4,'#56697C')+P('M158 160h20q3 0 3 3t-3 3h-20q-3 0-3-3t3-3z','#2E3A48')+
      P('M232 62h44l-5 30q-1 4-5 4h-24q-4 0-5-4z','#C99A63')+L('M234 72h40M236 82h36M246 63l2 32M260 63l-1 32',1.800,'#A87B48')+'<circle cx="232" cy="103" r="7" fill="#FFF0C4" stroke="#56697C" stroke-width="3"/>'+
      L('M212 62q-2-14-16-18-10-2-26 0',5,'#56697C')+L('M180 43.500h-12',10,'#2E3A48')+(o.ga?L('M187 44.200v-.1',13,'#3FA36B')+L('M187 50q-2 6-7 7',4,'#3FA36B'):'')+
      P('M203 27h26q4 0 4 4v11q0 4-4 4h-26q-4 0-4-4V31q0-4 4-4z','#2E3A48')+'<text x="216" y="41" font-size="12" font-weight="700" text-anchor="middle" fill="#9BE7B4" font-family="sans-serif" '+(o.q?'id="xls"':'')+'>'+(o.so||0)+'</text>'+
      (o.tem?'<circle cx="136" cy="112" r="8" fill="#fff" stroke="#1F67AE" stroke-width="2"/>'+C(136,115.500,8,'TS','#1F67AE'):o.ga?P('M129 105h14v13h-14z','rgba(255,255,255,.5)',' stroke="#fff" stroke-width="1.200" stroke-dasharray="3 2.500"'):'')+
      (o.ga?P('M28 100h22v16H28z','none',' stroke="#8B98A4" stroke-width="2" stroke-dasharray="4 3"'):''); };
  var nen=function(){ return '<rect width="320" height="190" fill="#E3EEF3"/>'+P('M0 20h150v120H0z','#F2E4CF')+P('M14 36h34v30H14zM66 36h34v30H66zM14 84h34v30H14z','#CFE2EE')+P('M150 62q30-22 62-8 40-22 108 2v84H150z','#B7D3A8')+P('M0 138h320v52H0z','#C6CDD2')+P('M0 138h320v5H0z','#DDE2E6'); };
  var linh=function(m){ return K.W({sk:'#F3CBA6',cl:'#D9776A',col:P('M31 62q9 9 18 0l3 2q-12 12-24 0z','#fff'),back:P('M24 24q-14 14-9 42 6 3 9-2zM56 24q14 14 9 42-6 3-9-2z','#3A2A26'),eye:m==='vui'?'cuoi':0,mouth:m==='lo'?K.ko:m==='vui'?K.mo:0,brow:m==='lo'?K.lo:0,hair:P('M22 41Q15 14 40 13 65 14 58 41q0-10-4-15-14 2-28 0-4 5-4 15z','#4A342C')}); };
  var ban=K.W({sk:'#E3AF83',cl:'#4E5D6B',col:P('M30 62q10 8 20 0l3 3q-13 11-26 0z','#3A4753'),mouth:K.mo,hair:P('M21 38Q16 14 39 12q24 0 20 26-2-9-6-12-8 3-14-2-8 6-14 4-3 4-4 10z','#1F1A1A')+P('M20 26q20-9 40 0l-1 4q-19-7-38 0z','#B23A28')});
  var dh=function(v){ var g=-110+v*4.400; return '<g transform="translate(48 46)"><circle r="36" fill="#fff" stroke="#CBD9E5" stroke-width="3"/>'+P('M-24 14A28 28 0 1 1 24 14','none',' stroke="#DCE6EC" stroke-width="6" stroke-linecap="round"')+P('M17-22A28 28 0 0 1 24 14','none',' stroke="#E8604F" stroke-width="6" stroke-linecap="round"')+'<g id="xlk" transform="rotate('+g+')">'+P('M-2.500 0L0-22l2.500 22z','#1D3F66')+'</g><circle r="4" fill="#1D3F66"/><text id="xln" y="21" font-size="13" font-weight="800" text-anchor="middle" fill="#1D3F66" font-family="sans-serif">'+v+'</text><text y="31" font-size="8" text-anchor="middle" fill="#5E7488" font-family="sans-serif">km/h</text></g>'; };
  return function(k,x){
    var h='';
    if(k==='kham') h=nen()+xe({ga:1,so:45});
    else if(k==='ga') h=nen()+'<g class="xl-r">'+xe({ga:1,so:XL.v,q:1})+'</g>'+L('M60 174l12-14 12 14',5,'#56697C')+'<g class="xl-g">'+L('M30 128h-16M26 142H6M30 156h-16',3,'#9FB4C6')+'</g>'+dh(XL.v);
    else if(k==='ban') h=nen()+G(98,92,.52,xe({ga:1,so:45}))+G(18,66,1,linh(0))+G(226,66,1,ban)+H(.3,K.ken(150,18,160,'Chỉ đạp thôi là được mà!','#45566C',120));
    else h=nen()+G(14,66,1,linh('vui'))+G(92,42,.76,xe({tem:1,c:'#2C8C7A'}))+H(.5,K.ken(98,10,172,'Phải đạp thì xe mới chạy','#14855B',84));
    return '<svg viewBox="0 0 320 190" aria-hidden="true">'+h+'</svg>';
  };
})();
function xlPhan(s,x){ var n=s.diem.filter(function(d){ return d.la&&!x.d[d.k]; }).length; return n||XL.doc?1:!x.lok?2:3; }
STEP.xela={
  view:function(s,x){
    if(XL.id!==CUR.id+CUR.i){ xlTat(); XL={id:CUR.id+CUR.i,at:'',fb:'',moi:0,v:0,t:null,giu:0}; }
    x.d=x.d||{}; x.w=x.w||[];
    var p=xlPhan(s,x), la=s.diem.filter(function(d){ return d.la; }), n=la.filter(function(d){ return x.d[d.k]; }).length, moi=XL.moi; XL.moi=0;
    var khung=function(k,t,tren){ return '<div class="one__c hs__c xl__c'+(moi?' moi':'')+'"><div class="xl__v" id="xlv">'+XLV(k,x)+(tren||'')+'</div><p>'+t+'</p></div>'; };
    var fb=XL.fb?'<div class="gd__fb one__w" role="status">'+esc(XL.fb)+'</div>':'';
    var chon=function(o,c){ return fb+'<div class="chat__o one__w dt__o">'+o.map(function(a,i){ return '<button data-act="xl" data-j="'+c+i+'"'+(x.w.indexOf(i)>=0?' disabled':'')+'>'+esc(a[0])+'</button>'; }).join('')+'</div>'; };
    var h='<div id="xl"><div class="one__n"><b>'+p+'/3</b><span><i style="width:'+(x.xong?100:p===1?n*10:p===2?(x.ga?56:44):72)+'%"></i></span></div>';
    if(p===1){
      var d=s.diem.filter(function(a){ return a.k===XL.at; })[0];
      h+=khung('kham',d?'<b>'+(d.la?'Điểm lạ: ':'Bình thường: ')+esc(d.t)+'.</b> '+esc(d.p):'<b>'+esc(s.ten)+'.</b> '+esc(s.mo),s.diem.map(function(a){ return '<button class="xl__d'+(x.d[a.k]?(a.la?' la':' bt'):'')+(XL.at===a.k?' chon':'')+'" style="left:'+(a.x/3.2).toFixed(1)+'%;top:'+(a.y/1.9).toFixed(1)+'%" data-act="xl" data-j="d'+a.k+'" aria-label="'+esc(x.d[a.k]?a.t:'Xem chỗ này')+'"><i>'+(x.d[a.k]?(a.la?'!':icon('check',13,4)):'')+'</i></button>'; }).join(''))+
        '<p class="xl__n one__w">Điểm lạ đã tìm được: <b>'+n+'/'+la.length+'</b></p>'+(n===la.length?'<button class="btn btn--gold btn--full one__w" data-act="xl" data-j="+ga">Vặn thử tay ga</button>':'');
    } else if(p===2){
      h+=khung('ga',x.ga?esc(s.gaXong):esc(s.ga));
      h+=x.ga?'<p class="chat__q sl__q one__w">'+esc(s.loai.q)+'</p>'+chon(s.loai.o,'l'):'<button class="btn btn--gold btn--full one__w xl__g" id="xlg">Giữ để vặn ga</button>';
    } else if(!x.xong) h+=khung('ban',esc(s.mua.t))+'<p class="chat__q sl__q one__w">'+esc(s.mua.q)+'</p>'+chon(s.mua.o,'m');
    else h+=khung('dung',esc(s.can))+'<div class="chat__good one__w"><b>'+icon('check',18,3)+' '+esc(s.ket[0])+'</b><p>'+esc(s.ket[1])+'</p></div><details class="chat__d one__w"><summary>Xem luật</summary>'+s.luat.map(function(t){ return '<p>'+esc(t)+'</p>'; }).join('')+srcLine(s.src)+'</details>'+
      '<details class="chat__d one__w"><summary>Bốn loại xe, xe nào cần bằng lái?</summary>'+VEH.map(function(v){ return '<div class="xl__x">'+vehSVG(v.k)+'<p><b>'+esc(v.n)+': '+(v.need?'cần bằng lái':'không cần bằng lái')+'</b><br>'+esc(v.why)+'</p></div>'; }).join('')+'</details>'+
      '<details class="chat__d one__w"><summary>Phần nào có thật?</summary><p><b>Có thật:</b> '+esc(s.that)+'</p><p><b>Dựng thêm để học:</b> '+esc(s.dung)+'</p><p><a href="'+esc(s.link)+'" target="_blank" rel="noopener">Đọc bài báo gốc (tiếng Nhật)</a></p></details>';
    return h+'</div>';
  },
  wire:function(s,x){ var b=$('#xlg'); if(!b) return;
    var len=function(e){ if(e.button) return; XL.giu=1; if(!XL.t) XL.t=setInterval(xlTick,50); $('#xlv').classList.add('on'); sfx('tap'); }, xuong=function(){ XL.giu=0; };
    b.addEventListener('pointerdown',function(e){ try{ b.setPointerCapture(e.pointerId); }catch(er){} len(e); });
    ['pointerup','pointercancel','lostpointercapture'].forEach(function(t){ b.addEventListener(t,xuong); });
    b.addEventListener('contextmenu',function(e){ e.preventDefault(); });
    b.addEventListener('click',function(e){ if(e.detail===0) len(e); });   /* bàn phím, trình đọc màn hình: bấm một lần là ga tự lên */
  },
  state:function(s,x){ if(x.xong) return {ok:true}; x.d=x.d||{}; var n=s.diem.filter(function(d){ return d.la&&!x.d[d.k]; }).length; return {ok:false,msg:n?'Còn '+n+' điểm lạ chưa tìm':!x.ga?'Chưa vặn thử tay ga':!x.lok?'Chưa biết đây là xe gì':'Chưa khuyên Linh',q:'#xl'}; }
};
function xlTat(){ if(XL.t){ clearInterval(XL.t); XL.t=null; } XL.giu=0; }
function xlTick(){
  var k=$('#xlk'); if(!k||!$('#xlg')){ xlTat(); return; }
  XL.v=Math.max(0,Math.min(45,XL.v+(XL.giu?1.3:-2)));
  var v=Math.round(XL.v); k.setAttribute('transform','rotate('+(-110+v*4.4)+')'); $('#xln').textContent=v; $('#xls').textContent=v;
  if(XL.v>=45){ xlTat(); XL.v=45; var x=xs(CUR.id,CUR.i); x.ga=1; sfx('ok'); save(); drawStep(); $('#xlv').classList.add('on'); slGo('.chat__q'); }
  else if(!XL.v&&!XL.giu){ xlTat(); $('#xlv').classList.remove('on'); }
}
function xlDo(j){
  var s=CUR.s, x=xs(CUR.id,CUR.i), c=j.charAt(0), v=j.slice(1), len=1;
  XL.fb=''; XL.moi=1;
  var tra=function(a){ if(a[1]){ sfx('ok'); if(!x.w.length) addXP('xl.'+CUR.id+'.'+c,5,true); x.w=[]; return 1; } if(x.w.indexOf(+v)<0) x.w.push(+v); XL.fb=a[2]; XL.moi=0; sfx('no'); len=0; return 0; };
  if(j==='+ga'){ XL.doc=0; XL.v=0; }
  else if(c==='d'){ XL.doc=1; XL.at=v; XL.moi=0; x.d[v]=1; var a=s.diem.filter(function(d){ return d.k===v; })[0]; sfx(a.la?(s.diem.every(function(d){ return !d.la||x.d[d.k]; })?'ok':'tap'):'whoosh'); len=0; }
  else if(c==='l'){ if(tra(s.loai.o[v])) x.lok=1; }
  else if(c==='m'){ if(tra(s.mua.o[v])) x.xong=1; }
  save(); drawStep(); if(len) slGo('#xl',$('#xl').getBoundingClientRect().top<0); else if(XL.fb) slGo('.gd__fb');
}
