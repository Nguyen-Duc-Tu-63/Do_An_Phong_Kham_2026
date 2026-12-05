# 📑 ĐẶC TẢ CHI TIẾT CÁC USE CASE HỆ THỐNG (CHUẨN MẪU BÁO CÁO ĐỒ ÁN)
> **Dự án:** Hệ Thống Quản Lý & Đặt Lịch Phòng Khám Đa Khoa CarePlus+  
> **Hướng dẫn chèn nhanh vào Word:** Mở file này ở chế độ **Open Preview** trong VS Code (`Ctrl + Shift + V`), bôi đen từng bảng copy và dán thẳng vào Microsoft Word (chọn *Keep Source Formatting* hoặc chỉnh viền bảng `Borders -> All Borders`, phông *Times New Roman* cỡ `13`).

---

## I. NHÓM USE CASE CHUNG & PHÂN HỆ BỆNH NHÂN

*Bảng 2.1 Đặc tả Use Case Đăng ký tài khoản*

| Thuộc tính | Nội dung mô tả |
| :--- | :--- |
| **Tên Use Case** | Đăng ký tài khoản |
| **Tác nhân** | Bệnh nhân |
| **Mục đích** | Cho phép bệnh nhân tạo tài khoản mới bằng số điện thoại để truy cập và quản lý hồ sơ y tế trên hệ thống |
| **Điều kiện kích hoạt** | Người dùng truy cập vào trang “Đăng ký” |
| **Điều kiện tiên quyết** | Không có |
| **Luồng sự kiện chính** | 1. Người dùng vào trang đăng ký tài khoản.<br>2. Hệ thống hiển thị form để người dùng nhập thông tin gồm: họ và tên, số điện thoại, mật khẩu và xác nhận mật khẩu.<br>3. Người dùng điền đầy đủ thông tin và ấn nút “Hoàn tất đăng ký”.<br>4. Hệ thống kiểm tra đảm bảo số điện thoại đúng định dạng 10 số, chưa được đăng ký trước đó, mật khẩu từ 6 ký tự trở lên và trùng khớp với mật khẩu xác nhận.<br>5. Hệ thống mã hóa mật khẩu, lưu tài khoản mới, thông báo “Đăng ký tài khoản thành công” và chuyển tới giao diện Hồ sơ bệnh nhân. |
| **Luồng sự kiện thay thế** | 4.1 Nếu người dùng bỏ trống trường bắt buộc hoặc mật khẩu xác nhận không khớp: Hệ thống hiển thị thông báo lỗi tương ứng và yêu cầu nhập lại.<br>4.2 Nếu số điện thoại đã tồn tại trên hệ thống: Hệ thống thông báo “Số điện thoại này đã được đăng ký tài khoản. Vui lòng đăng nhập”. |
| **Luồng sự kiện ngoại lệ** | Lỗi kết nối máy chủ hoặc cơ sở dữ liệu: Hệ thống hiển thị thông báo lỗi và giữ nguyên dữ liệu trên form. |

---

*Bảng 2.2 Đặc tả Use Case Đăng nhập*

| Thuộc tính | Nội dung mô tả |
| :--- | :--- |
| **Tên Use Case** | Đăng nhập |
| **Tác nhân** | Bệnh nhân, Bác sĩ, Quản trị viên / Lễ tân |
| **Mục đích** | Cho phép người dùng xác thực danh tính để truy cập vào phân hệ chức năng tương ứng với vai trò |
| **Điều kiện kích hoạt** | Người dùng truy cập vào trang “Đăng nhập” |
| **Điều kiện tiên quyết** | Người dùng đã có tài khoản hợp lệ trên hệ thống |
| **Luồng sự kiện chính** | 1. Người dùng vào trang đăng nhập.<br>2. Hệ thống hiển thị form nhập số điện thoại và mật khẩu.<br>3. Người dùng nhập thông tin tài khoản và ấn nút “Đăng nhập bằng số điện thoại”.<br>4. Hệ thống kiểm tra thông tin số điện thoại và đối chiếu mật khẩu đã mã hóa trong cơ sở dữ liệu.<br>5. Hệ thống khởi tạo phiên đăng nhập (Cookie), thông báo đăng nhập thành công và chuyển hướng về đúng giao diện theo vai trò (Bệnh nhân, Bác sĩ hoặc Quản trị viên). |
| **Luồng sự kiện thay thế** | 2.1 Người dùng ấn chọn “Quên mật khẩu?”: Hệ thống mở hộp thoại khôi phục mật khẩu qua mã xác thực OTP theo số điện thoại.<br>4.1 Nếu số điện thoại hoặc mật khẩu không chính xác: Hệ thống thông báo “Số điện thoại hoặc mật khẩu không chính xác” và yêu cầu nhập lại. |
| **Luồng sự kiện ngoại lệ** | Lỗi kết nối máy chủ khi xác thực: Hệ thống thông báo lỗi kết nối và dừng quá trình đăng nhập. |

---

*Bảng 2.3 Đặc tả Use Case Xem thông tin chuyên khoa/bác sĩ*

| Thuộc tính | Nội dung mô tả |
| :--- | :--- |
| **Tên Use Case** | Xem thông tin chuyên khoa/bác sĩ |
| **Tác nhân** | Bệnh nhân |
| **Mục đích** | Cho phép bệnh nhân tìm hiểu danh mục các chuyên khoa khám chữa bệnh, đội ngũ bác sĩ chuyên gia và chi phí khám |
| **Điều kiện kích hoạt** | Người dùng truy cập vào Trang chủ phòng khám hoặc chọn mục “Chuyên khoa” |
| **Điều kiện tiên quyết** | Không có |
| **Luồng sự kiện chính** | 1. Người dùng truy cập vào trang chủ của hệ thống.<br>2. Hệ thống truy xuất và hiển thị danh sách các chuyên khoa y tế nổi bật kèm hình ảnh minh họa, mô tả bệnh lý và số lượng bác sĩ trực.<br>3. Hệ thống hiển thị danh sách đội ngũ bác sĩ chuyên gia tiêu biểu gồm: ảnh chân dung, họ tên, học vị, chuyên khoa, số năm kinh nghiệm và giá khám.<br>4. Người dùng xem thông tin chi tiết để lựa chọn chuyên khoa hoặc bác sĩ phù hợp. |
| **Luồng sự kiện thay thế** | 4.1 Người dùng ấn nút “Đặt lịch khám khoa này” hoặc “Đặt khám” trên thẻ bác sĩ: Hệ thống chuyển sang trang Đặt lịch khám và tự động chọn sẵn chuyên khoa/bác sĩ tương ứng. |
| **Luồng sự kiện ngoại lệ** | Không tải được dữ liệu danh mục từ máy chủ: Hệ thống hiển thị thông báo trống và giữ giao diện ổn định. |

---

*Bảng 2.4 Đặc tả Use Case Tư vấn triệu chứng với trợ lý ảo*

| Thuộc tính | Nội dung mô tả |
| :--- | :--- |
| **Tên Use Case** | Tư vấn triệu chứng với trợ lý ảo |
| **Tác nhân** | Bệnh nhân |
| **Mục đích** | Hỗ trợ bệnh nhân mô tả triệu chứng sức khỏe để nhận định hướng chuyên khoa cần khám, bác sĩ phụ trách và lời khuyên sơ bộ |
| **Điều kiện kích hoạt** | Người dùng ấn vào biểu tượng Trợ lý Bác sĩ AI (CareBot) ở góc màn hình |
| **Điều kiện tiên quyết** | Không có |
| **Luồng sự kiện chính** | 1. Người dùng mở cửa sổ trò chuyện CareBot.<br>2. Hệ thống hiển thị lời chào hướng dẫn và danh sách các triệu chứng gợi ý nhanh.<br>3. Người dùng nhập mô tả triệu chứng đang gặp phải (hoặc chọn câu hỏi gợi ý) và ấn nút gửi.<br>4. Hệ thống phân tích từ khóa triệu chứng, đối chiếu với dữ liệu chuyên khoa và bác sĩ trong cơ sở dữ liệu.<br>5. Hệ thống trả về đánh giá định hướng ban đầu, lời khuyên chăm sóc, thẻ gợi ý chuyên khoa phù hợp và danh sách bác sĩ tiêu biểu. |
| **Luồng sự kiện thay thế** | 4.1 Nếu phát hiện từ khóa triệu chứng nguy kịch (khó thở dữ dội, đột quỵ, hôn mê, co giật...): Hệ thống hiển thị hộp cảnh báo khẩn cấp màu đỏ kèm nút gọi nhanh cấp cứu 115 và Hotline phòng khám.<br>5.1 Người dùng ấn nút “Đặt lịch khám ngay” trên thẻ gợi ý: Hệ thống chuyển tới trang Đặt lịch với chuyên khoa đã được chọn sẵn. |
| **Luồng sự kiện ngoại lệ** | Kết nối tới API tư vấn bị gián đoạn: Hệ thống hiển thị thông báo hướng dẫn người dùng thử lại hoặc gọi tổng đài phòng khám. |

---

*Bảng 2.5 Đặc tả Use Case Đặt lịch khám bệnh*

| Thuộc tính | Nội dung mô tả |
| :--- | :--- |
| **Tên Use Case** | Đặt lịch khám bệnh |
| **Tác nhân** | Bệnh nhân |
| **Mục đích** | Cho phép bệnh nhân đăng ký lịch hẹn khám trực tuyến theo chuyên khoa, bác sĩ và khung giờ mong muốn |
| **Điều kiện kích hoạt** | Người dùng truy cập vào trang “Đặt lịch khám” |
| **Điều kiện tiên quyết** | Không có (Nếu đã đăng nhập, hệ thống tự động điền sẵn thông tin cá nhân) |
| **Luồng sự kiện chính** | 1. Người dùng vào trang đặt lịch khám trực tuyến.<br>2. Ở Bước 1, người dùng chọn chuyên khoa khám, chọn hình thức xếp bác sĩ (“Tự chọn bác sĩ cụ thể” hoặc “Hệ thống tự động xếp”) và ấn “Tiếp tục”.<br>3. Ở Bước 2, hệ thống hiển thị các khung giờ khám còn trống theo ngày; người dùng chọn ngày khám, khung giờ khám và ấn “Tiếp tục”.<br>4. Ở Bước 3, người dùng nhập thông tin gồm: họ và tên, số điện thoại, email (tùy chọn), ghi chú triệu chứng ban đầu.<br>5. Người dùng kiểm tra lại tóm tắt lịch hẹn và ấn nút “Xác nhận đặt lịch”.<br>6. Hệ thống lưu lịch hẹn vào cơ sở dữ liệu, thông báo “Đặt lịch khám thành công” và chuyển tới trang Theo dõi hồ sơ. |
| **Luồng sự kiện thay thế** | 2.1 Nếu người dùng chọn “Hệ thống tự động xếp”: Lịch hẹn sau khi tạo sẽ ở trạng thái “Chờ sắp xếp bác sĩ” để Lễ tân phân công.<br>2.2 Nếu người dùng chọn “Tự chọn bác sĩ cụ thể”: Hệ thống hiển thị danh sách bác sĩ của khoa đó để chọn và thiết lập trạng thái “Đã xác nhận” ngay khi đặt xong.<br>4.1 Nếu người dùng nhập thiếu thông tin hoặc số điện thoại sai định dạng: Hệ thống báo lỗi và yêu cầu bổ sung đầy đủ. |
| **Luồng sự kiện ngoại lệ** | Khung giờ vừa bị bệnh nhân khác đặt trùng tại cùng thời điểm: Hệ thống thông báo khung giờ đã kín và yêu cầu chọn khung giờ khác. |

---

*Bảng 2.6 Đặc tả Use Case Theo dõi lịch và hủy lịch*

| Thuộc tính | Nội dung mô tả |
| :--- | :--- |
| **Tên Use Case** | Theo dõi lịch và hủy lịch |
| **Tác nhân** | Bệnh nhân |
| **Mục đích** | Cho phép bệnh nhân kiểm tra tiến độ xác nhận các cuộc hẹn sắp tới và chủ động hủy lịch khi có việc đột xuất |
| **Điều kiện kích hoạt** | Người dùng truy cập vào trang “Hồ sơ của tôi / Theo dõi hồ sơ” và chọn tab “Lịch hẹn khám” |
| **Điều kiện tiên quyết** | Người dùng đã đăng nhập tài khoản Bệnh nhân (hoặc nhập Số điện thoại đã đặt lịch) |
| **Luồng sự kiện chính** | 1. Người dùng mở tab “Lịch hẹn khám” trên cổng thông tin bệnh nhân.<br>2. Hệ thống truy xuất và hiển thị danh sách các lịch hẹn sắp tới gồm: chuyên khoa, bác sĩ phụ trách, ngày giờ hẹn và trạng thái hiện tại.<br>3. Khi muốn hủy một cuộc hẹn chưa diễn ra, người dùng ấn nút “Hủy lịch hẹn” trên thẻ lịch khám đó.<br>4. Hệ thống hiển thị hộp thoại xác nhận hủy lịch.<br>5. Người dùng xác nhận đồng ý; hệ thống cập nhật trạng thái lịch hẹn sang “Đã hủy”, gửi thông báo cho phòng khám và cập nhật lại danh sách. |
| **Luồng sự kiện thay thế** | 1.1 Nếu người dùng chưa đăng nhập: Hệ thống hiển thị thanh tra cứu để người dùng nhập số điện thoại xem danh sách lịch hẹn.<br>5.1 Nếu người dùng chọn “Không / Đóng” ở hộp thoại xác nhận: Hệ thống hủy thao tác và giữ nguyên lịch hẹn. |
| **Luồng sự kiện ngoại lệ** | Lỗi kết nối khi gửi yêu cầu hủy lịch: Hệ thống hiển thị thông báo “Lỗi khi hủy lịch hẹn”. |

---

*Bảng 2.7 Đặc tả Use Case Xem lịch sử bệnh án và đơn thuốc điện tử*

| Thuộc tính | Nội dung mô tả |
| :--- | :--- |
| **Tên Use Case** | Xem lịch sử bệnh án và đơn thuốc điện tử |
| **Tác nhân** | Bệnh nhân |
| **Mục đích** | Cho phép bệnh nhân xem lại kết quả chẩn đoán y khoa, lời dặn của bác sĩ và xuất in đơn thuốc điện tử sau khi khám xong |
| **Điều kiện kích hoạt** | Người dùng truy cập cổng bệnh nhân và chọn tab “Lịch sử & Chẩn đoán” hoặc “Đơn thuốc điện tử” |
| **Điều kiện tiên quyết** | Người dùng đã đăng nhập (hoặc tra cứu SĐT) và có ít nhất một ca khám đã hoàn thành |
| **Luồng sự kiện chính** | 1. Người dùng chuyển sang tab “Lịch sử & Chẩn đoán” hoặc “Đơn thuốc điện tử”.<br>2. Hệ thống hiển thị danh sách hồ sơ bệnh án gồm: ngày khám, thông tin bác sĩ điều trị, triệu chứng lâm sàng, kết luận chẩn đoán và lời khuyên dặn dò.<br>3. Người dùng ấn nút “In đơn thuốc PDF” (hoặc xem chi tiết đơn thuốc) trên hồ sơ tương ứng.<br>4. Hệ thống hiển thị cửa sổ Phiếu đơn thuốc điện tử chuẩn y khoa gồm mã đơn, thông tin bệnh nhân, bác sĩ kê đơn và bảng chi tiết tên thuốc, hàm lượng, cách dùng, thời gian uống. |
| **Luồng sự kiện thay thế** | 2.1 Nếu bệnh nhân chưa có ca khám nào hoàn thành: Hệ thống hiển thị thông báo “Chưa có lịch sử khám / đơn thuốc điện tử nào”.<br>4.1 Người dùng ấn nút “In đơn thuốc PDF” trong cửa sổ xem trước: Hệ thống gọi trình in để in ra giấy hoặc lưu tệp PDF. |
| **Luồng sự kiện ngoại lệ** | Không có |

---

*Bảng 2.8 Đặc tả Use Case Quản lý thông tin cá nhân*

| Thuộc tính | Nội dung mô tả |
| :--- | :--- |
| **Tên Use Case** | Quản lý thông tin cá nhân |
| **Tác nhân** | Bệnh nhân |
| **Mục đích** | Cho phép bệnh nhân cập nhật thông tin liên hệ, ảnh đại diện (Avatar) và thay đổi mật khẩu tài khoản |
| **Điều kiện kích hoạt** | Người dùng chọn tab “Quản lý cá nhân” tại trang Hồ sơ của tôi |
| **Điều kiện tiên quyết** | Người dùng đã đăng nhập vào hệ thống với vai trò Bệnh nhân |
| **Luồng sự kiện chính** | 1. Người dùng vào tab “Quản lý cá nhân”.<br>2. Hệ thống hiển thị form chứa thông tin hiện tại gồm: ảnh đại diện, họ và tên, số điện thoại, địa chỉ email và mục đổi mật khẩu.<br>3. Người dùng chỉnh sửa các thông tin cần thay đổi (hoặc tải ảnh đại diện mới từ máy tính / chọn ảnh mẫu).<br>4. Người dùng ấn nút “Lưu thay đổi thông tin”.<br>5. Hệ thống kiểm tra tính hợp lệ của dữ liệu, lưu cập nhật vào cơ sở dữ liệu và thông báo “Cập nhật thông tin cá nhân thành công”. |
| **Luồng sự kiện thay thế** | 3.1 Nếu người dùng nhập thêm mục Đổi mật khẩu: Hệ thống kiểm tra mật khẩu hiện tại chính xác, mật khẩu mới từ 6 ký tự trở lên và khớp với mật khẩu xác nhận trước khi lưu.<br>5.1 Nếu số điện thoại hoặc email mới bị trùng với tài khoản khác: Hệ thống thông báo lỗi trùng lặp và yêu cầu nhập lại. |
| **Luồng sự kiện ngoại lệ** | Tệp ảnh tải lên vượt quá dung lượng tối đa (5MB) hoặc sai định dạng ảnh: Hệ thống cảnh báo và từ chối tải tệp. |

---

## II. NHÓM USE CASE PHÂN HỆ BÁC SĨ

*Bảng 2.9 Đặc tả Use Case Quản lý hàng chờ và lịch hẹn khám*

| Thuộc tính | Nội dung mô tả |
| :--- | :--- |
| **Tên Use Case** | Quản lý hàng chờ và lịch hẹn khám |
| **Tác nhân** | Bác sĩ |
| **Mục đích** | Cho phép bác sĩ theo dõi số lượng ca trực trong ngày và quản lý danh sách bệnh nhân đang chờ khám hoặc đã khám |
| **Điều kiện kích hoạt** | Bác sĩ đăng nhập và truy cập vào giao diện “Bàn làm việc Bác sĩ” |
| **Điều kiện tiên quyết** | Bác sĩ đã đăng nhập vào hệ thống với vai trò Bác sĩ |
| **Luồng sự kiện chính** | 1. Bác sĩ truy cập vào trang Bàn làm việc Bác sĩ.<br>2. Hệ thống hiển thị các thẻ thống kê nhanh (số bệnh nhân chờ khám, lịch khám hôm nay, số ca đã khám xong).<br>3. Hệ thống hiển thị danh sách hàng chờ khám được sắp xếp theo ngày và giờ hẹn tăng dần, kèm thông tin bệnh nhân và triệu chứng khai báo ban đầu.<br>4. Bác sĩ xem thông tin bệnh nhân trong hàng chờ để chuẩn bị tiếp nhận khám. |
| **Luồng sự kiện thay thế** | 3.1 Bác sĩ chọn các nút bộ lọc “Hôm nay”, “Lịch sắp tới” hoặc chuyển sang tab “Lịch sử đã khám & Bệnh án”, “Lịch đã hủy”: Hệ thống lọc và hiển thị danh sách ca khám tương ứng. |
| **Luồng sự kiện ngoại lệ** | Không có |

---

*Bảng 2.10 Đặc tả Use Case Khám lâm sàng và lập hồ sơ bệnh án*

| Thuộc tính | Nội dung mô tả |
| :--- | :--- |
| **Tên Use Case** | Khám lâm sàng và lập hồ sơ bệnh án |
| **Tác nhân** | Bác sĩ |
| **Mục đích** | Cho phép bác sĩ ghi nhận triệu chứng thực tế, chẩn đoán y khoa và lời dặn điều trị cho bệnh nhân |
| **Điều kiện kích hoạt** | Bác sĩ ấn nút “Bắt đầu khám & Kê đơn” tại dòng lịch hẹn của bệnh nhân trong hàng chờ |
| **Điều kiện tiên quyết** | Bác sĩ đã đăng nhập vào hệ thống; lịch hẹn đang ở trạng thái chờ khám hợp lệ |
| **Luồng sự kiện chính** | 1. Bác sĩ ấn nút “Bắt đầu khám & Kê đơn” trên ca hẹn của bệnh nhân.<br>2. Hệ thống mở biểu mẫu Khám lâm sàng và tự động điền sẵn ghi chú triệu chứng ban đầu của bệnh nhân (nếu có).<br>3. Bác sĩ thăm khám cho bệnh nhân và nhập đầy đủ: triệu chứng lâm sàng, kết luận chẩn đoán xác định và lời khuyên dặn dò.<br>4. Bác sĩ ấn nút hoàn tất lưu hồ sơ khám.<br>5. Hệ thống tạo bản ghi Hồ sơ bệnh án điện tử, chuyển trạng thái lịch hẹn sang “Đã hoàn thành khám” và thông báo lưu thành công. |
| **Luồng sự kiện thay thế** | 3.1 Trong quá trình lập bệnh án, bác sĩ kết hợp thực hiện kê đơn thuốc điện tử cho bệnh nhân ngay trên biểu mẫu.<br>4.1 Nếu bác sĩ bỏ trống trường triệu chứng hoặc chẩn đoán: Hệ thống thông báo “Vui lòng nhập đầy đủ triệu chứng và chẩn đoán”. |
| **Luồng sự kiện ngoại lệ** | Lỗi kết nối cơ sở dữ liệu khi lưu bệnh án: Hệ thống báo lỗi và giữ nguyên nội dung bác sĩ đã nhập trên biểu mẫu. |

---

*Bảng 2.11 Đặc tả Use Case Kê đơn thuốc điện tử*

| Thuộc tính | Nội dung mô tả |
| :--- | :--- |
| **Tên Use Case** | Kê đơn thuốc điện tử |
| **Tác nhân** | Bác sĩ |
| **Mục đích** | Cho phép bác sĩ kê danh mục thuốc điều trị, liều lượng và hướng dẫn sử dụng đi kèm hồ sơ bệnh án |
| **Điều kiện kích hoạt** | Bác sĩ thao tác tại mục “Đơn thuốc điện tử” bên trong biểu mẫu Khám bệnh |
| **Điều kiện tiên quyết** | Bác sĩ đã đăng nhập và đang thực hiện lập hồ sơ bệnh án cho bệnh nhân |
| **Luồng sự kiện chính** | 1. Trên biểu mẫu khám bệnh, hệ thống hiển thị khu vực kê đơn thuốc.<br>2. Bác sĩ nhập thông tin từng loại thuốc gồm: tên thuốc, hàm lượng, cách dùng/liều lượng và thời gian uống.<br>3. Bác sĩ ấn nút “Thêm thuốc” nếu cần kê thêm nhiều loại thuốc trong đơn.<br>4. Bác sĩ ấn nút xác nhận hoàn thành khám và phát hành đơn thuốc.<br>5. Hệ thống lưu danh sách thuốc gắn với hồ sơ bệnh án và đồng bộ tức thì sang cổng tra cứu của bệnh nhân. |
| **Luồng sự kiện thay thế** | 2.1 Nếu ca khám chỉ cần theo dõi và không dùng thuốc: Bác sĩ để trống danh mục thuốc, hệ thống chỉ lưu hồ sơ bệnh án và lời dặn.<br>3.1 Bác sĩ ấn biểu tượng xóa tại một dòng thuốc: Hệ thống loại bỏ dòng thuốc đó khỏi đơn. |
| **Luồng sự kiện ngoại lệ** | Không có |

---

*Bảng 2.12 Đặc tả Use Case Báo bận đột xuất*

| Thuộc tính | Nội dung mô tả |
| :--- | :--- |
| **Tên Use Case** | Báo bận đột xuất |
| **Tác nhân** | Bác sĩ |
| **Mục đích** | Cho phép bác sĩ thông báo khẩn cấp khi có công việc/ca cấp cứu đột xuất để Lễ tân kịp thời sắp xếp bác sĩ khác thay thế |
| **Điều kiện kích hoạt** | Bác sĩ ấn nút “Báo đột xuất bận khám” trên giao diện Bàn làm việc Bác sĩ |
| **Điều kiện tiên quyết** | Bác sĩ đã đăng nhập vào hệ thống với vai trò Bác sĩ |
| **Luồng sự kiện chính** | 1. Bác sĩ ấn nút “Báo đột xuất bận khám”.<br>2. Hệ thống hiển thị hộp thoại yêu cầu nhập lý do báo bận.<br>3. Bác sĩ nhập lý do cụ thể và ấn xác nhận gửi thông báo.<br>4. Hệ thống cập nhật các lịch hẹn chờ khám bị ảnh hưởng của bác sĩ sang trạng thái “Cần đổi bác sĩ gấp”.<br>5. Hệ thống tạo cảnh báo khẩn gửi tới trung tâm Quản trị viên / Lễ tân và thông báo đã ghi nhận báo bận. |
| **Luồng sự kiện thay thế** | 3.1 Nếu bác sĩ chưa nhập lý do báo bận: Hệ thống hiển thị thông báo “Vui lòng nhập lý do báo bận”. |
| **Luồng sự kiện ngoại lệ** | Không có |

---

## III. NHÓM USE CASE PHÂN HỆ QUẢN TRỊ VIÊN / LỄ TÂN

*Bảng 2.13 Đặc tả Use Case Quản lý và điều phối lịch hẹn*

| Thuộc tính | Nội dung mô tả |
| :--- | :--- |
| **Tên Use Case** | Quản lý và điều phối lịch hẹn |
| **Tác nhân** | Quản trị viên / Lễ tân |
| **Mục đích** | Cho phép Quản trị viên / Lễ tân theo dõi toàn bộ lịch hẹn khám, phân công bác sĩ phụ trách, xác nhận khám hoặc hủy lịch hẹn |
| **Điều kiện kích hoạt** | Quản trị viên chọn tab “Bảng tổng hợp lịch hẹn” tại trang Quản lý phòng khám |
| **Điều kiện tiên quyết** | Người dùng đã đăng nhập vào hệ thống với vai trò Quản trị viên / Lễ tân |
| **Luồng sự kiện chính** | 1. Quản trị viên mở tab “Bảng tổng hợp lịch hẹn”.<br>2. Hệ thống hiển thị bộ lọc (trạng thái, chuyên khoa, bác sĩ), thanh tìm kiếm và bảng danh sách toàn bộ cuộc hẹn.<br>3. Đối với lịch hẹn chưa có bác sĩ (đặt tự động), Quản trị viên ấn “Phân bác sĩ” (hoặc mở chi tiết cuộc hẹn).<br>4. Quản trị viên chọn bác sĩ cùng chuyên khoa còn trống lịch và ấn xác nhận.<br>5. Hệ thống kiểm tra xung đột giờ khám, gán bác sĩ phụ trách, chuyển trạng thái lịch hẹn sang “Đã xác nhận” và cập nhật lại danh sách. |
| **Luồng sự kiện thay thế** | 2.1 Quản trị viên lọc danh sách theo trạng thái, chuyên khoa hoặc bác sĩ: Hệ thống cập nhật bảng kết quả tương ứng.<br>3.1 Quản trị viên chọn thao tác “Hủy lịch hẹn” trong chi tiết cuộc hẹn: Hệ thống yêu cầu xác nhận, chuyển trạng thái sang “Đã hủy” và giải phóng khung giờ khám của bác sĩ. |
| **Luồng sự kiện ngoại lệ** | Bác sĩ được chọn đã có ca khám khác trùng ngày giờ: Hệ thống cảnh báo trùng lịch và yêu cầu chọn bác sĩ hoặc khung giờ khác. |

---

*Bảng 2.14 Đặc tả Use Case Tra cứu thông tin lịch hẹn*

| Thuộc tính | Nội dung mô tả |
| :--- | :--- |
| **Tên Use Case** | Tra cứu thông tin lịch hẹn |
| **Tác nhân** | Quản trị viên / Lễ tân |
| **Mục đích** | Cho phép Lễ tân tìm kiếm nhanh cuộc hẹn, xem thông tin cá nhân bệnh nhân đã khai báo và in phiếu tiếp đón khi bệnh nhân đến phòng khám |
| **Điều kiện kích hoạt** | Quản trị viên / Lễ tân nhập từ khóa tìm kiếm hoặc nhấp chọn vào một dòng cuộc hẹn bất kỳ trên bảng lịch hẹn |
| **Điều kiện tiên quyết** | Người dùng đã đăng nhập vào hệ thống với vai trò Quản trị viên / Lễ tân |
| **Luồng sự kiện chính** | 1. Lễ tân nhập họ tên, số điện thoại, email hoặc mã hẹn vào ô tìm kiếm trên bảng lịch hẹn.<br>2. Hệ thống lọc và hiển thị các dòng lịch hẹn khớp với thông tin tra cứu.<br>3. Lễ tân nhấp chuột vào dòng cuộc hẹn của bệnh nhân.<br>4. Hệ thống mở cửa sổ “Hồ sơ chi tiết cuộc hẹn”, hiển thị đầy đủ họ tên, số điện thoại, email, triệu chứng khai báo ban đầu, chuyên khoa, bác sĩ và chi phí khám dự kiến.<br>5. Lễ tân đối chiếu thông tin với bệnh nhân tại quầy và ấn nút “In phiếu tiếp đón khám”. |
| **Luồng sự kiện thay thế** | 1.1 Nếu không tìm thấy lịch hẹn trùng khớp: Hệ thống hiển thị thông báo “Không tìm thấy lịch hẹn nào phù hợp”.<br>5.1 Hệ thống hiển thị bản xem trước Phiếu tiếp đón khám bệnh; Lễ tân ấn “In phiếu ngay / Lưu PDF” để in phiếu trao cho bệnh nhân vào buồng khám. |
| **Luồng sự kiện ngoại lệ** | Không có |

---

*Bảng 2.15 Đặc tả Use Case Xem thống kê và biểu đồ báo cáo*

| Thuộc tính | Nội dung mô tả |
| :--- | :--- |
| **Tên Use Case** | Xem thống kê và biểu đồ báo cáo |
| **Tác nhân** | Quản trị viên / Lễ tân |
| **Mục đích** | Cung cấp số liệu thống kê tổng quan về tình hình hoạt động, lượt khám và doanh thu của phòng khám thông qua biểu đồ trực quan |
| **Điều kiện kích hoạt** | Quản trị viên truy cập trang Quản lý phòng khám (mặc định mở tab “Thống kê biểu đồ”) |
| **Điều kiện tiên quyết** | Người dùng đã đăng nhập vào hệ thống với vai trò Quản trị viên / Lễ tân |
| **Luồng sự kiện chính** | 1. Quản trị viên vào tab “Thống kê biểu đồ”.<br>2. Hệ thống tổng hợp dữ liệu thời gian thực và hiển thị các thẻ chỉ số KPI gồm: tổng lịch khám hôm nay, số ca đã khám xong, lịch chờ phân bác sĩ, lịch cần đổi bác sĩ gấp và doanh thu.<br>3. Hệ thống hiển thị các biểu đồ trực quan gồm: biểu đồ xu hướng đặt khám theo ngày, biểu đồ tròn tỷ lệ trạng thái lịch hẹn và biểu đồ thống kê theo chuyên khoa/bác sĩ.<br>4. Quản trị viên quan sát số liệu để đánh giá hiệu quả vận hành phòng khám. |
| **Luồng sự kiện thay thế** | 3.1 Quản trị viên chuyển đổi mốc thời gian “7 Ngày” hoặc “14 Ngày” trên biểu đồ xu hướng: Hệ thống tự động vẽ lại biểu đồ theo khoảng thời gian đã chọn. |
| **Luồng sự kiện ngoại lệ** | Không có |

---

*Bảng 2.16 Đặc tả Use Case Xử lý đổi bác sĩ khẩn cấp*

| Thuộc tính | Nội dung mô tả |
| :--- | :--- |
| **Tên Use Case** | Xử lý đổi bác sĩ khẩn cấp |
| **Tác nhân** | Quản trị viên / Lễ tân |
| **Mục đích** | Cho phép Quản trị viên / Lễ tân phân công bác sĩ thay thế hoặc hẹn lại khung giờ khám cho các ca bị bác sĩ báo bận đột xuất |
| **Điều kiện kích hoạt** | Quản trị viên ấn vào nút cảnh báo đỏ hoặc chọn tab “Xử lý đổi lịch khẩn” |
| **Điều kiện tiên quyết** | Người dùng đã đăng nhập với vai trò Quản trị viên; hệ thống có lịch hẹn ở trạng thái “Cần đổi bác sĩ gấp” |
| **Luồng sự kiện chính** | 1. Quản trị viên mở tab “Xử lý đổi lịch khẩn”.<br>2. Hệ thống hiển thị danh sách các cuộc hẹn bị bác sĩ báo bận đột xuất cần xử lý.<br>3. Quản trị viên ấn nút “Phân bác sĩ thay thế” tại ca hẹn cần điều phối.<br>4. Hệ thống hiển thị hộp thoại chọn bác sĩ thay thế cùng chuyên khoa, ngày khám và giờ khám.<br>5. Quản trị viên chọn bác sĩ thay thế và ấn “Xác nhận đổi bác sĩ”.<br>6. Hệ thống kiểm tra lịch trống, cập nhật bác sĩ mới, chuyển trạng thái lịch hẹn về “Đã xác nhận” và thông báo thành công. |
| **Luồng sự kiện thay thế** | 4.1 Nếu trong cùng khung giờ cũ không còn bác sĩ rảnh: Quản trị viên điều chỉnh sang ngày hoặc khung giờ khám mới sau khi thống nhất với bệnh nhân. |
| **Luồng sự kiện ngoại lệ** | Bác sĩ thay thế cũng đã kín lịch ở khung giờ được chọn: Hệ thống báo trùng lịch và yêu cầu chọn bác sĩ hoặc giờ khám khác. |

---

*Bảng 2.17 Đặc tả Use Case Quản lý chuyên khoa*

| Thuộc tính | Nội dung mô tả |
| :--- | :--- |
| **Tên Use Case** | Quản lý chuyên khoa |
| **Tác nhân** | Quản trị viên / Lễ tân |
| **Mục đích** | Cho phép Quản trị viên tìm kiếm, thêm mới, chỉnh sửa hoặc xóa các chuyên khoa khám chữa bệnh trong hệ thống |
| **Điều kiện kích hoạt** | Quản trị viên chọn tab “Quản lý chuyên khoa” tại trang Quản lý phòng khám |
| **Điều kiện tiên quyết** | Người dùng đã đăng nhập vào hệ thống với vai trò Quản trị viên |
| **Luồng sự kiện chính** | 1. Quản trị viên mở tab “Quản lý chuyên khoa”.<br>2. Hệ thống hiển thị ô tìm kiếm và danh sách các chuyên khoa hiện có kèm số lượng bác sĩ và số ca hẹn.<br>3. Quản trị viên ấn nút “Thêm chuyên khoa mới”.<br>4. Hệ thống hiển thị form nhập tên chuyên khoa, biểu tượng đại diện và mô tả bệnh lý tiếp nhận.<br>5. Quản trị viên điền đầy đủ thông tin và ấn lưu.<br>6. Hệ thống kiểm tra trùng tên, lưu chuyên khoa mới vào cơ sở dữ liệu và thông báo thành công. |
| **Luồng sự kiện thay thế** | 2.1 Quản trị viên nhập từ khóa vào ô tìm kiếm: Hệ thống lọc danh sách chuyên khoa theo tên hoặc mô tả.<br>2.2 Quản trị viên ấn nút “Chỉnh sửa” trên thẻ chuyên khoa: Hệ thống mở form cập nhật thông tin chuyên khoa và lưu thay đổi.<br>2.3 Quản trị viên ấn nút “Xóa” trên thẻ chuyên khoa và xác nhận đồng ý: Hệ thống xóa chuyên khoa cùng dữ liệu liên quan khỏi hệ thống. |
| **Luồng sự kiện ngoại lệ** | Tên chuyên khoa mới bị trùng với chuyên khoa đã tồn tại: Hệ thống thông báo “Tên chuyên khoa này đã tồn tại trong hệ thống”. |

---

*Bảng 2.18 Đặc tả Use Case Quản lý bác sĩ*

| Thuộc tính | Nội dung mô tả |
| :--- | :--- |
| **Tên Use Case** | Quản lý bác sĩ |
| **Tác nhân** | Quản trị viên / Lễ tân |
| **Mục đích** | Cho phép Quản trị viên quản lý danh sách hồ sơ bác sĩ, thêm bác sĩ mới kèm lịch trực, cập nhật thông tin chuyên môn hoặc xóa bác sĩ |
| **Điều kiện kích hoạt** | Quản trị viên chọn tab “Quản lý bác sĩ” tại trang Quản lý phòng khám |
| **Điều kiện tiên quyết** | Người dùng đã đăng nhập vào hệ thống với vai trò Quản trị viên |
| **Luồng sự kiện chính** | 1. Quản trị viên mở tab “Quản lý bác sĩ”.<br>2. Hệ thống hiển thị bộ lọc theo chuyên khoa, thanh tìm kiếm và danh sách hồ sơ các bác sĩ.<br>3. Quản trị viên ấn nút “Thêm bác sĩ mới”.<br>4. Hệ thống mở form nhập thông tin gồm: họ tên, email, số điện thoại, chuyên khoa, học vị, số năm kinh nghiệm, giá khám và tiểu sử.<br>5. Quản trị viên điền đầy đủ thông tin và ấn xác nhận tạo.<br>6. Hệ thống tạo tài khoản bác sĩ, lưu hồ sơ chuyên môn, khởi tạo lịch làm việc tiêu chuẩn trong tuần và thông báo thành công. |
| **Luồng sự kiện thay thế** | 2.1 Quản trị viên tìm kiếm theo tên/email/SĐT hoặc lọc theo chuyên khoa: Hệ thống hiển thị danh sách bác sĩ thỏa mãn điều kiện.<br>2.2 Quản trị viên ấn nút “Chỉnh sửa” trên hồ sơ bác sĩ: Hệ thống mở form cho phép cập nhật thông tin, chuyên khoa, phí khám và lưu lại.<br>2.3 Quản trị viên ấn nút “Xóa” bác sĩ và xác nhận: Hệ thống xóa hồ sơ bác sĩ và chuyển các ca chờ khám của bác sĩ đó sang trạng thái cần điều phối lại. |
| **Luồng sự kiện ngoại lệ** | Email hoặc số điện thoại của bác sĩ mới đã tồn tại trên hệ thống: Hệ thống báo lỗi trùng dữ liệu và yêu cầu kiểm tra lại. |
