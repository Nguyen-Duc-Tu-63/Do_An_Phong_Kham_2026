# 📌 NHẬT KÝ TỔNG HỢP CẬP NHẬT & PHÂN TÍCH HỆ THỐNG (NGÀY 03/12/2026)
> **Dự án:** Hệ Thống Quản Lý & Đặt Lịch Phòng Khám Đa Khoa CarePlus+ (`PhongKham2026`)  
> **Mục đích tài liệu:** Lưu trữ toàn bộ các nội dung phân tích yêu cầu hệ thống, chốt tác nhân (Actors), danh sách Use Case, lưu ý bảo vệ đồ án và các nâng cấp giao diện đã thực hiện.

---

## 📑 MỤC LỤC
1. [Tóm Tắt Các Nâng Cấp Giao Diện Đã Thực Hiện](#1-tóm-tắt-các-nâng-cấp-giao-diện-đã-thực-hiện)
2. [Xác Định Yêu Cầu Chức Năng & Yêu Cầu Phi Chức Năng](#2-xác-định-yêu-cầu-chức-năng--yêu-cầu-phi-chức-năng)
3. [Chốt Tác Nhân Hệ Thống & Giải Đáp Vấn Đề "Bệnh Nhân vs Khách Vãng Lai"](#3-chốt-tác-nhân-hệ-thống--giải-đáp-vấn-đề-bệnh-nhân-vs-khách-vãng-lai)
4. [Danh Sách Use Case Chuẩn Hóa Theo 3 Tác Nhân & Lưu Ý Quan Trọng](#4-danh-sách-use-case-chuẩn-hóa-theo-3-tác-nhân--lưu-ý-quan-trọng)
5. [Tệp Sơ Đồ Use Case Tổng Quát Chuẩn Draw.io](#5-tệp-sơ-đồ-use-case-tổng-quát-chuẩn-drawio)

---

## 1. Tóm Tắt Các Nâng Cấp Giao Diện Đã Thực Hiện

### 1.1. Nâng cấp khu vực "Chuyên Khoa Y Tế Nổi Bật" & Hệ thống Icon Y Khoa
* **File xử lý trung tâm:** [`src/lib/specialty-visuals.tsx`](file:///d:/PhongKham2026/src/lib/specialty-visuals.tsx) và [`src/app/page.tsx`](file:///d:/PhongKham2026/src/app/page.tsx).
* **Bổ sung ảnh minh họa riêng cho từng chuyên khoa:** Hiển thị khung ảnh y tế sắc nét kèm nhãn phân loại lĩnh vực và số lượng bác sĩ trực của từng khoa.
* **Chuẩn hóa bộ biểu tượng (Icon) không trùng lặp:**
  * *Khoa Cơ Xương Khớp:* Khúc xương (`Bone`)
  * *Khoa Thần Kinh Học:* Bộ não (`Brain`)
  * *Khoa Răng Hàm Mặt:* Chiếc răng y khoa (`ToothIcon` SVG riêng)
  * *Khoa Tiêu Hóa - Gan Mật:* Dạ dày y khoa (`StomachIcon` SVG riêng)
  * *Khoa Tai Mũi Họng:* Đôi tai y khoa (`Ear`)
  * *Khoa Sản Phụ Khoa:* Trái tim nâng niu (`HeartHandshake`)
  * *Khoa Tim Mạch:* Nhịp đập trái tim (`HeartPulse`)
  * *Khoa Mắt (Nhãn Khoa):* Đôi mắt (`Eye`)
  * *Khoa Nhi:* Em bé (`Baby`)
  * *Khoa Da Liễu:* Chăm sóc da (`Sparkles`)
  * *Khoa Nội Tổng Quát:* Ống nghe y khoa (`Stethoscope`)
* **Đồng bộ hóa:** Hiển thị nhất quán tại Trang chủ (`/`), Bước 1 Đặt lịch (`/book`), Chatbot AI (`CareBot`) và Trang Quản lý Chuyên khoa (`/admin`).

### 1.2. Nâng cấp khu vực "Đội Ngũ Chuyên Gia Đầu Ngành" với Chân Dung Bác Sĩ Việt Nam
* **Kho ảnh cục bộ:** Lưu trữ 32 ảnh chân dung bác sĩ Việt Nam mặc áo blouse trắng tách nền studio tại `public/images/doctors/` (`male-01.png` $\rightarrow$ `male-16.png` và `female-01.png` $\rightarrow$ `female-16.png`).
* **Cập nhật CSDL & Seed:** Gán ảnh đúng giới tính Nam/Nữ và phù hợp độ tuổi/học vị (`TS BS`, `BS CKII`, `BS CKI`, `ThS BS`) trực tiếp trong `prisma/dev.db` và [`prisma/seed.ts`](file:///d:/PhongKham2026/prisma/seed.ts).
* **Thiết kế thẻ Bác sĩ mới:** Khung chân dung nền chuyển sắc dịu mắt (`object-contain object-bottom` không bị cắt đầu), hiển thị rõ số năm kinh nghiệm, biểu phí khám, nhãn chuyên khoa và trạng thái nhận lịch.

---

## 2. Xác Định Yêu Cầu Chức Năng & Yêu Cầu Phi Chức Năng

### 2.1. Yêu cầu chức năng (Functional Requirements)
1. **Nhóm Bệnh nhân (`PATIENT`):**
   * Đăng ký tài khoản mới và Đăng nhập / Đăng xuất hệ thống.
   * Xem thông tin giới thiệu danh mục chuyên khoa y tế và đội ngũ bác sĩ chuyên gia.
   * Tư vấn triệu chứng sơ bộ, nhận gợi ý chuyên khoa/bác sĩ và cảnh báo dấu hiệu cấp cứu qua Trợ lý ảo AI (`CareBot`).
   * Đặt lịch khám trực tuyến 3 bước theo 2 hình thức: *Tự chọn bác sĩ cụ thể (`SELF_SELECTED`)* hoặc *Hệ thống tự động sắp xếp (`AUTO_ASSIGN`)*; tự động kiểm tra khung giờ trống theo ngày.
   * Theo dõi trạng thái lịch hẹn theo thời gian thực (qua tài khoản hoặc tra cứu Số điện thoại) và hủy lịch hẹn khi chưa khám.
   * Xem lịch sử hồ sơ bệnh án (triệu chứng, chẩn đoán, lời dặn của bác sĩ) và xem/in **Đơn thuốc điện tử chuẩn định dạng PDF**.
   * Quản lý thông tin cá nhân: cập nhật họ tên, email, SĐT, thay đổi ảnh đại diện (Avatar) và đổi mật khẩu.
2. **Nhóm Bác sĩ (`DOCTOR`):**
   * Đăng nhập vào cổng làm việc chuyên môn (`/doctor`), theo dõi thống kê ca trực trong ngày.
   * Quản lý hàng chờ bệnh nhân và lọc danh sách lịch hẹn (*Hôm nay*, *Sắp tới*, *Đã khám*, *Đã hủy*).
   * Tiếp nhận khám lâm sàng, lập Hồ sơ bệnh án điện tử (nhập triệu chứng thực tế, chẩn đoán xác định, lời khuyên điều trị).
   * Kê đơn thuốc điện tử đa dòng (tên thuốc, hàm lượng, cách dùng, thời gian uống) và hoàn tất ca khám (`COMPLETED`).
   * Báo bận đột xuất kèm lý do để chuyển các ca chờ khám sang trạng thái cần điều phối gấp (`NEEDS_REASSIGNMENT`).
3. **Nhóm Quản trị viên / Lễ tân (`ADMIN`):**
   * Đăng nhập trung tâm điều hành (`/admin`), theo dõi Dashboard thống kê tổng quan (KPI lượt khám, tỷ lệ hoàn thành, doanh thu) và biểu đồ trực quan (`Recharts`).
   * Quản lý tổng hợp lịch hẹn toàn phòng khám và phân công bác sĩ cho các lịch đặt tự động (`PENDING` $\rightarrow$ `CONFIRMED`).
   * Tiếp nhận cảnh báo khẩn và xử lý đổi bác sĩ thay thế / dời giờ khám cho các ca bị bác sĩ báo bận đột xuất (`NEEDS_REASSIGNMENT`).
   * Quản lý danh mục Chuyên khoa y tế (Thêm, sửa, xóa, tìm kiếm).
   * Quản lý hồ sơ Đội ngũ Bác sĩ và khởi tạo lịch trực tiêu chuẩn (Thêm, sửa, xóa, tìm kiếm).

### 2.2. Yêu cầu phi chức năng (Non-Functional Requirements)
* **Bảo mật & Phân quyền (Security):** Băm mật khẩu một chiều bằng `BcryptJS` (`saltRounds = 10`); quản lý phiên qua HTTP Cookie phía máy chủ; phân quyền nghiêm ngặt theo vai trò `RBAC` (`PATIENT`, `DOCTOR`, `ADMIN`); chống `SQL Injection` nhờ truy vấn tham số hóa của `Prisma ORM` và kiểm định dữ liệu bằng `Zod Schema`.
* **Hiệu năng (Performance):** Tốc độ phản hồi truy vấn nhanh (trung bình `< 200ms - 500ms`) nhờ đọc/ghi trực tiếp trên CSDL nhúng `SQLite` kết hợp `Singleton Pattern` cho Prisma Client tránh nghẽn kết nối.
* **Giao diện & Tính khả dụng (Usability):** Giao diện tông màu y tế thân thiện, dễ đọc cho mọi lứa tuổi; quy trình đặt khám tối giản 3 bước; phản hồi tức thì qua `Toast Notification` và `Skeleton Loading` không cần tải lại trang.
* **Tính tương thích (Compatibility & Responsiveness):** Thiết kế `Responsive` hiển thị tốt trên Desktop, Tablet và Mobile; tương thích Chrome, Edge, Firefox, Safari; tối ưu chế độ in đơn thuốc PDF.
* **Độ tin cậy & Toàn vẹn dữ liệu (Reliability & Integrity):** Chống đặt trùng khung giờ của cùng một bác sĩ; đảm bảo tính toàn vẹn giao dịch `ACID` giữa 8 bảng dữ liệu quan hệ.
* **Khả năng bảo trì & Mở rộng (Maintainability & Scalability):** Mã nguồn `TypeScript` an toàn kiểu tĩnh (`Type-safe`); kiến trúc tách lớp rõ ràng giúp dễ dàng nâng cấp từ `SQLite` lên `PostgreSQL` / `MySQL` khi mở rộng quy mô.

---

## 3. Chốt Tác Nhân Hệ Thống & Giải Đáp Vấn Đề "Bệnh Nhân vs Khách Vãng Lai"

### 3.1. Kết luận kiểm tra từ mã nguồn thực tế
* Trong [`prisma/schema.prisma`](file:///d:/PhongKham2026/prisma/schema.prisma), [`src/types/index.ts`](file:///d:/PhongKham2026/src/types/index.ts) và [`ERD_DESIGN.md`](file:///d:/PhongKham2026/ERD_DESIGN.md), trường `role` của bảng `User` **chỉ định nghĩa đúng 3 vai trò**: `ADMIN` | `DOCTOR` | `PATIENT` (không có role `GUEST`).
* Tại [`src/app/api/appointments/route.ts`](file:///d:/PhongKham2026/src/app/api/appointments/route.ts), ngay cả khi người dùng đặt lịch mà chưa đăng nhập, hệ thống vẫn tự động đối chiếu SĐT hoặc tạo bản ghi `User` mang vai trò **`PATIENT`**.
* **Quyết định thiết kế:** **Giữ nguyên đúng 03 tác nhân chính (`Bệnh nhân`, `Bác sĩ`, `Quản trị viên / Lễ tân`)** như ý tưởng ban đầu. Không tách thêm tác nhân *Khách vãng lai* để đảm bảo đồng bộ 100% từ Đề cương $\rightarrow$ Use Case $\rightarrow$ ERD $\rightarrow$ Cơ sở dữ liệu. Trạng thái chưa đăng nhập chỉ là trạng thái mở giúp Bệnh nhân đặt khám và tra cứu SĐT thuận tiện hơn.

### 3.2. Bảng tổng hợp 3 tác nhân của hệ thống

| STT | Tên tác nhân | Vai trò (`Role`) | Mô tả vai trò & phạm vi tương tác chính |
| :---: | :--- | :--- | :--- |
| **1** | **Bệnh nhân** | `PATIENT` | Tìm hiểu chuyên khoa/bác sĩ, tư vấn triệu chứng qua trợ lý ảo AI, đăng ký/đăng nhập, đặt lịch khám, theo dõi/hủy lịch, xem bệnh án & đơn thuốc điện tử, quản lý hồ sơ cá nhân. |
| **2** | **Bác sĩ** | `DOCTOR` | Đăng nhập cổng bác sĩ, quản lý hàng chờ lịch khám, thực hiện khám lâm sàng, lập hồ sơ bệnh án, kê đơn thuốc điện tử và báo bận đột xuất. |
| **3** | **Quản trị viên / Lễ tân** | `ADMIN` | Đăng nhập cổng quản trị, xem thống kê báo cáo, quản lý & phân công lịch hẹn, xử lý đổi bác sĩ khẩn cấp, quản lý danh mục chuyên khoa và đội ngũ bác sĩ. |

---

## 4. Danh Sách Use Case Chuẩn Hóa Theo 3 Tác Nhân & Lưu Ý Quan Trọng

### 4.1. Danh sách Use Case chuẩn dùng để đưa vào Báo cáo Word

#### **2.2.2.1. Bệnh nhân**
1. Đăng ký tài khoản
2. Đăng nhập tài khoản
3. Xem thông tin chuyên khoa/bác sĩ
4. Tư vấn triệu chứng với trợ lý ảo
5. Đặt lịch khám bệnh
6. Theo dõi lịch và hủy lịch
7. Xem lịch sử bệnh án và đơn thuốc điện tử
8. Quản lý thông tin cá nhân

#### **2.2.2.2. Bác sĩ**
1. Đăng nhập tài khoản
2. Quản lý hàng chờ và lịch hẹn khám
3. Khám lâm sàng và lập hồ sơ bệnh án
4. Kê đơn thuốc điện tử
5. Báo bận đột xuất

#### **2.2.2.3. Quản trị viên / Lễ tân**
1. Đăng nhập tài khoản
2. Xem thống kê và biểu đồ báo cáo
3. Quản lý và phân công lịch hẹn
4. Xử lý đổi bác sĩ khẩn cấp
5. Quản lý chuyên khoa
6. Quản lý bác sĩ

### 4.2. ⚠️ Lưu ý quan trọng khi trình bày Báo cáo & Bảo vệ Đồ án
1. **Tuyệt đối KHÔNG để `"Đăng ký tài khoản"` ở mục Bác sĩ và Quản trị viên/Lễ tân:**
   * Chỉ **Bệnh nhân** mới tự đăng ký ngoài trang công khai (`/register`).
   * Tài khoản **Bác sĩ** do Quản trị viên tạo cấp trong chức năng *Quản lý bác sĩ*; tài khoản **Quản trị viên** được khởi tạo sẵn trong hệ thống.
2. **Đánh số đề mục liền mạch:** Đảm bảo thứ tự `2.2.2.1` (Bệnh nhân) $\rightarrow$ `2.2.2.2` (Bác sĩ) $\rightarrow$ `2.2.2.3` (Quản trị viên / Lễ tân), tránh nhảy cóc sang `2.2.2.4`.
3. **Giải thích quan hệ `<<include>> Đăng nhập`:**
   * Các Use Case tra cứu công khai ở phía trên bên trái (`Xem thông tin chuyên khoa/bác sĩ`, `Tư vấn triệu chứng với trợ lý ảo`, `Đặt lịch khám bệnh`, `Đăng ký tài khoản`) không bắt buộc `<<include>> Đăng nhập`.
   * Các Use Case quản lý theo tài khoản cá nhân của Bệnh nhân, toàn bộ Use Case nghiệp vụ của Bác sĩ và Quản trị viên đều có quan hệ `<<include>>` tới Use Case `Đăng nhập` ở trung tâm.

---

## 5. Tệp Sơ Đồ Use Case Tổng Quát Chuẩn Draw.io

* **Đường dẫn tệp trong dự án:** [`usecase_tong_quat.drawio`](file:///d:/PhongKham2026/usecase_tong_quat.drawio)
* **Cách mở và xuất ảnh sắc nét chèn vào Word:**
  1. Mở trang [https://app.diagrams.net/](https://app.diagrams.net/) (hoặc phần mềm Draw.io Desktop).
  2. Chọn **File** $\rightarrow$ **Open from** $\rightarrow$ **Device...** $\rightarrow$ Chọn tệp `d:\PhongKham2026\usecase_tong_quat.drawio`.
  3. Tinh chỉnh vị trí nếu cần, sau đó vào **File** $\rightarrow$ **Export as** $\rightarrow$ **PNG...**, đặt **Zoom = `200%` hoặc `300%`** để xuất hình ảnh rõ nét nhất đưa vào báo cáo.
