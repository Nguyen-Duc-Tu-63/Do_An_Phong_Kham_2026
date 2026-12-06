# 📌 NHẬT KÝ TỔNG HỢP CẬP NHẬT HỆ THỐNG & TRỌN BỘ HỒ SƠ THIẾT KẾ UML (NGÀY 06/12/2026)

> **Dự án:** Hệ Thống Quản Lý & Đặt Lịch Phòng Khám Đa Khoa CarePlus+ (`PhongKham2026`)  
> **Ngày cập nhật:** `06/12/2026`  
> **Mục đích tài liệu:** Lưu trữ chi tiết, đầy đủ toàn bộ các tính năng nghiệp vụ mới, bản vá lỗi kỹ thuật, cải tiến giao diện người dùng, tài liệu kiến trúc và **trọn bộ hồ sơ phân tích thiết kế UML** (*Sơ đồ Use Case tổng quát & phân rã, Đặc tả 18 Use Case, 10 Biểu đồ tuần tự, 10 Biểu đồ hoạt động và 2 Biểu đồ lớp* kèm toàn bộ ảnh PNG độ phân giải cao) đã hoàn thiện trong ngày 06/12/2026.

---

## 📑 MỤC LỤC
1. [Phát Triển Tính Năng Tra Cứu, Điều Phối & In Phiếu Tiếp Đón (Admin / Lễ Tân)](#1-phát-triển-tính-năng-tra-cứu-điều-phối--in-phiếu-tiếp-đón-admin--lễ-tân)
2. [Khắc Phục Triệt Để Lỗi Phiên Đăng Nhập (Cookie 4KB Overflow) Khi Tải Ảnh Avatar](#2-khắc-phục-triệt-để-lỗi-phiên-đăng-nhập-cookie-4kb-overflow-khi-tải-ảnh-avatar)
3. [Tinh Gọn Khu Vực Liên Hệ (Footer) & Tích Hợp Bản Đồ Google Maps](#3-tinh-gọn-khu-vực-liên-hệ-footer--tích-hợp-bản-đồ-google-maps)
4. [Bổ Sung Tài Liệu Công Nghệ & Kiến Trúc Hệ Thống Cho Báo Cáo](#4-bổ-sung-tài-liệu-công-nghệ--kiến-trúc-hệ-thống-cho-báo-cáo)
5. [Hoàn Thiện Trọn Bộ Hồ Sơ Phân Tích & Thiết Kế UML (Kèm Ảnh Xuất Sẵn)](#5-hoàn-thiện-trọn-bộ-hồ-sơ-phân-tích--thiết-kế-uml-kèm-ảnh-xuất-sẵn)
   - [5.1. Bộ Sơ Đồ Use Case Tổng Quát & Phân Rã](#51-bộ-sơ-đồ-use-case-tổng-quát--phân-rã)
   - [5.2. Tài Liệu Đặc Tả Chi Tiết 18 Use Case (Bảng 2.1 – 2.18)](#52-tài-liệu-đặc-tả-chi-tiết-18-use-case-bảng-21--218)
   - [5.3. Bộ 10 Biểu Đồ Tuần Tự — Sequence Diagrams (Mục 2.6)](#53-bộ-10-biểu-đồ-tuần-tự--sequence-diagrams-mục-26)
   - [5.4. Bộ 10 Biểu Đồ Hoạt Động — Activity Diagrams (Mục 2.7)](#54-bộ-10-biểu-đồ-hoạt-động--activity-diagrams-mục-27)
   - [5.5. Bộ Biểu Đồ Lớp — Class Diagrams (Mục 2.8)](#55-bộ-biểu-đồ-lớp--class-diagrams-mục-28)
6. [Bảng Tổng Hợp Toàn Bộ Tệp Bàn Giao & Mẹo Sử Dụng Trong Báo Cáo Word](#6-bảng-tổng-hợp-toàn-bộ-tệp-bàn-giao--mẹo-sử-dụng-trong-báo-cáo-word)

---

## 1. Phát Triển Tính Năng Tra Cứu, Điều Phối & In Phiếu Tiếp Đón (Admin / Lễ Tân)

* **Các tệp mã nguồn cập nhật:**
  * [`src/app/admin/page.tsx`](file:///d:/PhongKham2026/src/app/admin/page.tsx)
  * [`src/app/globals.css`](file:///d:/PhongKham2026/src/app/globals.css)
  * [`src/app/api/appointments/assign/route.ts`](file:///d:/PhongKham2026/src/app/api/appointments/assign/route.ts)
  * [`src/app/api/appointments/reassign/route.ts`](file:///d:/PhongKham2026/src/app/api/appointments/reassign/route.ts)
* **Chi tiết các hạng mục đã triển khai:**
  1. **Thanh tra cứu nhanh lịch hẹn đa tiêu chí:**
     * Hỗ trợ tìm kiếm tức thời theo *Họ tên bệnh nhân*, *Số điện thoại*, *Email* hoặc *Mã phiếu hẹn (`PK-...`)* kết hợp bộ lọc trạng thái ngay tại trang Quản trị viên.
  2. **Modal Chi tiết Lịch hẹn & Tiếp đón bệnh nhân tại quầy:**
     * Cho phép nhấp trực tiếp vào bất kỳ dòng lịch hẹn nào để mở cửa sổ xem đầy đủ hồ sơ hành chính người bệnh (*Họ tên, SĐT kèm nút sao chép 1 chạm & gọi nhanh, Email, Triệu chứng ban đầu*).
     * Tích hợp xử lý điều phối ngay trong Modal: **Phân công bác sĩ phụ trách**, **Đổi ngày khám / khung giờ khám** (có kiểm tra xung đột lịch trực), **Xác nhận lịch (`CONFIRMED`)**, **Hủy lịch (`CANCELLED`)** hoặc **Khôi phục lịch chờ xử lý**.
  3. **In Phiếu Tiếp Đón & Xác Nhận Khám Bệnh chuẩn A4 / Xuất PDF:**
     * Thiết kế vùng in `#printable-checkin-slip` chuẩn biểu mẫu y tế (tiêu đề phòng khám, mã số phiếu khám, chuyên khoa/buồng khám, bác sĩ phụ trách, ngày giờ hẹn, phí khám dự kiến, thông tin bệnh nhân, hướng dẫn tiếp đón và khu vực ký xác nhận).
     * Cấu hình quy tắc `@media print` trong [`src/app/globals.css`](file:///d:/PhongKham2026/src/app/globals.css) ẩn toàn bộ thanh điều hướng và nền giao diện quản trị khi gọi `window.print()`, chỉ xuất đúng nội dung tờ phiếu sạch đẹp.

---

## 2. Khắc Phục Triệt Để Lỗi Phiên Đăng Nhập (Cookie 4KB Overflow) Khi Tải Ảnh Avatar

* **Hiện tượng & Nguyên nhân:**
  * Khi người dùng tải ảnh đại diện từ máy tính lên hồ sơ cá nhân, ảnh được mã hóa dạng chuỗi `Data URL (Base64)` có dung lượng lớn hơn giới hạn `4096 bytes (4KB)` của HTTP Cookie trình duyệt.
  * Trước đó, việc lưu toàn bộ đối tượng `User` (chứa cả `avatarUrl`) vào Cookie `phongkham_session_user` khiến trình duyệt từ chối ghi Cookie mới hoặc làm mất phiên đăng nhập sau khi cập nhật ảnh.
* **Giải pháp kỹ thuật đã áp dụng:**
  * Tối giản hóa dữ liệu lưu trong Cookie `phongkham_session_user` xuống chỉ còn 3 trường định danh cốt lõi `{ id, role, doctorId }` (dung lượng `< 120 bytes`), đồng bộ trên cả 4 API xác thực:
    * [`src/app/api/auth/login/route.ts`](file:///d:/PhongKham2026/src/app/api/auth/login/route.ts)
    * [`src/app/api/auth/register/route.ts`](file:///d:/PhongKham2026/src/app/api/auth/register/route.ts)
    * [`src/app/api/auth/profile/route.ts`](file:///d:/PhongKham2026/src/app/api/auth/profile/route.ts)
    * [`src/app/api/auth/switch-role/route.ts`](file:///d:/PhongKham2026/src/app/api/auth/switch-role/route.ts)
  * Thông tin chi tiết người dùng (gồm `fullName`, `phone`, `email`, `avatarUrl` Base64) vẫn được truy vấn trực tiếp từ CSDL SQLite qua Prisma, đảm bảo hiển thị ảnh đại diện mượt mà mà không bao giờ tràn bộ nhớ Cookie.
  * Đồng bộ lại trạng thái hiển thị của [`src/components/layout/RoleSwitcherBanner.tsx`](file:///d:/PhongKham2026/src/components/layout/RoleSwitcherBanner.tsx) khi chuyển trang.
  * Đã kiểm tra biên dịch TypeScript (`tsc --noEmit`) toàn dự án đạt `0` lỗi.

---

## 3. Tinh Gọn Khu Vực Liên Hệ (Footer) & Tích Hợp Bản Đồ Google Maps

* **Tệp cập nhật:** [`src/components/layout/Footer.tsx`](file:///d:/PhongKham2026/src/components/layout/Footer.tsx) và [`src/app/page.tsx`](file:///d:/PhongKham2026/src/app/page.tsx).
* **Chi tiết cải tiến:**
  * Thiết kế lại chân trang theo bố cục **3 cột cân đối, súc tích**:
    1. *Thông tin thương hiệu CarePlus+ & Liên kết điều hướng nhanh.*
    2. *Tổng đài cấp cứu/đặt khám, Email hỗ trợ, Địa chỉ & Khung giờ làm việc.*
    3. *Khung bản đồ Google Maps nhúng trực tiếp vị trí phòng khám (Hoàng Mai, Hà Nội)* kèm nút mở chỉ đường nhanh.
  * Loại bỏ khối Hotline bị lặp ở cuối trang chủ và chừa khoảng đệm hợp lý để không bị nút nổi trợ lý ảo `CareBot AI` che khuất.

---

## 4. Bổ Sung Tài Liệu Công Nghệ & Kiến Trúc Hệ Thống Cho Báo Cáo

* **Tệp cập nhật:** [`README.md`](file:///d:/PhongKham2026/README.md) và [`KTHT.md`](file:///d:/PhongKham2026/KTHT.md).
* **Nội dung hoàn thiện:**
  * Trình bày chuẩn văn phong báo cáo học thuật cho các mục **1.3 Công nghệ sử dụng** (*Next.js 14 App Router, React 18, TypeScript, Tailwind CSS, Prisma ORM, SQLite, RESTful API, CareBot AI*) và **1.4 Kiến trúc hệ thống** (kiến trúc phân tầng Client – Application/API – Data Access – Database).

---

## 5. Hoàn Thiện Trọn Bộ Hồ Sơ Phân Tích & Thiết Kế UML (Kèm Ảnh Xuất Sẵn)

Toàn bộ sơ đồ của dự án được thống nhất chặt chẽ theo **3 tác nhân** (*Bệnh nhân*, *Bác sĩ*, *Quản trị viên / Lễ tân*) và **18 Use Case nghiệp vụ**, trình bày theo phong cách học thuật đen-trắng rõ nét, dễ đọc khi in quyển đồ án.

### 5.1. Bộ Sơ Đồ Use Case Tổng Quát & Phân Rã
* **Use Case tổng quát toàn hệ thống:** [`usecase_tong_quat.drawio`](file:///d:/PhongKham2026/usecase_tong_quat.drawio) (3 tác nhân – 18 Use Case; chỉ *Bệnh nhân* có chức năng tự *Đăng ký tài khoản*).
* **Use Case riêng theo từng tác nhân:**
  * [`usecase_benh_nhan.drawio`](file:///d:/PhongKham2026/usecase_benh_nhan.drawio) — Tác nhân Bệnh nhân (8 Use Case).
  * [`usecase_bac_si.drawio`](file:///d:/PhongKham2026/usecase_bac_si.drawio) — Tác nhân Bác sĩ (6 Use Case).
  * [`usecase_quan_tri_vien.drawio`](file:///d:/PhongKham2026/usecase_quan_tri_vien.drawio) — Tác nhân Quản trị viên / Lễ tân (7 Use Case).
* **Bộ 13 sơ đồ Use Case phân rã chi tiết (`<<include>>` / `<<extend>>`):**
  * [`usecase_phan_ra_benh_nhan.drawio`](file:///d:/PhongKham2026/usecase_phan_ra_benh_nhan.drawio) *(5 tab: Đặt lịch khám, Tư vấn AI, Theo dõi & Hủy lịch, Xem bệnh án & Đơn thuốc, Quản lý thông tin cá nhân)*.
  * [`usecase_phan_ra_bac_si.drawio`](file:///d:/PhongKham2026/usecase_phan_ra_bac_si.drawio) *(3 tab: Quản lý danh sách chờ, Khám lâm sàng & Kê đơn, Báo bận đột xuất)*.
  * [`usecase_phan_ra_quan_tri_vien.drawio`](file:///d:/PhongKham2026/usecase_phan_ra_quan_tri_vien.drawio) *(5 tab: Điều phối lịch hẹn, Đổi bác sĩ khẩn cấp, Thống kê vận hành, Quản lý chuyên khoa, Quản lý bác sĩ)*.

### 5.2. Tài Liệu Đặc Tả Chi Tiết 18 Use Case (Bảng 2.1 – 2.18)
* **Tệp lưu trữ:** [`DAC_TA_USECASE.md`](file:///d:/PhongKham2026/DAC_TA_USECASE.md)
* **Cấu trúc chuẩn 8 dòng/bảng theo mẫu báo cáo:** *Tên Use Case*, *Tác nhân*, *Mục đích*, *Điều kiện kích hoạt*, *Điều kiện tiên quyết*, *Luồng sự kiện chính*, *Luồng sự kiện thay thế*, *Luồng sự kiện ngoại lệ* cho đầy đủ 18 Use Case từ *Bảng 2.1* đến *Bảng 2.18*.

### 5.3. Bộ 10 Biểu Đồ Tuần Tự — Sequence Diagrams (Mục 2.6)
* **File gốc Draw.io (10 tab):** [`bieu_do_tuan_tu.drawio`](file:///d:/PhongKham2026/bieu_do_tuan_tu.drawio)
* **Quy chuẩn trình bày:** Mô hình 4 đường sống ECB (`:Tác nhân` — `:Giao diện` — `:Ctrl Xử lý` — `:CSDL`), đánh số thứ tự thông điệp tuần tự, thanh kích hoạt trắng viền đen, mũi tên đồng bộ nét liền, mũi tên phản hồi nét đứt và các khung rẽ nhánh `alt` / `opt`.
* **10 tệp ảnh PNG sắc nét (2x DPI) xuất sẵn tại thư mục `anh_bieu_do_tuan_tu/`:**
  1. [`01_dang_ky_tai_khoan.png`](file:///d:/PhongKham2026/anh_bieu_do_tuan_tu/01_dang_ky_tai_khoan.png) — *Biểu đồ tuần tự Đăng ký tài khoản*
  2. [`02_dang_nhap.png`](file:///d:/PhongKham2026/anh_bieu_do_tuan_tu/02_dang_nhap.png) — *Biểu đồ tuần tự Đăng nhập*
  3. [`03_dat_lich_kham_benh.png`](file:///d:/PhongKham2026/anh_bieu_do_tuan_tu/03_dat_lich_kham_benh.png) — *Biểu đồ tuần tự Đặt lịch khám bệnh*
  4. [`04_tu_van_trieu_chung_ai.png`](file:///d:/PhongKham2026/anh_bieu_do_tuan_tu/04_tu_van_trieu_chung_ai.png) — *Biểu đồ tuần tự Tư vấn triệu chứng AI (CareBot)*
  5. [`05_theo_doi_va_huy_lich.png`](file:///d:/PhongKham2026/anh_bieu_do_tuan_tu/05_theo_doi_va_huy_lich.png) — *Biểu đồ tuần tự Theo dõi & Hủy lịch hẹn*
  6. [`06_benh_an_va_don_thuoc.png`](file:///d:/PhongKham2026/anh_bieu_do_tuan_tu/06_benh_an_va_don_thuoc.png) — *Biểu đồ tuần tự Xem bệnh án & In đơn thuốc*
  7. [`07_kham_benh_va_ke_don.png`](file:///d:/PhongKham2026/anh_bieu_do_tuan_tu/07_kham_benh_va_ke_don.png) — *Biểu đồ tuần tự Khám lâm sàng & Kê đơn thuốc*
  8. [`08_bao_ban_dot_xuat.png`](file:///d:/PhongKham2026/anh_bieu_do_tuan_tu/08_bao_ban_dot_xuat.png) — *Biểu đồ tuần tự Báo bận đột xuất*
  9. [`09_dieu_phoi_va_tra_cuu_lich_hen.png`](file:///d:/PhongKham2026/anh_bieu_do_tuan_tu/09_dieu_phoi_va_tra_cuu_lich_hen.png) — *Biểu đồ tuần tự Điều phối & Tra cứu thông tin lịch hẹn*
  10. [`10_quan_ly_bac_si_va_chuyen_khoa.png`](file:///d:/PhongKham2026/anh_bieu_do_tuan_tu/10_quan_ly_bac_si_va_chuyen_khoa.png) — *Biểu đồ tuần tự Quản lý bác sĩ & chuyên khoa*

### 5.4. Bộ 10 Biểu Đồ Hoạt Động — Activity Diagrams (Mục 2.7)
* **File gốc Draw.io (10 tab):** [`bieu_do_hoat_dong.drawio`](file:///d:/PhongKham2026/bieu_do_hoat_dong.drawio)
* **Quy chuẩn trình bày:** Khung phân làn Swimlane 2 cột dọc (`Tác nhân` | `Hệ thống`), nút bắt đầu tròn đen đặc, khối hành động bo góc trắng viền đen, nút rẽ nhánh hình thoi kèm điều kiện kiểm tra hợp lệ, luồng vòng lặp báo lỗi đi theo kênh riêng bên phải không đè chữ và nút kết thúc tròn tâm đen viền đỏ.
* **10 tệp ảnh PNG sắc nét (2x DPI) xuất sẵn tại thư mục `anh_bieu_do_hoat_dong/`:**
  1. [`01_hd_dang_ky_tai_khoan.png`](file:///d:/PhongKham2026/anh_bieu_do_hoat_dong/01_hd_dang_ky_tai_khoan.png) — *Biểu đồ hoạt động Đăng ký tài khoản*
  2. [`02_hd_dang_nhap.png`](file:///d:/PhongKham2026/anh_bieu_do_hoat_dong/02_hd_dang_nhap.png) — *Biểu đồ hoạt động Đăng nhập*
  3. [`03_hd_dat_lich_kham_benh.png`](file:///d:/PhongKham2026/anh_bieu_do_hoat_dong/03_hd_dat_lich_kham_benh.png) — *Biểu đồ hoạt động Đặt lịch khám bệnh*
  4. [`04_hd_tu_van_trieu_chung_ai.png`](file:///d:/PhongKham2026/anh_bieu_do_hoat_dong/04_hd_tu_van_trieu_chung_ai.png) — *Biểu đồ hoạt động Tư vấn triệu chứng AI (CareBot)*
  5. [`05_hd_theo_doi_va_huy_lich.png`](file:///d:/PhongKham2026/anh_bieu_do_hoat_dong/05_hd_theo_doi_va_huy_lich.png) — *Biểu đồ hoạt động Theo dõi & Hủy lịch hẹn*
  6. [`06_hd_benh_an_va_don_thuoc.png`](file:///d:/PhongKham2026/anh_bieu_do_hoat_dong/06_hd_benh_an_va_don_thuoc.png) — *Biểu đồ hoạt động Xem bệnh án & In đơn thuốc*
  7. [`07_hd_kham_benh_va_ke_don.png`](file:///d:/PhongKham2026/anh_bieu_do_hoat_dong/07_hd_kham_benh_va_ke_don.png) — *Biểu đồ hoạt động Khám lâm sàng & Kê đơn thuốc*
  8. [`08_hd_bao_ban_dot_xuat.png`](file:///d:/PhongKham2026/anh_bieu_do_hoat_dong/08_hd_bao_ban_dot_xuat.png) — *Biểu đồ hoạt động Báo bận đột xuất*
  9. [`09_hd_dieu_phoi_va_tra_cuu_lich.png`](file:///d:/PhongKham2026/anh_bieu_do_hoat_dong/09_hd_dieu_phoi_va_tra_cuu_lich.png) — *Biểu đồ hoạt động Điều phối & Tra cứu thông tin lịch hẹn*
  10. [`10_hd_quan_ly_bac_si_chuyen_khoa.png`](file:///d:/PhongKham2026/anh_bieu_do_hoat_dong/10_hd_quan_ly_bac_si_chuyen_khoa.png) — *Biểu đồ hoạt động Quản lý bác sĩ & chuyên khoa*

### 5.5. Bộ Biểu Đồ Lớp — Class Diagrams (Mục 2.8)
* **File gốc Draw.io (2 tab):** [`bieu_do_lop.drawio`](file:///d:/PhongKham2026/bieu_do_lop.drawio)
* **2 tệp ảnh PNG sắc nét (2x DPI) xuất sẵn tại thư mục `anh_bieu_do_lop/`:**
  1. [`01_bieu_do_lop_tong_quat.png`](file:///d:/PhongKham2026/anh_bieu_do_lop/01_bieu_do_lop_tong_quat.png) — **Biểu đồ lớp thực thể tổng quát (8 lớp CSDL):** Đối chiếu chính xác 100% từ [`prisma/schema.prisma`](file:///d:/PhongKham2026/prisma/schema.prisma) gồm `User`, `Specialty`, `DoctorInfo`, `DoctorSchedule`, `Appointment`, `MedicalRecord`, `Prescription`, `Notification` với đầy đủ 3 ngăn (*Tên lớp*, *- Thuộc tính & kiểu dữ liệu*, *+ Phương thức*), ký hiệu khóa `<<PK>>`/`<<FK>>`, bản số (`1`, `0..1`, `0..*`, `1..*`), quan hệ Hợp thành (`◆`), Kết tập (`◇`) và Liên kết bố trí phẳng **không cắt chéo đường nối**.
  2. [`02_bieu_do_lop_kien_truc_ecb.png`](file:///d:/PhongKham2026/anh_bieu_do_lop/02_bieu_do_lop_kien_truc_ecb.png) — **Biểu đồ lớp phân tích kiến trúc 3 tầng (`<<boundary>>` – `<<control>>` – `<<entity>>`):** Minh họa mối liên kết giữa các lớp Giao diện, lớp Điều khiển API và lớp Thực thể dữ liệu.

* **Bảng tóm tắt 8 lớp thực thể CSDL để đưa vào thuyết minh báo cáo:**

| STT | Tên lớp | Vai trò nghiệp vụ | Quan hệ UML trọng tâm |
| :-: | :--- | :--- | :--- |
| 1 | `User` | Tài khoản người dùng (`PATIENT`, `DOCTOR`, `ADMIN`). | Hợp thành `1 — 0..1` `DoctorInfo`; Hợp thành `1 — 0..*` `Notification`; Liên kết `1 — 0..*` `Appointment`, `MedicalRecord`. |
| 2 | `Specialty` | Danh mục chuyên khoa khám bệnh. | Kết tập `1 — 1..*` `DoctorInfo`; Liên kết `1 — 0..*` `Appointment`. |
| 3 | `DoctorInfo` | Hồ sơ chuyên môn, học vị, năm kinh nghiệm và phí khám của bác sĩ. | Hợp thành `1 — 0..*` `DoctorSchedule`; Liên kết `0..1 — 0..*` `Appointment` và `1 — 0..*` `MedicalRecord`. |
| 4 | `DoctorSchedule` | Khung giờ trực theo thứ trong tuần và thời lượng ca khám (`30` phút). | Phụ thuộc hợp thành (`Cascade`) vào `DoctorInfo` (`0..* — 1`). |
| 5 | `Appointment` | Lịch hẹn khám bệnh (tự chọn bác sĩ hoặc hệ thống/lễ tân phân công). | Hợp thành `1 — 0..1` `MedicalRecord`; Liên kết `0..1 — 0..*` `Notification`. |
| 6 | `MedicalRecord` | Hồ sơ bệnh án lưu triệu chứng, chẩn đoán và ghi chú lâm sàng. | Gắn `0..1 — 1` với `Appointment`; Hợp thành `1 — 1..*` `Prescription`. |
| 7 | `Prescription` | Chi tiết từng loại thuốc kê đơn, liều lượng, tần suất và số ngày uống. | Phụ thuộc hợp thành (`Cascade`) vào `MedicalRecord` (`1..* — 1`). |
| 8 | `Notification` | Thông báo xác nhận lịch, điều phối lại và cảnh báo bác sĩ bận đột xuất. | Thuộc về `User` (`0..* — 1`); liên kết tùy chọn `0..* — 0..1` với `Appointment`. |

---

## 6. Bảng Tổng Hợp Toàn Bộ Tệp Bàn Giao & Mẹo Sử Dụng Trong Báo Cáo Word

| Nhóm hồ sơ | File nguồn chỉnh sửa (`.drawio` / `.md`) | Thư mục ảnh `.png` chèn ngay vào Word | Số lượng sơ đồ / bảng |
| :--- | :--- | :--- | :---: |
| **Use Case Tổng quát & Tác nhân** | [`usecase_tong_quat.drawio`](file:///d:/PhongKham2026/usecase_tong_quat.drawio), [`usecase_benh_nhan.drawio`](file:///d:/PhongKham2026/usecase_benh_nhan.drawio), [`usecase_bac_si.drawio`](file:///d:/PhongKham2026/usecase_bac_si.drawio), [`usecase_quan_tri_vien.drawio`](file:///d:/PhongKham2026/usecase_quan_tri_vien.drawio) | *(Xuất trực tiếp từ Draw.io)* | 4 sơ đồ |
| **Use Case Phân rã** | [`usecase_phan_ra_benh_nhan.drawio`](file:///d:/PhongKham2026/usecase_phan_ra_benh_nhan.drawio), [`usecase_phan_ra_bac_si.drawio`](file:///d:/PhongKham2026/usecase_phan_ra_bac_si.drawio), [`usecase_phan_ra_quan_tri_vien.drawio`](file:///d:/PhongKham2026/usecase_phan_ra_quan_tri_vien.drawio) | *(Xuất trực tiếp từ Draw.io)* | 13 sơ đồ (3 file đa tab) |
| **Đặc tả Use Case** | [`DAC_TA_USECASE.md`](file:///d:/PhongKham2026/DAC_TA_USECASE.md) | *(Copy bảng trực tiếp sang Word)* | 18 bảng (*Bảng 2.1 – 2.18*) |
| **Biểu đồ Tuần tự (Mục 2.6)** | [`bieu_do_tuan_tu.drawio`](file:///d:/PhongKham2026/bieu_do_tuan_tu.drawio) | `d:\PhongKham2026\anh_bieu_do_tuan_tu\` | 10 biểu đồ + 10 ảnh PNG |
| **Biểu đồ Hoạt động (Mục 2.7)** | [`bieu_do_hoat_dong.drawio`](file:///d:/PhongKham2026/bieu_do_hoat_dong.drawio) | `d:\PhongKham2026\anh_bieu_do_hoat_dong\` | 10 biểu đồ + 10 ảnh PNG |
| **Biểu đồ Lớp (Mục 2.8)** | [`bieu_do_lop.drawio`](file:///d:/PhongKham2026/bieu_do_lop.drawio) | `d:\PhongKham2026\anh_bieu_do_lop\` | 2 biểu đồ + 2 ảnh PNG |

> **💡 Mẹo sử dụng nhanh:**
> * Các ảnh `.png` trong 3 thư mục `anh_bieu_do_tuan_tu/`, `anh_bieu_do_hoat_dong/` và `anh_bieu_do_lop/` đều đã được kết xuất ở độ phân giải **2x DPI** nền trắng sắc nét — bạn có thể kéo thả thẳng vào Microsoft Word mà không lo vỡ nét khi xuất PDF hoặc in ấn.
> * Khi cần chỉnh sửa nội dung chữ trong bất kỳ biểu đồ nào, chỉ cần mở file `.drawio` tương ứng trên `https://app.diagrams.net`, chỉnh sửa tab mong muốn rồi chọn `File` → `Export as` → `PNG` (`Zoom: 200%`, `Border Width: 10`) hoặc `PDF` (`Crop` + `All Pages`).
