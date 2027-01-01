/* Hành trang sang Nhật · tk/gate.js · TRANG BẮT ĐẦU: 1 cài ứng dụng · 2 điền thông tin · 3 xác thực thiết bị
   Chỉ vẽ khi chưa qua cổng (TK_OK sai). Phần gửi và duyệt mã nằm ở tk/device.js. */
(function(){
  if(TK_OK) return;
  var SKIP='ps.hp05.noapp', editing=false, sent=false;
  var phone=/iPad|iPhone|iPod|Android/i.test(navigator.userAgent) || (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
  var hasWork=!!PS.load(TK_ID);
  document.body.classList.add('tk-gate');
  function infoOk(){ var p=PS.profile(), r=TKDevice.record(); return !!(p.name && p.dob && p.cls && p.path && p.teamsEmail && r && r.teacher); }
  function appOk(){ return PS.standalone() || !phone || hasWork || !!PS.get(SKIP,0); }
  function step(n,t,st,body){
    return '<li class="gst gst--'+st+'"><div class="gst__h"><i>'+(st==='done'?icon('check',18,3):n)+'</i><h2>'+t+'</h2>'+(st==='done'&&n===2?'<button type="button" class="gst__e" data-g="edit">Sửa</button>':'')+'</div>'+(body?'<div class="gst__b">'+body+'</div>':'')+'</li>';
  }
  function sel(id,opts,cur,ph){ return '<select class="inp" id="'+id+'"><option value="">'+ph+'</option>'+opts.map(function(x){ return '<option'+(x===cur?' selected':'')+'>'+esc(x)+'</option>'; }).join('')+'</select>'; }
  function sApp(){
    if(appOk()) return step(1,'Cài ứng dụng','done', PS.standalone()||hasWork||PS.get(SKIP,0)?'':'<p>Bạn đang dùng máy tính nên không bắt buộc cài. <button type="button" class="gst__a" data-pwa="install">Cách cài ứng dụng</button></p>');
    return step(1,'Cài ứng dụng','now','<div data-pwa-step><p>Cài lên màn hình chính để mở nhanh, học được cả khi mất mạng và không bị mất bài.</p>'+
      '<button type="button" class="btn btn--full" data-pwa="install" data-pwa-step-action>'+icon('download',18)+' Cài ứng dụng</button><p data-pwa-step-done hidden>Đã cài xong ứng dụng.</p>'+
      '<p data-pwa-launch hidden>Bạn mở biểu tượng <b>'+esc(PS.cfg.APP)+'</b> trên màn hình chính để làm tiếp nhé.</p></div>'+
      '<button type="button" class="gst__a" data-g="noapp">Không cài được? Học trên trình duyệt</button>');
  }
  function sInfo(){
    if(!appOk()) return step(2,'Điền thông tin','wait');
    if(infoOk() && !editing) { var p0=PS.profile(); return step(2,'Điền thông tin','done','<p><b>'+esc(p0.name)+'</b>, lớp '+esc(p0.cls)+', '+esc(TKDevice.record().teacher)+' phụ trách</p>'); }
    var p=PS.profile(), r=TKDevice.record()||{}, T1=PS.teachers().map(function(t){ return t[0]; });
    return step(2,'Điền thông tin','now','<form id="gInfo" novalidate>'+
      '<label>Họ và tên<input class="inp" id="gName" maxlength="60" autocomplete="name" placeholder="Nguyễn Văn An" value="'+esc(p.name==='Bạn'?'':p.name)+'"></label>'+
      '<label>Ngày sinh<input class="inp" id="gDob" type="date" autocomplete="bday" value="'+esc(p.dob)+'"></label>'+
      '<label>Email Teams của trường<input class="inp" id="gMail" type="email" maxlength="78" autocomplete="email" autocapitalize="none" spellcheck="false" placeholder="ten@kaizen.edu.vn" value="'+esc(p.teamsEmail)+'"></label>'+
      '<div><label>Lớp<input class="inp" id="gCls" maxlength="20" autocomplete="off" value="'+esc(p.cls)+'"></label></div><label>Bạn đi Nhật theo diện nào?'+sel('gPath',PS.cfg.PATHS,p.path,'Chọn diện')+'</label>'+
      '<label>Thầy cô phụ trách'+(T1.length?sel('gTch',T1,r.teacher,'Chọn thầy cô'):'<input class="inp" id="gTch" maxlength="60" autocomplete="off" placeholder="Ví dụ: cô Lan" value="'+esc(r.teacher||'')+'">')+'</label>'+
      '<p class="gate__e" id="gErr" role="alert"></p><button class="btn btn--full" type="submit">Lưu và lấy mã thiết bị</button></form>');
  }
  function sDev(){
    if(!appOk() || !infoOk() || editing) return step(3,'Xác thực thiết bị','wait');
    var r=TKDevice.record(), re=TKDevice.approved();   /* re: máy đã xác thực, chỉ đổi chế độ học */
    return step(3,re?'Nhập mã mở khóa':'Xác thực thiết bị','now',(re?'<p>Máy này đã xác thực. Bạn nhập mã thầy cô gửi để vào lại khóa học.</p>':
      '<p>Gửi mã này cho <b>'+esc(r.teacher)+'</b>. Thầy cô xác nhận xong sẽ gửi lại cho bạn một mã mở khóa.</p>'+
      '<div class="gcode"><small>Mã thiết bị của bạn</small><b>'+esc(r.code)+'</b></div>'+
      '<div class="gate__r"><button type="button" class="btn" data-g="send">Gửi mã</button><button type="button" class="btn btn--soft" data-g="copy">Chép tin nhắn</button></div>'+
      '<p class="gwait'+(sent?' on':'')+'" role="status">'+(sent?'<i></i><i></i><i></i> Đang chờ thầy cô xác nhận. Bạn có thể đóng ứng dụng và quay lại sau.':'')+'</p>')+
      '<form id="gConfirm" novalidate><label>Mã mở khóa thầy cô gửi lại<input class="inp" id="gPass" maxlength="30" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false"></label>'+
      '<p class="gate__e" id="gErr" role="alert"></p><button class="btn btn--full" type="submit">Xác nhận và vào học</button></form>');
  }
  function say(){
    if(!appOk()) return 'Chào bạn, mình là Shin! Trước hết, bạn cài ứng dụng vào máy nhé.';
    if(!infoOk() || editing) return hasWork ? 'Bài bạn đã làm vẫn còn nguyên. Bạn điền thông tin để xác thực máy này nhé.' : 'Cho mình biết bạn là ai nhé. Điền một lần là xong!';
    return TKDevice.approved() ? 'Máy của bạn quen rồi. Nhập mã là vào học được ngay!' : 'Sắp xong rồi! Bạn gửi mã cho thầy cô là mình lên đường được.';
  }
  function draw(){
    APP.innerHTML='<div class="gate"><header class="gate__top"><p class="gate__k">'+esc(COURSE)+'</p><h1>'+esc(PS.mod(TK_ID).title)+'</h1><p class="gate__d">Học liệu hỗ trợ cho môn học trên lớp</p>'+
      '<div class="gate__hero"><span class="gate__pic">'+sceneSVG(8)+'</span><span class="gate__shin">'+hau('hi','wave hop')+'</span><p class="gate__say" role="status">'+say()+'</p></div></header>'+
      '<ol class="gsts">'+sApp()+sInfo()+sDev()+'</ol>'+
      '<p class="gate__n"><button type="button" data-g="restore">Khôi phục từ bản sao lưu</button><button type="button" data-g="teacher">Dành cho giáo viên</button></p></div>';
    wire(); if(PS.pwaRefresh) PS.pwaRefresh();
  }
  function val(id){ return document.getElementById(id).value.trim(); }
  function err(id,t){ document.getElementById('gErr').textContent=t; document.getElementById(id).focus(); }
  function copy(t){
    function old(){ var a=document.createElement('textarea'); a.value=t; a.style.cssText='position:fixed;top:0;opacity:0'; document.body.appendChild(a); a.select(); var ok=false; try{ ok=document.execCommand('copy'); }catch(e){} a.remove(); return ok; }
    function done(ok){ if(ok) waiting(); PS.toast(ok?'Đã chép tin nhắn. Bạn dán vào Teams để gửi thầy cô nhé.':'Máy chưa chép được. Bạn chụp màn hình mã này gửi thầy cô nhé.'); }
    if(navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(t).then(function(){ done(true); },function(){ done(old()); }); else done(old());
  }
  function waiting(){ sent=true; var w=document.querySelector('.gwait'); if(w && !w.classList.contains('on')){ w.className='gwait on'; w.innerHTML='<i></i><i></i><i></i> Đang chờ thầy cô xác nhận. Bạn có thể đóng ứng dụng và quay lại sau.'; } var r=TKDevice.record(); if(r && !r.sent){ r.sent=Date.now(); PS.set('ps.device.hp05',r); } }
  function enter(){ var s=document.querySelector('.gate__say'); document.querySelectorAll('.gst').forEach(function(e){ e.className='gst gst--done'; }); if(s) s.textContent='Xác thực xong rồi. Mình lên đường thôi!'; setTimeout(function(){ location.reload(); }, noMotion()?0:900); }
  function wire(){
    var f=document.getElementById('gInfo'), c=document.getElementById('gConfirm');
    if(f) f.addEventListener('submit',function(e){
      e.preventDefault();
      var name=val('gName'), dob=val('gDob'), mail=val('gMail'), sid=PS.teamsSid(mail), tch=val('gTch');
      if(name.split(/\s+/).length<2) return err('gName','Bạn điền đủ họ và tên nhé.');
      if(!dob || !PS.checkYear(dob.slice(0,4))) return err('gDob','Bạn kiểm tra lại ngày sinh nhé.');
      if(!sid) return err('gMail','Email Teams có đuôi @kaizen.edu.vn.');
      if(!val('gCls')) return err('gCls','Bạn điền tên lớp nhé.');
      if(!val('gPath')) return err('gPath','Bạn chọn diện của mình nhé.');
      if(!tch) return err('gTch','Bạn điền tên thầy cô phụ trách nhé.');
      PS.setProfile({name:name, dob:dob, by:dob.slice(0,4), teamsEmail:mail.toLowerCase(), sid:sid, cls:val('gCls'), path:val('gPath')});
      TKDevice.request({teacher:tch}); editing=false; draw(); var g=document.querySelector('.gst--now'); if(g) g.scrollIntoView({block:'center',behavior:noMotion()?'auto':'smooth'});
    });
    if(c) c.addEventListener('submit',function(e){
      e.preventDefault(); if(!val('gPass')) return err('gPass','Bạn nhập mã thầy cô gửi lại nhé.');
      if(!TKDevice.confirm(val('gPass'))) return err('gPass','Mã chưa đúng. Bạn xem lại tin nhắn của thầy cô nhé.');
      enter();
    });
  }
  APP.addEventListener('click',function(e){
    var b=e.target.closest('[data-g]'); if(!b) return; var a=b.getAttribute('data-g');
    if(a==='noapp'){ PS.set(SKIP,1); draw(); }
    else if(a==='edit'){ editing=true; draw(); }
    else if(a==='restore') PS.restorePick();
    else if(a==='copy') copy(TKDevice.message());
    else if(a==='send'){ var t=TKDevice.message(); if(navigator.share) navigator.share({text:t}).then(waiting,function(er){ if(!er || er.name!=='AbortError') copy(t); }); else copy(t); }
    else if(a==='teacher') PS.dialog({title:'Dành cho giáo viên', html:'<div class="ps-form"><label>Mật khẩu xem thử<input class="ps-inp" id="gAll" type="password" autocomplete="off"></label></div><p class="ps-small">Mở sẵn tất cả các trạm, không cần xác thực thiết bị.</p>', buttons:[
      {t:'Vào xem', cls:'ps-btn--go', fn:function(ov){ var v=ov.querySelector('#gAll').value;
        if(!PS.tryPass(TK_ID,v) || !PS.openAll()){ PS.relockQuiet(); PS.toast('Mật khẩu chưa đúng.'); return false; }
        TKDevice.approve('teacher'); if(PS.needProfile()) PS.setProfile({name:'Bạn'}); location.reload(); return true; }},
      {t:'Đóng', cls:'ps-btn--soft'}]});
  });
  sent=!!(TKDevice.record()||{}).sent;
  draw();
})();
