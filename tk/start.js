/* TK · Hành trang sang Nhật · tk/start.js · KHỞI ĐỘNG MODULE (nạp sau cùng)
   ES5, biến toàn cục dùng chung giữa các tệp tk/*.js; thứ tự nạp xem index.html. */
/* khởi động (luôn nạp sau cùng) */
var TK_GO = PS.goParam();
NAV.start(location.pathname);   /* PS1.3.55: bỏ ?demo, ?go khỏi địa chỉ; đếm mục lịch sử cho nút ‹ */
if(TK_OK){
  if(S.seals[8] && !S.done.f4){ S.done.f4=S.seals[8]; save(true); }   /* ai đã về đích trước khi có "Ca trực của Senpai" thì vẫn giữ vé */
  if(ASK_DEMO) PS.demoAsk(function(ok){ if(ok) enterDemo(); else location.replace(location.pathname); });
  else if(WANT_DEMO && !S.demo) enterDemo();
  else if(!S.gate){
    /* lần đầu vào module sau khi qua cổng ở trang chủ: mở màn sổ hành trình như TK13 */
    S.onb=1; S.gate=1; S.d.firstRun=1; markDay(); save(true);
    gateIntro(function(){ render(true); toast(openAll() ? 'Đã mở sẵn tất cả các trạm và chặng. Bạn muốn vào đâu trước cũng được.' : 'Chào bạn! Mình lên đường thôi!'); });
  }
  else { S.onb=1; markDay(); markVisit();
    if(TK_GO && ACTS[TK_GO] && actOpen(TK_GO)){ var gv={v:'act', id:TK_GO}; NAV.go(gv); V=gv; } /* PS1.3.55 (ý 24): Học tiếp mở thẳng chặng */
    render(true); }
}
