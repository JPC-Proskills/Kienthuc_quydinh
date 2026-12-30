/* Hành trang sang Nhật · tk/gate.js · TRANG NHẬP MẬT KHẨU
   Chỉ vẽ khi chưa qua cổng (TK_OK sai). Mật khẩu nằm ở config.js: pass (theo thứ tự), passAll (mở sẵn tất cả). */
(function(){
  if(TK_OK) return;
  var p=PS.profile(), mod=PS.mod(TK_ID);
  document.body.classList.add('tk-gate');
  APP.innerHTML='<div class="gate"><div class="gate__hero" aria-hidden="true">'+av('hau','hi')+'<span>'+cloudSVG('#fff')+'</span></div>'+
    '<p class="gate__k">'+esc(COURSE)+'</p><h1>'+esc(mod.title)+'</h1><p class="gate__d">Luật Nhật Bản, luật cư trú và luật Việt Nam, qua một hành trình từ Việt Nam sang Nhật Bản.</p><p class="supnote">Học liệu hỗ trợ cho môn học trên lớp</p>'+
    '<form class="card gate__f" id="gateForm" novalidate><div class="form" style="margin-top:0">'+
      '<label>Mật khẩu<input class="inp" id="gPass" type="text" maxlength="30" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Thầy cô đọc trên lớp"></label>'+
      '<label>Họ và tên<input class="inp" id="gName" maxlength="40" autocomplete="name" placeholder="Ghi trên sổ hành trình và vé hoàn thành" value="'+esc(p.name==='Bạn'?'':p.name)+'"></label>'+
      '<div class="gate__r"><label>Lớp<input class="inp" id="gCls" maxlength="20" autocomplete="off" value="'+esc(p.cls)+'"></label>'+
      '<label>Diện<select class="inp" id="gPath"><option value="">Chọn diện</option>'+PS.cfg.PATHS.map(function(x){ return '<option'+(p.path===x?' selected':'')+'>'+esc(x)+'</option>'; }).join('')+'</select></label></div>'+
    '</div><p class="gate__e" id="gErr" role="alert"></p><button class="btn btn--full" type="submit">Vào học '+icon('next',18)+'</button></form>'+
    '<p class="gate__n">Bài làm tự lưu trên máy này. <button type="button" class="btn--link" id="gRestore">Khôi phục từ bản sao lưu</button></p></div>';
  function val(id){ return document.getElementById(id).value.trim(); }
  function err(id,t){ document.getElementById('gErr').textContent=t; document.getElementById(id).focus(); }
  document.getElementById('gateForm').addEventListener('submit',function(e){
    e.preventDefault();
    var v=val('gPass'), name=val('gName'), all;
    if(!v) return err('gPass','Nhập mật khẩu để vào học nhé.');
    if(!PS.tryPass(TK_ID,v)) return err('gPass','Mật khẩu chưa đúng. Bạn thử lại hoặc hỏi thầy cô nhé.');
    all=PS.openAll();   /* mở sẵn tất cả: không bắt điền tên */
    if(!name && !all) return err('gName','Bạn điền họ và tên nhé.');
    PS.setProfile({name:name||'Bạn', cls:val('gCls'), path:val('gPath')});
    location.reload();
  });
  document.getElementById('gRestore').addEventListener('click',function(){ PS.restorePick(); });
})();
