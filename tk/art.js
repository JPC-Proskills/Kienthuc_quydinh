/* TK · Hành trang sang Nhật · tk/art.js · HÌNH VẼ: nhân vật, minh họa, bản đồ (SVG vẽ gốc)
   Tách từ TK13 (một tệp) sang Proskills PS1.2.1. ES5, biến toàn cục dùng chung giữa các tệp tk/*.js; thứ tự nạp xem index.html. */
/* =========================================================
   PHẦN 1 · HÌNH VẼ (nhân vật hư cấu, vẽ gốc bằng SVG)
   ========================================================= */
var ART = {};
/* ---- Shin: hi · cheer · think · wow · worry · soi (cầm kính lúp). Hình gốc ở core/shin.js ---- */
function hau(mood){
  mood = mood||'hi';
  var g=PSShin.svg(mood==='soi'?'focused':mood,{stg:2,fit:'coach'}).replace(/^<svg[^>]*>|<\/svg>$/g,'');
  var lens = mood==='soi' ? '<g class="paw"><path d="M97 88l13 15" stroke="#8E5A2B" stroke-width="7" stroke-linecap="round"/><circle cx="86" cy="75" r="17" fill="#DFF1FF" fill-opacity=".55" stroke="#23306B" stroke-width="5"/><path d="M76 71q3-7 10-7" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/></g>' : '';
  return '<svg class="chr chr-hau m-'+mood+'" viewBox="0 0 120 124" aria-hidden="true">'+g+lens+'</svg>';
}
/* ---- Chú Tanaka: hi · serious · praise · worry (không râu) ---- */
function tanaka(mood){
  mood=mood||'hi';
  var brow = mood==='serious' ? '<path d="M41 61h12M67 61h12" stroke="#3B2A22" stroke-width="2.8" stroke-linecap="round"/>' :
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
    '<path d="M60 94l-9 7 9 19 9-19z" fill="#23306B"/><path d="M42 98l18-4 18 4-6 9-12-6-12 6z" fill="#BFD1F1"/>'+
    '<circle cx="27" cy="68" r="7" fill="#EDC19C"/><circle cx="93" cy="68" r="7" fill="#EDC19C"/>'+
    '<circle cx="60" cy="66" r="33" fill="#F7D5B5"/>'+
    '<path d="M24 52Q60 10 96 52z" fill="#23306B"/>'+
    '<path d="M18 54q42-12 84 0q-42 10-84 0z" fill="#18214D"/>'+
    '<path d="M24 50q36-9 72 0" stroke="#F4B63B" stroke-width="2.2" fill="none"/>'+
    '<path d="M60 26l3.4 6.9 7.6 1.1-5.5 5.4 1.3 7.6L60 43.4 53.2 47l1.3-7.6-5.5-5.4 7.6-1.1z" fill="#F4B63B"/>'+
    brow+eyes+'<circle cx="43" cy="78" r="4.5" fill="#F2A08A" opacity=".45"/><circle cx="77" cy="78" r="4.5" fill="#F2A08A" opacity=".45"/>'+
    mouth+thumb+'</svg>';
}
/* ---- Bẫy lừa đảo: điện thoại có tin nhắn và lưỡi câu. sly · sweet · angry (đã nhận ra) ---- */
function holy(mood){
  mood=mood||'sly';
  var on = mood==='angry', scr = on?'#FDE4E1':'#EAF0FF', msg;
  if(on) msg='<path d="M52 34L70 66H34z" fill="#D7322A" stroke="#fff" stroke-width="2.5" stroke-linejoin="round"/><path d="M52 45v10" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="52" cy="60.5" r="2.3" fill="#fff"/><rect x="33" y="74" width="38" height="7" rx="3.5" fill="#F2A79F"/><rect x="33" y="85" width="26" height="7" rx="3.5" fill="#F2A79F"/>';
  else msg='<path d="M32 32h34q5 0 5 5v11q0 5-5 5H44l-8 7v-7h-4z" fill="#fff" stroke="#B9C6EE" stroke-width="1.5"/>'+
    (mood==='sweet'?'<path d="M50 36l2 4.3 4.7.6-3.5 3.2.9 4.7-4.1-2.3-4.1 2.3.9-4.7-3.5-3.2 4.7-.6z" fill="#F4B63B"/>':'<g class="dots" fill="#8C93B0"><circle cx="42" cy="43" r="2.6"/><circle cx="51" cy="43" r="2.6"/><circle cx="60" cy="43" r="2.6"/></g>')+
    '<rect x="33" y="66" width="38" height="24" rx="5" fill="#14A874"/><circle cx="52" cy="78" r="7.5" fill="#fff"/><text x="52" y="82.5" text-anchor="middle" font-size="12" font-weight="800" fill="#0B7A53" font-family="sans-serif">¥</text>';
  return '<svg class="chr chr-ho m-'+mood+'" viewBox="0 0 120 120" aria-hidden="true">'+
    '<rect x="24" y="10" width="56" height="100" rx="11" fill="#23306B"/><rect x="28.5" y="20" width="47" height="78" rx="4" fill="'+scr+'"/><path d="M46 15h12" stroke="#8C93B0" stroke-width="2.5" stroke-linecap="round"/><circle cx="52" cy="104" r="2.6" fill="#8C93B0"/>'+msg+
    '<g class="tail"><path d="M98 4v66" stroke="#6B7390" stroke-width="2.5" stroke-dasharray="'+(on?'5 5':'none')+'"/><path d="M98 68v14a13 13 0 0 1-26 0v-6" stroke="'+(on?'#9AA6B8':'#C8373D')+'" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M72 74l-6 8 9-1z" fill="'+(on?'#9AA6B8':'#C8373D')+'"/><circle cx="98" cy="67" r="4" fill="none" stroke="'+(on?'#9AA6B8':'#C8373D')+'" stroke-width="3"/></g></svg>';
}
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
/* ---- Suy nghĩ "Chắc không sao": bong bóng suy nghĩ. sly · whisper · deflated (đã bỏ qua) ---- */
function yeu(mood){
  mood=mood||'sly';
  var off = mood==='deflated';
  var fill=off?'#EEF1F6':'#FFF6DC', line=off?'#C3CAD8':'#D9A53A', ink=off?'#9AA6B8':'#5A3B00';
  var txt = '<g font-family="M PLUS Rounded 1c,Hiragino Sans,sans-serif" font-weight="800" text-anchor="middle" fill="'+ink+'" font-size="15"><text x="60" y="47">Chắc</text><text x="60" y="65">không sao'+(mood==='whisper'?'…':'')+'</text></g>';
  return '<svg class="chr chr-yeu m-'+mood+'" viewBox="0 0 120 120" aria-hidden="true"><g class="body">'+
    '<path d="M30 84Q9 82 10 62Q2 42 21 33Q27 13 48 18Q64 6 80 18Q101 15 104 35Q120 46 110 64Q109 83 88 83Q74 94 60 86Q44 94 30 84z" fill="'+fill+'" stroke="'+line+'" stroke-width="3.5" stroke-linejoin="round"'+(off?' stroke-dasharray="6 6"':'')+'/>'+txt+'</g>'+
    '<g class="dots"><circle cx="38" cy="98" r="6.5" fill="'+fill+'" stroke="'+line+'" stroke-width="3"/><circle cx="26" cy="111" r="4" fill="'+fill+'" stroke="'+line+'" stroke-width="2.5"/></g>'+
    (off?'<circle cx="94" cy="92" r="17" fill="#14A874" stroke="#fff" stroke-width="3"/><path d="M86 92l6 6 11-12" stroke="#fff" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>':'')+'</svg>';
}
var CHAR = {
  hau:{n:'Shin', draw:hau, moods:['hi','cheer','think','wow','worry','soi']},
  tan:{n:'Chú Tanaka', draw:tanaka, moods:['hi','praise','serious','worry']},
  ho:{n:'Bẫy lừa đảo', draw:holy, moods:['sly','sweet','angry']},
  ngu:{n:'Vòng xoáy nợ', draw:ngu, moods:['smug','tempt','angry']},
  yeu:{n:'Suy nghĩ "Chắc không sao"', draw:yeu, moods:['sly','whisper','deflated']}
};
function av(id,mood){ return CHAR[id].draw(mood); }

function cloudSVG(fill){
  fill = fill||'#fff';
  return '<svg viewBox="0 0 220 70" aria-hidden="true"><path d="M18 58c-10 0-14-12-6-18 2-12 16-16 24-8 6-14 28-18 38-4 10-14 34-12 40 4 8-8 24-6 28 6 12-4 26 4 24 16 10 2 12 16 0 18H18z" fill="'+fill+'" stroke="#DCE3FF" stroke-width="2"/>'+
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

/* con dấu đỏ son trên sổ hành trình */
function sealSVG(k, sz){
  sz=sz||48; var fs = k.length>1 ? 30 : 44;
  return '<svg width="'+sz+'" height="'+sz+'" viewBox="0 0 100 100" aria-hidden="true"><g transform="rotate(-8 50 50)">'+
    '<circle cx="50" cy="50" r="44" fill="none" stroke="#C8372D" stroke-width="5"/><circle cx="50" cy="50" r="36" fill="none" stroke="#C8372D" stroke-width="2"/>'+
    '<text x="50" y="'+(k.length>1?60:65)+'" text-anchor="middle" font-family="M PLUS Rounded 1c, Hiragino Sans, sans-serif" font-weight="800" font-size="'+fs+'" fill="#C8372D">'+k+'</text></g></svg>';
}

/* =========================================================
   PHẦN 1b · HÌNH MINH HỌA (vẽ gốc bằng SVG)
   ========================================================= */
function wheel(cx,cy,r){ return '<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="none" stroke="#23306B" stroke-width="4"/><circle cx="'+cx+'" cy="'+cy+'" r="'+(r-7)+'" fill="none" stroke="#C9D3FB" stroke-width="1.5"/><circle cx="'+cx+'" cy="'+cy+'" r="3" fill="#23306B"/>'; }
function bikeFrame(c,w){ c=c||'#2F4BD8'; w=w||4; return '<g stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M38 78L80 80L66 42L38 78M66 42L112 44L80 80M112 44L132 78"/><path d="M112 44L110 30L124 28"/></g><ellipse cx="64" cy="37" rx="11" ry="4" fill="#23306B"/><circle cx="80" cy="80" r="6" fill="none" stroke="#23306B" stroke-width="3"/><path d="M80 80l8 8M76 88h10" stroke="#23306B" stroke-width="3" stroke-linecap="round"/>'; }
function vehSVG(k){
  var h='<svg viewBox="0 0 170 110" aria-hidden="true">';
  if(k==='bike') h+=wheel(38,78,22)+wheel(132,78,22)+bikeFrame();
  else if(k==='assist') h+=wheel(38,78,22)+wheel(132,78,22)+bikeFrame()+
    '<rect x="86" y="50" width="14" height="30" rx="4" fill="#F4B63B" stroke="#C98A12" stroke-width="2" transform="rotate(-48 93 65)"/><path d="M95 58l-4 7h5l-4 7" stroke="#5A3B00" stroke-width="2" fill="none" stroke-linejoin="round"/>'+
    '<circle cx="80" cy="80" r="8" fill="#23306B"/>';
  else if(k==='moped') h+=wheel(38,78,22)+wheel(132,78,22)+bikeFrame('#23306B',5)+
    '<rect x="26" y="60" width="26" height="18" rx="4" fill="#4A5275"/><path d="M30 66h18M30 71h18" stroke="#8C93B0" stroke-width="1.5"/>'+
    '<rect x="118" y="25" width="10" height="7" rx="2" fill="#E8604F"/>'+
    '<rect x="8" y="40" width="22" height="15" rx="2" fill="#fff" stroke="#18203F" stroke-width="2"/><path d="M12 46h14M12 50h10" stroke="#18203F" stroke-width="1.5"/>'+
    '<circle cx="122" cy="46" r="4" fill="#FFE08A" stroke="#C98A12" stroke-width="1.5"/>';
  else if(k==='scooter') h+=wheel(42,84,17)+wheel(130,84,17)+
    '<path d="M28 80Q26 56 52 54L74 54Q78 70 94 70L116 70L112 40L120 40L126 72Q132 80 130 84" fill="#2F4BD8" stroke="#1D2F9E" stroke-width="2.5" stroke-linejoin="round"/>'+
    '<path d="M44 54Q46 44 66 46L72 54z" fill="#23306B"/><path d="M112 40l-2-12 14-2" stroke="#23306B" stroke-width="4" fill="none" stroke-linecap="round"/>'+
    '<rect x="122" y="24" width="9" height="6" rx="2" fill="#E8604F"/>'+
    '<rect x="10" y="58" width="22" height="15" rx="2" fill="#fff" stroke="#18203F" stroke-width="2"/><path d="M14 64h14M14 68h10" stroke="#18203F" stroke-width="1.5"/>'+
    '<circle cx="118" cy="48" r="4" fill="#FFE08A" stroke="#C98A12" stroke-width="1.5"/>';
  return h+'</svg>';
}
function vehRow(){
  return '<div class="vrow">'+[['assist','Xe đạp trợ lực','Pin trên khung, phải đạp mới chạy','ok'],['moped','Xe có ga, có bàn đạp','Tay ga, động cơ, biển số','no'],['scooter','Xe máy 50cc','Tay ga, biển số','no']].map(function(v){
    return '<div class="vcell"><div class="vimg">'+vehSVG(v[0])+'</div><b>'+v[1]+'</b><small>'+v[2]+'</small><span class="vtag '+v[3]+'">'+(v[3]==='ok'?'Không cần bằng':'Cần bằng lái')+'</span></div>'; }).join('')+'</div>';
}
function signSVG(k){
  var h='<svg viewBox="0 0 100 100" aria-hidden="true">';
  if(k==='tomare') h+='<path d="M8 14h84L50 90z" fill="#D7322A" stroke="#fff" stroke-width="4" stroke-linejoin="round"/><path d="M8 14h84L50 90z" fill="none" stroke="#D7322A" stroke-width="1.5" stroke-linejoin="round" transform="translate(0 0)"/><text x="50" y="41" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" font-family="M PLUS Rounded 1c,Hiragino Sans,sans-serif">止まれ</text>';
  else if(k==='hodo') h+='<circle cx="50" cy="50" r="44" fill="#1F5FB8" stroke="#fff" stroke-width="4"/><circle cx="50" cy="50" r="46" fill="none" stroke="#1F5FB8" stroke-width="1.5"/>'+
    '<g stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="34" cy="62" r="8"/><circle cx="58" cy="62" r="8"/><path d="M34 62l8-12h12l4 12M42 50l-2-5"/></g>'+
    '<circle cx="72" cy="30" r="4.5" fill="#fff"/><path d="M72 36v14M72 50l-5 12M72 50l5 12M65 42h14" stroke="#fff" stroke-width="3" stroke-linecap="round"/>';
  else if(k==='kinshi') h+='<rect x="8" y="22" width="84" height="56" rx="5" fill="#fff" stroke="#D7322A" stroke-width="5"/><text x="50" y="56" text-anchor="middle" font-size="18" font-weight="800" fill="#D7322A" font-family="M PLUS Rounded 1c,Hiragino Sans,sans-serif">立入禁止</text><text x="50" y="70" text-anchor="middle" font-size="7" font-weight="700" fill="#18203F" font-family="sans-serif">KEEP OUT</text>';
  else if(k==='churin') h+='<circle cx="50" cy="44" r="34" fill="#fff" stroke="#D7322A" stroke-width="6"/><g stroke="#18203F" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"><circle cx="36" cy="50" r="8"/><circle cx="64" cy="50" r="8"/><path d="M36 50l9-13h11l8 13M45 37l-2-5"/></g><path d="M26 20l48 48" stroke="#D7322A" stroke-width="6" stroke-linecap="round"/><rect x="20" y="82" width="60" height="15" rx="3" fill="#fff" stroke="#18203F" stroke-width="1.5"/><text x="50" y="93.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#D7322A" font-family="M PLUS Rounded 1c,Hiragino Sans,sans-serif">駐輪禁止</text>';
  return h+'</svg>';
}
function roomSVG(){
  return '<svg viewBox="0 0 360 230" class="smap__bg" preserveAspectRatio="none" aria-hidden="true">'+
    '<rect width="360" height="230" fill="#F7F3EA"/><rect y="150" width="360" height="80" fill="#E7D7BC"/>'+
    '<g stroke="#D6C29F" stroke-width="1.5"><path d="M0 170h360M0 190h360M0 210h360"/></g>'+
    '<rect x="0" y="120" width="72" height="110" fill="#CDBD9F"/><rect x="6" y="40" width="54" height="80" rx="3" fill="#B98A5A"/><circle cx="52" cy="82" r="3" fill="#F4B63B"/>'+
    '<path d="M10 170q8-6 18 0v6H10zM32 172q8-6 18 0v6H32z" fill="#2F4BD8"/>'+
    '<rect x="92" y="96" width="96" height="54" rx="4" fill="#fff" stroke="#C9C1B0" stroke-width="2"/><rect x="92" y="90" width="96" height="10" rx="3" fill="#DCD3C2"/>'+
    '<circle cx="118" cy="95" r="9" fill="#4A5275"/><circle cx="148" cy="95" r="9" fill="#4A5275"/><path d="M112 95h12M142 95h12" stroke="#FF8A1F" stroke-width="2"/>'+
    '<path d="M164 86q0-12 12-12t12 12z" fill="#E8604F"/><rect x="172" y="68" width="8" height="8" rx="2" fill="#4A5275"/>'+
    '<rect x="200" y="14" width="74" height="20" rx="5" fill="#fff" stroke="#C9C1B0" stroke-width="2"/><path d="M206 28h62" stroke="#C9C1B0" stroke-width="2"/>'+
    '<g stroke="#8FC3F0" stroke-width="2" stroke-linecap="round"><path d="M214 40v8M234 40v10M254 40v8"/></g>'+
    '<rect x="206" y="58" width="72" height="56" rx="3" fill="#D8ECFB" stroke="#B98A5A" stroke-width="4"/><path d="M242 58v56" stroke="#B98A5A" stroke-width="3"/>'+
    '<rect x="294" y="30" width="62" height="130" rx="3" fill="#E4F2FC" stroke="#B98A5A" stroke-width="4"/><path d="M300 54h50" stroke="#9AA6B8" stroke-width="2"/>'+
    '<path d="M310 54v10l-8 14h20l-8-14M334 54v10" stroke="#E8604F" stroke-width="2" fill="none"/><rect x="326" y="64" width="16" height="18" rx="2" fill="#F4B63B"/>'+
    '<g><rect x="232" y="168" width="22" height="30" rx="3" fill="#2F4BD8"/><rect x="258" y="168" width="22" height="30" rx="3" fill="#14A874"/><rect x="284" y="168" width="22" height="30" rx="3" fill="#F07A3E"/><path d="M232 172h22M258 172h22M284 172h22" stroke="rgba(255,255,255,.6)" stroke-width="2"/></g>'+
    '</svg>';
}
function spiralSVG(labels){
  var cx=150, cy=150, pts=[], path='';
  for(var t=0;t<=1.0001;t+=0.01){ var a=t*Math.PI*3.4 - Math.PI/2, r=128-t*104; var x=cx+r*Math.cos(a), y=cy+r*Math.sin(a); path+=(t===0?'M':'L')+x.toFixed(1)+' '+y.toFixed(1); }
  var n=labels.length, h='<svg viewBox="0 0 300 300" class="spiral" aria-hidden="true"><path d="'+path+'" fill="none" stroke="#E3E7F5" stroke-width="14" stroke-linecap="round"/><path d="'+path+'" fill="none" stroke="url(#sg)" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 9"/>'+
    '<defs><linearGradient id="sg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F4B63B"/><stop offset="1" stop-color="#C8373D"/></linearGradient></defs>';
  for(var i=0;i<n;i++){ var t=(i+0.5)/n, a=t*Math.PI*3.4 - Math.PI/2, r=128-t*104, x=cx+r*Math.cos(a), y=cy+r*Math.sin(a);
    var col=['#F4B63B','#F09A3A','#EA7A3E','#E25C42','#D24444','#B8323C'][i%6];
    h+='<g class="spn" style="animation-delay:'+(i*0.18)+'s"><circle cx="'+x.toFixed(1)+'" cy="'+y.toFixed(1)+'" r="15" fill="'+col+'" stroke="#fff" stroke-width="3"/><text x="'+x.toFixed(1)+'" y="'+(y+5).toFixed(1)+'" text-anchor="middle" font-size="14" font-weight="800" fill="#fff" font-family="sans-serif">'+(i+1)+'</text></g>'; }
  return h+'</svg>';
}
function okReceipt(){
  return '<div class="okrec"><div class="okrec__h"><b>PHIẾU THU</b><small>Số 0125/PT</small></div>'+
    '<p><span>Đơn vị thu:</span> Công ty phái cử ABC (Giấy phép hoạt động dịch vụ số …)</p>'+
    '<p><span>Nội dung:</span> Tiền dịch vụ theo Hợp đồng số 123/HĐ</p>'+
    '<p><span>Hình thức:</span> Chuyển khoản vào tài khoản công ty</p>'+
    '<div class="okrec__seal">'+sealSVG('印',54)+'</div><div class="okrec__tag">Phiếu thu đúng: có tên, giấy phép, con dấu doanh nghiệp, khoản ghi theo hợp đồng.</div></div>';
}

/* =========================================================
   PHẦN 1d · HÌNH MINH HỌA BỔ SUNG (TK11)
   ========================================================= */
function illus(k){
  var s='<svg viewBox="0 0 64 64" aria-hidden="true">';
  if(k==='remit') s+='<rect x="8" y="22" width="30" height="32" rx="3" fill="#DCE3FF"/><path d="M6 24l17-12 17 12z" fill="#2F4BD8"/><rect x="18" y="38" width="10" height="16" fill="#2F4BD8"/><circle cx="46" cy="24" r="12" fill="#F4B63B"/><text x="46" y="29" text-anchor="middle" font-size="13" font-weight="800" fill="#5A3B00" font-family="sans-serif">¥</text><path d="M40 44h16l-5-5M56 44l-5 5" stroke="#14A874" stroke-width="3" fill="none" stroke-linecap="round"/>';
  if(k==='cash') s+='<rect x="10" y="16" width="40" height="22" rx="3" fill="#BFE6D3" stroke="#14A874" stroke-width="2"/><circle cx="30" cy="27" r="6" fill="none" stroke="#14A874" stroke-width="2"/><path d="M6 44q10-8 22-2h14q4 0 4 4t-4 4H26" stroke="#B9773E" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M6 44v12h20" stroke="#B9773E" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M50 12l6-6M54 18l7-2" stroke="#E8604F" stroke-width="2.4" stroke-linecap="round"/>';
  if(k==='tiktok') s+='<rect x="18" y="6" width="28" height="52" rx="6" fill="#18203F"/><rect x="21" y="12" width="22" height="38" rx="2" fill="#2C2730"/><path d="M34 20v14a5 5 0 1 1-4-5" stroke="#35D0E0" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M34 20q2 6 7 6" stroke="#FF4FA3" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="50" cy="14" r="8" fill="#F4B63B"/><text x="50" y="18" text-anchor="middle" font-size="10" font-weight="800" fill="#5A3B00" font-family="sans-serif">¥</text>';
  if(k==='iphone') s+='<rect x="12" y="8" width="26" height="48" rx="6" fill="#4A5275"/><rect x="15" y="14" width="20" height="34" rx="2" fill="#C9D3FB"/><path d="M36 30l14-8 10 10-14 14z" fill="#E8604F"/><circle cx="51" cy="28" r="2" fill="#fff"/><text x="47" y="41" text-anchor="middle" font-size="9" font-weight="800" fill="#fff" font-family="sans-serif" transform="rotate(-30 47 38)">-50%</text>';
  if(k==='bank') s+='<path d="M6 24L32 8l26 16z" fill="#2F4BD8"/><rect x="10" y="24" width="44" height="4" fill="#1D2F9E"/><g fill="#DCE3FF"><rect x="13" y="30" width="6" height="18"/><rect x="25" y="30" width="6" height="18"/><rect x="37" y="30" width="6" height="18"/><rect x="47" y="30" width="5" height="18"/></g><rect x="8" y="48" width="48" height="6" fill="#1D2F9E"/><circle cx="50" cy="14" r="9" fill="#14A874"/><path d="M45.5 14l3 3 6-6" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/>';
  if(k==='quake') s+='<path d="M10 30L30 14l20 16v24H10z" fill="#F4E3C3" stroke="#8E5A2B" stroke-width="2"/><path d="M28 30l4 6-5 5 4 6" stroke="#E8604F" stroke-width="2.4" fill="none"/><path d="M4 58q6-5 12 0t12 0 12 0 12 0 12 0" stroke="#2F4BD8" stroke-width="2.4" fill="none"/><circle cx="52" cy="12" r="8" fill="#FFE08A" stroke="#C98A12"/><text x="52" y="16" text-anchor="middle" font-size="11" font-weight="800" fill="#7A5300" font-family="sans-serif">?</text>';
  if(k==='idcard') s+='<rect x="6" y="14" width="52" height="36" rx="4" fill="#EAF4FF" stroke="#9FB2E6" stroke-width="2"/><rect x="11" y="20" width="14" height="18" rx="2" fill="#C9D3FB"/><circle cx="18" cy="26" r="3.5" fill="#8C93B0"/><path d="M12 37q6-6 12 0" fill="#8C93B0"/><path d="M30 22h22M30 28h18M30 34h20M12 44h40" stroke="#9FB2E6" stroke-width="2"/>';
  if(k==='credit') s+='<rect x="6" y="16" width="52" height="32" rx="4" fill="#2F4BD8"/><rect x="6" y="22" width="52" height="6" fill="#1D2F9E"/><rect x="12" y="34" width="12" height="8" rx="1.5" fill="#F4B63B"/><path d="M30 38h22" stroke="#DCE3FF" stroke-width="2"/>';
  if(k==='broom') s+='<path d="M40 6L24 34" stroke="#8E5A2B" stroke-width="4" stroke-linecap="round"/><path d="M18 30l14 8-8 18q-10-2-16-10z" fill="#F4B63B" stroke="#C98A12" stroke-width="1.5"/><path d="M14 44l6 4M18 40l8 6" stroke="#C98A12" stroke-width="1.4"/><g fill="#8FC3F0"><circle cx="46" cy="44" r="3"/><circle cx="52" cy="36" r="2"/></g>';
  if(k==='coin') s+='<circle cx="26" cy="38" r="16" fill="#F4B63B" stroke="#C98A12" stroke-width="2"/><text x="26" y="44" text-anchor="middle" font-size="16" font-weight="800" fill="#7A5300" font-family="sans-serif">¥</text><circle cx="44" cy="22" r="12" fill="#FFE08A" stroke="#C98A12" stroke-width="2"/><path d="M38 22h12M44 16v12" stroke="#7A5300" stroke-width="2"/>';
  if(k==='clock') s='<svg viewBox="0 0 160 110" aria-hidden="true"><rect x="40" y="8" width="62" height="94" rx="8" fill="#DCE3FF" stroke="#4A5275" stroke-width="2.5"/><circle cx="71" cy="36" r="20" fill="#fff" stroke="#4A5275" stroke-width="2.5"/><path d="M71 36V22M71 36l11 6" stroke="#18203F" stroke-width="3" stroke-linecap="round"/><rect x="54" y="66" width="34" height="8" rx="2" fill="#18203F"/><rect x="62" y="48" width="18" height="24" rx="2" fill="#FFF7E3" stroke="#C98A12" transform="rotate(-8 71 60)"/><path d="M66 54h10M66 58h8" stroke="#C98A12" stroke-width="1.5" transform="rotate(-8 71 60)"/>'+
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
  var st=function(x,y){ return '<g transform="translate('+x+' '+y+')"><rect x="-30" y="22" width="76" height="6" fill="#9AA6B8"/><path d="M-30 30h76" stroke="#6B6B78" stroke-width="2" stroke-dasharray="4 3"/><rect x="-26" y="4" width="28" height="18" fill="#FFF7E3" stroke="#B98A5A"/><path d="M-30 5l16-10 16 10z" fill="#8E3A2B"/><rect x="-21" y="9" width="18" height="7" rx="1" fill="#2F4BD8"/><text x="-12" y="15" text-anchor="middle" font-size="6" font-weight="800" fill="#fff" font-family="sans-serif">駅</text>'+
      '<rect x="6" y="8" width="38" height="14" rx="5" fill="#14A874"/><rect x="6" y="15" width="38" height="3" fill="#fff"/><g fill="#DCF5EB"><rect x="10" y="10" width="7" height="4" rx="1"/><rect x="20" y="10" width="7" height="4" rx="1"/><rect x="30" y="10" width="7" height="4" rx="1"/></g></g>'; };
  var sp=function(x,y){ return '<g transform="translate('+x+' '+y+')"><rect x="-26" y="10" width="52" height="24" fill="#fff" stroke="#C9C1B0"/><rect x="-28" y="-2" width="56" height="10" rx="2" fill="#F07A3E"/><text x="0" y="6" text-anchor="middle" font-size="7" font-weight="800" fill="#fff" font-family="M PLUS Rounded 1c,sans-serif">スーパー</text>'+
      '<g>'+[0,1,2,3,4,5].map(function(i){ return '<rect x="'+(-26+i*8.7)+'" y="8" width="8.7" height="5" fill="'+(i%2?'#fff':'#E8604F')+'"/>'; }).join('')+'</g><rect x="-7" y="20" width="14" height="14" fill="#BFE0F5"/>'+
      '<g transform="translate(32 26)" stroke="#4A5275" stroke-width="1.6" fill="none"><path d="M-6-6h3l3 8h8l2-6h-12"/><circle cx="1" cy="5" r="1.6"/><circle cx="7" cy="5" r="1.6"/></g></g>'; };
  var fd=function(x,y){ var h='<g transform="translate('+x+' '+y+')">'; for(var i=0;i<4;i++){ h+='<rect x="-34" y="'+(6+i*8)+'" width="68" height="5" rx="2.5" fill="#B98A5A"/>'; for(var j=0;j<5;j++){ h+='<path d="M'+(-28+j*14)+' '+(6+i*8)+'q-4-6 0-8q4 2 0 8z" fill="#5E9A4A"/>'; } } return h+'<ellipse cx="22" cy="36" rx="7" ry="4" fill="#9B4F8E" transform="rotate(-20 22 36)"/></g>'; };
  var pk=function(x,y){ return '<g transform="translate('+x+' '+y+')"><path d="M-22 34v-14" stroke="#7A5A48" stroke-width="3"/><circle cx="-22" cy="12" r="12" fill="#8CC06F"/><circle cx="-14" cy="18" r="8" fill="#9ACB7E"/>'+
      '<path d="M2 34L10 8L18 34M28 34L20 8" stroke="#8E5A2B" stroke-width="2.4" fill="none"/><path d="M10 8h10" stroke="#8E5A2B" stroke-width="2.4"/><path d="M13 9v14M17 9v14" stroke="#9AA6B8" stroke-width="1"/><rect x="11" y="23" width="8" height="2.5" fill="#E8604F"/>'+
      '<rect x="-6" y="28" width="14" height="3" fill="#B98A5A"/><path d="M-5 31v4M7 31v4" stroke="#8E5A2B" stroke-width="1.5"/></g>'; };
  var bc=function(x,y){ return '<g transform="translate('+x+' '+y+')"><ellipse cx="0" cy="24" rx="40" ry="12" fill="#F2E2B8"/><path d="M-20 22q4-8 8 0zM-22 22h12" fill="#F4B6A8" stroke="#E08A78" stroke-width="1"/><path d="M6 26q4-7 8 0z" fill="#FFE0B8" stroke="#E0A878" stroke-width="1"/><path d="M18 14h10l-2 12h-6z" fill="#E8604F"/><path d="M19 14q4-6 8 0" stroke="#4A5275" stroke-width="1.2" fill="none"/></g>'; };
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
   PHẦN 1c · BẢN ĐỒ HÀNH TRÌNH · phong cách giấy cắt dán + thủy mặc
   Việt Nam ở trên, bay qua biển, xuống dần tới Nhật Bản.
   ========================================================= */
var MAPW=360, MAPH=1240;
var MPOS={0:[100,140],1:[262,226],2:[104,520],3:[258,618],4:[102,718],5:[258,818],6:[102,918],7:[258,1006],8:[170,1168]};
function mapDefs(){
  return '<defs>'+
   '<filter id="stk" x="-25%" y="-25%" width="150%" height="150%"><feMorphology in="SourceAlpha" operator="dilate" radius="2.6" result="d"/><feFlood flood-color="#FFFDF6"/><feComposite in2="d" operator="in" result="w"/>'+
     '<feGaussianBlur in="d" stdDeviation="2.4" result="b"/><feOffset in="b" dx="1.5" dy="3.5" result="o"/><feFlood flood-color="#3A2A10" flood-opacity=".3"/><feComposite in2="o" operator="in" result="sh"/>'+
     '<feMerge><feMergeNode in="sh"/><feMergeNode in="w"/><feMergeNode in="SourceGraphic"/></feMerge></filter>'+
   '<filter id="paper"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 .45 0 0 0 0 .36 0 0 0 0 .2 0 0 0 .09 0"/></filter>'+
   '<linearGradient id="ink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4E5D6C" stop-opacity=".55"/><stop offset="1" stop-color="#4E5D6C" stop-opacity="0"/></linearGradient>'+
   '<linearGradient id="inkg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3F6B4C" stop-opacity=".5"/><stop offset="1" stop-color="#3F6B4C" stop-opacity="0"/></linearGradient>'+
   '<linearGradient id="inkf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7D8B97" stop-opacity=".38"/><stop offset=".75" stop-color="#7D8B97" stop-opacity=".06"/><stop offset="1" stop-color="#7D8B97" stop-opacity="0"/></linearGradient>'+
   '<linearGradient id="inkn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#34414D" stop-opacity=".6"/><stop offset=".7" stop-color="#34414D" stop-opacity=".12"/><stop offset="1" stop-color="#34414D" stop-opacity="0"/></linearGradient>'+
   '<linearGradient id="inkgn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2F5A3E" stop-opacity=".62"/><stop offset=".7" stop-color="#2F5A3E" stop-opacity=".14"/><stop offset="1" stop-color="#2F5A3E" stop-opacity="0"/></linearGradient>'+
   '<radialGradient id="vig" cx=".5" cy=".5" r=".75"><stop offset=".6" stop-color="#6B4A1E" stop-opacity="0"/><stop offset="1" stop-color="#6B4A1E" stop-opacity=".38"/></radialGradient>'+
   '<linearGradient id="mist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>'+
   '<linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#A9CFD3"/><stop offset="1" stop-color="#7FB2BC"/></linearGradient>'+
   '<linearGradient id="fuji" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5A6FA8"/><stop offset="1" stop-color="#8FA0C9"/></linearGradient>'+
     '</defs>';
}
function inkRange(x,y,w,h,peaks,grad,seed){
  /* dãy núi khép kín, chân núi thoải dần xuống, không cắt thẳng */
  var pts=[[x,y]], n=peaks, s=seed||1;
  for(var i=0;i<n;i++){ var px=x+w*(i+.5)/n, ph=h*(0.6+0.4*Math.abs(Math.sin((i+1)*s*1.7))); var vx=x+w*(i+1)/n;
    pts.push([px-w/(n*3.2), y-ph*.55],[px, y-ph],[px+w/(n*3.2), y-ph*.5]); if(i<n-1) pts.push([vx, y-ph*.32]); }
  pts.push([x+w,y]);
  var d='M'+pts[0][0]+' '+pts[0][1];
  for(var k=1;k<pts.length;k++){ var p=pts[k], q=pts[k-1]; d+=' Q'+((q[0]+p[0])/2).toFixed(1)+' '+(Math.min(q[1],p[1])-2).toFixed(1)+' '+p[0].toFixed(1)+' '+p[1].toFixed(1); }
  d+=' Q'+(x+w/2)+' '+(y+10)+' '+x+' '+y+'Z';
  return '<path d="'+d+'" fill="url(#'+grad+')"/><path d="'+d.replace(/Z$/,'')+'" fill="none" stroke="#3E4A55" stroke-opacity=".22" stroke-width="1.2"/>';
}
function birds(x,y,cls){ return '<g class="bird '+(cls||'')+'" transform="translate('+x+' '+y+')"><g fill="none" stroke="#3E4A55" stroke-width="1.6" stroke-linecap="round"><path d="M0 0q4-4 8 0q4-4 8 0"/><path d="M14 8q3-3 6 0q3-3 6 0"/><path d="M-10 10q3-3 6 0q3-3 6 0"/></g></g>'; }
function waves(){ var h='<g stroke="#fff" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".7">'; var rows=[[340,[20,110,200,290]],[366,[60,150,245,320]],[392,[30,100,215,300]],[418,[70,170,260,330]],[446,[25,120,210,305]]];
  rows.forEach(function(r){ r[1].forEach(function(x){ h+='<path class="wv" d="M'+x+' '+r[0]+'q5-4 10 0t10 0"/>'; }); }); return h+'</g>'; }
function star5(cx,cy,r,fill){ var p=''; for(var i=0;i<10;i++){ var a=-Math.PI/2+i*Math.PI/5, rr=i%2?r*.4:r; p+=(i?'L':'M')+(cx+rr*Math.cos(a)).toFixed(2)+' '+(cy+rr*Math.sin(a)).toFixed(2); } return '<path d="'+p+'Z" fill="'+fill+'"/>'; }
function bamboo(x,y,h){ var s=''; for(var i=0;i<3;i++){ var xx=x+i*6; s+='<path d="M'+xx+' '+y+'v-'+(h-i*6)+'" stroke="#5E8F4A" stroke-width="2.6" stroke-linecap="round"/>'; for(var k=1;k<4;k++){ var yy=y-k*(h/4)-i*2; s+='<path d="M'+xx+' '+yy+'q8-4 13 1q-8 3-13-1zM'+xx+' '+(yy+3)+'q-8-4-12 1q7 3 12-1z" fill="#7DB35F"/>'; } } return '<g>'+s+'</g>'; }
function sakura(x,y,s){ s=s||1; return '<g transform="translate('+x+' '+y+') scale('+s+')"><path d="M0 22q2-14-6-24M0 10q6-8 14-10" stroke="#7A5A48" stroke-width="2.4" fill="none" stroke-linecap="round"/>'+
  '<circle cx="-8" cy="-6" r="9" fill="#F6BFD0"/><circle cx="4" cy="-10" r="10" fill="#F9CCDA"/><circle cx="15" cy="-3" r="8" fill="#F6BFD0"/><circle cx="-1" cy="2" r="7" fill="#FBD8E3"/>'+
  '<g fill="#E58AA8"><circle cx="-6" cy="-8" r="1.4"/><circle cx="6" cy="-12" r="1.4"/><circle cx="14" cy="-4" r="1.4"/><circle cx="0" cy="0" r="1.2"/></g></g>'; }
function pine(x,y){ return '<g transform="translate('+x+' '+y+')"><path d="M0 20v-8" stroke="#6B4A2E" stroke-width="3"/><path d="M-14 12h28l-14-12zM-11 4h22l-11-11zM-8-4h16l-8-10z" fill="#3E6B4E"/></g>'; }
function lmk(n,c){
  var x=MPOS[n][0], y=MPOS[n][1], g='<g filter="url(#stk)" transform="translate('+x+' '+(y-28)+') scale(.8)">';
  if(n===0){ /* Tràng An, Ninh Bình */
    g+='<path d="M-64 28Q-62-24-46-40Q-34-52-28-24Q-24-6-16 28Z" fill="#5C8A66"/><path d="M-22 28Q-18-46-2-72Q16-50 20 28Z" fill="#3F6B4C"/><path d="M14 28Q20-20 36-38Q52-26 58 28Z" fill="#6E9A72"/>'+
      '<path d="M-44-34q6 10 2 30M-4-62q8 20 4 52M34-30q6 12 2 30" stroke="#2E5238" stroke-width="2" fill="none" opacity=".55"/>'+
      '<path d="M-68 22Q0 10 68 22V34H-68Z" fill="#8EC1CF"/><path d="M-50 27q8-3 16 0M10 26q8-3 16 0" stroke="#fff" stroke-width="1.4" fill="none"/>'+
      '<path d="M-8 22h22l-4 5h-14z" fill="#8E5A2B"/><path d="M2 22v-10" stroke="#8E5A2B" stroke-width="1.5"/><path d="M2 12l8 9h-8z" fill="#F4E3C3"/>'+
      '<g transform="translate(-40 6)"><rect x="-12" y="-4" width="24" height="18" fill="#C9B79A"/><path d="M-4 14v-9q4-5 8 0v9z" fill="#4A3A2A"/><path d="M-17-4h34l-5-7h-24z" fill="#8E3A2B"/><path d="M-12-11h24l-4-6h-16z" fill="#A9453A"/></g>'+
      '';
  }
  if(n===1){ /* Trường học và máy bay sắp đi */
    g+=bamboo(-66,28,40)+
      '<rect x="-48" y="-12" width="84" height="40" fill="#FFF7E3" stroke="#B9A98A"/><path d="M-54-12h96l-8-13h-80z" fill="#2F6FA8"/><rect x="-14" y="8" width="16" height="20" fill="#8E5A2B"/><path d="M-6 8v20" stroke="#5B3A1C"/>'+
      '<g fill="#8FC3F0" stroke="#fff"><rect x="-41" y="-5" width="10" height="9"/><rect x="-27" y="-5" width="10" height="9"/><rect x="5" y="-5" width="10" height="9"/><rect x="19" y="-5" width="10" height="9"/><rect x="-41" y="11" width="10" height="9"/><rect x="19" y="11" width="10" height="9"/></g>'+
      '<g transform="translate(26 -48) rotate(-16)"><path d="M-30 0q0-6 8-6h38q12 0 16 6-4 6-16 6h-38q-8 0-8-6z" fill="#fff" stroke="#6B7FA8" stroke-width="1.6"/><path d="M-28-4l-8-14h8l10 13zM-4 3l-12 17h9L10 3z" fill="'+c+'"/><g fill="#8FC3F0"><circle cx="-8" cy="-1" r="1.7"/><circle cx="0" cy="-1" r="1.7"/><circle cx="8" cy="-1" r="1.7"/><path d="M19-4h6l4 4h-10z"/></g></g>';
  }
  if(n===2){ /* Quầy nhận thẻ cư trú ở sân bay */
    g+='<rect x="-46" y="-34" width="92" height="62" rx="4" fill="#EAF0FA" stroke="#9FB2E6" stroke-width="2"/><rect x="-46" y="-46" width="92" height="15" rx="3" fill="#23306B"/><text y="-35" text-anchor="middle" font-size="10" font-weight="800" fill="#fff" font-family="M PLUS Rounded 1c,Hiragino Sans,sans-serif">入国審査</text>'+
      '<circle cx="-24" cy="-10" r="7" fill="#F7D5B5"/><path d="M-31-11q7-11 14 0z" fill="#23306B"/><path d="M-36 12q2-14 12-14t12 14z" fill="#2F4BD8"/><rect x="-52" y="10" width="104" height="18" rx="2" fill="#B98A5A"/><rect x="-52" y="10" width="104" height="5" fill="#D6A878"/>'+
      '<g transform="translate(16 -12) rotate(6)"><rect x="-21" y="-14" width="42" height="28" rx="3" fill="#fff" stroke="'+c+'" stroke-width="2.4"/><rect x="-16" y="-9" width="12" height="16" rx="1.5" fill="#C9D3FB"/><path d="M1-7h15M1-1h12M1 5h14" stroke="'+c+'" stroke-width="2"/></g>';
  }
  if(n===3){ /* Nhà mái tranh Shirakawa-go */
    g+='<path d="M-46 22L0-54L46 22Z" fill="#9A7B4F"/><g stroke="#7A5E38" stroke-width="1.2" opacity=".8"><path d="M-36 14L0-44M-24 18L0-30M36 14L0-44M24 18L0-30M-40 8h80M-30-6h60M-18-22h36"/></g>'+
      '<path d="M-46 22L0-54L46 22" fill="none" stroke="#5E4628" stroke-width="2.4"/>'+
      '<rect x="-32" y="6" width="64" height="24" fill="#F4EFE4"/><g stroke="#4A3A2A" stroke-width="2"><path d="M-32 6h64M-32 18h64M-16 6v24M0 6v24M16 6v24"/></g>'+
      '<rect x="-12" y="-14" width="10" height="9" fill="#FFE08A"/><rect x="2" y="-14" width="10" height="9" fill="#FFE08A"/><path d="M-44 20l-6 6M44 20l6 6" stroke="#fff" stroke-width="2" opacity=".8"/>';
  }
  if(n===4){ /* Nhà máy */
    g+='<rect x="22" y="-52" width="11" height="42" fill="#9AA6B8"/><rect x="22" y="-46" width="11" height="6" fill="#E8604F"/><g class="smoke"><circle cx="27" cy="-60" r="6" fill="#E3E6EE"/><circle cx="34" cy="-69" r="5" fill="#E3E6EE"/></g>'+
      '<path d="M-50 28V-10l24-16v16l24-16v16l24-16v16h20v38z" fill="#DCE3EE" stroke="#6B7FA8" stroke-width="2" stroke-linejoin="round"/><g fill="#8FC3F0"><rect x="-42" y="-2" width="14" height="9"/><rect x="-22" y="-2" width="14" height="9"/><rect x="22" y="-2" width="14" height="9"/></g>'+
      '<rect x="-4" y="4" width="20" height="24" fill="#4A5275"/><path d="M-4 10h20M-4 16h20M-4 22h20" stroke="#8C93B0"/>'+
      '<g transform="translate(-32 20)"><path d="M-13 4q0-15 13-15t13 15z" fill="#F4B63B" stroke="#C98A12" stroke-width="1.6"/><path d="M-17 4h34v4h-34z" fill="#F4B63B" stroke="#C98A12" stroke-width="1.4"/><path d="M0-11v9" stroke="#C98A12" stroke-width="2"/></g>';
  }
  if(n===5){ /* Phố có tháp Tokyo */
    g+='<g transform="translate(18 0)"><path d="M-14 28L-2-74h4L14 28z" fill="#E8533A"/><g fill="#fff"><path d="M-10 6h20l-1-6h-18zM-6-26h12l-1-6h-10zM-3-52h6l-.5-6h-5z"/></g><path d="M-14 28L0-16 14 28M-9 8L0-40 9 8" stroke="#B23A28" stroke-width="1" fill="none"/><rect x="-8" y="-20" width="16" height="5" fill="#C9D3E6"/></g>'+
      '<rect x="-52" y="-6" width="26" height="34" fill="#F4E3E9" stroke="#B9A0A8"/><rect x="-24" y="-18" width="22" height="46" fill="#FFF7E3" stroke="#B9A0A8"/>'+
      '<g fill="#8FB6E8"><rect x="-48" y="0" width="6" height="6"/><rect x="-36" y="0" width="6" height="6"/><rect x="-48" y="12" width="6" height="6"/><rect x="-20" y="-12" width="6" height="6"/><rect x="-10" y="-12" width="6" height="6"/><rect x="-20" y="2" width="6" height="6"/></g>'+
      '<path d="M40 28V2" stroke="#4A5275" stroke-width="2"/><rect x="36" y="-12" width="8" height="16" rx="2" fill="#2C2730"/><circle cx="40" cy="-8" r="2" fill="#E8604F"/><circle cx="40" cy="0" r="2" fill="#14A874"/>'+
      '<g stroke="#2F4BD8" stroke-width="1.6" fill="none"><circle cx="-44" cy="34" r="4"/><circle cx="-32" cy="34" r="4"/><path d="M-44 34l5-6h5l3 6"/></g>';
  }
  if(n===6){ /* Kōban và tấm khiên */
    g+='<rect x="-46" y="-20" width="66" height="48" fill="#F1F4FA" stroke="#8C93B0" stroke-width="1.6"/><path d="M-52-20h78l-6-12h-66z" fill="#23306B"/><circle cx="-13" cy="-26" r="4" fill="#F4B63B"/><rect x="-36" y="-14" width="46" height="11" rx="2" fill="#2F4BD8"/><text x="-13" y="-5.5" text-anchor="middle" font-size="8.5" font-weight="8" fill="#fff" font-family="sans-serif">KOBAN</text>'+
      '<rect x="-38" y="3" width="16" height="13" fill="#8FC3F0"/><rect x="-14" y="2" width="17" height="26" fill="#8FC3F0" stroke="#6B7FA8"/><circle cx="12" cy="4" r="3.5" fill="#E8604F" class="glow"/>'+
      '<path d="M38-22l19 7v15q0 18-19 27Q19 18 19 0v-15z" fill="'+c+'" stroke="#fff" stroke-width="3"/><path d="M29 0l7 7 12-14" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  if(n===7){ /* Ngân hàng và heo tiết kiệm */
    g+='<path d="M-50-18L-14-44L22-18z" fill="#2F6FA8"/><circle cx="-14" cy="-28" r="6" fill="#F4B63B"/><rect x="-46" y="-18" width="64" height="6" fill="#23506F"/><g fill="#EAF0FA" stroke="#9FB2E6"><rect x="-42" y="-12" width="9" height="32"/><rect x="-27" y="-12" width="9" height="32"/><rect x="-11" y="-12" width="9" height="32"/><rect x="4" y="-12" width="9" height="32"/></g><rect x="-50" y="20" width="72" height="8" fill="#23506F"/>'+
      '<g transform="translate(36 10)"><path d="M-12 12v7h6v-6M8 12v7h6v-9" fill="#E58AA8"/><ellipse rx="21" ry="15" fill="#F6AFC2" stroke="#D9799A" stroke-width="1.8"/><path d="M8-14l3-8 6 9z" fill="#E58AA8"/><ellipse cx="19" cy="1" rx="5" ry="6" fill="#E58AA8"/><circle cx="10" cy="-4" r="1.8" fill="#4A2A3A"/><path d="M-7-13h12" stroke="#8E3A5A" stroke-width="2.4" stroke-linecap="round"/></g><circle cx="35" cy="-22" r="8" fill="#F4B63B" stroke="#C98A12" stroke-width="2"/><text x="35" y="-18.5" text-anchor="middle" font-size="9.5" font-weight="8" fill="#7A53" font-family="sans-serif">¥</text>';
  }
  if(n===8){ /* Núi Phú Sĩ · mặt trời mọc */
    g+='<circle cx="26" cy="-46" r="22" fill="#E8533A"/><path d="M-66 28L-16-40Q0-52 16-40L66 28Z" fill="url(#fuji)"/><path d="M-16-40Q0-52 16-40L8-30L2-36L-4-28L-10-34Z" fill="#fff"/>'+
      '<path d="M-40 28q20-16 40 0q20-16 40 0" stroke="#fff" stroke-width="1.5" fill="none" opacity=".6"/>'+sakura(-56,10,.8)+sakura(54,14,.7);
  }
  return g+'</g>';
}
function fogSVG(n){ var x=MPOS[n][0], y=MPOS[n][1]-52;
  return '<g class="fog" transform="translate('+x+' '+y+') scale(.8)"><ellipse cx="0" cy="30" rx="96" ry="44" fill="#FBF8EF" opacity=".97"/><circle cx="-48" cy="2" r="36" fill="#FBF8EF"/><circle cx="0" cy="-20" r="44" fill="#FFFDF7"/><circle cx="50" cy="0" r="34" fill="#FBF8EF"/><circle cx="-14" cy="20" r="34" fill="#FFFDF7"/>'+
    '<g fill="none" stroke="#C9C2AE" stroke-width="2" stroke-linecap="round"><path d="M-58 8q12-16 26-2q-9 9-16 2q-2-5 2-6"/><path d="M10-18q14-16 28 0q-9 9-17 2q-2-5 2-6"/><path d="M-20 40q34 10 60-2"/></g></g>'; }
function segPath(a,b){ var A=MPOS[a],B=MPOS[b], my=(A[1]+B[1])/2; return 'M'+A[0]+' '+(A[1]+10)+' C'+A[0]+' '+my+' '+B[0]+' '+my+' '+B[0]+' '+(B[1]-76); }
function mapBg(){
  var h='<rect width="360" height="1240" fill="#E8D9B5"/><rect width="360" height="1240" filter="url(#paper)"/>'+
    /* Việt Nam: đồng lúa, thủy mặc */
    '<path d="M0 0H360V320Q270 300 180 316T0 312Z" fill="#DCE6C2" opacity=".85"/>'+
    inkRange(-30,250,260,120,4,'inkf',2)+inkRange(150,262,240,110,3,'inkf',5)+inkRange(-20,300,200,96,3,'inkg',3)+inkRange(190,306,190,86,3,'inkgn',7)+
    '<rect x="0" y="260" width="360" height="40" fill="url(#mist)"/>'+birds(40,70)+birds(250,120,'b2')+
    '<g stroke="#B9CE93" stroke-width="2" opacity=".9">'+[0,1,2,3,4].map(function(i){ return '<path d="M150 '+(272+i*8)+'h90"/>'; }).join('')+'</g>'+
    /* Biển */
    '<path d="M0 312Q90 296 180 314T360 306V486Q270 470 180 484T0 480Z" fill="url(#sea)"/>'+waves()+''+
    '<g class="boat"><g transform="translate(172 398) rotate(24)"><path d="M-32 0q0-6 8-6h40q12 0 17 6-5 6-17 6h-40q-8 0-8-6z" fill="#fff" stroke="#6B7FA8" stroke-width="1.6"/><path d="M-29-4l-9-14h8l11 13zM-4 3l-13 19h10L11 3z" fill="#2F4BD8"/><path d="M0-5l-7-11h7L9-5z" fill="#8FA4EA"/><g fill="#8FC3F0"><circle cx="-10" cy="-1" r="1.6"/><circle cx="-3" cy="-1" r="1.6"/><circle cx="4" cy="-1" r="1.6"/><circle cx="11" cy="-1" r="1.6"/></g></g></g>'+
    '<g fill="#fff" opacity=".8"><path d="M52 384q-12 0-12-9t11-9q3-11 14-9 8-6 15 2 12-1 13 9 7 1 6 9t-11 7z"/><path d="M240 446q-10 0-10-7t9-7q3-9 12-7 7-5 13 2 10-1 11 7 6 1 5 7t-9 5z"/></g>'+
    /* La bàn */
    '<g transform="translate(312 358)" opacity=".85"><circle r="22" fill="#F7EED6" stroke="#8E6A3A" stroke-width="1.5"/><path d="M0-20L5 0 0 20-5 0z" fill="#8E3A2B"/><path d="M-20 0L0 5 20 0 0-5z" fill="#4A5275"/><text y="-24" text-anchor="middle" font-size="9" font-weight="700" fill="#8E3A2B" class="mtxt">B</text></g>'+
    /* Nhật Bản: núi thủy mặc, rừng thông, hoa anh đào */
    '<path d="M0 480Q120 464 240 484T360 476V1240H0Z" fill="#EEE6CC"/>'+
    inkRange(-40,640,170,140,3,'inkf',4)+inkRange(-30,690,140,100,2,'inkn',6)+inkRange(230,750,170,150,3,'inkf',8)+inkRange(250,800,140,100,2,'inkn',3)+
    inkRange(-40,950,170,140,3,'inkf',9)+inkRange(-30,1000,140,96,2,'inkn',2)+inkRange(220,1060,180,140,3,'inkf',5)+inkRange(250,1110,140,90,2,'inkn',7)+
    '<rect x="0" y="760" width="360" height="46" fill="url(#mist)"/><rect x="0" y="1010" width="360" height="46" fill="url(#mist)"/>'+birds(270,540,'b3')+birds(60,860,'b2')+
    pine(30,600)+pine(326,700)+pine(22,820)+pine(336,920)+pine(30,1040)+
    sakura(316,560,.9)+sakura(38,690,.8)+sakura(320,790,.85)+sakura(42,890,.8)+sakura(318,990,.85)+sakura(62,1090,.9)+pine(318,1100)+
    '<path d="M300 1200Q270 1150 300 1110Q320 1080 300 1050" stroke="#9CC5D2" stroke-width="5" fill="none" opacity=".6" stroke-linecap="round"/>'+
    /* Khung bản đồ */
    '<rect width="360" height="1240" fill="url(#vig)"/>'+
    '<g transform="translate(318 1150) rotate(-6)"><rect x="-22" y="-22" width="44" height="44" rx="4" fill="none" stroke="#B8322A" stroke-width="2.4"/><rect x="-18" y="-18" width="36" height="36" rx="2" fill="#B8322A" opacity=".9"/><g fill="#FFF3E6" font-size="14" font-weight="800" text-anchor="middle" font-family="M PLUS Rounded 1c,Hiragino Sans,sans-serif"><text x="8" y="-2">日</text><text x="8" y="14">本</text><text x="-8" y="-2">旅</text><text x="-8" y="14">行</text></g></g>'+
    '<rect x="6" y="6" width="348" height="1228" rx="14" fill="none" stroke="#6B4A22" stroke-width="3"/><rect x="12" y="12" width="336" height="1216" rx="10" fill="none" stroke="#8E6A3A" stroke-width=".8" stroke-dasharray="3 4"/>'+
    '<g transform="translate(180 30)"><path d="M-58-12h116l-8 12 8 12h-116l8-12z" fill="#8E3A2B"/><text y="5" text-anchor="middle" font-size="12" font-weight="800" fill="#FFF3D6" class="mtxt">VIỆT NAM</text></g>'+
    '<g transform="translate(180 1218)"><path d="M-66-12h132l-8 12 8 12h-132l8-12z" fill="#8E3A2B"/><text y="5" text-anchor="middle" font-size="12" font-weight="800" fill="#FFF3D6" class="mtxt">NHẬT BẢN</text></g>'+
    '<text x="96" y="344" text-anchor="middle" font-size="11" font-weight="800" fill="#2E5A70" class="mtxt" opacity=".85">BAY SANG NHẬT</text>';
  return h;
}
function mapHTML(){
  var cur = !startDone() ? 0 : (nextTarget()?nextTarget().n:8);
  var reached=function(n){ return n===0 || aiOpen(n); };
  var svg='<svg viewBox="0 0 '+MAPW+' '+MAPH+'" class="dmap__svg" aria-hidden="true">'+mapDefs()+mapBg();
  for(var n=0;n<8;n++){ var d=segPath(n,n+1), on=reached(n+1);
    svg+='<path d="'+d+'" stroke="#B9A27A" stroke-width="2.5" stroke-dasharray="2 8" fill="none" stroke-linecap="round" opacity=".7"/>'+(on?'<path d="'+d+'" stroke="#5A3E14" stroke-opacity=".25" stroke-width="6" fill="none" stroke-linecap="round" transform="translate(1 2)"/><path d="'+d+'" stroke="#F4B63B" stroke-width="4" fill="none" stroke-linecap="round" class="pathon"/>':''); }
  for(var k=0;k<=8;k++){ var a=aiOf(k); svg+=lmk(k, a.col||'#2F4BD8'); }
  for(var k2=1;k2<=8;k2++){ if(!reached(k2)) svg+=fogSVG(k2); }
  svg+='</svg>';
  var h='<div class="dmap" id="dmap">'+svg;
  for(var i=0;i<=8;i++){
    var a=aiOf(i), p=MPOS[i], open=reached(i)&&(i===0||BUILT[i]), sealed=i===0?startDone():!!S.seals[i];
    var code = i===0?'CHUẨN BỊ':(i===8?'ĐÍCH':'TRẠM '+pad(i));
    var act=(open?'ai':'locked');
    h+='<button class="mhit" style="left:'+((p[0]-50)/MAPW*100)+'%;top:'+((p[1]-96)/MAPH*100)+'%;width:'+(100/MAPW*100)+'%;height:'+(82/MAPH*100)+'%" data-act="'+act+'" data-n="'+i+'" aria-label="'+esc(a.vn)+'"></button>';
    var cls='mnode'+(open?'':' lock')+(i===cur&&!sealed?' cur':'')+(sealed?' done':'');
    h+='<button class="'+cls+'" style="left:'+(p[0]/MAPW*100)+'%;top:'+(p[1]/MAPH*100)+'%;--nc:'+(a.col||'#2F4BD8')+';--nc2:'+shade(a.col||'#2F4BD8')+'" data-act="'+act+'" data-n="'+i+'">'+
      '<small>'+code+'</small><b>'+esc(i===0?'Lên đường':a.vn)+'</b>'+
      (sealed&&i>0?'<span class="mseal">'+sealSVG(a.badge?a.badge.k:a.k,30)+'</span>':'')+
      (!open?'<span class="mlock">'+icon('lock',12)+'</span>':'')+'</button>';
    if(open && !sealed && a.boss && i===cur){ h+='<span class="mboss" style="left:'+((p[0]+(p[0]<180?52:-52))/MAPW*100)+'%;top:'+((p[1]-62)/MAPH*100)+'%">'+av(a.boss)+'</span>'; }
  }
  var cp=MPOS[cur];
  h+='<span class="mhau" style="left:'+((cp[0]+(cp[0]<180?-72:72))/MAPW*100)+'%;top:'+((cp[1]-50)/MAPH*100)+'%">'+av('hau','cheer')+'<i>'+cloudSVG('#fff')+'</i></span>';
  return h+'</div>';
}
