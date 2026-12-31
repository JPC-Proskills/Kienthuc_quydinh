# Hành trang sang Nhật · Kiến thức quy định (HP05)

Quy định pháp luật VN-NB. Khóa e-learning chạy riêng trên GitHub Pages: https://jpc-proskills.github.io/Kienthuc_quydinh/

- `config.js`: mật khẩu vào khóa (`pass` học theo thứ tự, `passAll` mở sẵn tất cả), phiên bản.
- `tk/content.js`: chữ và nội dung khóa học. `tk/gate.js`: trang bắt đầu (cài ứng dụng, điền thông tin, xác thực thiết bị).
- `tk/device.js`: mã thiết bị và trạng thái xác thực; khi nối với hệ thống của giáo viên chỉ cần sửa tệp này.
- `tk/scene.js`: màn vào trạm và hình động. `tk/book.js`: sổ hành trình. `core/shin-live.js`: Shin cử động.
- `core/`: phần lưu bài, sao lưu, cài đặt, cài thành ứng dụng.

Mỗi lần sửa khóa, đổi cùng một số phiên bản ở `APP_VER` (config.js), `VERSION` (sw.js) và các `?v=` trong index.html để máy học viên nhận bản mới.

Bài làm lưu trên máy học viên, tách riêng với Proskills Hub.
