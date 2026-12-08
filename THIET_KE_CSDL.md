# 🗄️ THIẾT KẾ CƠ SỞ DỮ LIỆU CHI TIẾT — HỆ THỐNG PHÒNG KHÁM ĐA KHOA CAREPLUS+

> **Tài liệu phục vụ Chương Thiết Kế Hệ Thống (Mục Thiết kế Cơ sở dữ liệu)**  
> **Lược đồ trực quan đi kèm:**  
> - File gốc Draw.io (2 tab chỉnh sửa được): [`luoc_do_csdl.drawio`](file:///d:/PhongKham2026/luoc_do_csdl.drawio)  
> - Mã nguồn chuẩn `dbdiagram.io`: [`luoc_do_csdl.dbml`](file:///d:/PhongKham2026/luoc_do_csdl.dbml)  
> - Ảnh PNG chuẩn mẫu `dbdiagram`: [`01_luoc_do_csdl_dbdiagram.png`](file:///d:/PhongKham2026/anh_luoc_do_csdl/01_luoc_do_csdl_dbdiagram.png)  
> - Ảnh PNG kèm chú thích Tiếng Việt & bản số `1-N`: [`02_luoc_do_csdl_chi_tiet_1_n.png`](file:///d:/PhongKham2026/anh_luoc_do_csdl/02_luoc_do_csdl_chi_tiet_1_n.png)

---

## 1. Tổng Quan Các Bảng Dữ Liệu Trong Hệ Thống

Cơ sở dữ liệu của hệ thống gồm **8 bảng thực thể quan hệ** đạt chuẩn `3NF`, đảm bảo toàn vẹn tham chiếu khóa ngoại (`ON DELETE CASCADE` / `ON DELETE SET NULL`):

| STT | Tên bảng vật lý | Tên bảng Tiếng Việt | Khóa chính (`PK`) | Các khóa ngoại (`FK`) | Mô tả chức năng lưu trữ |
| :-: | :--- | :--- | :--- | :--- | :--- |
| **1** | `User` | Người dùng | `id` | *(Không có)* | Lưu thông tin tài khoản xác thực của cả 3 vai trò (`PATIENT`, `DOCTOR`, `ADMIN`). |
| **2** | `Specialty` | Chuyên khoa | `id` | *(Không có)* | Danh mục các chuyên khoa khám chữa bệnh của phòng khám. |
| **3** | `DoctorInfo` | Hồ sơ bác sĩ | `id` | `userId`, `specialtyId` | Thông tin học vị, kinh nghiệm, tiểu sử chuyên môn và biểu phí khám của bác sĩ. |
| **4** | `DoctorSchedule` | Lịch trực bác sĩ | `id` | `doctorId` | Cấu hình ca làm việc theo ngày trong tuần và thời lượng mỗi khung giờ khám. |
| **5** | `Appointment` | Lịch hẹn khám | `id` | `patientId`, `doctorId`, `specialtyId` | Lưu toàn bộ lịch đặt khám trực tuyến, trạng thái xử lý và phân công bác sĩ. |
| **6** | `MedicalRecord` | Hồ sơ bệnh án | `id` | `appointmentId`, `patientId`, `doctorId` | Kết quả khám lâm sàng, triệu chứng, chẩn đoán và lời dặn của bác sĩ. |
| **7** | `Prescription` | Chi tiết đơn thuốc | `id` | `medicalRecordId` | Danh sách từng loại thuốc kê đơn, liều dùng, tần suất và thời gian uống. |
| **8** | `Notification` | Thông báo | `id` | `userId`, `appointmentId` | Lưu thông báo xác nhận lịch hẹn, điều phối ca khám và cảnh báo bác sĩ bận đột xuất. |

---

## 2. Đặc Tả Chi Tiết Cấu Trúc Từng Bảng Dữ Liệu

### Bảng 3.1. Cấu trúc bảng `User` (Người dùng)

| STT | Tên thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả chi tiết |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `id` | `varchar(36)` | `PK, NOT NULL` | Mã định danh người dùng duy nhất (`UUID`). |
| 2 | `fullName` | `varchar(150)` | `NOT NULL` | Họ và tên đầy đủ của người dùng. |
| 3 | `email` | `varchar(150)` | `UNIQUE, NOT NULL` | Địa chỉ email liên hệ và định danh tài khoản. |
| 4 | `phone` | `varchar(20)` | `NOT NULL` | Số điện thoại đăng nhập và nhận thông tin lịch hẹn. |
| 5 | `passwordHash` | `varchar(255)` | `NOT NULL` | Chuỗi mật khẩu đã mã hóa một chiều (`bcrypt`). |
| 6 | `role` | `varchar(20)` | `NOT NULL, DEFAULT 'PATIENT'` | Phân quyền vai trò: `PATIENT` (Bệnh nhân), `DOCTOR` (Bác sĩ), `ADMIN` (Quản trị/Lễ tân). |
| 7 | `avatarUrl` | `text` | `NULL` | Đường dẫn hoặc chuỗi dữ liệu ảnh đại diện cá nhân. |
| 8 | `createdAt` | `datetime` | `NOT NULL, DEFAULT NOW()` | Thời điểm khởi tạo tài khoản trên hệ thống. |

---

### Bảng 3.2. Cấu trúc bảng `Specialty` (Chuyên khoa)

| STT | Tên thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả chi tiết |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `id` | `varchar(36)` | `PK, NOT NULL` | Mã định danh chuyên khoa (`UUID`). |
| 2 | `name` | `varchar(150)` | `NOT NULL` | Tên chuyên khoa (VD: *Khoa Nội Tổng Quát*, *Khoa Tim Mạch*, *Khoa Nhi*...). |
| 3 | `description` | `text` | `NOT NULL` | Mô tả phạm vi thăm khám và các bệnh lý chuyên trách của khoa. |
| 4 | `iconUrl` | `varchar(255)` | `NULL` | Mã biểu tượng hoặc đường dẫn ảnh minh họa chuyên khoa. |

---

### Bảng 3.3. Cấu trúc bảng `DoctorInfo` (Hồ sơ bác sĩ)

| STT | Tên thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả chi tiết |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `id` | `varchar(36)` | `PK, NOT NULL` | Mã định danh hồ sơ bác sĩ (`UUID`). |
| 2 | `userId` | `varchar(36)` | `FK -> User(id), UNIQUE, NOT NULL` | Liên kết `1 - 1` tới tài khoản đăng nhập của bác sĩ (`ON DELETE CASCADE`). |
| 3 | `specialtyId` | `varchar(36)` | `FK -> Specialty(id), NOT NULL` | Liên kết tới chuyên khoa mà bác sĩ trực thuộc (`ON DELETE CASCADE`). |
| 4 | `degree` | `varchar(100)` | `NOT NULL` | Học hàm / Học vị chuyên môn (`TS.BS`, `BS.CKII`, `ThS.BS`, `BS.CKI`). |
| 5 | `experienceYears` | `int` | `NOT NULL` | Số năm kinh nghiệm công tác lâm sàng. |
| 6 | `bio` | `text` | `NOT NULL` | Tóm tắt quá trình công tác và thế mạnh chuyên môn. |
| 7 | `consultationFee` | `float` | `NOT NULL` | Chi phí khám niêm yết cho một lượt khám (VNĐ). |

---

### Bảng 3.4. Cấu trúc bảng `DoctorSchedule` (Lịch trực bác sĩ)

| STT | Tên thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả chi tiết |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `id` | `varchar(36)` | `PK, NOT NULL` | Mã định danh ca trực (`UUID`). |
| 2 | `doctorId` | `varchar(36)` | `FK -> DoctorInfo(id), NOT NULL` | Bác sĩ sở hữu lịch trực (`ON DELETE CASCADE`). |
| 3 | `dayOfWeek` | `int` | `NOT NULL` | Thứ làm việc trong tuần (`0`: Chủ nhật $\rightarrow$ `6`: Thứ bảy). |
| 4 | `startTime` | `varchar(10)` | `NOT NULL` | Giờ bắt đầu ca trực (định dạng `HH:mm`, VD: `08:00`). |
| 5 | `endTime` | `varchar(10)` | `NOT NULL` | Giờ kết thúc ca trực (định dạng `HH:mm`, VD: `17:00`). |
| 6 | `slotDurationMinutes` | `int` | `NOT NULL, DEFAULT 30` | Thời lượng tiêu chuẩn của mỗi khung giờ khám (mặc định `30` phút). |

---

### Bảng 3.5. Cấu trúc bảng `Appointment` (Lịch hẹn khám)

| STT | Tên thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả chi tiết |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `id` | `varchar(36)` | `PK, NOT NULL` | Mã định danh phiếu đặt lịch khám (`UUID`). |
| 2 | `patientId` | `varchar(36)` | `FK -> User(id), NOT NULL` | Mã tài khoản bệnh nhân đặt lịch khám (`ON DELETE CASCADE`). |
| 3 | `doctorId` | `varchar(36)` | `FK -> DoctorInfo(id), NULL` | Bác sĩ phụ trách ca khám (có thể `NULL` khi chờ lễ tân điều phối). |
| 4 | `specialtyId` | `varchar(36)` | `FK -> Specialty(id), NOT NULL` | Chuyên khoa đăng ký thăm khám (`ON DELETE CASCADE`). |
| 5 | `appointmentDate` | `varchar(15)` | `NOT NULL` | Ngày hẹn khám (định dạng `YYYY-MM-DD`). |
| 6 | `appointmentTime` | `varchar(10)` | `NOT NULL` | Khung giờ hẹn khám (định dạng `HH:mm`). |
| 7 | `status` | `varchar(30)` | `NOT NULL, DEFAULT 'PENDING'` | Trạng thái: `PENDING`, `CONFIRMED`, `COMPLETED`, `CANCELLED`, `NEEDS_REASSIGNMENT`. |
| 8 | `bookingType` | `varchar(30)` | `NOT NULL, DEFAULT 'SELF_SELECTED'` | Hình thức đặt: `SELF_SELECTED` (Tự chọn bác sĩ) hoặc `AUTO_ASSIGN` (Phòng khám sắp xếp). |
| 9 | `patientNotes` | `text` | `NULL` | Mô tả triệu chứng hoặc ghi chú ban đầu của người bệnh. |
| 10 | `createdAt` | `datetime` | `NOT NULL, DEFAULT NOW()` | Thời điểm tạo yêu cầu đặt lịch khám. |

---

### Bảng 3.6. Cấu trúc bảng `MedicalRecord` (Hồ sơ bệnh án)

| STT | Tên thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả chi tiết |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `id` | `varchar(36)` | `PK, NOT NULL` | Mã định danh hồ sơ bệnh án (`UUID`). |
| 2 | `appointmentId` | `varchar(36)` | `FK -> Appointment(id), UNIQUE, NOT NULL` | Liên kết `1 - 1` tới lịch hẹn đã hoàn thành khám (`ON DELETE CASCADE`). |
| 3 | `patientId` | `varchar(36)` | `FK -> User(id), NOT NULL` | Mã bệnh nhân được thăm khám (`ON DELETE CASCADE`). |
| 4 | `doctorId` | `varchar(36)` | `FK -> DoctorInfo(id), NOT NULL` | Bác sĩ trực tiếp khám và kết luận chẩn đoán (`ON DELETE CASCADE`). |
| 5 | `symptoms` | `text` | `NOT NULL` | Triệu chứng lâm sàng ghi nhận khi thăm khám trực tiếp. |
| 6 | `diagnosis` | `text` | `NOT NULL` | Kết luận chẩn đoán bệnh lý của bác sĩ chuyên khoa. |
| 7 | `notes` | `text` | `NULL` | Lời dặn dò chế độ sinh hoạt, dinh dưỡng và lịch hẹn tái khám. |
| 8 | `createdAt` | `datetime` | `NOT NULL, DEFAULT NOW()` | Thời điểm hoàn tất lập bệnh án điện tử. |

---

### Bảng 3.7. Cấu trúc bảng `Prescription` (Chi tiết đơn thuốc)

| STT | Tên thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả chi tiết |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `id` | `varchar(36)` | `PK, NOT NULL` | Mã định danh dòng thuốc kê đơn (`UUID`). |
| 2 | `medicalRecordId` | `varchar(36)` | `FK -> MedicalRecord(id), NOT NULL` | Thuộc về hồ sơ bệnh án tương ứng (`ON DELETE CASCADE`). |
| 3 | `medicineName` | `varchar(200)` | `NOT NULL` | Tên thuốc / hoạt chất và hàm lượng (VD: *Paracetamol 500mg*). |
| 4 | `dosage` | `varchar(100)` | `NOT NULL` | Liều dùng mỗi lần (VD: *1 viên/lần*). |
| 5 | `frequency` | `varchar(100)` | `NOT NULL` | Số lần dùng trong ngày (VD: *2 lần/ngày — Sáng, Tối*). |
| 6 | `duration` | `varchar(100)` | `NOT NULL` | Tổng thời gian điều trị (VD: *5 ngày*). |
| 7 | `notes` | `text` | `NULL` | Hướng dẫn sử dụng chi tiết (VD: *Uống sau ăn no 30 phút*). |

---

### Bảng 3.8. Cấu trúc bảng `Notification` (Thông báo hệ thống)

| STT | Tên thuộc tính | Kiểu dữ liệu | Ràng buộc | Mô tả chi tiết |
| :-: | :--- | :--- | :--- | :--- |
| 1 | `id` | `varchar(36)` | `PK, NOT NULL` | Mã định danh bản ghi thông báo (`UUID`). |
| 2 | `userId` | `varchar(36)` | `FK -> User(id), NOT NULL` | Người dùng nhận thông báo (`ON DELETE CASCADE`). |
| 3 | `appointmentId` | `varchar(36)` | `FK -> Appointment(id), NULL` | Lịch hẹn liên quan đến thông báo (`ON DELETE SET NULL`). |
| 4 | `message` | `text` | `NOT NULL` | Nội dung chi tiết thông báo hiển thị tới người dùng. |
| 5 | `type` | `varchar(40)` | `NOT NULL, DEFAULT 'GENERAL'` | Phân loại: `NEW_BOOKING`, `URGENT_DOCTOR_BUSY`, `GENERAL`. |
| 6 | `isRead` | `boolean` | `NOT NULL, DEFAULT FALSE` | Trạng thái đánh dấu đã đọc (`true`) hoặc chưa đọc (`false`). |
| 7 | `createdAt` | `datetime` | `NOT NULL, DEFAULT NOW()` | Thời điểm phát sinh thông báo. |
