# 📌 NHẬT KÝ CẬP NHẬT THIẾT KẾ CSDL, ĐẶC TẢ BẢNG DỮ LIỆU & HOÀN THIỆN CHƯƠNG 3 (NGÀY 08/12/2026)

> **Dự án:** Hệ Thống Quản Lý & Đặt Lịch Phòng Khám Đa Khoa CarePlus+ (`PhongKham2026`)  
> **Ngày cập nhật:** `08/12/2026`  
> **Mục đích tài liệu:** Tổng hợp toàn bộ các hạng mục hoàn thiện trong phiên làm việc ngày 08/12/2026 gồm: Thiết kế Lược đồ Cơ sở dữ liệu quan hệ chuẩn `dbdiagram.io` (Draw.io, DBML, PNG 2x DPI), Bộ 9 bảng đặc tả cấu trúc CSDL chuẩn hóa để copy vào Word, và **Trọn bộ Chương 3: Xây dựng và Đánh giá hệ thống** kèm **17 ảnh chụp giao diện thực tế độ phân giải cao**.

---

## 📑 MỤC LỤC
1. [Thiết Kế Lược Đồ Cơ Sở Dữ Liệu Quan Hệ Chuẩn Mẫu dbdiagram.io](#1-thiết-kế-lược-đồ-cơ-sở-dữ-liệu-quan-hệ-chuẩn-mẫu-dbdiagramio)
2. [Chi Tiết 12 Mối Quan Hệ Khóa Ngoại (PK – FK) Trên Lược Đồ](#2-chi-tiết-12-mối-quan-hệ-khóa-ngoại-pk--fk-trên-lược-đồ)
3. [Chuẩn Hóa Bộ 9 Bảng Đặc Tả Cấu Trúc CSDL Tối Ưu Copy Vào Word](#3-chuẩn-hóa-bộ-9-bảng-đặc-tả-cấu-trúc-csdl-tối-ưu-copy-vào-word)
4. [Biên Soạn Trọn Bộ Chương 3: Xây Dựng Và Đánh Giá Hệ Thống (Kèm 17 Ảnh Giao Diện Thực Tế)](#4-biên-soạn-trọn-bộ-chương-3-xây-dựng-và-đánh-giá-hệ-thống-kèm-17-ảnh-giao-diện-thực-tế)
5. [Bảng Tổng Hợp Toàn Bộ Tệp Bàn Giao Ngày 08/12/2026](#5-bảng-tổng-hợp-toàn-bộ-tệp-bàn-giao-ngày-08122026)

---

## 1. Thiết Kế Lược Đồ Cơ Sở Dữ Liệu Quan Hệ Chuẩn Mẫu dbdiagram.io

Dựa trên cấu trúc thực tế của [`prisma/schema.prisma`](file:///d:/PhongKham2026/prisma/schema.prisma), lược đồ CSDL gồm **8 bảng dữ liệu** được thiết kế trực quan theo đúng phong cách hiện đại của `dbdiagram.io`:

* **Quy chuẩn trình bày trực quan:**
  * Khung bảng bo góc sáng rõ, thanh tiêu đề xanh đậm (`#1d5c96`) chữ trắng in đậm, các dòng thuộc tính xen kẽ màu nền dễ theo dõi.
  * Hiển thị rõ biểu tượng **Khóa chính (`🔑`)** tại trường `id`, biểu tượng **Liên kết khóa ngoại (`🔗`)** tại các trường tham chiếu (`userId`, `patientId`, `doctorId`, `specialtyId`, `appointmentId`, `medicalRecordId`) và kiểu dữ liệu SQL căn phải (`varchar`, `int`, `float`, `text`, `boolean`, `datetime`).
  * Đường nối quan hệ bo góc mềm, nối **chính xác từ dòng khóa chính (`id`) sang đúng dòng khóa ngoại tương ứng**, kèm ký hiệu đầu nối `|` (`1`) và `•` (`Nhiều`) — được định tuyến phẳng 4 cột **không có bất kỳ đường nối nào cắt chéo hay trùng lấp lên nhau**.
* **Các tệp lược đồ đã xuất bản:**
  1. **File gốc Draw.io (2 tab chỉnh sửa được):** [`luoc_do_csdl.drawio`](file:///d:/PhongKham2026/luoc_do_csdl.drawio)
     * *Tab 1:* Lược đồ CSDL chuẩn mẫu `dbdiagram.io` nguyên bản.
     * *Tab 2:* Lược đồ CSDL kèm tên bảng Tiếng Việt và nhãn bản số (`1` – `N`, `1` – `0..1`).
  2. **Mã nguồn DBML (tương thích trực tiếp `https://dbdiagram.io/d`):** [`luoc_do_csdl.dbml`](file:///d:/PhongKham2026/luoc_do_csdl.dbml)
  3. **Bộ 2 ảnh PNG độ phân giải 2x DPI tại thư mục `anh_luoc_do_csdl/`:**
     * [`01_luoc_do_csdl_dbdiagram.png`](file:///d:/PhongKham2026/anh_luoc_do_csdl/01_luoc_do_csdl_dbdiagram.png) — *Bản chuẩn mẫu `dbdiagram.io` nguyên bản*.
     * [`02_luoc_do_csdl_chi_tiet_1_n.png`](file:///d:/PhongKham2026/anh_luoc_do_csdl/02_luoc_do_csdl_chi_tiet_1_n.png) — *Bản kèm chú thích Tiếng Việt & bản số `1 – N`, `1 – 0..1`*.

---

## 2. Chi Tiết 12 Mối Quan Hệ Khóa Ngoại (PK – FK) Trên Lược Đồ

| STT | Bảng cha (`PK`) | Bảng con (`FK`) | Bản số | Hành vi toàn vẹn dữ liệu | Ý nghĩa nghiệp vụ |
| :-: | :--- | :--- | :---: | :--- | :--- |
| 1 | `User.id` | `DoctorInfo.userId` | `1 — 0..1` | `UNIQUE, ON DELETE CASCADE` | Liên kết tài khoản đăng nhập với hồ sơ chuyên môn bác sĩ. |
| 2 | `User.id` | `Notification.userId` | `1 — N` | `ON DELETE CASCADE` | Một người dùng nhận nhiều thông báo trên hệ thống. |
| 3 | `User.id` | `Appointment.patientId` | `1 — N` | `ON DELETE CASCADE` | Một bệnh nhân có thể đặt nhiều lịch hẹn khám bệnh. |
| 4 | `User.id` | `MedicalRecord.patientId` | `1 — N` | `ON DELETE CASCADE` | Lưu trữ lịch sử các hồ sơ bệnh án của bệnh nhân. |
| 5 | `Specialty.id` | `DoctorInfo.specialtyId` | `1 — N` | `ON DELETE CASCADE` | Một chuyên khoa quản lý nhiều bác sĩ chuyên trách. |
| 6 | `Specialty.id` | `Appointment.specialtyId` | `1 — N` | `ON DELETE CASCADE` | Mỗi phiếu đặt lịch gắn với một chuyên khoa khám. |
| 7 | `DoctorInfo.id` | `DoctorSchedule.doctorId` | `1 — N` | `ON DELETE CASCADE` | Một bác sĩ có nhiều khung ca trực theo thứ trong tuần. |
| 8 | `DoctorInfo.id` | `Appointment.doctorId` | `0..1 — N` | `NULLABLE, ON DELETE SET NULL` | Bác sĩ được phân công phụ trách các lịch hẹn khám. |
| 9 | `DoctorInfo.id` | `MedicalRecord.doctorId` | `1 — N` | `ON DELETE CASCADE` | Bác sĩ trực tiếp khám lâm sàng và lập hồ sơ bệnh án. |
| 10 | `Appointment.id` | `Notification.appointmentId` | `0..1 — N` | `NULLABLE, ON DELETE SET NULL` | Thông báo phát sinh gắn liền với sự kiện của lịch hẹn. |
| 11 | `Appointment.id` | `MedicalRecord.appointmentId` | `1 — 0..1` | `UNIQUE, ON DELETE CASCADE` | Mỗi ca hẹn khám hoàn tất sinh ra tối đa một bệnh án. |
| 12 | `MedicalRecord.id` | `Prescription.medicalRecordId` | `1 — N` | `ON DELETE CASCADE` | Một hồ sơ bệnh án bao gồm nhiều dòng thuốc kê đơn. |

---

## 3. Chuẩn Hóa Bộ 9 Bảng Đặc Tả Cấu Trúc CSDL Tối Ưu Copy Vào Word

Nhằm giúp quá trình đưa tài liệu vào quyển báo cáo Word đồng bộ tuyệt đối với phần *Đặc tả Use Case* trước đó (không bị vướng phông `Consolas` hay nền xám của thẻ code), toàn bộ đặc tả CSDL đã được xuất sẵn ở **2 định dạng song song**:

1. **Định dạng Markdown chuẩn VS Code Preview:** [`THIET_KE_CSDL.md`](file:///d:/PhongKham2026/THIET_KE_CSDL.md)
   * Bố cục thống nhất từ *Bảng 3.1* đến *Bảng 3.9* (1 bảng danh mục tổng quan + 8 bảng đặc tả chi tiết cấu trúc từng bảng: `STT | Tên trường | Kiểu dữ liệu | Khóa / Ràng buộc | Mô tả`).
   * Mở bằng `Ctrl + Shift + V` trong VS Code để copy từng bảng sang Word giống hệt thao tác copy Đặc tả Use Case.
2. **Định dạng HTML chuẩn *Times New Roman 13pt* + Kẻ sẵn viền đen:** [`BANG_DAC_TA_CSDL_WORD.html`](file:///d:/PhongKham2026/BANG_DAC_TA_CSDL_WORD.html)
   * Thiết lập sẵn CSS chuẩn đồ án tốt nghiệp (`font-family: "Times New Roman"`, `font-size: 13pt`, `border: 1px solid #000000`, tiêu đề bảng in nghiêng căn giữa).
   * Chỉ cần mở bằng trình duyệt Chrome/Edge, bôi đen toàn bộ 9 bảng rồi nhấn `Ctrl + C` → `Ctrl + V` vào Word là hoàn tất trong 1 lần dán.

---

## 4. Biên Soạn Trọn Bộ Chương 3: Xây Dựng Và Đánh Giá Hệ Thống (Kèm 17 Ảnh Giao Diện Thực Tế)

Hoàn thiện đầy đủ nội dung **CHƯƠNG 3: XÂY DỰNG VÀ ĐÁNH GIÁ HỆ THỐNG** bám sát đề cương chuẩn đồ án tốt nghiệp, kèm theo bộ **17 ảnh chụp giao diện thực tế (`1440x920 @ 1.5x DPI`)** từ chính hệ thống đang vận hành:

* **Tài liệu biên soạn hoàn chỉnh:**
  1. **Bản HTML Copy 1 chạm vào Word (nhúng sẵn cả 17 ảnh + phông *Times New Roman 13pt*):** [`CHUONG_3_COPY_WORD.html`](file:///d:/PhongKham2026/CHUONG_3_COPY_WORD.html)
  2. **Bản Markdown xem và chỉnh sửa trên VS Code:** [`CHUONG_3_XAY_DUNG_VA_DANH_GIA.md`](file:///d:/PhongKham2026/CHUONG_3_XAY_DUNG_VA_DANH_GIA.md)

* **Cấu trúc đề mục chi tiết đã triển khai trong Chương 3:**
  * **3.1 Quy trình xây dựng hệ thống**
    * *3.1.1 Các phần mềm và thư viện để xây dựng hệ thống* (VS Code & extensions ESLint, Prettier, Tailwind CSS IntelliSense, Prisma; Node.js & npm; các gói thư viện Front-end / Back-end thực tế trong `package.json`; SQLite & Prisma Studio; Git & GitHub).
    * *3.1.2 Khởi tạo dự án* (Quy trình 4 bước khởi tạo Next.js Full-stack, ánh xạ Prisma Schema & Seed dữ liệu 11 chuyên khoa – 32 bác sĩ, tổ chức cây thư mục mô-đun và vận hành kiểm thử).
  * **3.2 Xây dựng giao diện** *(mỗi giao diện đều đính kèm ảnh chụp thực tế, chú thích Hình 3.x và thuyết minh chi tiết bố cục, trải nghiệm UX & cách người dùng thao tác)*:
    * *3.2.1 Giao diện Trang chủ và Tra cứu thông tin phòng khám* (`Hình 3.1` → `Hình 3.4`).
    * *3.2.2 Giao diện Đăng ký và Đăng nhập tài khoản* (`Hình 3.5` → `Hình 3.6`).
    * *3.2.3 Giao diện Đặt lịch khám bệnh trực tuyến 3 bước* (`Hình 3.7`).
    * *3.2.4 Giao diện Phân hệ Bệnh nhân — Quản lý lịch hẹn, Bệnh án & Đơn thuốc điện tử* (`Hình 3.8` → `Hình 3.9`).
    * *3.2.5 Giao diện Phân hệ Bác sĩ — Hàng chờ khám, Khám lâm sàng & Kê đơn, Báo bận đột xuất* (`Hình 3.10` → `Hình 3.11`).
    * *3.2.6 Giao diện Phân hệ Quản trị viên và Lễ tân — Thống kê biểu đồ, Điều phối, Tiếp đón & In phiếu khám, Quản lý danh mục* (`Hình 3.12` → `Hình 3.15`).
  * **3.3 Xây dựng chức năng sử dụng Chatbot**
    * *3.3.1 Quy trình xử lý nghiệp vụ của Trợ lý ảo CareBot* (Chuẩn hóa tiếng Việt không dấu `removeVietnameseTones`, bộ lọc cảnh báo đỏ cấp cứu 115, chấm điểm trọng số triệu chứng theo khoa và truy vấn Top 3 bác sĩ giàu kinh nghiệm từ CSDL).
    * *3.3.2 Giao diện và trải nghiệm người dùng trên CareBot AI* (`Hình 3.16` Tư vấn triệu chứng & gợi ý bác sĩ, `Hình 3.17` Cảnh báo y tế khẩn cấp 115).
  * **3.4 Đánh giá tổng quan**
    * *3.4.1 Kết quả đạt được & Bảng tổng hợp kết quả kiểm thử chức năng cốt lõi* (*Bảng 3.10*).
    * *3.4.2 Hạn chế của hệ thống*.
    * *3.4.3 Hướng phát triển trong tương lai*.

* **Danh sách 17 ảnh chụp giao diện thực tế tại thư mục `anh_giao_dien_chuong_3/`:**
  1. [`01_trang_chu_hero.png`](file:///d:/PhongKham2026/anh_giao_dien_chuong_3/01_trang_chu_hero.png) — *Hình 3.1: Banner Trang chủ hệ thống CarePlus+*
  2. [`02_trang_chu_chuyen_khoa.png`](file:///d:/PhongKham2026/anh_giao_dien_chuong_3/02_trang_chu_chuyen_khoa.png) — *Hình 3.2: Khu vực Danh mục Chuyên khoa y tế nổi bật*
  3. [`03_trang_chu_doi_ngu_bac_si.png`](file:///d:/PhongKham2026/anh_giao_dien_chuong_3/03_trang_chu_doi_ngu_bac_si.png) — *Hình 3.3: Khu vực Đội ngũ bác sĩ chuyên gia đầu ngành*
  4. [`03b_trang_chu_lien_he_ban_do.png`](file:///d:/PhongKham2026/anh_giao_dien_chuong_3/03b_trang_chu_lien_he_ban_do.png) — *Hình 3.4: Khu vực Thông tin liên hệ & Bản đồ vị trí phòng khám*
  5. [`04_giao_dien_dang_ky.png`](file:///d:/PhongKham2026/anh_giao_dien_chuong_3/04_giao_dien_dang_ky.png) — *Hình 3.5: Trang Đăng ký tài khoản dành cho Bệnh nhân*
  6. [`05_giao_dien_dang_nhap.png`](file:///d:/PhongKham2026/anh_giao_dien_chuong_3/05_giao_dien_dang_nhap.png) — *Hình 3.6: Trang Đăng nhập hệ thống hợp nhất*
  7. [`06_dat_lich_kham_truc_tuyen.png`](file:///d:/PhongKham2026/anh_giao_dien_chuong_3/06_dat_lich_kham_truc_tuyen.png) — *Hình 3.7: Quy trình Đặt lịch khám bệnh trực tuyến 3 bước*
  8. [`07_benh_nhan_lich_hen.png`](file:///d:/PhongKham2026/anh_giao_dien_chuong_3/07_benh_nhan_lich_hen.png) — *Hình 3.8: Cổng thông tin Bệnh nhân — Quản lý lịch hẹn khám*
  9. [`08_benh_nhan_don_thuoc_dien_tu.png`](file:///d:/PhongKham2026/anh_giao_dien_chuong_3/08_benh_nhan_don_thuoc_dien_tu.png) — *Hình 3.9: Bệnh nhân tra cứu Chẩn đoán & Đơn thuốc điện tử / In PDF*
  10. [`09_bac_si_hang_cho_kham.png`](file:///d:/PhongKham2026/anh_giao_dien_chuong_3/09_bac_si_hang_cho_kham.png) — *Hình 3.10: Bàn làm việc Bác sĩ & Danh sách hàng chờ bệnh nhân*
  11. [`10_bac_si_kham_va_ke_don.png`](file:///d:/PhongKham2026/anh_giao_dien_chuong_3/10_bac_si_kham_va_ke_don.png) — *Hình 3.11: Biểu mẫu Khám lâm sàng, Chẩn đoán & Kê đơn thuốc điện tử*
  12. [`11_admin_thong_ke_tong_quan.png`](file:///d:/PhongKham2026/anh_giao_dien_chuong_3/11_admin_thong_ke_tong_quan.png) — *Hình 3.12: Bảng điều khiển Thống kê vận hành & Biểu đồ trực quan*
  13. [`12_admin_dieu_phoi_lich_hen.png`](file:///d:/PhongKham2026/anh_giao_dien_chuong_3/12_admin_dieu_phoi_lich_hen.png) — *Hình 3.13: Bảng tổng hợp tra cứu & Điều phối lịch hẹn*
  14. [`13_admin_modal_tiep_don_in_phieu.png`](file:///d:/PhongKham2026/anh_giao_dien_chuong_3/13_admin_modal_tiep_don_in_phieu.png) — *Hình 3.14: Modal Hồ sơ chi tiết cuộc hẹn, Tiếp đón & In phiếu khám*
  15. [`14_admin_quan_ly_bac_si.png`](file:///d:/PhongKham2026/anh_giao_dien_chuong_3/14_admin_quan_ly_bac_si.png) — *Hình 3.15: Quản lý danh mục Đội ngũ Bác sĩ & Chuyên khoa*
  16. [`15_chatbot_carebot_tu_van.png`](file:///d:/PhongKham2026/anh_giao_dien_chuong_3/15_chatbot_carebot_tu_van.png) — *Hình 3.16: CareBot AI tư vấn triệu chứng & gợi ý bác sĩ chuyên khoa*
  17. [`16_chatbot_canh_bao_cap_cuu.png`](file:///d:/PhongKham2026/anh_giao_dien_chuong_3/16_chatbot_canh_bao_cap_cuu.png) — *Hình 3.17: CareBot AI phát cảnh báo y tế khẩn cấp 115*

---

## 5. Bảng Tổng Hợp Toàn Bộ Tệp Bàn Giao Ngày 08/12/2026

| STT | Tên tệp / Thư mục | Loại tệp | Mục đích sử dụng |
| :-: | :--- | :--- | :--- |
| **1** | [`luoc_do_csdl.drawio`](file:///d:/PhongKham2026/luoc_do_csdl.drawio) | Draw.io (`.drawio`) | File thiết kế gốc 2 tab mở và chỉnh sửa trực tiếp trên `app.diagrams.net`. |
| **2** | [`luoc_do_csdl.dbml`](file:///d:/PhongKham2026/luoc_do_csdl.dbml) | DBML (`.dbml`) | Mã nguồn lược đồ CSDL dùng trực tiếp trên nền tảng `dbdiagram.io`. |
| **3** | [`01_luoc_do_csdl_dbdiagram.png`](file:///d:/PhongKham2026/anh_luoc_do_csdl/01_luoc_do_csdl_dbdiagram.png) | Ảnh PNG (`2x DPI`) | Ảnh lược đồ CSDL chuẩn mẫu `dbdiagram.io` nguyên bản để chèn vào Word. |
| **4** | [`02_luoc_do_csdl_chi_tiet_1_n.png`](file:///d:/PhongKham2026/anh_luoc_do_csdl/02_luoc_do_csdl_chi_tiet_1_n.png) | Ảnh PNG (`2x DPI`) | Ảnh lược đồ CSDL có thêm tên bảng Tiếng Việt & bản số `1 – N`, `1 – 0..1`. |
| **5** | [`THIET_KE_CSDL.md`](file:///d:/PhongKham2026/THIET_KE_CSDL.md) | Markdown (`.md`) | Bộ 9 bảng đặc tả CSDL (*Bảng 3.1 – 3.9*) copy qua VS Code Preview. |
| **6** | [`BANG_DAC_TA_CSDL_WORD.html`](file:///d:/PhongKham2026/BANG_DAC_TA_CSDL_WORD.html) | HTML Word-Ready | Bộ 9 bảng đặc tả CSDL định dạng sẵn *Times New Roman 13pt* & khung viền đen để dán 1 chạm sang Word. |
| **7** | [`CHUONG_3_XAY_DUNG_VA_DANH_GIA.md`](file:///d:/PhongKham2026/CHUONG_3_XAY_DUNG_VA_DANH_GIA.md) | Markdown (`.md`) | Nội dung hoàn chỉnh Chương 3 (*3.1 → 3.4*) để đọc và chỉnh sửa trên VS Code. |
| **8** | [`CHUONG_3_COPY_WORD.html`](file:///d:/PhongKham2026/CHUONG_3_COPY_WORD.html) | HTML Word-Ready | Toàn bộ Chương 3 nhúng sẵn 17 ảnh giao diện + *Times New Roman 13pt* để copy 1 lần sang Word. |
| **9** | `d:\PhongKham2026\anh_giao_dien_chuong_3\` | Thư mục 17 ảnh PNG | Bộ 17 ảnh chụp màn hình giao diện thực tế (`Hình 3.1` – `Hình 3.17`) độ phân giải cao. |
