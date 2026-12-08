# 📑 ĐẶC TẢ CHI TIẾT CẤU TRÚC CÁC BẢNG CƠ SỞ DỮ LIỆU (CHUẨN MẪU COPY WORD)
> **Dự án:** Hệ Thống Quản Lý & Đặt Lịch Phòng Khám Đa Khoa CarePlus+  
> **Hướng dẫn chèn nhanh vào Word (giống hệt Đặc tả Use Case):** Mở file này ở chế độ **Open Preview** trong VS Code (`Ctrl + Shift + V`), bôi đen từng dòng tiêu đề *Bảng ...* kèm bảng bên dưới rồi Copy (`Ctrl + C`) và dán thẳng vào Microsoft Word (chọn *Keep Source Formatting* hoặc bật viền `Borders -> All Borders`, phông *Times New Roman* cỡ `13`). Toàn bộ các ô đã được bỏ định dạng mã (backtick) để khi dán sang Word chữ sạch đẹp, đồng nhất phông chữ, không bị nền xám.

---

## I. DANH MỤC TỔNG QUAN CÁC BẢNG DỮ LIỆU

*Bảng 3.1 Danh sách các bảng trong cơ sở dữ liệu hệ thống*

| STT | Tên bảng | Tên bảng Tiếng Việt | Khóa chính | Mô tả chức năng lưu trữ |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **User** | Người dùng | id | Lưu thông tin tài khoản xác thực và phân quyền cho Bệnh nhân, Bác sĩ, Quản trị viên / Lễ tân |
| 2 | **Specialty** | Chuyên khoa | id | Lưu danh mục các chuyên khoa khám chữa bệnh của phòng khám |
| 3 | **DoctorInfo** | Hồ sơ bác sĩ | id | Lưu thông tin chuyên môn, học vị, kinh nghiệm và chi phí khám của bác sĩ |
| 4 | **DoctorSchedule** | Lịch trực bác sĩ | id | Lưu khung giờ làm việc định kỳ theo thứ trong tuần và thời lượng ca khám của bác sĩ |
| 5 | **Appointment** | Lịch hẹn khám | id | Lưu thông tin đặt lịch khám bệnh trực tuyến, trạng thái cuộc hẹn và bác sĩ phụ trách |
| 6 | **MedicalRecord** | Hồ sơ bệnh án | id | Lưu kết quả khám lâm sàng, triệu chứng, chẩn đoán và lời dặn của bác sĩ |
| 7 | **Prescription** | Chi tiết đơn thuốc | id | Lưu danh sách từng loại thuốc kê đơn, liều lượng, tần suất và thời gian sử dụng |
| 8 | **Notification** | Thông báo | id | Lưu thông báo xác nhận lịch hẹn, điều phối ca khám và cảnh báo bác sĩ bận đột xuất |

---

## II. ĐẶC TẢ CHI TIẾT CẤU TRÚC TỪNG BẢNG DỮ LIỆU

*Bảng 3.2 Đặc tả cấu trúc bảng User (Người dùng)*

| STT | Tên trường | Kiểu dữ liệu | Khóa / Ràng buộc | Mô tả |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **id** | varchar(36) | PK, NOT NULL | Mã định danh duy nhất của người dùng (UUID) |
| 2 | **fullName** | varchar(150) | NOT NULL | Họ và tên đầy đủ của người dùng |
| 3 | **email** | varchar(150) | UNIQUE, NOT NULL | Địa chỉ email liên hệ của người dùng (không trùng lặp) |
| 4 | **phone** | varchar(20) | NOT NULL | Số điện thoại dùng để đăng nhập và liên hệ xác nhận lịch khám |
| 5 | **passwordHash** | varchar(255) | NOT NULL | Mật khẩu tài khoản đã được mã hóa bảo mật một chiều (bcrypt) |
| 6 | **role** | varchar(20) | NOT NULL | Vai trò phân quyền trên hệ thống (PATIENT, DOCTOR, ADMIN) |
| 7 | **avatarUrl** | text | NULL | Đường dẫn hoặc dữ liệu hình ảnh đại diện cá nhân |
| 8 | **createdAt** | datetime | NOT NULL | Ngày giờ khởi tạo tài khoản trên hệ thống |

---

*Bảng 3.3 Đặc tả cấu trúc bảng Specialty (Chuyên khoa)*

| STT | Tên trường | Kiểu dữ liệu | Khóa / Ràng buộc | Mô tả |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **id** | varchar(36) | PK, NOT NULL | Mã định danh duy nhất của chuyên khoa (UUID) |
| 2 | **name** | varchar(150) | NOT NULL | Tên chuyên khoa khám bệnh (Ví dụ: Khoa Nội Tổng Quát, Khoa Tim Mạch...) |
| 3 | **description** | text | NOT NULL | Mô tả chi tiết chức năng thăm khám và các bệnh lý điều trị của chuyên khoa |
| 4 | **iconUrl** | varchar(255) | NULL | Đường dẫn ảnh minh họa hoặc mã biểu tượng nhận diện chuyên khoa |

---

*Bảng 3.4 Đặc tả cấu trúc bảng DoctorInfo (Hồ sơ bác sĩ)*

| STT | Tên trường | Kiểu dữ liệu | Khóa / Ràng buộc | Mô tả |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **id** | varchar(36) | PK, NOT NULL | Mã định danh duy nhất của hồ sơ bác sĩ (UUID) |
| 2 | **userId** | varchar(36) | FK (User.id), UNIQUE, NOT NULL | Khóa ngoại tham chiếu 1 - 1 tới bảng User xác định tài khoản đăng nhập của bác sĩ |
| 3 | **specialtyId** | varchar(36) | FK (Specialty.id), NOT NULL | Khóa ngoại tham chiếu tới bảng Specialty xác định chuyên khoa bác sĩ công tác |
| 4 | **degree** | varchar(100) | NOT NULL | Học hàm, học vị chuyên môn (TS.BS, BS.CKII, ThS.BS, BS.CKI) |
| 5 | **experienceYears** | int | NOT NULL | Số năm kinh nghiệm khám chữa bệnh lâm sàng |
| 6 | **bio** | text | NOT NULL | Tiểu sử công tác và thế mạnh chuyên môn của bác sĩ |
| 7 | **consultationFee** | float | NOT NULL | Chi phí khám bệnh niêm yết cho một lượt khám (VNĐ) |

---

*Bảng 3.5 Đặc tả cấu trúc bảng DoctorSchedule (Lịch trực bác sĩ)*

| STT | Tên trường | Kiểu dữ liệu | Khóa / Ràng buộc | Mô tả |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **id** | varchar(36) | PK, NOT NULL | Mã định danh duy nhất của ca trực (UUID) |
| 2 | **doctorId** | varchar(36) | FK (DoctorInfo.id), NOT NULL | Khóa ngoại tham chiếu tới bảng DoctorInfo xác định bác sĩ sở hữu lịch trực |
| 3 | **dayOfWeek** | int | NOT NULL | Thứ làm việc trong tuần (quy ước từ 0: Chủ nhật đến 6: Thứ bảy) |
| 4 | **startTime** | varchar(10) | NOT NULL | Thời gian bắt đầu ca làm việc trong ngày (định dạng HH:mm, ví dụ 08:00) |
| 5 | **endTime** | varchar(10) | NOT NULL | Thời gian kết thúc ca làm việc trong ngày (định dạng HH:mm, ví dụ 17:00) |
| 6 | **slotDurationMinutes** | int | NOT NULL | Thời lượng tiêu chuẩn của mỗi khung giờ khám (mặc định 30 phút) |

---

*Bảng 3.6 Đặc tả cấu trúc bảng Appointment (Lịch hẹn khám)*

| STT | Tên trường | Kiểu dữ liệu | Khóa / Ràng buộc | Mô tả |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **id** | varchar(36) | PK, NOT NULL | Mã định danh duy nhất của phiếu lịch hẹn khám (UUID) |
| 2 | **patientId** | varchar(36) | FK (User.id), NOT NULL | Khóa ngoại tham chiếu tới bảng User xác định bệnh nhân đặt lịch khám |
| 3 | **doctorId** | varchar(36) | FK (DoctorInfo.id), NULL | Khóa ngoại tham chiếu tới bảng DoctorInfo xác định bác sĩ phụ trách (có thể trống khi chờ điều phối) |
| 4 | **specialtyId** | varchar(36) | FK (Specialty.id), NOT NULL | Khóa ngoại tham chiếu tới bảng Specialty xác định chuyên khoa đăng ký khám |
| 5 | **appointmentDate** | varchar(15) | NOT NULL | Ngày hẹn đến khám bệnh (định dạng YYYY-MM-DD) |
| 6 | **appointmentTime** | varchar(10) | NOT NULL | Khung giờ hẹn khám cụ thể (định dạng HH:mm) |
| 7 | **status** | varchar(30) | NOT NULL | Trạng thái lịch hẹn (PENDING, CONFIRMED, COMPLETED, CANCELLED, NEEDS_REASSIGNMENT) |
| 8 | **bookingType** | varchar(30) | NOT NULL | Hình thức chọn bác sĩ (SELF_SELECTED: Tự chọn bác sĩ, AUTO_ASSIGN: Hệ thống/Lễ tân sắp xếp) |
| 9 | **patientNotes** | text | NULL | Ghi chú mô tả triệu chứng hoặc yêu cầu ban đầu của bệnh nhân khi đặt lịch |
| 10 | **createdAt** | datetime | NOT NULL | Thời điểm bệnh nhân gửi yêu cầu đặt lịch khám |

---

*Bảng 3.7 Đặc tả cấu trúc bảng MedicalRecord (Hồ sơ bệnh án)*

| STT | Tên trường | Kiểu dữ liệu | Khóa / Ràng buộc | Mô tả |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **id** | varchar(36) | PK, NOT NULL | Mã định danh duy nhất của hồ sơ bệnh án điện tử (UUID) |
| 2 | **appointmentId** | varchar(36) | FK (Appointment.id), UNIQUE, NOT NULL | Khóa ngoại tham chiếu 1 - 1 tới bảng Appointment xác định ca hẹn khám tương ứng |
| 3 | **patientId** | varchar(36) | FK (User.id), NOT NULL | Khóa ngoại tham chiếu tới bảng User xác định bệnh nhân được khám |
| 4 | **doctorId** | varchar(36) | FK (DoctorInfo.id), NOT NULL | Khóa ngoại tham chiếu tới bảng DoctorInfo xác định bác sĩ trực tiếp thăm khám |
| 5 | **symptoms** | text | NOT NULL | Triệu chứng lâm sàng thực tế bác sĩ ghi nhận trong quá trình thăm khám |
| 6 | **diagnosis** | text | NOT NULL | Kết luận chẩn đoán bệnh lý của bác sĩ chuyên khoa |
| 7 | **notes** | text | NULL | Lời dặn dò điều trị, chế độ sinh hoạt và hẹn lịch tái khám |
| 8 | **createdAt** | datetime | NOT NULL | Thời điểm hoàn tất lưu hồ sơ bệnh án |

---

*Bảng 3.8 Đặc tả cấu trúc bảng Prescription (Chi tiết đơn thuốc)*

| STT | Tên trường | Kiểu dữ liệu | Khóa / Ràng buộc | Mô tả |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **id** | varchar(36) | PK, NOT NULL | Mã định danh duy nhất của dòng thuốc kê đơn (UUID) |
| 2 | **medicalRecordId** | varchar(36) | FK (MedicalRecord.id), NOT NULL | Khóa ngoại tham chiếu tới bảng MedicalRecord xác định bệnh án chứa đơn thuốc |
| 3 | **medicineName** | varchar(200) | NOT NULL | Tên thuốc, hoạt chất và hàm lượng (Ví dụ: Paracetamol 500mg) |
| 4 | **dosage** | varchar(100) | NOT NULL | Liều lượng sử dụng cho mỗi lần uống (Ví dụ: 1 viên/lần) |
| 5 | **frequency** | varchar(100) | NOT NULL | Số lần dùng thuốc trong ngày (Ví dụ: 2 lần/ngày - Sáng, Tối) |
| 6 | **duration** | varchar(100) | NOT NULL | Thời gian duy trì đợt dùng thuốc (Ví dụ: 5 ngày) |
| 7 | **notes** | text | NULL | Ghi chú hướng dẫn cách dùng chi tiết (Ví dụ: Uống sau khi ăn no) |

---

*Bảng 3.9 Đặc tả cấu trúc bảng Notification (Thông báo hệ thống)*

| STT | Tên trường | Kiểu dữ liệu | Khóa / Ràng buộc | Mô tả |
| :---: | :--- | :--- | :--- | :--- |
| 1 | **id** | varchar(36) | PK, NOT NULL | Mã định danh duy nhất của thông báo (UUID) |
| 2 | **userId** | varchar(36) | FK (User.id), NOT NULL | Khóa ngoại tham chiếu tới bảng User xác định người nhận thông báo |
| 3 | **appointmentId** | varchar(36) | FK (Appointment.id), NULL | Khóa ngoại tham chiếu tới bảng Appointment liên kết lịch hẹn phát sinh thông báo |
| 4 | **message** | text | NOT NULL | Nội dung chi tiết của thông báo gửi tới người dùng |
| 5 | **type** | varchar(40) | NOT NULL | Loại thông báo nghiệp vụ (NEW_BOOKING, URGENT_DOCTOR_BUSY, GENERAL) |
| 6 | **isRead** | boolean | NOT NULL | Trạng thái đánh dấu người dùng đã xem thông báo hay chưa (true / false) |
| 7 | **createdAt** | datetime | NOT NULL | Thời điểm hệ thống khởi tạo thông báo |
