# 📌 NHẬT KÝ CẬP NHẬT HỆ THỐNG & HỒ SƠ THIẾT KẾ UML (NGÀY 06/12/2026)
> **Dự án:** Hệ Thống Quản Lý & Đặt Lịch Phòng Khám Đa Khoa CarePlus+ (`PhongKham2026`)  
> **Mục đích tài liệu:** Tổng hợp toàn bộ các tính năng mới phát triển, bản vá lỗi kỹ thuật, cải tiến UI/UX và trọn bộ hồ sơ phân tích thiết kế UML (Use Case, Đặc tả Use Case, Biểu đồ tuần tự) đã hoàn thiện trong ngày 06/12/2026.

---

## 📑 MỤC LỤC
1. [Phát Triển Tính Năng Mới Cho Quản Trị Viên / Lễ Tân](#1-phát-triển-tính-năng-mới-cho-quản-trị-viên--lễ-tân)
2. [Khắc Phục Lỗi Phiên Đăng Nhập (Cookie 4KB Overflow) Khi Tải Ảnh Avatar](#2-khắc-phục-lỗi-phiên-đăng-nhập-cookie-4kb-overflow-khi-tải-ảnh-avatar)
3. [Tinh Gọn Khu Vực Liên Hệ & Tích Hợp Bản Đồ Vị Trí Phòng Khám](#3-tinh-gọn-khu-vực-liên-hệ--tích-hợp-bản-đồ-vị-trí-phòng-khám)
4. [Tổng Hợp Bộ Hồ Sơ Phân Tích & Thiết Kế Hệ Thống (UML & Báo Cáo Đồ Án)](#4-tổng-hợp-bộ-hồ-sơ-phân-tích--thiết-kế-hệ-thống-uml--báo-cáo-đồ-án)

---

## 1. Phát Triển Tính Năng Mới Cho Quản Trị Viên / Lễ Tân

* **Tệp cập nhật:** [`src/app/admin/page.tsx`](file:///d:/PhongKham2026/src/app/admin/page.tsx), [`src/app/globals.css`](file:///d:/PhongKham2026/src/app/globals.css), [`src/app/api/appointments/assign/route.ts`](file:///d:/PhongKham2026/src/app/api/appointments/assign/route.ts), [`src/app/api/appointments/reassign/route.ts`](file:///d:/PhongKham2026/src/app/api/appointments/reassign/route.ts).
* **Chi tiết tính năng:**
  1. **Tìm kiếm nhanh & Click xem chi tiết cuộc hẹn:**
     * Bổ sung thanh tìm kiếm theo *Họ tên bệnh nhân*, *Số điện thoại*, *Email* hoặc *Mã phiếu hẹn (`PK-...`)* ngay trên Bảng tổng hợp lịch hẹn.
     * Nhấp chuột vào bất kỳ dòng lịch hẹn nào sẽ mở **Modal Hồ sơ chi tiết cuộc hẹn & Tiếp đón bệnh nhân**.
  2. **Xem thông tin cá nhân bệnh nhân & Điều phối tại chỗ:**
     * Hiển thị đầy đủ Họ tên, SĐT (kèm nút gọi nhanh & sao chép 1 chạm), Email và Ghi chú triệu chứng ban đầu bệnh nhân khai báo khi đặt lịch.
     * Hỗ trợ trực tiếp các nghiệp vụ: **Phân công / Thay đổi bác sĩ phụ trách**, **Đổi ngày/khung giờ khám** (có kiểm tra chống trùng lịch), **Xác nhận lịch khám (`CONFIRMED`)**, **Hủy lịch hẹn (`CANCELLED`)** và **Khôi phục lịch chờ**.
  3. **In Phiếu Tiếp Đón & Xác Nhận Khám Bệnh (PDF / Máy in):**
     * Thiết kế mẫu **Phiếu Tiếp Đón & Xác Nhận Khám Bệnh** chuẩn y khoa (quốc hiệu phòng khám, mã phiếu `PK-...`, buồng khám/chuyên khoa, bác sĩ phụ trách, giờ hẹn, phí khám niêm yết, thông tin hành chính người bệnh, hướng dẫn vào buồng khám và chữ ký 2 bên).
     * Cấu hình CSS `@media print` chuyên biệt tại [`src/app/globals.css`](file:///d:/PhongKham2026/src/app/globals.css) giúp in đúng tờ phiếu sạch đẹp mà không dính giao diện nền.

---

## 2. Khắc Phục Lỗi Phiên Đăng Nhập (Cookie 4KB Overflow) Khi Tải Ảnh Avatar

* **Nguyên nhân gốc rễ:** Khi bệnh nhân tải ảnh đại diện trực tiếp từ máy tính (dạng chuỗi `Base64` nặng > `4KB`), việc lưu nguyên trường `avatarUrl` vào HTTP Cookie `phongkham_session_user` vượt quá giới hạn `4096 bytes` của trình duyệt khiến Cookie bị từ chối lưu.
* **Giải pháp đã triển khai:**
  * Tối ưu hóa payload Cookie chỉ lưu định danh gọn nhẹ `{ id, role, doctorId }` (`< 120 bytes`) trên cả 4 API:
    * [`src/app/api/auth/login/route.ts`](file:///d:/PhongKham2026/src/app/api/auth/login/route.ts)
    * [`src/app/api/auth/profile/route.ts`](file:///d:/PhongKham2026/src/app/api/auth/profile/route.ts)
    * [`src/app/api/auth/register/route.ts`](file:///d:/PhongKham2026/src/app/api/auth/register/route.ts)
    * [`src/app/api/auth/switch-role/route.ts`](file:///d:/PhongKham2026/src/app/api/auth/switch-role/route.ts)
  * Dữ liệu đầy đủ (bao gồm `avatarUrl` Base64) vẫn được hàm `getCurrentUser()` truy vấn trực tiếp từ CSDL SQLite trả về cho giao diện.
  * Đồng bộ tự động thanh [`RoleSwitcherBanner.tsx`](file:///d:/PhongKham2026/src/components/layout/RoleSwitcherBanner.tsx) theo `pathname`.

---

## 3. Tinh Gọn Khu Vực Liên Hệ & Tích Hợp Bản Đồ Vị Trí Phòng Khám

* **Tệp cập nhật:** [`src/components/layout/Footer.tsx`](file:///d:/PhongKham2026/src/components/layout/Footer.tsx) và [`src/app/page.tsx`](file:///d:/PhongKham2026/src/app/page.tsx).
* **Nội dung cải tiến:**
  * Thiết kế lại phần Liên hệ / Chân trang theo bố cục **3 cột tinh gọn, đúng trọng tâm**: *Thương hiệu & Lối tắt chính* — *Hotline, Địa chỉ & Giờ làm việc* — *Bản đồ tương tác Google Maps vị trí phòng khám (Hoàng Mai, Hà Nội)* kèm liên kết mở chỉ đường.
  * Lược bỏ khối Hotline trùng lặp cuối trang chủ và các liên kết nội bộ dư thừa, tránh bị nút nổi `CareBot AI` che khuất nội dung.

---

## 4. Tổng Hợp Bộ Hồ Sơ Phân Tích & Thiết Kế Hệ Thống (UML & Báo Cáo Đồ Án)

Toàn bộ các tệp sơ đồ chuẩn **Draw.io (`.drawio`)** và tài liệu đặc tả đã được tạo sẵn trong thư mục gốc của dự án:

| STT | Hạng mục tài liệu / Sơ đồ UML | Tên tệp trong dự án | Ghi chú nội dung |
| :---: | :--- | :--- | :--- |
| **1** | **Sơ đồ Use Case Tổng Quát Toàn Hệ Thống** | [`usecase_tong_quat.drawio`](file:///d:/PhongKham2026/usecase_tong_quat.drawio) | 3 Tác nhân, 18 Use Case (đã cập nhật *Quản lý và điều phối lịch hẹn* & *Tra cứu thông tin lịch hẹn*). |
| **2** | **Sơ đồ Use Case Tổng Quát — Bệnh Nhân** | [`usecase_benh_nhan.drawio`](file:///d:/PhongKham2026/usecase_benh_nhan.drawio) | Sơ đồ Use Case riêng của tác nhân Bệnh nhân. |
| **3** | **Sơ đồ Use Case Tổng Quát — Bác Sĩ** | [`usecase_bac_si.drawio`](file:///d:/PhongKham2026/usecase_bac_si.drawio) | Sơ đồ Use Case riêng của tác nhân Bác sĩ. |
| **4** | **Sơ đồ Use Case Tổng Quát — Quản Trị Viên** | [`usecase_quan_tri_vien.drawio`](file:///d:/PhongKham2026/usecase_quan_tri_vien.drawio) | Sơ đồ Use Case riêng của tác nhân Quản trị viên / Lễ tân. |
| **5** | **Bộ Use Case Phân Rã — Bệnh Nhân (5 Tab)** | [`usecase_phan_ra_benh_nhan.drawio`](file:///d:/PhongKham2026/usecase_phan_ra_benh_nhan.drawio) | 5 biểu đồ phân rã: *Đặt lịch*, *Tư vấn AI*, *Theo dõi & hủy lịch*, *Bệnh án & đơn thuốc*, *Thông tin cá nhân*. |
| **6** | **Bộ Use Case Phân Rã — Bác Sĩ (3 Tab)** | [`usecase_phan_ra_bac_si.drawio`](file:///d:/PhongKham2026/usecase_phan_ra_bac_si.drawio) | 3 biểu đồ phân rã: *Quản lý hàng chờ*, *Khám lâm sàng & Kê đơn*, *Báo bận đột xuất*. |
| **7** | **Bộ Use Case Phân Rã — Quản Trị Viên (5 Tab)** | [`usecase_phan_ra_quan_tri_vien.drawio`](file:///d:/PhongKham2026/usecase_phan_ra_quan_tri_vien.drawio) | 5 biểu đồ phân rã: *Điều phối lịch hẹn*, *Đổi bác sĩ khẩn*, *Thống kê*, *Quản lý khoa*, *Quản lý bác sĩ*. |
| **8** | **Đặc Tả Chi Tiết 18 Use Case (Bảng 2.1 – 2.18)** | [`DAC_TA_USECASE.md`](file:///d:/PhongKham2026/DAC_TA_USECASE.md) | 18 bảng đặc tả chuẩn mẫu báo cáo Word (8 hàng/bảng). |
| **9** | **Bộ 10 Biểu Đồ Tuần Tự (Sequence Diagrams)** | [`bieu_do_tuan_tu.drawio`](file:///d:/PhongKham2026/bieu_do_tuan_tu.drawio) | 10 tab biểu đồ tuần tự mô hình ECB (`:Tác nhân` – `:Giao diện` – `:Ctrl` – `:CSDL`) kèm khung `alt` / `opt`. |
