# Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

- **Thư mục:** `ex12/`
- **Công nghệ:** HTML5, CSS3, JavaScript
- **Chức năng chính:**
  - Hiển thị tờ lịch bloc (Năm, Tháng, Ngày, Thứ trong tuần) bằng `Date` và `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })`.
  - Tự động hiển thị lời chào theo giờ hiện tại (`Chào buổi sáng!`, `Chào buổi chiều!`, `Chào buổi tối!`).
  - Tra cứu ngày bất kỳ qua form và cập nhật giao diện không cần tải lại trang (`event.preventDefault()`).
