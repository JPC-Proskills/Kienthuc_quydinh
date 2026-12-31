/* Hành trang sang Nhật · tk/device.js · XÁC THỰC THIẾT BỊ (nạp trước tk/engine.js)
   Hiện tại chạy tay: máy học viên tạo mã thiết bị, học viên gửi mã cho thầy cô, thầy cô gửi lại mã mở khóa (config.js: pass, passAll).
   Khi nối Teacher Hub chỉ cần đổi tệp này, giao diện ở tk/gate.js giữ nguyên:
     request(info)  gửi yêu cầu lên Hub (như core/device.js của Oden Hub), info = {teacher}, hồ sơ lấy từ PS.learnerIdentity()
     confirm(code)  thay bằng việc hỏi trạng thái; Hub duyệt thì gọi approve()
     approved()     máy này đã được duyệt chưa
   Lưu ở ps.device.hp05 = {id, code, at, teacher, ok}. Không nằm trong tệp sao lưu, nên máy mới luôn phải xác thực lại. */
var TKDevice=(function(){
  'use strict';
  var KEY='ps.device.hp05', AZ='ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  function rec(){ var r=PS.get(KEY,null); return r && typeof r==='object' ? r : null; }
  function bytes(n){ var a=new Uint8Array(n), i; try{ window.crypto.getRandomValues(a); }catch(e){ for(i=0;i<n;i++) a[i]=Math.floor(Math.random()*256); } return Array.prototype.slice.call(a); }
  function request(info){
    var r=rec()||{};
    if(!r.id){ r.id=bytes(16).map(function(b){ return (b<16?'0':'')+b.toString(16); }).join(''); r.code=bytes(6).map(function(b){ return AZ.charAt(b%AZ.length); }).join('').replace(/^(...)/,'$1-'); }
    r.teacher=info.teacher; r.at=Date.now(); PS.set(KEY,r); return r;
  }
  function approve(how){ var r=rec()||{}; r.ok=Date.now(); r.how=how||''; PS.set(KEY,r); }
  function message(){
    var r=rec()||{}, p=PS.profile();
    return ['Em chào '+(r.teacher||'thầy cô')+' ạ. Em xin xác thực thiết bị để học khóa '+PS.mod(TK_ID).title+' (HP05).','Họ và tên: '+p.name,'Lớp: '+p.cls,'Diện: '+p.path,'Email Teams: '+p.teamsEmail,'Mã thiết bị: '+r.code].join('\n');
  }
  return {
    record:rec, request:request, approve:approve, message:message,
    confirm:function(code){ if(!PS.tryPass('tk',code)) return false; approve('code'); return true; },
    approved:function(){ var r=rec(); return !!(r && r.ok); }
  };
})();
