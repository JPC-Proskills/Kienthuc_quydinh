/* =========================================================
   HÀNH TRANG SANG NHẬT (HP05 · Kiến thức quy định) · CẤU HÌNH
   Mật khẩu vào khóa, phiên bản, tên hiển thị.
   Trang tĩnh nên ai mở mã nguồn cũng đọc được mật khẩu; đây chỉ là khóa nhẹ.
   ========================================================= */
var PS_CONFIG = {
  APP: 'Hành trang sang Nhật',
  APP_VER: '1.4.0',          /* sửa khóa thì đổi số này, VERSION trong sw.js và các ?v= trong index.html */
  KEY: 'hp05.',              /* tiền tố nơi lưu bài trên máy; đổi là mất bài đã lưu */
  DEMO_PASS: '',
  TEACHERS: [],
  PATHS: ['Thực tập sinh', 'Ikusei Shuro', 'Kỹ năng đặc định', 'Chưa rõ'],
  MODULES: [
    /* pass    : học theo thứ tự, xong chặng trước mới mở chặng sau
       passAll : mở sẵn tất cả các trạm, chặng, hoạt động
       Không phân biệt chữ hoa, chữ thường, dấu và khoảng trắng. */
    { id: 'tk', code: 'HP05', title: 'Hành trang sang Nhật', state: 'ready',
      pass: ['dao'], passAll: ['oden', 'おでん', 'オデン'], total: 26, ver: 'TK18.0' }
  ]
};
