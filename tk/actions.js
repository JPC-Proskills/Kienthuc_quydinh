/* TK · Hành trang sang Nhật · tk/actions.js · THAO TÁC: một bộ nghe click cho cả module
   Tách từ TK13 (một tệp) sang Proskills PS1.2.1. ES5, biến toàn cục dùng chung giữa các tệp tk/*.js; thứ tự nạp xem index.html. */
/* =========================================================
   PHẦN 8 · THAO TÁC
   ========================================================= */
/* PS1.4.46 · Thời gian đọc lời giải: từ lúc bấm chọn đáp án tới lúc bấm sang bước tiếp (hoặc "Thử chọn lại").
   Chỉ tính khi màn hình đang mở; quá 5 phút thì tính 5 phút. Lưu theo bước: x.rd tổng giây, x.rdn số lần, x.rdw giây đọc sau khi chọn sai (Thử chọn lại).
   Không gửi giờ bấm, chỉ gửi tổng giây trong hồ sơ (tk/evidence.js · reads). */
var RD_ANS={cls:1,tf:1,veh:1,sign:1,pick:1,ch2:1,sw:1,mcq:1,spa:1,vans:1,cq:1,costq:1,sitCheck:1}, RD_END={nextStep:1,swNext:1,vnext:1,retry:1}, RD_MARK=null;
function rdPause(){
  if(!RD_MARK || RD_MARK.at===null) return;
  RD_MARK.ms+=performance.now()-RD_MARK.at;
  RD_MARK.at=null;
}
function rdTrack(a){
  if(typeof CUR==='undefined' || !CUR || !CUR.id || S.demo) { RD_MARK=null; return; }
  var key=CUR.id+'.'+CUR.i;
  if(RD_ANS[a]){ RD_MARK={k:key, ms:0, at:document.hidden?null:performance.now()}; return; }
  if(RD_END[a] && RD_MARK && RD_MARK.k===key){
    rdPause();
    var sec=Math.min(300, Math.round(RD_MARK.ms/1000));
    var x=xs(CUR.id,CUR.i); x.rd=(x.rd||0)+sec; x.rdn=(x.rdn||0)+1; if(a==='retry') x.rdw=(x.rdw||0)+sec;
    RD_MARK=null;
  }
}
document.addEventListener('visibilitychange', function(){
  if(document.hidden) rdPause();
  else if(RD_MARK && RD_MARK.at===null) RD_MARK.at=performance.now();
});
document.addEventListener('click', function(e){
  var t=e.target.closest('[data-act]'); if(!t) return;
  var a=t.getAttribute('data-act'), n=+t.getAttribute('data-n'), i=+t.getAttribute('data-i'), j=+t.getAttribute('data-j');
  try{ rdTrack(a); }catch(err){}
  if(a!=='nb' && a!=='nbTab' && a!=='nbClose' && nbOpen && !t.closest('#nb')) closeNb(true);
  if(askOpen && !t.closest('#ask') && a!=='ask') closeAsk(true);
  switch(a){
    case 'relock': PS.relock(); break;
    case 'home': if(nbOpen) closeNb(true); V.scroll=0; go('home'); break;
    case 'bkOpen': case 'bkClose': case 'bkTurn': case 'bkDel': bookAct(a,i); break;
    case 'ai': go('ai',{n:n}); break;
    case 'open': go('act',{id:t.getAttribute('data-id')}); break;
    case 'locked': toast(!BUILT[n] ? 'Trạm này chưa làm xong, bạn chờ bản sau nhé.' : (!startDone() ? 'Hoàn thành điểm Lên đường để mở trạm này.' : 'Qua trạm '+aiOf(n-1).vn+' và nhận huy hiệu để mở trạm này.')); break;
    case 'lockedAct': toast('Xong chặng trước để mở chặng này nhé.'); break;
    case 'nextStep': nextStep(); break;
    case 'prevStep': prevStep(); break;
    case 'need': if(t.classList.contains('need')) gotoNeed(t.getAttribute('data-q')); break;
    case 'carPrev': carMove(-1); break;
    case 'carNext': carMove(1); break;
    case 'one': oneNext(); break;
    case 'cls': clsPick(i,j); break;
    case 'tf': var x=xs(CUR.id,CUR.i); x.a=x.a||{}; x.a[i]=t.getAttribute('data-v')==='1'; sfx(x.a[i]===CUR.s.items[i].a?'ok':'no'); save(); drawStep(); break;
    case 'speak': speak(t.getAttribute('data-t')); break;
    case 'pace': S.d.pace=n; save(true); updateNav();
      if($('#nbBody .ps-set')){ $$('#nbBody [data-act="pace"]').forEach(function(b){ b.classList.toggle('sel', +b.getAttribute('data-n')===n); }); var pl=$('#paceLn'); if(pl) pl.innerHTML=paceLine(); var pst=$('.ps-srow[data-k="pace"] .ps-srow__st'); if(pst) pst.textContent=pace()+' trạm/ngày'; }
      else drawNb(S.d.seen); break;
    case 'cerTap': cerTap(); break;
    case 'rd': rideAns(+t.getAttribute('data-j')); break;
    case 'rdn': rideNext(); break;
    case 'hs': hsDo(t.getAttribute('data-j')); break;
    case 'dt': dtDo(t.getAttribute('data-j')); break;
    case 'xl': xlDo(t.getAttribute('data-j')); break;
    case 'lg': lgDo(t.getAttribute('data-j')); break;
    case 'sp': spDo(t.getAttribute('data-j')); break;
    case 'noi': noiDo(t.getAttribute('data-j')); break;
    case 'sign': signAns(i,j); break;
    case 'scn': scnTap(t.getAttribute('data-k')); break;
    case 'mood': var cid=t.getAttribute('data-c'), ms=CHAR[cid].moods, mi=(+t.getAttribute('data-m')+1)%ms.length; t.setAttribute('data-m',mi); t.innerHTML=av(cid,ms[mi]); sfx('tap'); break;
    case 'soi': xs(CUR.id,CUR.i).soi=1; save(); drawStep(); break;
    case 'pick': branchPick(i); break;
    case 'retry': branchRetry(); break;
    case 'ch2': chatTwo(i); break;
    case 'seg': segTap(i); break;
    case 'sw': swAnswer(t.getAttribute('data-v')); break;
    case 'swNext': swNext(); break;
    case 'chip': chipTap(i,j); break;
    case 'sitCheck': sitCheck(i); break;
    case 'gd': callAct(t.getAttribute('data-k'), t.getAttribute('data-i')); break;
    case 'rcf': rcTap(t.getAttribute('data-k')); break;
    case 'ord': ordTap(i); break;
    case 'tikOpen': tikOpen(t.getAttribute('data-u')); return;
    case 'mcq': mcqPick(i,j); break;
    case 'sl': slTap(t.getAttribute('data-k')); break;
    case 'sla': slPick(+t.getAttribute('data-i')); break;
    case 'sln': slNext(); break;
    case 'exp': expTap(t.getAttribute('data-k')); break;
    case 'spot': spotOpen(t.getAttribute('data-k')); break;
    case 'spa': spotAns(j); break;
    case 'vwatched': vWatched(); break;
    case 'vans': vAns(j); break;
    case 'vnext': vNext(); break;
    case 'sosSave': sosSave(); break;
    case 'ticket': openTicket(); break;
    case 'ticketSave': ticketSave(); break;
    case 'ask': if(askOpen) closeAsk(); else openAsk(); break;
    case 'askClose': closeAsk(); break;
    case 'askCh': askCh=t.getAttribute('data-k')||null; drawAskBody(); $('#ask').scrollTo(0,0); break;
    case 'askGo': closeAsk(true); go('ai',{n:n}); break;
    case 'demoExit': exitDemo(); break;
    case 'rep': if(nbOpen) closeNb(true); $$('.ov').forEach(function(o){ o.remove(); }); go('rep'); break;
    case 'pdf': makePDF(); break;
    case 'printA4': buildA4(); document.body.classList.add('printa4'); setTimeout(function(){ window.print(); },300); break;
    case 'goalk': goalPick(t.getAttribute('data-k')); break;
    case 'layer': layerTap(i); break;
    case 'ginSkip': if(GINF) GINF(); break;
    case 'dlgOpen': S.d.dlgOpen=+t.getAttribute('data-n'); render(false); break;
    case 'trnSkip': endTransition(); break;
    case 'bayBo': bayXong(); break;
    case 'bayLai': bayChieu(null,n); break;
    case 'redoAsk': redoAsk(t.getAttribute('data-id')); break;
    case 'redoGo': redoGo(t.getAttribute('data-id')); break;
    case 'costq': costAns(j); break;
    case 'print': window.print(); break;
    case 'brag': brag(); break;
    case 'tourNext': tourI++; showTour(); break;
    case 'tourSkip': endTour(); break;
    case 'rmDay': var r=remind(), k=r.d.indexOf(i); if(k>=0){ if(r.d.length>1) r.d.splice(k,1); } else r.d.push(i); r.d.sort(); save(); t.classList.toggle('sel', r.d.indexOf(i)>=0); var gg=$('#rmG'); if(gg) gg.href=gcalUrl(); break;
    case 'rmIcs': rmIcs(); break;
    case 'doNow': var did=t.getAttribute('data-id'), st=stOf(did); st.i=i; save(); go('act',{id:did}); break;
    case 'chest': openChest(n); break;
    case 'claim': claim(n); break;
    case 'closeOv': $$('.ov').forEach(function(o){ o.remove(); }); break;
    case 'nb': S.d.nbTab='cd'; openNb(); break; /* PS1.3.25: nút Sổ tay mở thẻ Cài đặt trước */
    case 'nbClose': closeNb(); break;
    case 'nbTab': S.d.nbTab=t.getAttribute('data-t'); save(); drawNb(S.d.seen); break;
    case 'full': toggleFull(); break;
  }
});
document.addEventListener('keydown', function(e){
  if(e.key==='Escape'){ if($('.ov')) $$('.ov').forEach(function(o){ o.remove(); }); else if(askOpen) closeAsk(); else if(nbOpen) closeNb(); else if(tourI>=0) endTour(); }
  if((e.key==='Enter'||e.key===' ') && e.target && e.target.getAttribute && e.target.getAttribute('role')==='button' && e.target.hasAttribute('data-act')){ e.preventDefault(); e.target.click(); }
});
document.addEventListener('pointerdown', function(e){ if($('#toast').classList.contains('show') && !e.target.closest('#toast')) hideToast(); });

