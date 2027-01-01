/* TK · Hành trang sang Nhật · tk/art.js · HÌNH VẼ: nhân vật, minh họa, bản đồ (SVG vẽ gốc)
   Tách từ TK13 (một tệp) sang Proskills PS1.2.1. ES5, biến toàn cục dùng chung giữa các tệp tk/*.js; thứ tự nạp xem index.html. */
/* =========================================================
   PHẦN 1 · HÌNH VẼ (nhân vật hư cấu, vẽ gốc bằng SVG)
   ========================================================= */
var ART = {};
/* ---- Shin: hi · cheer · think · wow · worry · soi (cầm kính lúp). Hình cử động ở core/shin-live.js, dáng cầm kính lúp lấy từ core/shin.js ---- */
function hau(mood,q){
  mood = mood||'hi';
  if(mood!=='soi') return ShinLive.svg(mood,q).replace('class="shn"','class="chr chr-hau m-'+mood+' shn"');
  var g=PSShin.svg('focused',{stg:2,fit:'coach'}).replace(/^<svg[^>]*>|<\/svg>$/g,'');
  var lens = '<g class="paw"><path d="M97 88l13 15" stroke="#8E5A2B" stroke-width="7" stroke-linecap="round"/><circle cx="86" cy="75" r="17" fill="#DFF1FF" fill-opacity=".55" stroke="#1D3F66" stroke-width="5"/><path d="M76 71q3-7 10-7" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>';
  return '<svg class="chr chr-hau m-soi" viewBox="0 0 120 124" aria-hidden="true">'+g+lens+'</svg>';
}
/* ---- Chú Tanaka: hi · serious · praise · worry (không râu) ---- */
function tanaka(mood){
  mood=mood||'hi';
  var brow = mood==='serious' ? '<path d="M41 60.500q6-1.500 12 1.500M67 62q6-3 12-1.500" fill="none" stroke="#3B2A22" stroke-width="2.8" stroke-linecap="round"/>' :
    (mood==='worry' ? '<path d="M42 62q6-1 11-5M78 62q-6-1-11-5" stroke="#3B2A22" stroke-width="2.6" fill="none" stroke-linecap="round"/>' :
    '<path d="M42 62q6-3 11 0M67 62q6-3 11 0" stroke="#3B2A22" stroke-width="2.6" fill="none" stroke-linecap="round"/>');
  var eyes = mood==='praise' ? '<path d="M44 71q4-5 8 0M68 71q4-5 8 0" stroke="#2A2A2A" stroke-width="3" fill="none" stroke-linecap="round"/>' :
    '<g class="blink"><circle cx="48" cy="70" r="3.6" fill="#2A2A2A"/><circle cx="72" cy="70" r="3.6" fill="#2A2A2A"/></g>';
  var mouth = mood==='serious' ? '<path d="M53 84h14" stroke="#6B3B2A" stroke-width="3" stroke-linecap="round"/>' :
    (mood==='worry' ? '<ellipse cx="60" cy="84" rx="3.4" ry="3" fill="#6B3B2A"/>' :
    (mood==='praise' ? '<path d="M50 80q10 11 20 0z" fill="#B5463A" stroke="#6B3B2A" stroke-width="2.4" stroke-linejoin="round"/>' :
    '<path d="M51 81q9 8 18 0" stroke="#6B3B2A" stroke-width="3" fill="none" stroke-linecap="round"/>'));
  var thumb = mood==='praise' ? '<g class="thumb"><rect x="89" y="96" width="16" height="15" rx="6" fill="#F7D5B5" stroke="#E2B48F" stroke-width="1.4"/><rect x="88" y="80" width="5" height="19" rx="2.5" fill="#F7D5B5" stroke="#E2B48F" stroke-width="1.2" transform="rotate(-14 90.5 98)"/><rect x="97" y="80" width="5" height="19" rx="2.5" fill="#F7D5B5" stroke="#E2B48F" stroke-width="1.2" transform="rotate(12 99.5 98)"/><path d="M90 103h12" stroke="#E2B48F" stroke-width="1.2"/></g>' : '';
  return '<svg class="chr chr-tan m-'+mood+'" viewBox="0 0 120 120" aria-hidden="true">'+
    '<path d="M24 120c2-18 18-26 36-26s34 8 36 26z" fill="#9DB8E8"/>'+
    '<path d="M60 94l-9 7 9 19 9-19z" fill="#1D3F66"/><path d="M42 98l18-4 18 4-6 9-12-6-12 6z" fill="#BFD1F1"/>'+
    '<circle cx="27" cy="68" r="7" fill="#EDC19C"/><circle cx="93" cy="68" r="7" fill="#EDC19C"/>'+
    '<circle cx="60" cy="66" r="33" fill="#F7D5B5"/>'+
    '<path d="M24 52Q60 10 96 52z" fill="#1D3F66"/>'+
    '<path d="M18 54q42-12 84 0q-42 10-84 0z" fill="#18214D"/>'+
    '<path d="M24 50q36-9 72 0" stroke="#F4B63B" stroke-width="2.2" fill="none"/>'+
    '<path d="M60 26l3.4 6.9 7.6 1.1-5.5 5.4 1.3 7.6L60 43.4 53.2 47l1.3-7.6-5.5-5.4 7.6-1.1z" fill="#F4B63B"/>'+
    brow+eyes+'<circle cx="43" cy="78" r="4.5" fill="#F2A08A" opacity=".45"/><circle cx="77" cy="78" r="4.5" fill="#F2A08A" opacity=".45"/>'+
    mouth+thumb+'</svg>';
}
/* ---- Khung chung của hai cái bẫy; off = đã nhận ra ---- */
function trapWrap(id,m,off,s){ return '<svg class="chr chr-'+id+' m-'+m+'" viewBox="0 0 120 120" aria-hidden="true"><g'+(off?' style="filter:grayscale(1) opacity(.55)"':'')+'>'+s+'</g>'+(off?'<circle cx="95" cy="95" r="17" fill="#14A874" stroke="#fff" stroke-width="3"/><path d="M87 95l6 6 11-12" stroke="#fff" stroke-width="4.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/>':'')+'</svg>'; }
function trapStar(x,y,k){ return '<path d="M'+x+' '+(y-8*k)+'q'+k+' '+7*k+' '+8*k+' '+8*k+'-'+7*k+' '+k+'-'+8*k+' '+8*k+'-'+k+'-'+7*k+'-'+8*k+'-'+8*k+' '+7*k+'-'+k+' '+8*k+'-'+8*k+'z" fill="#F4B63B"/>'; }
/* ---- Hộp quà 0 đồng (bẫy lừa đảo): sly · sweet · angry (đã nhận ra) ---- */
function holy(m){ m=m||'sly'; var off=m==='angry';
 return trapWrap('ho',m,off,'<circle cx="60" cy="60" r="54" fill="#FFE9D6"/>'+
 '<path d="M16 83Q15 79 20 78L98 73Q102 73 104 76L113 91Q114 95 110 96L20 103Q15 103 14 99Z" fill="#D9A368" stroke="#8E5A2B" stroke-width="2.600" stroke-linejoin="round"/><path d="M14 98L20 103 110 96 113 91V97Q113 101 109 102L21 110Q15 110 14 105Z" fill="#A87038" stroke="#8E5A2B" stroke-width="2.200" stroke-linejoin="round"/>'+
 '<path d="M76 85q2-5 5 0t5 0 5 0 5 0" stroke="#6B7390" stroke-width="4" fill="none" stroke-linecap="round"/>'+
 (off?'<path d="M96 86L42 82M96 95L42 96M42 82q-5 7 0 14" stroke="#6B7390" stroke-width="4.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>':'<path d="M78 85Q88 52 104 32M94 88Q102 62 114 44M104 32q7 3 10 12" stroke="#C8373D" stroke-width="4.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')+
 '<g transform="translate('+(off?'-12 -22) rotate(-14 40 66)':'0 0)')+'"><g class="gift"><path d="M20 58Q43 55 66 58 67 74 65 88 43 91 21 88 19 74 20 58Z" fill="#4F86D0" stroke="#254C86" stroke-width="2.400" stroke-linejoin="round"/><path d="M17 50Q43 46 69 50 70 56 68 60 43 62 18 60 16 56 17 50Z" fill="#6FA0E2" stroke="#254C86" stroke-width="2.400" stroke-linejoin="round"/><path d="M39 48h8V90h-8z" fill="#F9C440"/><path d="M43 48Q30 47 28 40 31 33 38 38 42 42 43 48 45 41 49 37 57 33 58 40 56 47 43 48Z" fill="#F9C440" stroke="#C98A12" stroke-width="2" stroke-linejoin="round"/><path d="M27 72q2-2.500 4 0M54 72q2-2.500 4 0" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/></g></g>'+
 (off?'':'<g transform="rotate(-9 34 26)"><path d="M12 15q22-3 44 0 3 9 0 19-9 1-15 1l-6 7-4-7q-10 0-19-1-3-10 0-19z" fill="#fff" stroke="#C8373D" stroke-width="2.200" stroke-linejoin="round"/><text x="34" y="29.500" text-anchor="middle" font-size="10.800" font-weight="800" fill="#C8373D" font-family="M PLUS Rounded 1c,sans-serif">0 đồng!</text></g>')+
 (m==='sweet'?trapStar(76,22,1.05)+trapStar(90,12,.6):'')); }
/* ---- Vòng xoáy nợ: smug · tempt · angry (đã nhận ra) ---- */
function ngu(mood){
  mood=mood||'smug';
  var on = mood==='angry', c1=on?'#9AA6B8':'#C8373D', c2=on?'#C9D0DE':'#F09A8E', extra='';
  var coin=function(x,y,r){ return '<g><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(on?'#E3E6EE':'#F4B63B')+'" stroke="'+(on?'#9AA6B8':'#C98A12')+'" stroke-width="2.2"/><text x="'+x+'" y="'+(y+r*.38)+'" text-anchor="middle" font-size="'+(r*1.1)+'" font-weight="800" fill="'+(on?'#6B7390':'#7A5300')+'" font-family="sans-serif">¥</text></g>'; };
  if(mood==='tempt') extra='<g class="coin">'+coin(98,24,14)+'</g>'+coin(22,98,9);
  else if(on) extra='<circle cx="94" cy="94" r="17" fill="#14A874" stroke="#fff" stroke-width="3"/><path d="M86 94l6 6 11-12" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  else extra=coin(98,30,10)+coin(20,92,10);
  return '<svg class="chr chr-ngu m-'+mood+'" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" fill="'+c2+'" opacity=".28"/>'+
    '<path d="M60 60c0-7 11-7 11 3 0 13-25 14-25-3 0-22 40-24 40 3 0 33-56 32-56-3 0-41 72-41 74 3" fill="none" stroke="'+c1+'" stroke-width="7.5" stroke-linecap="round"/>'+
    '<path d="M95 57l9 12 8-13z" fill="'+c1+'"/>'+coin(60,60,12)+extra+'</svg>';
}
/* ---- Domino "Một lần thôi": sly · whisper · deflated (đã bỏ qua) ---- */
function yeu(m){ m=m||'sly'; var off=m==='deflated';
 var d=function(x,h,wd,rot,c,e,dots){ return '<g transform="translate('+x+' 96) rotate('+(off?0:rot)+' '+wd+' 0)"><path d="M1 0Q-.500-'+h/2+' 1-'+h+' '+wd/2+'-'+(h+2.500)+' '+(wd-1)+'-'+h+' '+(wd+.500)+'-'+h/2+' '+(wd-1)+' 0 '+wd/2+' 1.500 1 0Z" fill="'+c+'" stroke="'+e+'" stroke-width="2.200" stroke-linejoin="round"/>'+dots+'</g>'; };
 return trapWrap('yeu',m,off,'<circle cx="60" cy="60" r="54" fill="#EAF6E2"/><path d="M8 97q52-6 104 0 1 5-3 7-50 6-98 0-4-2-3-7z" fill="#A6C26B"/>'+
 '<g class="d0">'+d(12,25,14,24,'#FFF6DC','#C98A12','<path d="M3.500-16q1.500-2 3 0M8-16q1.500-2 3 0" stroke="#5A3B00" stroke-width="1.700" fill="none" stroke-linecap="round"/><path d="M4-10q3 3 6 0" stroke="#5A3B00" stroke-width="1.700" fill="none" stroke-linecap="round"/>')+'</g>'+
 d(34,40,16,14,'#FFD98A','#C98A12','<g fill="#8A5A00"><circle cx="8" cy="-29" r="2.400"/><circle cx="8" cy="-12" r="2.400"/></g><path d="M3-20.500h10" stroke="#C98A12" stroke-width="1.500"/>')+
 d(57,57,18,7,'#F29A5E','#B4551F','<g fill="#fff"><circle cx="9" cy="-46" r="2.700"/><circle cx="9" cy="-36" r="2.700"/><circle cx="9" cy="-18" r="2.700"/><circle cx="9" cy="-9" r="2.700"/></g><path d="M3-27.500h12" stroke="#B4551F" stroke-width="1.700"/>')+
 d(82,76,23,0,'#D2453A','#8E2A20','<path d="M11.500-62v27" stroke="#fff" stroke-width="6.500" stroke-linecap="round"/><circle cx="11.500" cy="-19" r="4.200" fill="#fff"/>')+
 (off?'':'<path d="M8 62q3-12 13-15M14 45.500l8 .500-3 7" stroke="#5F8F3A" stroke-width="2.600" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')+
 (m==='whisper'?'<path d="M14 12h30q7 0 7 7v6q0 7-7 7H30l-8 8 1-8h-9q-7 0-7-7v-6q0-7 7-7z" fill="#FFF6DC" stroke="#D9A53A" stroke-width="2.200" stroke-linejoin="round"/><g fill="#5A3B00"><circle cx="20" cy="22" r="2.300"/><circle cx="29" cy="22" r="2.300"/><circle cx="38" cy="22" r="2.300"/></g>':'')); }
var CHAR = {
  hau:{n:'Shin', draw:hau, moods:['hi','cheer','think','wow','worry','soi']},
  tan:{n:'Chú Tanaka', draw:tanaka, moods:['hi','praise','serious','worry']},
  ho:{n:'Hộp quà 0\u00a0đồng', draw:holy, moods:['sly','sweet','angry']},
  ngu:{n:'Vòng xoáy nợ', draw:ngu, moods:['smug','tempt','angry']},
  yeu:{n:'Domino "Một lần thôi"', draw:yeu, moods:['sly','whisper','deflated']}
};
function av(id,mood){ return CHAR[id].draw(mood); }

function cloudSVG(fill){
  fill = fill||'#fff';
  return '<svg viewBox="0 0 220 70" aria-hidden="true"><path d="M18 58c-10 0-14-12-6-18 2-12 16-16 24-8 6-14 28-18 38-4 10-14 34-12 40 4 8-8 24-6 28 6 12-4 26 4 24 16 10 2 12 16 0 18H18z" fill="'+fill+'" stroke="#CDE0F0" stroke-width="2"/>'+
    '<path d="M60 44q8-10 16 0q-6 6-12 2M128 42q8-9 16 0q-6 5-11 2" stroke="#C9D3FB" stroke-width="2.2" fill="none" stroke-linecap="round"/></svg>';
}
/* hoa văn mây cuộn (tường vân) cho sổ hành trình */
var CLOUDPAT = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 150 150'%3E%3Cg fill='none' stroke='%23FFE08A' stroke-width='3' stroke-linecap='round'%3E%3Cpath d='M20 60c0-10 12-14 18-8 4-10 20-10 24 0 8-4 16 2 14 10H20z'/%3E%3Cpath d='M34 52q6-7 12 0q-4 4-8 1'/%3E%3Cpath d='M90 125c0-9 11-12 16-7 4-9 18-9 22 0 7-3 14 2 12 9H90z'/%3E%3Cpath d='M103 118q5-6 10 0q-3 3-7 1'/%3E%3C/g%3E%3C/svg%3E\")";

/* bộ icon nét đều */
var IC = {
  map:'<path d="M9 4L3 6.5v13L9 17l6 2.5 6-2.5v-13L15 6.5 9 4z"/><path d="M9 4v13M15 6.5v13"/>',
  book:'<path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5z"/><path d="M20 5.5c0-.8-.7-1.5-1.5-1.5H13v15h5.5c.8 0 1.5.7 1.5 1.5z"/>',
  back:'<path d="M15 5l-7 7 7 7"/>',
  next:'<path d="M9 5l7 7-7 7"/>',
  close:'<path d="M6 6l12 12M18 6L6 18"/>',
  lock:'<rect x="5" y="11" width="14" height="9" rx="2.5"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  check:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  start:'<path d="M5 20c2-4 4-6 7-6s5 2 7 6"/><circle cx="12" cy="7" r="3.2"/><path d="M3 13c1.5-1 3-1 4.5 0M16.5 13c1.5-1 3-1 4.5 0"/>',
  gate:'<path d="M3 21V10l9-6 9 6v11"/><path d="M8 21v-7h8v7"/><path d="M3 10h18"/>',
  card:'<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="8.5" cy="11" r="2.2"/><path d="M6 16c.6-1.4 1.5-2 2.5-2s1.9.6 2.5 2M14 10h4M14 13.5h3"/>',
  house:'<path d="M4 11l8-6.5 8 6.5V20H4z"/><path d="M8 20v-5h8v5M8 15h8"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',
  bike:'<circle cx="6" cy="16" r="3.6"/><circle cx="18" cy="16" r="3.6"/><path d="M6 16l4-7h5l3 7M10 9l3 7h-7M14 6h3"/>',
  coin:'<circle cx="12" cy="12" r="8.5"/><path d="M8.5 7.5l3.5 5 3.5-5M12 12.5V17M9 12.5h6M9 14.8h6"/>',
  peak:'<path d="M3 20l6-10 4 6 3-4 5 8z"/><circle cx="17" cy="6" r="2.4"/>',
  seal:'<circle cx="12" cy="12" r="8.5"/><path d="M8.5 12.5l2.4 2.4 4.6-5"/>',
  scroll:'<path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7"/><path d="M6 4a2 2 0 0 0-2 2v1h4V6a2 2 0 0 0-2-2zM7 20a2 2 0 0 1-2-2V8"/><path d="M10 9h6M10 12.5h6M10 16h4"/>',
  eye:'<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3.2"/>',
  phone:'<path d="M6.5 3.5h3l1.5 4-2 1.3a11 11 0 0 0 6.2 6.2l1.3-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/>',
  people:'<circle cx="9" cy="8" r="3"/><path d="M3.5 19c.8-3.2 3-5 5.5-5s4.7 1.8 5.5 5"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.2c2.2-.3 4.3 1.2 5 4.8"/>',
  building:'<path d="M4 20V6l8-3 8 3v14"/><path d="M9 20v-4h6v4M8 9h2M14 9h2M8 12.5h2M14 12.5h2"/>',
  siren:'<path d="M6 18v-5a6 6 0 0 1 12 0v5"/><path d="M4 18h16v2.5H4zM12 3v2M4.5 6l1.4 1.4M19.5 6l-1.4 1.4"/>',
  flame:'<path d="M12 3c1 3 5 5 5 10a5 5 0 0 1-10 0c0-2.4 1.2-3.8 2.3-4.6.2 1.6 1 2.6 2.2 3C11 8.5 11 5.5 12 3z"/>',
  star:'<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
  bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  download:'<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>',
  upload:'<path d="M12 16V5M7 9.5l5-5 5 5M5 20h14"/>',
  expand:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  swipe:'<path d="M8 12h11M15 8l4 4-4 4M5 8v8"/>',
  search:'<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3M9 21h6"/>',
  play:'<path d="M8 5.500v13l10.500-6.500z"/>',
  pause:'<path d="M8.500 6v12M15.500 6v12"/>',
  speaker:'<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
  sound:'<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M16 9.5a3.5 3.5 0 0 1 0 5"/>',
  mute:'<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
  shield:'<path d="M12 3l7 3v5c0 4.6-3 8.4-7 10-4-1.6-7-5.4-7-10V6z"/><path d="M8.8 12.2l2.2 2.2 4.2-4.4"/>',
  redo:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4.5 20c1.2-4 4-6 7.5-6s6.3 2 7.5 6"/>',
  trash:'<path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13"/>',
  ask:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.6 2.6 0 0 1 5 .9c0 1.7-2.5 2.2-2.5 3.6"/><circle cx="12" cy="17.2" r=".6" fill="currentColor"/>'
};
function icon(k,sz,sw){ sz=sz||22; return '<svg width="'+sz+'" height="'+sz+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(sw||2)+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(IC[k]||'')+'</svg>'; }

/* con dấu của doanh nghiệp, chỉ dùng trên phiếu thu mẫu */
function sealSVG(k, sz){
  sz=sz||48; var fs = k.length>1 ? 30 : 44;
  return '<svg width="'+sz+'" height="'+sz+'" viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(-8 50 50)">'+
    '<circle cx="50" cy="50" r="44" fill="none" stroke="#C8372D" stroke-width="5"/><circle cx="50" cy="50" r="36" fill="none" stroke="#C8372D" stroke-width="2"/>'+
    '<text x="50" y="'+(k.length>1?60:65)+'" text-anchor="middle" font-family="M PLUS Rounded 1c, Hiragino Sans, sans-serif" font-weight="800" font-size="'+fs+'" fill="#C8372D">'+k+'</text></g></svg>';
}

/* =========================================================
   PHẦN 1b · HÌNH MINH HỌA (vẽ gốc bằng SVG)
   ========================================================= */
function wheel(cx,cy,r){ return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="#1D3F66" stroke-width="4"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(r-7)+'" fill="none" stroke="#C9D3FB" stroke-width="1.5"/><circle cx="'+cx+'" cy="'+cy+'" r="3" fill="#1D3F66"/>'; }
function bikeFrame(c,w){ c=c||'#1F67AE'; w=w||4; return '<g stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M38 78L80 80L66 42L38 78M66 42L112 44L80 80M112 44L132 78"/><path d="M112 44L110 30L124 28"/></g><ellipse cx="64" cy="37" rx="11" ry="4" fill="#1D3F66"/><circle cx="80" cy="80" r="6" fill="none" stroke="#1D3F66" stroke-width="3"/><path d="M80 80l8 8M76 88h10" stroke="#1D3F66" stroke-width="3" stroke-linecap="round"/>'; }
function vehSVG(k){
  var h='<svg viewBox="0 0 170 110" aria-hidden="true">';
  if(k==='bike') h+=wheel(38,78,22)+wheel(132,78,22)+bikeFrame();
  else if(k==='assist') h+=wheel(38,78,22)+wheel(132,78,22)+bikeFrame()+
    '<rect x="86" y="50" width="14" height="30" rx="4" fill="#F4B63B" stroke="#C98A12" stroke-width="2" transform="rotate(-48 93 65)"/><path d="M95 58l-4 7h5l-4 7" stroke="#5A3B00" stroke-width="2" fill="none" stroke-linejoin="round"/>'+
    '<circle cx="80" cy="80" r="8" fill="#1D3F66"/>';
  else if(k==='moped') h+=wheel(38,78,22)+wheel(132,78,22)+bikeFrame('#1D3F66',5)+
    '<rect x="26" y="60" width="26" height="18" rx="4" fill="#45566C"/><path d="M30 66h18M30 71h18" stroke="#8C93B0" stroke-width="1.5"/>'+
    '<rect x="118" y="25" width="10" height="7" rx="2" fill="#E8604F"/>'+
    '<rect x="8" y="40" width="22" height="15" rx="2" fill="#fff" stroke="#1A2B42" stroke-width="2"/><path d="M12 46h14M12 50h10" stroke="#1A2B42" stroke-width="1.5"/>'+
    '<circle cx="122" cy="46" r="4" fill="#FFE08A" stroke="#C98A12" stroke-width="1.5"/>';
  else if(k==='scooter') h+=wheel(42,84,17)+wheel(130,84,17)+
    '<path d="M28 80Q26 56 52 54L74 54Q78 70 94 70L116 70L112 40L120 40L126 72Q132 80 130 84" fill="#1F67AE" stroke="#174A80" stroke-width="2.5" stroke-linejoin="round"/>'+
    '<path d="M44 54Q46 44 66 46L72 54z" fill="#1D3F66"/><path d="M112 40l-2-12 14-2" stroke="#1D3F66" stroke-width="4" fill="none" stroke-linecap="round"/>'+
    '<rect x="122" y="24" width="9" height="6" rx="2" fill="#E8604F"/>'+
    '<rect x="10" y="58" width="22" height="15" rx="2" fill="#fff" stroke="#1A2B42" stroke-width="2"/><path d="M14 64h14M14 68h10" stroke="#1A2B42" stroke-width="1.5"/>'+
    '<circle cx="118" cy="48" r="4" fill="#FFE08A" stroke="#C98A12" stroke-width="1.5"/>';
  return h+'</svg>';
}
function vehRow(){
  return '<div class="vrow">'+[['assist','Xe đạp trợ lực','Pin trên khung, phải đạp mới chạy','ok'],['moped','Xe có tay ga, có bàn đạp','Tay ga, động cơ, biển số','no'],['scooter','Xe máy 50cc','Tay ga, biển số','no']].map(function(v){
    return '<div class="vcell"><div class="vimg">'+vehSVG(v[0])+'</div><b>'+v[1]+'</b><small>'+v[2]+'</small><span class="vtag '+v[3]+'">'+(v[3]==='ok'?'Không cần bằng':'Cần bằng lái')+'</span></div>'; }).join('')+'</div>';
}
function signSVG(k){
  var h='<svg viewBox="0 0 100 100" aria-hidden="true">';
  if(k==='tomare') h+='<path d="M8 14h84L50 90z" fill="#D7322A" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M8 14h84L50 90z" fill="none" stroke="#D7322A" stroke-width="1.5" stroke-linejoin="round" transform="translate(0 0)"/><text x="50" y="41" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" font-family="M PLUS Rounded 1c,Hiragino Sans,sans-serif">止まれ</text>';
  else if(k==='hodo') h+='<circle cx="50" cy="50" r="44" fill="#1F5FB8" stroke="#fff" stroke-width="4"/><circle cx="50" cy="50" r="46" fill="none" stroke="#1F5FB8" stroke-width="1.5"/>'+
    '<g stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="34" cy="62" r="8"/><circle cx="58" cy="62" r="8"/><path d="M34 62l8-12h12l4 12M42 50l-2-5"/></g>'+
    '<circle cx="72" cy="30" r="4.5" fill="#fff"/><path d="M72 36v14M72 50l-5 12M72 50l5 12M65 42h14" stroke="#fff" stroke-width="3" stroke-linecap="round"/>';
  else if(k==='kinshi') h+='<rect x="8" y="22" width="84" height="56" rx="5" fill="#fff" stroke="#D7322A" stroke-width="5"/><text x="50" y="56" text-anchor="middle" font-size="18" font-weight="800" fill="#D7322A" font-family="M PLUS Rounded 1c,Hiragino Sans,sans-serif">立入禁止</text><text x="50" y="70" text-anchor="middle" font-size="7" font-weight="700" fill="#1A2B42" font-family="sans-serif">KEEP OUT</text>';
  else if(k==='churin') h+='<circle cx="50" cy="44" r="34" fill="#fff" stroke="#D7322A" stroke-width="6"/><g stroke="#1A2B42" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="36" cy="50" r="8"/><circle cx="64" cy="50" r="8"/><path d="M36 50l9-13h11l8 13M45 37l-2-5"/></g><path d="M26 20l48 48" stroke="#D7322A" stroke-width="6" stroke-linecap="round"/><rect x="20" y="82" width="60" height="15" rx="3" fill="#fff" stroke="#1A2B42" stroke-width="1.5"/><text x="50" y="93.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#D7322A" font-family="M PLUS Rounded 1c,Hiragino Sans,sans-serif">駐輪禁止</text>';
  return h+'</svg>';
}
function roomSVG(){
  return '<svg viewBox="0 0 360 230" class="smap__bg" preserveAspectRatio="none" aria-hidden="true">'+
    '<rect width="360" height="230" fill="#F7F3EA"/><rect y="150" width="360" height="80" fill="#E7D7BC"/>'+
    '<g stroke="#D6C29F" stroke-width="1.5"><path d="M0 170h360M0 190h360M0 210h360"/></g>'+
    '<rect x="0" y="120" width="72" height="110" fill="#CDBD9F"/><rect x="6" y="40" width="54" height="80" rx="3" fill="#B98A5A"/><circle cx="52" cy="82" r="3" fill="#F4B63B"/>'+
    '<path d="M10 170q8-6 18 0v6H10zM32 172q8-6 18 0v6H32z" fill="#1F67AE"/>'+
    '<rect x="92" y="96" width="96" height="54" rx="4" fill="#fff" stroke="#C9C1B0" stroke-width="2"/><rect x="92" y="90" width="96" height="10" rx="3" fill="#DCD3C2"/>'+
    '<circle cx="118" cy="95" r="9" fill="#45566C"/><circle cx="148" cy="95" r="9" fill="#45566C"/><path d="M112 95h12M142 95h12" stroke="#FF8A1F" stroke-width="2"/>'+
    '<path d="M164 86q0-12 12-12t12 12z" fill="#E8604F"/><rect x="172" y="68" width="8" height="8" rx="2" fill="#45566C"/>'+
    '<rect x="200" y="14" width="74" height="20" rx="5" fill="#fff" stroke="#C9C1B0" stroke-width="2"/><path d="M206 28h62" stroke="#C9C1B0" stroke-width="2"/>'+
    '<g stroke="#8FC3F0" stroke-width="2" stroke-linecap="round"><path d="M214 40v8M234 40v10M254 40v8"/></g>'+
    '<rect x="206" y="58" width="72" height="56" rx="3" fill="#D8ECFB" stroke="#B98A5A" stroke-width="4"/><path d="M242 58v56" stroke="#B98A5A" stroke-width="3"/>'+
    '<rect x="294" y="30" width="62" height="130" rx="3" fill="#E4F2FC" stroke="#B98A5A" stroke-width="4"/><path d="M300 54h50" stroke="#9AA6B8" stroke-width="2"/>'+
    '<path d="M310 54v10l-8 14h20l-8-14M334 54v10" stroke="#E8604F" stroke-width="2" fill="none"/><rect x="326" y="64" width="16" height="18" rx="2" fill="#F4B63B"/>'+
    '<g><rect x="232" y="168" width="22" height="30" rx="3" fill="#1F67AE"/><rect x="258" y="168" width="22" height="30" rx="3" fill="#14A874"/><rect x="284" y="168" width="22" height="30" rx="3" fill="#F07A3E"/><path d="M232 172h22M258 172h22M284 172h22" stroke="rgba(255,255,255,.6)" stroke-width="2"/></g>'+
    '</svg>';
}
function spiralSVG(labels){
  var cx=150, cy=150, pts=[], path='';
  for(var t=0;t<=1.0001;t+=0.01){ var a=t*Math.PI*3.4 - Math.PI/2, r=128-t*104; var x=cx+r*Math.cos(a), y=cy+r*Math.sin(a); path+=(t===0?'M':'L')+x.toFixed(1)+' '+y.toFixed(1); }
  var n=labels.length, h='<svg viewBox="0 0 300 300" class="spiral" aria-hidden="true"><path d="'+path+'" fill="none" stroke="#DFE7E8" stroke-width="14" stroke-linecap="round"/><path d="'+path+'" fill="none" stroke="url(#sg)" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 9"/>'+
    '<defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4B63B"/><stop offset="1" stop-color="#C8373D"/></linearGradient></defs>';
  for(var i=0;i<n;i++){ var t=(i+0.5)/n, a=t*Math.PI*3.4 - Math.PI/2, r=128-t*104, x=cx+r*Math.cos(a), y=cy+r*Math.sin(a);
    var col=['#F4B63B','#F09A3A','#EA7A3E','#E25C42','#D24444','#B8323C'][i%6];
    h+='<g class="spn" style="animation-delay:'+(i*0.18)+'s"><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="15" fill="'+col+'" stroke="#fff" stroke-width="3"/><text x="'+x.toFixed(1)+'" y="'+(y+5).toFixed(1)+'" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" font-family="sans-serif">'+(i+1)+'</text></g>'; }
  return h+'</svg>';
}
function okReceipt(){
  return '<div class="okrec"><div class="okrec__h"><b>PHIẾU THU</b><small>Số 0125/PT</small></div>'+
    '<p><span>Đơn vị thu:</span> Doanh nghiệp phái cử ABC (Giấy phép hoạt động dịch vụ số …)</p>'+
    '<p><span>Nội dung:</span> Tiền dịch vụ theo Hợp đồng số 123/HĐ</p>'+
    '<p><span>Hình thức:</span> Chuyển khoản vào tài khoản doanh nghiệp</p>'+
    '<div class="okrec__seal">'+sealSVG('印',54)+'</div><div class="okrec__tag">Phiếu thu đúng: có tên, giấy phép, con dấu doanh nghiệp, khoản ghi theo hợp đồng.</div></div>';
}

/* =========================================================
   PHẦN 1d · HÌNH MINH HỌA BỔ SUNG (TK11)
   ========================================================= */
function illus(k){
  var s='<svg viewBox="0 0 64 64" aria-hidden="true">';
  if(k==='remit') s+='<rect x="8" y="22" width="30" height="32" rx="3" fill="#CDE0F0"/><path d="M6 24l17-12 17 12z" fill="#1F67AE"/><rect x="18" y="38" width="10" height="16" fill="#1F67AE"/><circle cx="46" cy="24" r="12" fill="#F4B63B"/><text x="46" y="29" text-anchor="middle" font-size="13" font-weight="800" fill="#5A3B00" font-family="sans-serif">¥</text><path d="M40 44h16l-5-5M56 44l-5 5" stroke="#14A874" stroke-width="3" fill="none" stroke-linecap="round"/>';
  if(k==='cash') s+='<rect x="10" y="16" width="40" height="22" rx="3" fill="#BFE6D3" stroke="#14A874" stroke-width="2"/><circle cx="30" cy="27" r="6" fill="none" stroke="#14A874" stroke-width="2"/><path d="M6 44q10-8 22-2h14q4 0 4 4t-4 4H26" stroke="#B9773E" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M6 44v12h20" stroke="#B9773E" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M50 12l6-6M54 18l7-2" stroke="#E8604F" stroke-width="2.4" stroke-linecap="round"/>';
  if(k==='tiktok') s+='<rect x="18" y="6" width="28" height="52" rx="6" fill="#1A2B42"/><rect x="21" y="12" width="22" height="38" rx="2" fill="#2C2730"/><path d="M34 20v14a5 5 0 1 1-4-5" stroke="#35D0E0" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M34 20q2 6 7 6" stroke="#FF4FA3" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="50" cy="14" r="8" fill="#F4B63B"/><text x="50" y="18" text-anchor="middle" font-size="10" font-weight="800" fill="#5A3B00" font-family="sans-serif">¥</text>';
  if(k==='iphone') s+='<rect x="12" y="8" width="26" height="48" rx="6" fill="#45566C"/><rect x="15" y="14" width="20" height="34" rx="2" fill="#C9D3FB"/><path d="M36 30l14-8 10 10-14 14z" fill="#E8604F"/><circle cx="51" cy="28" r="2" fill="#fff"/><text x="47" y="41" text-anchor="middle" font-size="9" font-weight="800" fill="#fff" font-family="sans-serif" transform="rotate(-30 47 38)">-50%</text>';
  if(k==='bank') s+='<path d="M6 24L32 8l26 16z" fill="#1F67AE"/><rect x="10" y="24" width="44" height="4" fill="#174A80"/><g fill="#CDE0F0"><rect x="13" y="30" width="6" height="18"/><rect x="25" y="30" width="6" height="18"/><rect x="37" y="30" width="6" height="18"/><rect x="47" y="30" width="5" height="18"/></g><rect x="8" y="48" width="48" height="6" fill="#174A80"/><circle cx="50" cy="14" r="9" fill="#14A874"/><path d="M45.5 14l3 3 6-6" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  if(k==='quake') s+='<path d="M10 30L30 14l20 16v24H10z" fill="#F4E3C3" stroke="#8E5A2B" stroke-width="2"/><path d="M28 30l4 6-5 5 4 6" stroke="#E8604F" stroke-width="2.4" fill="none"/><path d="M4 58q6-5 12 0t12 0 12 0 12 0 12 0" stroke="#1F67AE" stroke-width="2.4" fill="none"/><circle cx="52" cy="12" r="8" fill="#FFE08A" stroke="#C98A12"/><text x="52" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#7A5300" font-family="sans-serif">?</text>';
  if(k==='idcard') s+='<rect x="6" y="14" width="52" height="36" rx="4" fill="#EAF4FF" stroke="#9FB2E6" stroke-width="2"/><rect x="11" y="20" width="14" height="18" rx="2" fill="#C9D3FB"/><circle cx="18" cy="26" r="3.5" fill="#8C93B0"/><path d="M12 37q6-6 12 0" fill="#8C93B0"/><path d="M30 22h22M30 28h18M30 34h20M12 44h40" stroke="#9FB2E6" stroke-width="2"/>';
  if(k==='credit') s+='<rect x="6" y="16" width="52" height="32" rx="4" fill="#1F67AE"/><rect x="6" y="22" width="52" height="6" fill="#174A80"/><rect x="12" y="34" width="12" height="8" rx="1.5" fill="#F4B63B"/><path d="M30 38h22" stroke="#CDE0F0" stroke-width="2"/>';
  if(k==='broom') s+='<path d="M40 6L24 34" stroke="#8E5A2B" stroke-width="4" stroke-linecap="round"/><path d="M18 30l14 8-8 18q-10-2-16-10z" fill="#F4B63B" stroke="#C98A12" stroke-width="1.5"/><path d="M14 44l6 4M18 40l8 6" stroke="#C98A12" stroke-width="1.4"/><g fill="#8FC3F0"><circle cx="46" cy="44" r="3"/><circle cx="52" cy="36" r="2"/></g>';
  if(k==='coin') s+='<circle cx="26" cy="38" r="16" fill="#F4B63B" stroke="#C98A12" stroke-width="2"/><text x="26" y="44" text-anchor="middle" font-size="16" font-weight="800" fill="#7A5300" font-family="sans-serif">¥</text><circle cx="44" cy="22" r="12" fill="#FFE08A" stroke="#C98A12" stroke-width="2"/><path d="M38 22h12M44 16v12" stroke="#7A5300" stroke-width="2"/>';
  if(k==='clock') s='<svg viewBox="0 0 160 110" aria-hidden="true"><rect x="40" y="8" width="62" height="94" rx="8" fill="#CDE0F0" stroke="#45566C" stroke-width="2.5"/><circle cx="71" cy="36" r="20" fill="#fff" stroke="#45566C" stroke-width="2.5"/><path d="M71 36V22M71 36l11 6" stroke="#1A2B42" stroke-width="3" stroke-linecap="round"/><rect x="54" y="66" width="34" height="8" rx="2" fill="#1A2B42"/><rect x="62" y="48" width="18" height="24" rx="2" fill="#FFF7E3" stroke="#C98A12" transform="rotate(-8 71 60)"/><path d="M66 54h10M66 58h8" stroke="#C98A12" stroke-width="1.5" transform="rotate(-8 71 60)"/>'+
    '<rect x="112" y="20" width="36" height="74" rx="4" fill="#F7F3EA" stroke="#9AA6B8" stroke-width="2"/><g fill="#fff" stroke="#C9C1B0"><rect x="116" y="26" width="12" height="16"/><rect x="132" y="26" width="12" height="16"/><rect x="116" y="46" width="12" height="16"/><rect x="132" y="46" width="12" height="16"/><rect x="116" y="66" width="12" height="16"/></g>'+
    '<g transform="translate(16 40)"><circle r="14" fill="#FFE08A" stroke="#C98A12" stroke-width="2"/><text y="5" text-anchor="middle" font-size="12" font-weight="800" fill="#7A5300" font-family="sans-serif">5′</text></g>';
  return s+'</svg>';
}
function suitcaseSVG(items){
  var slots=[[44,52],[86,52],[128,52],[65,82],[107,82]];
  var h='<svg viewBox="0 0 180 120" class="suit" aria-hidden="true"><rect x="70" y="6" width="40" height="16" rx="6" fill="none" stroke="#8E5A2B" stroke-width="5"/><rect x="18" y="20" width="144" height="94" rx="12" fill="#C98A5A" stroke="#8E5A2B" stroke-width="3"/><path d="M18 46h144" stroke="#8E5A2B" stroke-width="2.5"/><rect x="84" y="40" width="12" height="12" rx="2" fill="#F4B63B" stroke="#8E5A2B"/>';
  items.forEach(function(it,i){ var p=slots[i]; if(!p) return; h+='<g transform="translate('+(p[0]-15)+' '+(p[1]-15)+')" class="'+(it.on?'sin':'soff')+'"><rect width="30" height="30" rx="7" fill="'+(it.on?'#FFFBF0':'#B07A4A')+'" stroke="'+(it.on?'#fff':'#8E5A2B')+'" stroke-width="2"/>'+(it.on?'<g transform="translate(3 3) scale(.375)">'+illus(it.k).replace(/^<svg[^>]*>|<\/svg>$/g,'')+'</g>':'<text x="15" y="20" text-anchor="middle" font-size="14" font-weight="800" fill="#8E5A2B" font-family="sans-serif">?</text>')+'</g>'; });
  return h+'</svg>';
}
function streetSVG(){
  var st=function(x,y){ return '<g transform="translate('+x+' '+y+')"><rect x="-30" y="22" width="76" height="6" fill="#9AA6B8"/><path d="M-30 30h76" stroke="#6B6B78" stroke-width="2" stroke-dasharray="4 3"/><rect x="-26" y="4" width="28" height="18" fill="#FFF7E3" stroke="#B98A5A"/><path d="M-30 5l16-10 16 10z" fill="#8E3A2B"/><rect x="-21" y="9" width="18" height="7" rx="1" fill="#1F67AE"/><text x="-12" y="15" text-anchor="middle" font-size="6" font-weight="800" fill="#fff" font-family="sans-serif">駅</text>'+
      '<rect x="6" y="8" width="38" height="14" rx="5" fill="#14A874"/><rect x="6" y="15" width="38" height="3" fill="#fff"/><g fill="#DCF5EB"><rect x="10" y="10" width="7" height="4" rx="1"/><rect x="20" y="10" width="7" height="4" rx="1"/><rect x="30" y="10" width="7" height="4" rx="1"/></g></g>'; };
  var sp=function(x,y){ return '<g transform="translate('+x+' '+y+')"><rect x="-26" y="10" width="52" height="24" fill="#fff" stroke="#C9C1B0"/><rect x="-28" y="-2" width="56" height="10" rx="2" fill="#F07A3E"/><text x="0" y="6" text-anchor="middle" font-size="7" font-weight="800" fill="#fff" font-family="M PLUS Rounded 1c,sans-serif">スーパー</text>'+
      '<g>'+[0,1,2,3,4,5].map(function(i){ return '<rect x="'+(-26+i*8.7)+'" y="8" width="8.7" height="5" fill="'+(i%2?'#fff':'#E8604F')+'"/>'; }).join('')+'</g><rect x="-7" y="20" width="14" height="14" fill="#BFE0F5"/>'+
      '<g transform="translate(32 26)" stroke="#45566C" stroke-width="1.6" fill="none"><path d="M-6-6h3l3 8h8l2-6h-12"/><circle cx="1" cy="5" r="1.6"/><circle cx="7" cy="5" r="1.6"/></g></g>'; };
  var fd=function(x,y){ var h='<g transform="translate('+x+' '+y+')">'; for(var i=0;i<4;i++){ h+='<rect x="-34" y="'+(6+i*8)+'" width="68" height="5" rx="2.5" fill="#B98A5A"/>'; for(var j=0;j<5;j++){ h+='<path d="M'+(-28+j*14)+' '+(6+i*8)+'q-4-6 0-8q4 2 0 8z" fill="#5E9A4A"/>'; } } return h+'<ellipse cx="22" cy="36" rx="7" ry="4" fill="#9B4F8E" transform="rotate(-20 22 36)"/></g>'; };
  var pk=function(x,y){ return '<g transform="translate('+x+' '+y+')"><path d="M-22 34v-14" stroke="#7A5A48" stroke-width="3"/><circle cx="-22" cy="12" r="12" fill="#8CC06F"/><circle cx="-14" cy="18" r="8" fill="#9ACB7E"/>'+
      '<path d="M2 34L10 8L18 34M28 34L20 8" stroke="#8E5A2B" stroke-width="2.4" fill="none"/><path d="M10 8h10" stroke="#8E5A2B" stroke-width="2.4"/><path d="M13 9v14M17 9v14" stroke="#9AA6B8" stroke-width="1"/><rect x="11" y="23" width="8" height="2.5" fill="#E8604F"/>'+
      '<rect x="-6" y="28" width="14" height="3" fill="#B98A5A"/><path d="M-5 31v4M7 31v4" stroke="#8E5A2B" stroke-width="1.5"/></g>'; };
  var bc=function(x,y){ return '<g transform="translate('+x+' '+y+')"><ellipse cx="0" cy="24" rx="40" ry="12" fill="#F2E2B8"/><path d="M-20 22q4-8 8 0zM-22 22h12" fill="#F4B6A8" stroke="#E08A78" stroke-width="1"/><path d="M6 26q4-7 8 0z" fill="#FFE0B8" stroke="#E0A878" stroke-width="1"/><path d="M18 14h10l-2 12h-6z" fill="#E8604F"/><path d="M19 14q4-6 8 0" stroke="#45566C" stroke-width="1.2" fill="none"/></g>'; };
  var bw=function(x,y){ var h='<g transform="translate('+x+' '+y+')"><path d="M-40 30L30 12" stroke="#9AA6B8" stroke-width="8" stroke-linecap="round"/>'; [-30,-16,-2,12].forEach(function(t,i){ h+='<g transform="translate('+t+' '+(27-i*4)+')" fill="#C9CED8" stroke="#8C93B0" stroke-width="1"><path d="M0 0l-6 5M0 0l6 5M0 0v-7"/><circle r="2.4"/></g>'; });
      return h+'<rect x="30" y="-14" width="10" height="28" fill="#fff" stroke="#8C93B0"/><rect x="30" y="-6" width="10" height="5" fill="#E8604F"/><rect x="30" y="4" width="10" height="5" fill="#E8604F"/><path d="M28-14h14l-7-8z" fill="#E8604F"/><circle cx="35" cy="-17" r="2" fill="#FFE08A"/></g>'; };
  return '<svg viewBox="0 0 360 230" class="smap__bg" preserveAspectRatio="none" aria-hidden="true">'+
    '<rect width="360" height="230" fill="#EAF3E1"/>'+
    '<path d="M196 160Q250 140 300 156T360 146V230H170Q182 186 196 160Z" fill="#BFE0F0"/><path d="M196 160Q250 140 300 156T360 146" stroke="#F2E2B8" stroke-width="8" fill="none"/>'+
    '<path d="M0 118C80 108 140 126 200 110S300 92 360 96" stroke="#D9DEEA" stroke-width="18" fill="none"/><path d="M0 118C80 108 140 126 200 110S300 92 360 96" stroke="#fff" stroke-width="2" stroke-dasharray="8 8" fill="none"/>'+
    '<path d="M138 0C130 60 150 90 140 230" stroke="#D9DEEA" stroke-width="14" fill="none"/>'+
    st(58,72)+sp(158,64)+fd(274,58)+pk(108,158)+bc(216,184)+bw(298,160)+
    '</svg>';
}

/* =========================================================
   PHẦN 1c · BẢN ĐỒ HÀNH TRÌNH · màu dịu, hai dải đất rộng: Việt Nam ở trên, Nhật Bản ở dưới
   ========================================================= */
var MAPW=360, MAPH=1130, MNAVY='#1F4FA8';
/* các trạm rải lệch nhau như đường đi thật, không xếp thành hai cột; đổi vị trí trạm thì vẽ lại MSEG và dời cây cho khỏi đè */
var MPOS={0:[92,134],1:[258,222],2:[126,482],3:[270,528],4:[184,648],5:[74,742],6:[226,784],7:[286,912],8:[142,1052]};
/* đường đi từ trạm n sang trạm n+1 */
var MSEG=['M104 172C116 206 166 184 210 204','M252 260C250 322 178 312 168 352S150 392 150 422','M180 476C196 500 202 486 222 508','M274 568C278 604 262 622 238 624','M170 688C168 718 148 724 128 714','M104 780C124 806 150 786 176 766','M224 824C222 852 206 866 236 884','M284 952C284 990 232 966 194 1004'];
function mapDefs(){
  return '<defs>'+
   '<filter id="stk" x="-25%" y="-25%" width="150%" height="150%"><feMorphology in="SourceAlpha" operator="dilate" radius="1.7" result="d"/><feFlood flood-color="#fff" flood-opacity=".95"/><feComposite in2="d" operator="in" result="w"/><feMerge><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'+
   '<radialGradient id="msea" cx=".5" cy=".5" r=".8"><stop offset="0" stop-color="#D2E8FA"/><stop offset="1" stop-color="#A3CDF0"/></radialGradient>'+
   '<linearGradient id="mland" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E9F0CC"/><stop offset="1" stop-color="#DCE8B6"/></linearGradient>'+
   '</defs>';
}
function land(d){ return '<path d="'+d+'" fill="none" stroke="#E4F2FC" stroke-width="13" stroke-linejoin="round" opacity=".75"/><path d="'+d+'" fill="url(#mland)" stroke="#F8FAEA" stroke-width="3" stroke-linejoin="round"/>'; }
function wave1(x,y){ return '<path class="wv" d="M'+x+' '+y+'q4-4 8 0t8 0" stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".85"/>'; }
/* cây trên bản đồ, gốc cây ở (0,0): sak anh đào · mat thông Nhật · tro cây tán tròn · tre bụi tre · cay cây xanh Việt Nam */
function treeDefs(){
  var fl=function(x,y,k){ var h=''; for(var i=0;i<5;i++) h+='<ellipse cy="-1.5" rx="1" ry="1.5" transform="rotate('+i*72+')"/>'; return '<g transform="translate('+x+' '+y+') scale('+(k||1)+')"><g fill="#FFF7F9">'+h+'</g><circle r=".7" fill="#D98BA2"/></g>'; };
  var leaf=function(x,y,r,c){ return '<path d="M0 0Q4-3 10-1 5 2 0 0Z" fill="'+(c||'#8DB66A')+'" transform="translate('+x+' '+y+') rotate('+r+')"/>'; };
  var cane=function(x,b,h,c){ var X=x+b, d='M'+x+' 0Q'+(x+b*.15)+' '+(-h*.6)+' '+X+' '+(-h), k=''; [.22,.42,.62].forEach(function(t){ var u=1-t, px=u*u*x+2*u*t*(x+b*.15)+t*t*X, py=2*u*t*(-h*.6)+t*t*(-h); k+='<path d="M'+(px-1.5).toFixed(1)+' '+py.toFixed(1)+'h3" stroke="#6E9A4E" stroke-width=".9"/>'; });
    return '<path d="'+d+'" stroke="'+c+'" stroke-width="2.4" fill="none" stroke-linecap="round"/>'+k; };
  return '<defs>'+
   '<g id="tSak"><ellipse cy="0" rx="13" ry="2.6" fill="#C5D596"/><path d="M-1.8 0Q-1-7-2.5-12-6-15-9-18M1.8 0Q1.6-7 2.5-12 6-16 9-19M0-9Q0-16 1-23" stroke="#A5806A" stroke-width="2.3" fill="none" stroke-linecap="round"/>'+
     '<g fill="#F0C3CF"><circle cx="-10" cy="-18" r="7"/><circle cx="10" cy="-19" r="7.5"/><circle cx="0" cy="-17" r="6"/></g><g fill="#F6D5DD"><circle cx="-6" cy="-24" r="7.5"/><circle cx="7" cy="-26" r="7.5"/><circle cx="0" cy="-30" r="6.5"/></g><g fill="#FBE6EB"><circle cx="-3" cy="-30" r="4"/><circle cx="-9" cy="-22" r="3.2"/><circle cx="8" cy="-28" r="3.2"/></g>'+
     fl(-10,-16)+fl(-2,-22,1.1)+fl(9,-19)+fl(4,-29,.9)+fl(-6,-27,.8)+'<g fill="#F0C3CF"><ellipse cx="-13" cy="-5" rx="1.5" ry=".9" transform="rotate(-25 -13 -5)"/><ellipse cx="12" cy="-3" rx="1.5" ry=".9" transform="rotate(20 12 -3)"/><ellipse cx="6" cy="-7" rx="1.3" ry=".8"/></g></g>'+
   '<g id="tMat"><ellipse cy="0" rx="12" ry="2.5" fill="#C5D596"/><path d="M0 0Q-4-7 0-13 4-18 1-26M-1-10Q-6-12-9-14M1-16Q6-18 9-20" stroke="#9A7B62" stroke-width="2.4" fill="none" stroke-linecap="round"/>'+
     '<g fill="#86AD7C"><path d="M-19-13Q-18-19-12-18-8-22-4-17 1-16-1-12-10-10-19-13Z"/><path d="M1-19Q2-25 8-24 13-27 16-22 20-20 18-17 9-15 1-19Z"/><path d="M-10-26Q-9-32-3-32 1-37 6-32 12-31 10-26 0-23-10-26Z"/></g>'+
     '<g fill="none" stroke="#A9C99B" stroke-width="1.3" stroke-linecap="round"><path d="M-14-16q4-2 8-1M5-22q4-2 8-1M-5-30q5-2 9-1"/></g></g>'+
   '<g id="tTro"><ellipse cy="0" rx="11" ry="2.4" fill="#C5D596"/><path d="M0 0Q.5-6 0-12M0-7Q4-9 5-13M0-5Q-4-8-5-11" stroke="#A98E6A" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M-12-14Q-14-22-7-24-5-31 2-30 9-30 9-24 15-21 12-14 7-9 0-11-8-9-12-14Z" fill="#B4CE8E"/><path d="M-9-17Q-9-22-4-23-2-28 3-27" stroke="#CFE2AE" stroke-width="2.6" fill="none" stroke-linecap="round"/><g stroke="#93B26D" stroke-width="1.1" fill="none" stroke-linecap="round"><path d="M-2-16q2 2 4 0M4-21q2 2 4 0M-7-14q2 1.5 3.5 0"/></g></g>'+
   '<g id="tTre"><ellipse cy="0" rx="17" ry="3" fill="#C5D596"/>'+cane(-6,-11,38,'#A3C47C')+cane(6,11,37,'#A3C47C')+cane(-3,-4,46,'#8DB66A')+cane(3,5,43,'#8DB66A')+
     leaf(-16,-36,200)+leaf(-16,-37,160,'#A9CC86')+leaf(-14,-30,190)+leaf(-13,-25,150,'#A9CC86')+leaf(-7,-44,205)+leaf(-7,-45,-20)+leaf(-6,-38,170,'#A9CC86')+leaf(-6,-34,15)+leaf(8,-42,-25)+leaf(8,-42,195,'#A9CC86')+leaf(7,-35,10,'#A9CC86')+leaf(6,-29,185)+leaf(16,-36,-15)+leaf(16,-36,25,'#A9CC86')+leaf(14,-29,0)+leaf(12,-23,30,'#A9CC86')+leaf(-10,-18,165)+leaf(-1,-28,-5)+
     '<path d="M-14 1q1-5 4-6 1 3 0 6zM9 1q1-6 4-7 2 4 1 7z" fill="#A9C67F"/></g>'+
   '<g id="tCay"><ellipse cy="0" rx="14" ry="2.8" fill="#C5D596"/><path d="M-3 0Q-1-5-2-12M3 0Q1-6 2-12M-2-9Q-7-12-9-15M2-10Q7-13 9-16" stroke="#9A7B5C" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M-17-17Q-19-25-11-26-9-34 0-33 9-35 12-27 20-25 17-17 12-12 6-15 0-11-6-15-13-12-17-17Z" fill="#94BC74"/><path d="M-12-21Q-11-26-6-26-3-31 3-30M6-22q4-3 7 0" stroke="#B9D69A" stroke-width="2.8" fill="none" stroke-linecap="round"/><g stroke="#76A058" stroke-width="1.2" fill="none" stroke-linecap="round"><path d="M-8-18q2.5 2 5 0M1-22q2.5 2 5 0M4-17q2 1.5 4 0"/></g></g>'+
   '</defs>';
}
function tr(k,x,y,z){ return '<use href="#t'+k+'" transform="translate('+x+' '+y+') scale('+(z||1)+')"/>'; }
/* cá bơi qua lại (.fsh trong tk/plus.css): k cỡ, cls nhịp bơi; hình gốc quay đầu sang trái */
function fish(x,y,k,cls){ return '<g transform="translate('+x+' '+y+')"><g class="fsh '+cls+'"><g transform="scale('+k+')"><g class="fsh__t"><path d="M10-1L23-6 21 1 24 7 10 2z" fill="#4F7FB8"/></g><path d="M-18 0Q-4-10 14-.5L14 2Q-4 9-18 0z" fill="#4F7FB8"/><path d="M-4 3l3 4 4-4z" fill="#3A6699"/><circle cx="-11" cy="-1" r="1.2" fill="#fff"/></g></g></g>'; }
/* thuyền buồm, chạy chậm trên biển (.sail trong tk/plus.css) */
function sail(){ return '<g class="sail"><g><path d="M-1-6V-40" stroke="#7A4A24" stroke-width="1.8" stroke-linecap="round"/><path d="M1-39Q19-26 20-9 10-6 1-8 5-22 1-39Z" fill="#FFFDF6" stroke="#8C7350" stroke-width="1.1" stroke-linejoin="round"/><path d="M-3-35Q-5-20-3-8-10-7-16-9-13-23-3-35Z" fill="#E0694E" stroke="#A03E29" stroke-width="1.1" stroke-linejoin="round"/><path d="M4-20q8 0 14 2" stroke="#D9C9A2" stroke-width="1.2" fill="none"/><path d="M-20-5Q0-2 23-5 20 4 12 6-2 7-13 5-18 2-20-5Z" fill="#9A6233" stroke="#63401F" stroke-width="1.1" stroke-linejoin="round"/><path d="M-17-1Q2 2 20-1" stroke="#D9A368" stroke-width="1.3" fill="none"/></g><path d="M-27 8q6-3 12 0t12 0 12 0 12 0" stroke="#fff" stroke-width="1.7" fill="none" stroke-linecap="round"/></g>'; }
/* hạc đầu đỏ, bay chậm từ phải sang trái */
function crane(x,y,k,cls){ return '<g class="crane '+(cls||'')+'"><g transform="translate('+x+' '+y+') scale('+(-k)+' '+k+')"><g class="cwing"><path d="M-3-1Q-5-13-15-19q7-1 13 4 5 5 8 13z" fill="#fff" stroke="#1A2A5E" stroke-width=".8" stroke-linejoin="round"/><path d="M-15-19q7-1 13 4l-4 1.5q-5-2.5-9-5.5z" fill="#1A2A5E"/></g><path d="M-9 1q-9 2-15 5.5M-9 2q-8 3-13 6.5" stroke="#1A2A5E" stroke-width="1.1" fill="none" stroke-linecap="round"/><path d="M-11 1.5Q-5-4 4-3q7 0 13-4 2 1 .5 2.5Q10 1 3 2.5-5 4-11 1.5z" fill="#fff" stroke="#1A2A5E" stroke-width=".8" stroke-linejoin="round"/><path d="M8-3q5-1 9.5-4 1.5 1 .3 2.2Q14-1.5 9.5-.6z" fill="#1A2A5E"/><circle cx="18" cy="-6.3" r="2.5" fill="#fff" stroke="#1A2A5E" stroke-width=".7"/><path d="M15.9-7.6q2-2.6 4.3-.3z" fill="#D8321F"/><path d="M20.3-6.6l6-.6-5.8 2z" fill="#D99A0B"/><circle cx="18.7" cy="-6.2" r=".6" fill="#0F1B3D"/><g class="cwing"><path d="M-6 0Q-2-13-6-22q8 4 10 11 2 6 1 11z" fill="#fff" stroke="#1A2A5E" stroke-width=".8" stroke-linejoin="round"/><path d="M-6-22q8 4 10 11l-4-.5q-3-5-6-10.5z" fill="#1A2A5E"/></g></g></g>'; }
function sakura(x,y,s){ s=s||1; return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 22q2-14-6-24M0 10q6-8 14-10" stroke="#7A5A48" stroke-width="2.4" fill="none" stroke-linecap="round"/>'+
  '<circle cx="-8" cy="-6" r="9" fill="#F6BFD0"/><circle cx="4" cy="-10" r="10" fill="#F9CCDA"/><circle cx="15" cy="-3" r="8" fill="#F6BFD0"/><circle cx="-1" cy="2" r="7" fill="#FBD8E3"/>'+
  '<g fill="#E58AA8"><circle cx="-6" cy="-8" r="1.4"/><circle cx="6" cy="-12" r="1.4"/><circle cx="14" cy="-4" r="1.4"/><circle cx="0" cy="0" r="1.2"/></g></g>'; }
/* hình một trạm, gốc tọa độ ở giữa hình; các nhóm m-… chỉ cử động ở màn vào trạm và trang trạm (tk/scene.js) */
function lmk(n){ return '<g class="lm lm'+n+'" filter="url(#stk)" transform="translate('+MPOS[n][0]+' '+(MPOS[n][1]-28)+') scale(.8)">'+lmArt(n)+'</g>'+(n===8?goalPetals():''); }
/* điểm nhấn ở đích: vầng sáng phía sau, cánh hoa rơi (.gl, .gp trong tk/plus.css) */
function goalPetals(){ var p=MPOS[8]; return '<g transform="translate('+p[0]+' '+(p[1]-92)+')">'+[[-46,0],[-14,2.2],[20,1.1],[48,3.3]].map(function(q){ return '<g transform="translate('+q[0]+' 0)"><path class="gp" style="animation-delay:-'+q[1]+'s" d="M0 0q4-3 5 1-1 4-5 3-2-2 0-4z" fill="#F09DB6"/></g>'; }).join('')+'</g>'; }
function lmArt(n){
  var g='';
  if(n===0){ /* Tràng An, Ninh Bình */
    g+='<path d="M-64 28Q-62-24-46-40Q-34-52-28-24Q-24-6-16 28Z" fill="#5C8A66"/><path d="M-22 28Q-18-46-2-72Q16-50 20 28Z" fill="#3F6B4C"/><path d="M14 28Q20-20 36-38Q52-26 58 28Z" fill="#6E9A72"/>'+
      '<path d="M-44-34q6 10 2 30M-4-62q8 20 4 52M34-30q6 12 2 30" stroke="#2E5238" stroke-width="2" fill="none" opacity=".55"/>'+
      '<path d="M-68 22Q0 10 68 22V34H-68Z" fill="#8EC1CF"/><path d="M-50 27q8-3 16 0M10 26q8-3 16 0" stroke="#fff" stroke-width="1.4" fill="none"/>'+
      '<g class="m-boat"><path d="M-8 22h22l-4 5h-14z" fill="#8E5A2B"/><path d="M2 22v-10" stroke="#8E5A2B" stroke-width="1.5"/><path d="M2 12l8 9h-8z" fill="#F4E3C3"/></g>'+
      '<g transform="translate(-40 6)"><rect x="-12" y="-4" width="24" height="18" fill="#C9B79A"/><path d="M-4 14v-9q4-5 8 0v9z" fill="#4A3A2A"/><path d="M-17-4h34l-5-7h-24z" fill="#8E3A2B"/><path d="M-12-11h24l-4-6h-16z" fill="#A9453A"/></g>'+
      '';
  }
  if(n===1){ /* Trường học, máy bay cất cánh */
    g+='<path d="M-58 22Q-50 8-24 10T26 8Q54 8 58 22 44 34 0 34T-58 22Z" fill="#A6C26B"/>'+
      '<path d="M-44 26Q-46 4-43-10-6-16 32-10 35 8 33 26-6 31-44 26Z" fill="#F2DFB6" stroke="#8C7350" stroke-width="1.6"/><path d="M-52-8Q-44-14-39-26-6-34 28-26 33-14 41-8 38-4 32-5-6-14-43-5-49-3-52-8Z" fill="#2B5596"/><path d="M-22-10Q-10-16-6-28 0-16 11-10 12 8 10 27-6 30-20 27-23 8-22-10Z" fill="#F8E9C8" stroke="#8C7350" stroke-width="1.5"/><path d="M-27-9Q-12-18-6-32 2-18 16-9 12-7 9-9-2-15-6-20-11-14-20-8-24-6-27-9Z" fill="#3F70B8"/><circle cx="-6" cy="-6" r="4.6" fill="#fff" stroke="#46629C" stroke-width="1.4"/><g class="m-clk"><path d="M-6-9v3l2 1" stroke="#3B4C7E" stroke-width="1.2" fill="none" stroke-linecap="round"/></g><path d="M-13 27q-1-14 1-18 6-6 12 0 2 5 1 18-7 1.5-14 0z" fill="#8E5A2B" stroke="#63401F" stroke-width="1.3"/><path d="M-6 6v21" stroke="#63401F" stroke-width="1.2"/><g fill="#79B2DF" stroke="#46629C" stroke-width="1.2"><path d="M-38 -1q5-2 10 0 1 5 0 10-5 1-10 0-1-5 0-10z"/><path d="M-38 13q5-2 10 0 1 5 0 10-5 1-10 0-1-5 0-10z"/><path d="M18 -1q5-2 10 0 1 5 0 10-5 1-10 0-1-5 0-10z"/><path d="M18 13q5-2 10 0 1 5 0 10-5 1-10 0-1-5 0-10z"/></g><path d="M-60 29q-2-9 7-9 3-7 10-3 7 0 6 8 1 5-5 5-10 2-18-1z" fill="#6B9A4C"/><path d="M34 30q-2-9 7-9 3-7 10-3 7 0 6 8 1 5-5 5-10 2-18-1z" fill="#6B9A4C"/>'+
      '<g class="m-plane"><path d="M-26-46Q0-46 16-58" stroke="#BCD6EE" stroke-width="2.6" fill="none" stroke-linecap="round"/><path d="M-12-39Q4-42 18-52" stroke="#BCD6EE" stroke-width="2" fill="none" stroke-linecap="round"/><g transform="translate(38 -64) rotate(-24)"><path d="M-30 0q0-6 8-6h32q14 0 20 6-6 6-20 6h-32q-8 0-8-6z" fill="#fff" stroke="#3E5488" stroke-width="1.6"/><path d="M-28-4q-6-6-7-14 6-1 9 2l9 12zM-4 3q-3 11-12 18 6 2 11-1L11 3z" fill="#B63C29"/><path d="M0-5q-4-5-8-10 5-2 9 1l8 9z" fill="#D5705E"/><g fill="#559AD3"><circle cx="-10" cy="-1" r="1.7"/><circle cx="-3" cy="-1" r="1.7"/><circle cx="4" cy="-1" r="1.7"/><path d="M15-4q6 0 9 3l-10 1z"/></g></g></g>';
  }
  if(n===2){ /* Sân bay và thẻ cư trú */
    g+='<path d="M-58 22Q-50 8-24 10T26 8Q54 8 58 22 44 34 0 34T-58 22Z" fill="#A6C26B"/>'+
      '<path d="M-44-14q-4-8-1-15 6-6 16-3 4 8-1 17z" fill="#C6DBF0" stroke="#46629C" stroke-width="1.6"/><path d="M-44-22q7 4 15 1l-1 6q-7 3-13 0z" fill="#559AD3"/><path d="M-41-14q5 16 1 34h12q-4-16 0-34-7 3-13 0z" fill="#F6F1E4" stroke="#8C7350" stroke-width="1.4"/>'+
      '<path d="M-30 24Q-31 4-24-8 10-26 46-6 52 8 50 24 10 30-30 24Z" fill="#9FC7E8" stroke="#46629C" stroke-width="1.6"/><path d="M-13-10q-4 16-2 36M6-14q-2 18 0 41M26-13q4 18 3 39" stroke="#fff" stroke-width="2.4" fill="none"/><path d="M-36-4Q6-36 56-3 50 0 46-3 8-22-27-2-33 0-36-4Z" fill="#2B5596"/>'+
      '<g class="m-card"><g transform="translate(18 10) rotate(-9)"><path d="M-25-16q25-3 50 0 5 1 5 6 1 10 0 20 0 5-5 6-25 3-50 0-5-1-5-6-1-10 0-20 0-5 5-6z" fill="#fff" stroke="#1F664C" stroke-width="2.4"/><path d="M-25-16q25-3 50 0 5 1 5 6-30-3-60 0 0-5 5-6z" fill="#46A07F"/><circle cx="-15" cy="-1" r="5.4" fill="#E8B48A"/><path d="M-21-2q0-7 6-7t6 7q-6-4-12 0z" fill="#3B4C7E"/><path d="M-25 13q1-8 10-8t10 8q-10 1.5-20 0z" fill="#2F62BC"/><path d="M2 0q10-1 20 0M2 6q8-1 15 0M2 12q10-1 19 0" stroke="#5F9581" stroke-width="2.4" fill="none" stroke-linecap="round"/></g></g>';
  }
  if(n===3){ /* Nhà mái tranh Shirakawa-go, mái cong mềm */
    g+='<path d="M-58 22Q-50 8-24 10T26 8Q54 8 58 22 44 34 0 34T-58 22Z" fill="#A6C26B"/>'+
      '<path d="M-49 17Q-27-14-8-50 0-60 8-50 27-14 49 17 53 25 45 26 38 24 33 17 0 6-33 17-38 24-45 26-53 25-49 17Z" fill="#9A743C" stroke="#65492A" stroke-width="1.8" stroke-linejoin="round"/>'+
      '<path d="M-33 18Q-17-10-4-33 0-39 4-33 17-10 33 18 35 24 33 30 0 35-33 30-35 24-33 18Z" fill="#F5E2B8" stroke="#84653A" stroke-width="1.5" stroke-linejoin="round"/>'+
      '<path d="M-10-55Q0-62 10-55 13-51 8-48 0-52-8-48-13-51-10-55Z" fill="#6E5026" stroke="#4F3818" stroke-width="1.2"/>'+
      '<g stroke="#6B4E25" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".75"><path d="M-14-36Q-24-16-40 8M-20-22Q-30-6-44 14M14-36Q24-16 40 8M20-22Q30-6 44 14"/></g>'+
      '<g stroke="#9C7541" stroke-width="1.8" fill="none" stroke-linecap="round"><path d="M-31 15Q0 9 31 15M-17-9Q0-13 17-9"/></g>'+
      '<g class="m-win" fill="#F9C440" stroke="#84653A" stroke-width="1.2"><path d="M-6-25q6-5 12 0 1 5 0 10-6 1.5-12 0-1-5 0-10z"/><path d="M-14-5q5-2 10 0 1 5 0 11-5 1-10 0-1-6 0-11z"/><path d="M4-5q5-2 10 0 1 5 0 11-5 1-10 0-1-6 0-11z"/></g>'+
      '<path d="M-9 32q-1-10 1-14 8-4 16 0 2 4 1 14-9 1-18 0z" fill="#9A6233" stroke="#63401F" stroke-width="1.3"/><path d="M0 16.5V32" stroke="#63401F" stroke-width="1.2"/><g fill="#E3C68F" stroke="#84653A" stroke-width="1.1"><path d="M-28 19q5-1.5 11 0 .6 4 0 8-6 1-11 0-.6-4 0-8z"/><path d="M17 19q5-1.5 11 0 .6 4 0 8-6 1-11 0-.6-4 0-8z"/></g>'+
      '<path d="M-60 31q-2-9 7-9 3-7 10-3 7 0 6 8 1 5-5 5-10 2-18-1z" fill="#6B9A4C"/><path d="M40 31q-2-8 6-8 3-6 9-3 6 0 5 7 1 5-5 5-8 1-15-1z" fill="#6B9A4C"/>';
  }
  if(n===4){ /* Nhà máy và mũ bảo hộ */
    g+='<path d="M-58 22Q-50 8-24 10T26 8Q54 8 58 22 44 34 0 34T-58 22Z" fill="#A6C26B"/>'+
      '<g class="smoke"><circle cx="31" cy="-50" r="6" fill="#D0DAE7"/><circle cx="38" cy="-59" r="5" fill="#D0DAE7"/></g><path d="M25 0Q28-22 26-42q5-2 10 0-1 20 3 42z" fill="#BC6A53" stroke="#8A4636" stroke-width="1.4"/><path d="M26.5-34q5 2 9.5 0v6q-5 2-9.3 0z" fill="#F6E3DB"/><path d="M-46 26Q-49 6-46-8-35-24-24-28-21-18-21-10-10-24 1-28 4-18 4-10 15-24 26-28 30-18 30-8 46-8 49-2 51 12 49 26 0 32-46 26Z" fill="#B4C7E1" stroke="#46629C" stroke-width="1.7" stroke-linejoin="round"/><path d="M-46-8Q-35-24-24-28-22-20-21-10-34-10-46-8ZM-21-10Q-10-24 1-28 3-20 4-10-9-12-21-10ZM4-10Q15-24 26-28 29-20 30-8 17-12 4-10Z" fill="#4A6FAE"/><g fill="#79B2DF" stroke="#46629C" stroke-width="1.2"><path d="M-14 -1q5-2 10 0 1 5 0 10-5 1-10 0-1-5 0-10z"/><path d="M2 -1q5-2 10 0 1 5 0 10-5 1-10 0-1-5 0-10z"/><path d="M34 3q5-2 10 0 1 5 0 10-5 1-10 0-1-5 0-10z"/></g><path d="M10 27q-1-11 0-16 10-4 20 0 1 6 0 16-10 1.5-20 0z" fill="#54709F"/><path d="M11 15q9-2 18 0M11 21q9-2 18 0" stroke="#A9BCDB" stroke-width="1.5" fill="none"/>'+
      '<g class="m-hat"><path d="M-46 22Q-46 0-29-1-12 0-12 22-29 25-46 22Z" fill="#F2B532" stroke="#A06E10" stroke-width="1.8"/><path d="M-52 24q2-5 8-4 15 2 30 0 6-1 8 4-4 5-23 5t-23-5z" fill="#E39F1E" stroke="#A06E10" stroke-width="1.6"/><path d="M-32 0q3-3 6 0l1 14q-4 1-8 0z" fill="#FFDC7A"/></g><path d="M40 30q-2-9 7-9 3-7 10-3 7 0 6 8 1 5-5 5-10 2-18-1z" fill="#6B9A4C"/>';
  }
  if(n===5){ /* Phố và tháp truyền hình */
    g+='<path d="M-58 22Q-50 8-24 10T26 8Q54 8 58 22 44 34 0 34T-58 22Z" fill="#A6C26B"/>'+
      '<path d="M-50 26Q-52 8-49-10-38-15-27-10-25 8-27 26-38 29-50 26Z" fill="#DF9FAE" stroke="#94596A" stroke-width="1.5"/><path d="M-28 27Q-30-2-27-24-15-30-3-24 0-2-2 27-15 30-28 27Z" fill="#F0DBAA" stroke="#97784A" stroke-width="1.5"/><path d="M-51-9Q-38-19-25-9-27-6-30-8-38-12-46-8-49-6-51-9Z" fill="#A2465B"/><path d="M-30-23Q-15-35 0-23-2-19-6-22-15-26-24-22-28-19-30-23Z" fill="#4A6FAE"/><g fill="#79B2DF"><path d="M-46 -2q4-1.5 8 0 .8 4 0 8-4 1-8 0-.8-4 0-8z"/><path d="M-46 12q4-1.5 8 0 .8 4 0 8-4 1-8 0-.8-4 0-8z"/><path d="M-24 -16q4-1.5 8 0 .8 4 0 8-4 1-8 0-.8-4 0-8z"/><path d="M-24 -2q4-1.5 8 0 .8 4 0 8-4 1-8 0-.8-4 0-8z"/><path d="M-13 -16q4-1.5 8 0 .8 4 0 8-4 1-8 0-.8-4 0-8z"/><path d="M-13 -2q4-1.5 8 0 .8 4 0 8-4 1-8 0-.8-4 0-8z"/></g><path d="M-20 28q-1-10 1-13 4-3 8 0 2 4 1 13z" fill="#8E5A2B"/>'+
      '<path d="M2 27Q14-6 18-48 19-60 20-72 21-60 22-48 26-6 40 27 34 29 31 26 26 12 21 12T11 26Q8 29 2 27Z" fill="#CC4830" stroke="#8A2C1B" stroke-width="1.3" stroke-linejoin="round"/><path d="M10 6q11 5 22 0l2 6q-13 6-26 0zM15.5-24q5 3 9.5 0l1.2 7q-6 3-12 0z" fill="#FBF1EC"/><path d="M8-4q13 6 26 0-1-5-3-7-10 4-20 0-2 2-3 7z" fill="#F6E3DB" stroke="#8A2C1B" stroke-width="1"/><path d="M38 30q-2-9 7-9 3-7 10-3 7 0 6 8 1 5-5 5-10 2-18-1z" fill="#6B9A4C"/><g class="m-bike"><g transform="translate(-4 25)" fill="none" stroke="#2B5596" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="-8" cy="3" r="4.5"/><circle cx="6" cy="3" r="4.5"/><path d="M-8 3l4-7h7l3 7M-4-4l3 7 4-7M3-4l-1-3h3"/></g></g>';
  }
  if(n===6){ /* Đồn Kōban nhỏ và tấm khiên */
    g+='<path d="M-58 22Q-50 8-24 10T26 8Q54 8 58 22 44 34 0 34T-58 22Z" fill="#A6C26B"/>'+
      '<path d="M-42 24Q-44 4-41-10-14-16 14-10 17 6 15 24-14 29-42 24Z" fill="#F2DFB6" stroke="#8C7350" stroke-width="1.6"/>'+
      '<path d="M-54-8Q-40-16-34-32-14-42 8-32 14-16 27-8 24-3 18-4-14-13-46-4-52-3-54-8Z" fill="#2B5596"/><path d="M-34-32Q-14-42 8-32 10-27 12-23-14-32-38-23-35-27-34-32Z" fill="#3F70B8"/>'+
      '<circle cx="-13" cy="-22" r="6.5" fill="#FFD257" stroke="#fff" stroke-width="1.5"/><path d="M-13-26l1.3 2.7 3 .4-2.2 2 .5 3-2.6-1.5-2.6 1.5.5-3-2.2-2 3-.4z" fill="#D99A2B"/>'+
      '<path d="M-22 26q-1-16 1-20 8-7 16 0 2 6 1 20-9 2-18 0z" fill="#559AD3" stroke="#46629C" stroke-width="1.5"/><path d="M-13 3v23" stroke="#fff" stroke-width="1.6"/><path d="M-37 14q-1-7 1-11 5-3 9 0 1 5 0 11-5 1.5-10 0z" fill="#79B2DF" stroke="#46629C" stroke-width="1.3"/><path d="M4-2q4-4 8 0 1 5-1 8-3 2-6 0-2-4-1-8z" fill="#C8402F" class="glow"/>'+
      '<g class="m-shd"><path d="M37-16q9 7 20 7 2 27-20 38-22-11-20-38 11 0 20-7z" fill="#D96F33" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M37-10q-7 5-14 6 0 18 14 27z" fill="#EC965C"/><path d="M28 6q5 3 7 7 5-10 12-14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'+
      '<path d="M-58 28q-2-9 7-9 3-7 10-3 7 0 6 8 1 5-5 5-10 2-18-1z" fill="#6B9A4C"/>';
  }
  if(n===7){ /* Ngân hàng và đồng yên tiết kiệm */
    var col=function(x){ return '<path d="M'+(x-4)+'-3q4-2 8 0-1.5 13 0 27-4 1.5-8 0 1.5-14 0-27z" fill="#FCF1D6" stroke="#8C7350" stroke-width="1.2"/><path d="M'+(x-5.5)+'-4q5.5-2.5 11 0v3q-5.5-1.5-11 0z" fill="#D4B87C"/>'; };
    g+='<path d="M-60 22Q-50 8-24 10T26 8Q56 8 60 22 46 36 0 36T-60 22Z" fill="#A6C26B"/>'+
      '<path d="M-38 26Q-40 6-37-8 0-14 37-8 40 6 38 26 0 31-38 26Z" fill="#EBD4A2" stroke="#8C7350" stroke-width="1.6"/>'+
      '<path d="M-9 26q-1-15 1-20 8-7 16 0 2 5 1 20-9 1.5-18 0z" fill="#559AD3" stroke="#46629C" stroke-width="1.4"/><path d="M0 3v24" stroke="#fff" stroke-width="1.5"/>'+
      col(-30)+col(-17)+col(17)+col(30)+
      '<path d="M-50-9Q-44-14-30-21-12-29 0-34 12-29 30-21 44-14 50-9 52-3 46-2 0-9-46-2-52-3-50-9Z" fill="#2B5596"/><path d="M-32-12Q-14-22 0-28 14-22 32-12 0-18-32-12Z" fill="#3F70B8"/>'+
      '<path d="M-10-21q10-3 20 0 1.5 4 0 8-10-2-20 0-1.5-4 0-8z" fill="#F8E9C8"/><text x="0" y="-13.8" text-anchor="middle" font-size="7.5" font-weight="800" fill="#1F4FA8" font-family="M PLUS Rounded 1c,Hiragino Sans,Yu Gothic,sans-serif">銀行</text>'+
      '<path d="M-44 25Q0 31 44 25 48 28 47 31 0 38-47 31-48 28-44 25Z" fill="#D0B884" stroke="#9A814C" stroke-width="1.2"/>'+
      '<g class="m-coin"><circle cx="0" cy="-49" r="12" fill="#F2B532" stroke="#A06E10" stroke-width="2"/><circle cx="0" cy="-49" r="8.8" fill="none" stroke="#FFDC7A" stroke-width="1.4"/><path d="M-4.3-54q2 4 4.3 6 2.3-2 4.3-6M0-48v6.5M-4-47q4 1 8 0M-4-43.7q4 1 8 0" stroke="#8A6417" stroke-width="1.9" fill="none" stroke-linecap="round"/></g>'+
      '<g fill="#F2B532" stroke="#A06E10" stroke-width="1.5"><ellipse cx="-51" cy="31" rx="12" ry="4.5"/><ellipse cx="-50" cy="25" rx="12" ry="4.5"/><ellipse cx="-52" cy="19" rx="12" ry="4.5"/></g><path d="M42 33q-2-8 6-8 3-6 9-3 6 0 5 7 1 5-5 5-8 1-15-1z" fill="#6B9A4C"/>';
  }
  if(n===8){ /* Đích: hai học viên đủ hành trang, đứng trước cổng khởi hành, mặt trời nhỏ lệch một bên */
    var face=function(){ return '<circle cx="-3.4" cy="-1" r="1.15" fill="#2B2430"/><circle cx="3.4" cy="-1" r="1.15" fill="#2B2430"/><path d="M-3 2.6Q0 5.8 3 2.6" stroke="#8A3F2C" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle cx="-6" cy="2" r="1.7" fill="#EE9A84" opacity=".7"/><circle cx="6" cy="2" r="1.7" fill="#EE9A84" opacity=".7"/>'; };
    g+='<g class="m-sun"><circle cx="-46" cy="-47" r="15" fill="#F4A261"/></g>'+
      '<path d="M-68 24Q-56 9-26 11T28 9Q58 9 68 24 50 38 0 38T-68 24Z" fill="#A6C26B"/>'+
      /* cổng khởi hành */
      '<path d="M-47 28Q-49-4-47-30-42-32-37-30-36-4-37 28-42 30-47 28ZM37 28Q35-4 37-30 42-32 47-30 48-4 47 28 42 30 37 28Z" fill="#F2DFB6" stroke="#8C7350" stroke-width="1.5"/>'+
      '<path d="M-58-29Q-30-46 0-47 30-46 58-29 60-23 54-23 30-35 0-35-30-35-54-23-60-23-58-29Z" fill="#2B5596" stroke="#1F3F73" stroke-width="1.2"/>'+
      '<path d="M-20-41Q0-44 20-41 22-34 20-26 0-29-20-26-22-34-20-41Z" fill="#FFFBF0" stroke="#8C7350" stroke-width="1.3"/><text x="0" y="-31" text-anchor="middle" font-size="11" font-weight="800" fill="#1F4FA8" font-family="M PLUS Rounded 1c,Hiragino Sans,Yu Gothic,sans-serif">出発</text>'+
      '<path d="M-26 37Q-15 22-11 12 0 10 11 12 15 22 26 37 0 41-26 37Z" fill="#E6CF9E"/>'+
      /* bạn nam: ba lô, tay cầm giấy tờ */
      '<g transform="translate(-17 0)"><path d="M-14 11q-3 9 0 17 4 2 7 0V10q-4-2-7 1z" fill="#D8703C" stroke="#8C4520" stroke-width="1.1"/><path d="M-7 25h6l-.4 11h-5.400zM1 25h6l.2 11H1.400z" fill="#33415F"/><path d="M-9 28Q-11 12-6 6 0 3 6 6 11 12 9 28 0 31-9 28Z" fill="#3F70B8" stroke="#274B82" stroke-width="1.1"/><path d="M-4 5l4 5 4-5" fill="#fff"/><path d="M-6.500 7q-1 8 0 13M6.500 7q1 8 0 13" stroke="#D8703C" stroke-width="2.2" fill="none"/>'+
        '<g class="m-arm"><path d="M-8 10Q-16 6-17-5" stroke="#3F70B8" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="-17" cy="-7" r="3" fill="#F0BF95"/></g>'+
        '<g transform="translate(0 -6)"><circle r="10" fill="#F0BF95"/><path d="M-10.500 0Q-12-12 0-12.500 12-12 10.500 0 9-5 4-6-3-5-7-6-9-4-10.500 0Z" fill="#2B2430"/>'+face()+'</g></g>'+
      /* bạn nữ: tay kéo vali */
      '<g transform="translate(14 1)"><path d="M-9-10Q-13 2-9 8M9-10q7 8 3 17" stroke="#3A2A2E" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-7 25h6l-.4 11h-5.400zM1 25h6l.2 11H1.400z" fill="#33415F"/><path d="M-9 28Q-11 12-6 6 0 3 6 6 11 12 9 28 0 31-9 28Z" fill="#D94F6C" stroke="#97304A" stroke-width="1.1"/><path d="M-4 5l4 5 4-5" fill="#fff"/><path d="M8 11Q15 14 17 19" stroke="#D94F6C" stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="18" cy="20" r="2.8" fill="#F0BF95"/><path d="M-8 12Q-13 17-6 20" stroke="#D94F6C" stroke-width="4.600" fill="none" stroke-linecap="round"/>'+
        '<g class="m-pass"><path d="M-9 14q5-1.500 10 0 .8 6 0 12-5 1.300-10 0-.8-6 0-12z" fill="#1F6B4E" stroke="#12442F" stroke-width="1"/><circle cx="-4" cy="19" r="2.300" fill="none" stroke="#FFD257" stroke-width="1.100"/><path d="M-6.500 23.500h5" stroke="#FFD257" stroke-width="1.100" stroke-linecap="round"/></g>'+
        '<g transform="translate(0 -6)"><circle r="10" fill="#F4C9A4"/><path d="M-10.500 2Q-13-12 0-12.500 13-12 10.500 2 9-4 5-7 0-3-7-4-9-2-10.500 2Z" fill="#3A2A2E"/>'+face()+'</g></g>'+
      '<g class="m-case"><path d="M31 21v-4q0-2 2-2h6q2 0 2 2v4" fill="none" stroke="#7A5310" stroke-width="1.700"/><path d="M27 21q9-2 18 0 1.600 8 0 16-9 1.500-18 0-1.600-8 0-16z" fill="#F2B532" stroke="#A06E10" stroke-width="1.400"/><path d="M32 21v16M40 21v16" stroke="#A06E10" stroke-width="1.200"/></g>'+
      '<g transform="translate(-57 12) scale(.72)">'+sakura(0,0,1)+'</g><g transform="translate(57 13) scale(.62)">'+sakura(0,0,1)+'</g>'+
      '<g class="m-ok"><circle cx="45" cy="-45" r="11.500" fill="#1E9E5A" stroke="#fff" stroke-width="2.600"/><path d="M39.500-45l4 4.200 7.500-8" stroke="#fff" stroke-width="3.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>';
  }
  return g;
}
function segPath(a){ return MSEG[a]; }
function mapBg(){
  var name=function(x,y,t){ return '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="13" font-weight="800" fill="'+MNAVY+'" stroke="#fff" stroke-width="4" paint-order="stroke" stroke-linejoin="round" class="mtxt">'+t+'</text>'; };
  return treeDefs()+'<rect width="360" height="'+MAPH+'" fill="url(#msea)"/>'+
    /* Việt Nam */
    land('M-20-20H380V252Q352 262 330 274T270 288Q236 288 206 300T140 292Q104 276 70 282T-20 268Z')+
    '<path d="M-20 90Q40 54 90 88T200 80 380 66V104Q290 96 210 112T-20 120Z" fill="#D3E1A8" opacity=".75"/><path d="M-20 212Q50 190 110 216T200 250Q120 262 60 250T-20 246Z" fill="#D3E1A8" opacity=".5"/>'+
    /* Nhật Bản */
    land('M-20 392Q36 368 84 380T176 398Q214 392 246 404T316 398Q348 390 380 398V1160H-20Z')+
    '<path d="M-20 596Q70 560 150 592T290 588 380 572V618Q300 606 220 626T60 620 -20 632Z" fill="#D3E1A8" opacity=".6"/><path d="M-20 778Q60 752 140 780T300 772 380 764V804Q290 800 210 816T-20 812Z" fill="#D3E1A8" opacity=".6"/><path d="M-20 978Q80 946 170 976T380 958V1160H-20Z" fill="#D3E1A8" opacity=".6"/>'+
    '<path d="M380 640Q338 648 334 676T352 724 380 748" fill="none" stroke="#BFDDF5" stroke-width="11" stroke-linecap="round"/>'+
    /* Việt Nam: lũy tre, cây xanh */
    tr('Tre',46,240,1.15)+tr('Tre',80,254,.75)+tr('Cay',296,106,1.05)+
    /* Nhật Bản: anh đào, thông, cây tán tròn; rải lệch nhau, to nhỏ khác nhau */
    tr('Sak',42,446,1.15)+tr('Tro',56,566,.85)+tr('Sak',108,616,.8)+tr('Mat',318,622,1.05)+tr('Tro',326,806,.9)+tr('Sak',58,878,1.25)+tr('Mat',152,900,.95)+tr('Tro',40,984,.8)+tr('Sak',306,1050,1.15)+
    wave1(36,322)+wave1(150,330)+wave1(318,316)+wave1(92,360)+wave1(226,386)+fish(38,324,.8,'')+fish(58,364,.66,'fsh--b')+sail()+
    name(180,32,'VIỆT NAM')+name(236,428,'NHẬT BẢN');
}
function mapHTML(){
  var cur = !startDone() ? 0 : (nextTarget()?nextTarget().n:8);
  var reached=function(n){ return n===0 || aiOpen(n); };
  var sealed=function(n){ return n===0?startDone():!!S.seals[n]; };
  var svg='<svg viewBox="0 0 '+MAPW+' '+MAPH+'" class="dmap__svg" aria-hidden="true">'+mapDefs()+mapBg();
  for(var n=0;n<8;n++){ var d=segPath(n,n+1);
    svg+= sealed(n) ? '<path d="'+d+'" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="'+MNAVY+'" stroke-width="6.5" stroke-linecap="round"/><path d="'+d+'" fill="none" stroke="#fff" stroke-width="1.7" stroke-dasharray="6 5"/>' :
      '<path d="'+d+'" fill="none" stroke="#7485AE" stroke-width="3.6" stroke-dasharray=".5 8.5" stroke-linecap="round"/>'; }
  for(var k=0;k<=8;k++){ svg+=lmk(k); }
  svg+=crane(286,668,.8)+'</svg>';
  var h='<div class="dmap" id="dmap">'+svg;
  for(var i=0;i<=8;i++){
    var a=aiOf(i), p=MPOS[i], open=reached(i)&&(i===0||BUILT[i]), ok=sealed(i);
    var code = i===0?'CHUẨN BỊ':(i===8?'ĐÍCH':'TRẠM '+pad(i));
    var act=(open?'ai':'locked');
    h+='<button class="mhit" style="left:'+((p[0]-50)/MAPW*100)+'%;top:'+((p[1]-90)/MAPH*100)+'%;width:'+(100/MAPW*100)+'%;height:'+(88/MAPH*100)+'%" data-act="'+act+'" data-n="'+i+'" tabindex="-1" aria-hidden="true"></button>';
    h+='<button class="mnode'+(open?'':' lock')+(i===cur&&!ok?' cur':'')+(ok?' done':'')+'" style="left:'+(p[0]/MAPW*100)+'%;top:'+(p[1]/MAPH*100)+'%" data-act="'+act+'" data-n="'+i+'">'+
      '<small>'+code+'</small><b>'+esc(i===0?'Lên đường':a.vn)+'</b>'+
      (ok?'<i class="mok">'+icon('check',11,4)+'</i>':(open?'':'<i class="mok mlk">'+icon('lock',10,2.6)+'</i>'))+'</button>';
    if(open && !ok && a.boss && i===cur){ h+='<span class="mboss" style="left:'+((p[0]+(p[0]<180?-68:70))/MAPW*100)+'%;top:'+((p[1]-34)/MAPH*100)+'%">'+av(a.boss)+'</span>'; }
  }
  var cp=MPOS[cur];
  h+='<span class="mhau" style="left:'+((cp[0]+(cp[0]<=180?74:-74))/MAPW*100)+'%;top:'+((cp[1]-42)/MAPH*100)+'%">'+av('hau','cheer')+'</span>';
  return h+'</div>';
}
