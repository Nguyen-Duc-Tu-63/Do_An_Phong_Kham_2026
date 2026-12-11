# CHƯƠNG 3: XÂY DỰNG VÀ ĐÁNH GIÁ HỆ THỐNG

> **Hướng dẫn sử dụng nhanh cho báo cáo Word:**  
> - Để copy **cả văn bản định dạng Times New Roman 13pt lẫn toàn bộ 17 hình ảnh giao diện thực tế chỉ trong 1 lần dán**, hãy mở tệp [`CHUONG_3_COPY_WORD.html`](file:///d:/PhongKham2026/CHUONG_3_COPY_WORD.html) bằng trình duyệt Chrome/Edge, nhấn `Ctrl + A` → `Ctrl + C` và dán (`Ctrl + V`) thẳng vào Microsoft Word.  
> - Toàn bộ ảnh gốc độ phân giải cao cũng được lưu rời tại thư mục `d:\PhongKham2026\anh_giao_dien_chuong_3\`.

---

## 3.1 Quy trình xây dựng hệ thống

### *3.1.1 Các phần mềm và thư viện để xây dựng hệ thống*

- Cài đặt IDE để phát triển dự án: Visual Studio Code và các extensions:
  - ESLint: Kiểm tra cú pháp, phát hiện lỗi tiềm ẩn và chuẩn hóa mã nguồn JavaScript / TypeScript.
  - Prettier: Định dạng mã nguồn tự động, giúp cấu trúc mã sáng sủa và đồng nhất.
  - Tailwind CSS IntelliSense: Gợi ý tên lớp tiện ích và hỗ trợ lập trình giao diện Tailwind CSS nhanh chóng.
  - Prisma: Hỗ trợ tô sáng cú pháp, gợi ý kiểu dữ liệu và kiểm tra tính hợp lệ cho lược đồ cơ sở dữ liệu `schema.prisma`.
- Cài đặt NodeJS và npm: làm môi trường thực thi và quản lý các gói thư viện liên quan để phát triển dự án:
  - Front-end: next (Next.js 14 App Router), react, react-dom, tailwindcss, lucide-react (bộ biểu tượng chuyên ngành y tế), react-hook-form, zod (kiểm tra ràng buộc dữ liệu biểu mẫu), recharts (vẽ biểu đồ thống kê trực quan), sonner (hiển thị thông báo phản hồi tức thời), date-fns, clsx, tailwind-merge...
  - Back-end: Next.js API Route Handlers, @prisma/client, prisma (ORM ánh xạ đối tượng – quan hệ an toàn kiểu dữ liệu), bcryptjs (mã hóa mật khẩu một chiều), cơ chế xác thực phiên người dùng qua HTTP-Only Cookie...
- Triển khai hệ quản trị cơ sở dữ liệu quan hệ SQLite kết hợp công cụ quản trị trực quan Prisma Studio phục vụ lưu trữ, truy vấn và kiểm thử dữ liệu hệ thống.
- Sử dụng Google Antigravity IDE hỗ trợ phân tích kiến trúc, kiểm tra lỗi mã nguồn TypeScript, tối ưu giao diện và tự động hóa kiểm thử.
- Sử dụng Draw.io và dbdiagram.io để thiết kế hệ thống sơ đồ UML và lược đồ cơ sở dữ liệu quan hệ.
- Sử dụng Git và Github để quản lý phiên bản mã nguồn và theo dõi lịch sử phát triển cho dự án.

*Bảng 3.1 Tổng hợp các phần mềm và công cụ hỗ trợ trong quá trình thực hiện dự án*

| STT | Tên công cụ / Phần mềm | Phân loại | Mục đích và vai trò sử dụng trong dự án |
| :---: | :--- | :--- | :--- |
| 1 | **Visual Studio Code (VS Code)** | Môi trường lập trình (IDE) | Soạn thảo, tổ chức và gỡ lỗi mã nguồn TypeScript, React, Next.js kết hợp các tiện ích mở rộng (ESLint, Prettier, Tailwind CSS IntelliSense, Prisma) |
| 2 | **Google Antigravity IDE** | Môi trường phát triển tích hợp AI | Hỗ trợ lập trình thông minh, rà soát lỗi kiểu dữ liệu, tối ưu hóa giao diện người dùng, sinh dữ liệu kiểm thử và chuẩn hóa tài liệu kỹ thuật |
| 3 | **Node.js & npm** | Môi trường thực thi & Quản lý gói | Cung cấp môi trường vận hành máy chủ ứng dụng Next.js 14 và cài đặt, quản lý đồng bộ toàn bộ thư viện Front-end, Back-end |
| 4 | **SQLite & Prisma Studio** | Quản trị cơ sở dữ liệu | Lưu trữ cơ sở dữ liệu quan hệ cục bộ và cung cấp giao diện trực quan để tra cứu, kiểm tra tính toàn vẹn dữ liệu giữa các bảng |
| 5 | **Draw.io (diagrams.net)** | Thiết kế mô hình UML | Xây dựng trọn bộ sơ đồ phân tích và thiết kế hệ thống gồm: Sơ đồ Use Case tổng quát và phân rã, Biểu đồ tuần tự, Biểu đồ hoạt động, Biểu đồ lớp |
| 6 | **dbdiagram.io (DBML)** | Thiết kế lược đồ CSDL | Mô hình hóa trực quan lược đồ cơ sở dữ liệu quan hệ 8 bảng và thể hiện chi tiết các liên kết khóa chính – khóa ngoại (PK – FK) |
| 7 | **Git & GitHub** | Quản lý phiên bản mã nguồn | Lưu trữ kho mã nguồn tập trung, quản lý các mốc thay đổi theo từng giai đoạn phát triển và sao lưu dự án an toàn |
| 8 | **Google Chrome & DevTools** | Kiểm thử & Gỡ lỗi giao diện | Kiểm thử khả năng hiển thị tương thích đa thiết bị (Responsive), giám sát luồng gọi RESTful API, kiểm tra Cookie phiên đăng nhập và hiệu năng tải trang |
| 9 | **Microsoft Word** | Soạn thảo tài liệu báo cáo | Biên soạn, trình bày quyển báo cáo tổng kết quá trình khảo sát, phân tích thiết kế, xây dựng và đánh giá hệ thống |

### *3.1.2 Khởi tạo dự án*

Quy trình khởi tạo và tổ chức kiến trúc mã nguồn của hệ thống Quản lý và Đặt lịch Phòng khám Đa khoa CarePlus+ được thực hiện tuần tự qua các bước chuẩn hóa sau:

- **Bước 1 — Khởi tạo khung ứng dụng Next.js Full-stack:** Sử dụng câu lệnh `npx create-next-app@latest` với cấu hình tích hợp sẵn ngôn ngữ TypeScript, cơ chế định tuyến App Router (`src/app`) và bộ khung thiết kế giao diện Tailwind CSS nhằm đồng nhất cả tầng giao diện người dùng (Client/Server Components) lẫn tầng xử lý nghiệp vụ máy chủ (API Route Handlers) trong cùng một dự án duy nhất.
- **Bước 2 — Thiết lập ORM và khởi tạo Cơ sở dữ liệu:** Cài đặt Prisma ORM, định nghĩa đầy đủ 8 bảng thực thể quan hệ (`User`, `Specialty`, `DoctorInfo`, `DoctorSchedule`, `Appointment`, `MedicalRecord`, `Prescription`, `Notification`) trong tệp `prisma/schema.prisma`. Thực thi lệnh `npx prisma db push` để ánh xạ lược đồ thành tệp cơ sở dữ liệu vật lý và chạy `npx prisma db seed` để nạp dữ liệu khởi tạo gồm danh mục các chuyên khoa, đội ngũ 32 bác sĩ chuyên khoa cùng lịch trực mẫu.
- **Bước 3 — Tổ chức kiến trúc thư mục dự án theo mô-đun chức năng:**
  - `prisma/`: Chứa tệp định nghĩa lược đồ cơ sở dữ liệu (`schema.prisma`), kịch bản khởi tạo dữ liệu mẫu (`seed.ts`) và tệp dữ liệu SQLite (`dev.db`).
  - `public/images/`: Lưu trữ tài nguyên tĩnh gồm bộ ảnh chân dung bác sĩ Việt Nam và ảnh đại diện mặc định.
  - `src/app/`: Chứa các trang giao diện theo cơ chế App Router gồm Trang chủ (`page.tsx`), Đăng nhập (`login/`), Đăng ký (`register/`), Đặt lịch khám (`book/`), Cổng bệnh nhân (`dashboard/`), Bàn làm việc bác sĩ (`doctor/`), Cổng quản trị và lễ tân (`admin/`).
  - `src/app/api/`: Hệ thống các RESTful API xử lý nghiệp vụ xác thực (`auth/`), đặt lịch và kiểm tra khung giờ trống (`appointments/`), hồ sơ bệnh án và đơn thuốc (`medical-records/`), báo bận đột xuất (`doctor/`), thống kê báo cáo (`admin/stats/`) và trợ lý ảo (`ai-chat/`).
  - `src/components/`: Tập hợp các thành phần giao diện tái sử dụng gồm bố cục chung (`Navbar`, `Footer`), cửa sổ trợ lý ảo (`AIChatBot.tsx`) và các thành phần UI cơ sở (`Button`, `Card`, `Modal`, `Tabs`, `Badge`).
  - `src/lib/`: Chứa cấu hình kết nối Prisma Singleton (`prisma.ts`), hàm tiện ích xác thực phiên (`auth.ts`) và bộ ánh xạ hình ảnh/biểu tượng chuyên khoa (`specialty-visuals.tsx`).
- **Bước 4 — Chạy kiểm thử và vận hành môi trường phát triển:** Khởi chạy máy chủ cục bộ thông qua lệnh `npm run dev` tại cổng mặc định để kiểm thử luồng nghiệp vụ xuyên suốt giữa 3 vai trò Bệnh nhân, Bác sĩ và Quản trị viên / Lễ tân.

---

## 3.2 Xây dựng giao diện

Hệ thống giao diện được thiết kế theo phong cách y tế hiện đại với tông màu chủ đạo xanh ngọc lục bảo (*Emerald / Teal*) kết hợp nền trắng sáng tạo cảm giác tin cậy, dịu mắt và thân thiện với người bệnh ở mọi độ tuổi. Bố cục đáp ứng hoàn toàn trên cả màn hình máy tính lẫn thiết bị di động (*Responsive Design*).

### *3.2.1 Giao diện Trang chủ và Tra cứu thông tin phòng khám*

![Giao diện Banner Trang chủ hệ thống](anh_giao_dien_chuong_3/01_trang_chu_hero.png)

*Hình 3.1 Giao diện Trang chủ hệ thống phòng khám đa khoa CarePlus+*

**Mô tả giao diện và trải nghiệm người dùng:**  
Giao diện Trang chủ đóng vai trò là điểm chạm đầu tiên khi người bệnh truy cập vào hệ thống. Phía trên cùng là thanh điều hướng cố định (*Sticky Navbar*) bố trí rõ ràng logo thương hiệu CarePlus+, các mục điều hướng chính (*Trang chủ, Chuyên khoa, Liên hệ, Đặt lịch khám, Theo dõi hồ sơ*) cùng cụm nút *Đăng nhập*, *Đăng ký* và nút nổi bật *Đặt khám ngay*. Phần chính diện (*Hero Section*) sử dụng thông điệp trực diện, phông chữ lớn có độ tương phản cao, kết hợp hai nút kêu gọi hành động (*Đặt lịch khám ngay* và *Theo dõi hồ sơ bệnh nhân*) cùng các chỉ số uy tín của phòng khám. Ở góc dưới bên phải luôn xuất hiện biểu tượng nổi của Trợ lý Bác sĩ Ảo *CareBot* sẵn sàng hỗ trợ người dùng 24/7.

![Giao diện Danh mục Chuyên khoa y tế nổi bật](anh_giao_dien_chuong_3/02_trang_chu_chuyen_khoa.png)

*Hình 3.2 Giao diện khu vực Danh mục Chuyên khoa y tế nổi bật*

**Mô tả giao diện và cách sử dụng:**  
Khi cuộn xuống khu vực *Chuyên khoa y tế nổi bật*, hệ thống trình bày danh sách các chuyên khoa dưới dạng lưới thẻ trực quan. Mỗi thẻ chuyên khoa đều có hình ảnh y tế minh họa sắc nét, biểu tượng chuyên ngành riêng biệt (như nhịp tim cho Khoa Tim Mạch, chiếc răng cho Khoa Răng Hàm Mặt, khúc xương cho Khoa Cơ Xương Khớp...), nhãn số lượng bác sĩ đang công tác và tóm tắt các bệnh lý điều trị. Người dùng chỉ cần nhấp vào nút *Đặt lịch khám khoa này* ngay trên thẻ để chuyển thẳng tới biểu mẫu đặt lịch với chuyên khoa đã được chọn sẵn, rút ngắn tối đa thao tác tìm kiếm.

![Giao diện Đội ngũ chuyên gia bác sĩ](anh_giao_dien_chuong_3/03_trang_chu_doi_ngu_bac_si.png)

*Hình 3.3 Giao diện khu vực Đội ngũ bác sĩ chuyên gia đầu ngành*

**Mô tả giao diện và cách sử dụng:**  
Khu vực *Đội ngũ chuyên gia đầu ngành* giới thiệu chân dung thực tế của các bác sĩ đang trực khám tại phòng khám. Mỗi thẻ bác sĩ cung cấp minh bạch các thông tin quan trọng mà bệnh nhân quan tâm nhất trước khi quyết định đăng ký khám: ảnh chân dung bác sĩ, học hàm/học vị (*TS.BS, BS.CKII, ThS.BS, BS.CKI*), chuyên khoa phụ trách, số năm kinh nghiệm lâm sàng, mức phí khám niêm yết rõ ràng và trạng thái sẵn sàng nhận lịch. Người dùng có thể nhấn nút *Đặt khám* trên thẻ của bất kỳ bác sĩ nào để đặt hẹn trực tiếp với bác sĩ mình tin tưởng.

![Giao diện Chân trang và Bản đồ Google Maps](anh_giao_dien_chuong_3/03b_trang_chu_lien_he_ban_do.png)

*Hình 3.4 Giao diện khu vực Thông tin liên hệ và Bản đồ vị trí phòng khám*

**Mô tả giao diện và trải nghiệm người dùng:**  
Phần chân trang (*Footer*) được tinh gọn theo bố cục 3 cột khoa học: cột giới thiệu và lối tắt điều hướng nhanh, cột thông tin liên hệ chính thức (Tổng đài hỗ trợ, Email, Địa chỉ tại quận Hoàng Mai – Hà Nội và khung giờ mở cửa tất cả các ngày trong tuần), và cột bản đồ tương tác Google Maps nhúng trực tiếp giúp bệnh nhân dễ dàng định vị hoặc bấm mở chỉ đường tới phòng khám chỉ với một thao tác chạm.

---

### *3.2.2 Giao diện Đăng ký và Đăng nhập tài khoản*

![Giao diện Đăng ký tài khoản bệnh nhân](anh_giao_dien_chuong_3/04_giao_dien_dang_ky.png)

*Hình 3.5 Giao diện trang Đăng ký tài khoản dành cho Bệnh nhân*

**Mô tả giao diện và cách sử dụng:**  
Trang Đăng ký tài khoản được thiết kế chia 2 phần cân đối: bên trái là thông điệp chào mừng kèm các lợi ích khi sở hữu tài khoản bệnh nhân điện tử (lưu trữ bệnh án trọn đời, đặt lịch không cần nhập lại thông tin, xem đơn thuốc mọi lúc); bên phải là biểu mẫu đăng ký tối giản gắn sát với thói quen thực tế của người bệnh tại Việt Nam — lấy **Số điện thoại** làm định danh đăng nhập chính thay vì bắt buộc dùng Email phức tạp. Người dùng nhập *Họ và tên*, *Số điện thoại (10 chữ số)*, *Mật khẩu* và *Xác nhận mật khẩu*, hệ thống sẽ tự động kiểm tra ràng buộc dữ liệu tức thời trước khi tạo tài khoản và tự động đăng nhập đưa người dùng vào ngay trang Hồ sơ cá nhân.

![Giao diện Đăng nhập hệ thống](anh_giao_dien_chuong_3/05_giao_dien_dang_nhap.png)

*Hình 3.6 Giao diện trang Đăng nhập hệ thống hợp nhất*

**Mô tả giao diện và cách sử dụng:**  
Giao diện Đăng nhập phục vụ chung cho cả 3 nhóm tác nhân (*Bệnh nhân, Bác sĩ, Quản trị viên / Lễ tân*) trên cùng một cổng xác thực duy nhất. Người dùng chỉ cần điền *Số điện thoại* và *Mật khẩu* đã cấp, có thể bật biểu tượng con mắt để kiểm tra lại mật khẩu vừa gõ hoặc sử dụng tính năng *Quên mật khẩu?* khi cần khôi phục quyền truy cập. Ngay sau khi xác thực thành công, hệ thống tự động nhận diện vai trò (`role`) của tài khoản để điều hướng thông minh tới đúng không gian làm việc tương ứng (`/dashboard` cho Bệnh nhân, `/doctor` cho Bác sĩ, hoặc `/admin` cho Quản trị viên).

---

### *3.2.3 Giao diện Đặt lịch khám bệnh trực tuyến 3 bước*

![Giao diện Đặt lịch khám bệnh trực tuyến](anh_giao_dien_chuong_3/06_dat_lich_kham_truc_tuyen.png)

*Hình 3.7 Giao diện quy trình Đặt lịch khám bệnh trực tuyến 3 bước*

**Mô tả giao diện và trải nghiệm người dùng:**  
Để người bệnh lớn tuổi hoặc ít tiếp xúc công nghệ cũng có thể tự đặt lịch dễ dàng mà không bị rối bởi biểu mẫu dài, chức năng Đặt lịch khám (`/book`) được chia nhỏ thành thanh tiến trình **3 bước trực quan (Step Wizard)**:
- **Bước 1 (Chọn Khoa & Bác sĩ):** Người dùng nhấn chọn thẻ chuyên khoa cần khám. Tại đây hệ thống cung cấp 2 chế độ rất linh hoạt: *Tự chọn bác sĩ cụ thể* (xem danh sách bác sĩ của khoa kèm giá khám để tự chọn) hoặc *Hệ thống tự động sắp xếp* (dành cho bệnh nhân chưa biết chọn bác sĩ nào, lễ tân phòng khám sẽ phân bổ bác sĩ phù hợp nhất).
- **Bước 2 (Chọn Ngày & Giờ khám):** Khi chọn ngày trên lịch, hệ thống gọi API đối chiếu thời gian thực với lịch trực và các ca đã đặt của bác sĩ để chỉ mở sáng các khung giờ (`30 phút/ca`) thực sự còn trống, khóa mờ các ca đã kín chỗ nhằm triệt tiêu hoàn toàn tình trạng đặt trùng giờ.
- **Bước 3 (Thông tin & Xác nhận):** Nếu bệnh nhân đã đăng nhập, hệ thống tự động điền sẵn *Họ tên, Số điện thoại, Email*; người bệnh chỉ cần ghi chú ngắn triệu chứng đang gặp phải, rà soát thẻ tóm tắt lịch khám và ấn *Xác nhận đặt lịch*.

---

### *3.2.4 Giao diện Phân hệ Bệnh nhân (Quản lý lịch hẹn, Bệnh án & Đơn thuốc)*

![Giao diện Bệnh nhân theo dõi lịch hẹn](anh_giao_dien_chuong_3/07_benh_nhan_lich_hen.png)

*Hình 3.8 Giao diện Cổng thông tin Bệnh nhân — Quản lý lịch hẹn khám*

**Mô tả giao diện và cách sử dụng:**  
Tại trang *Hồ sơ của tôi* (`/dashboard`), phía trên là thẻ thông tin định danh của bệnh nhân hiển thị ảnh đại diện, số điện thoại cùng bộ đếm tổng số lượt khám, số lịch hẹn sắp tới và số đơn thuốc đã được kê. Ở tab *Lịch hẹn khám*, mỗi phiếu hẹn hiển thị rõ ràng nhãn trạng thái màu sắc trực quan (*Chờ xác nhận, Đã xác nhận, Cần điều phối lại, Đã hoàn thành, Đã hủy*), tên chuyên khoa, bác sĩ phụ trách và ngày giờ khám cụ thể. Đối với các lịch hẹn chưa diễn ra, bệnh nhân có thể chủ động nhấn nút *Hủy lịch hẹn* (kèm hộp thoại xác nhận an toàn) để giải phóng khung giờ cho người bệnh khác khi có việc bận đột xuất. Ngoài ra, trang này còn hỗ trợ thanh *Tra cứu nhanh bằng Số điện thoại* dành cho khách đặt lịch nhanh chưa kịp tạo tài khoản.

![Giao diện Bệnh nhân xem Đơn thuốc điện tử](anh_giao_dien_chuong_3/08_benh_nhan_don_thuoc_dien_tu.png)

*Hình 3.9 Giao diện Bệnh nhân tra cứu Bệnh án và Đơn thuốc điện tử*

**Mô tả giao diện và trải nghiệm người dùng:**  
Khi chuyển sang tab *Lịch sử & Chẩn đoán* hoặc *Đơn thuốc điện tử*, bệnh nhân có thể xem lại toàn bộ hồ sơ bệnh án của từng đợt khám trước đó mà không lo thất lạc giấy tờ. Mỗi đơn thuốc điện tử trình bày chuẩn mực gồm: ngày khám, bác sĩ điều trị, kết luận chẩn đoán lâm sàng, danh mục từng loại thuốc được kê (ghi rõ *Tên thuốc, Hàm lượng/Liều dùng, Tần suất uống trong ngày, Số ngày điều trị* và *Ghi chú hướng dẫn trước/sau ăn*) cùng khung lời dặn dò chăm sóc sức khỏe của bác sĩ. Đặc biệt, người bệnh có thể nhấn nút *In đơn thuốc / Xuất PDF* để in ra bản đơn thuốc chuẩn khổ A4 hoặc lưu về điện thoại khi đi mua thuốc và tái khám.

---

### *3.2.5 Giao diện Phân hệ Bác sĩ (Hàng chờ khám, Kê đơn & Báo bận)*

![Giao diện Bàn làm việc và Hàng chờ khám của Bác sĩ](anh_giao_dien_chuong_3/09_bac_si_hang_cho_kham.png)

*Hình 3.10 Giao diện Bàn làm việc Bác sĩ và Danh sách hàng chờ bệnh nhân*

**Mô tả giao diện và cách sử dụng:**  
Không gian làm việc dành riêng cho Bác sĩ (`/doctor`) được tối ưu hóa cho tốc độ thao tác lâm sàng tại buồng khám. Phần đầu trang hiển thị thẻ hồ sơ bác sĩ, 3 chỉ số thống kê nhanh trong ngày (*Lịch hẹn chờ khám, Lịch khám hôm nay, Tổng ca đã khám xong*) và nút nổi bật màu đỏ **Báo đột xuất bận khám** ở góc phải. Khi bác sĩ có lịch họp khẩn hoặc công tác đột xuất, chỉ cần nhấn nút này, chọn ngày bận và nhập lý do: hệ thống sẽ tự động chuyển toàn bộ các ca hẹn bị ảnh hưởng sang trạng thái *Cần điều phối lại* đồng thời bắn cảnh báo khẩn sang màn hình Lễ tân để kịp thời sắp xếp bác sĩ cùng khoa thay thế. Bên dưới là danh sách *Hàng chờ & Lịch khám* có bộ lọc thông minh (*Tất cả chờ khám, Hôm nay, Sắp tới*) hiển thị sẵn triệu chứng ban đầu bệnh nhân khai báo để bác sĩ nắm bắt trước khi gọi bệnh nhân vào phòng.

![Giao diện Modal Khám lâm sàng và Kê đơn thuốc](anh_giao_dien_chuong_3/10_bac_si_kham_va_ke_don.png)

*Hình 3.11 Giao diện Biểu mẫu Khám lâm sàng, Chẩn đoán và Kê đơn thuốc điện tử*

**Mô tả giao diện và trải nghiệm người dùng:**  
Khi bệnh nhân vào buồng khám, bác sĩ nhấn nút *Bắt đầu khám & Kê đơn* trên dòng tên bệnh nhân để mở cửa sổ lập bệnh án điện tử. Hệ thống tự động nạp sẵn triệu chứng ban đầu của người bệnh vào ô *Triệu chứng lâm sàng* để bác sĩ bổ sung thêm các dấu hiệu khám thực tế, tiếp theo nhập *Chẩn đoán y khoa* và *Lời khuyên & chế độ sinh hoạt*. Ở phần *Đơn thuốc điện tử*, bác sĩ có thể nhấn nút *+ Thêm thuốc* để kê linh hoạt nhiều loại thuốc trong một đơn (nhập *Tên thuốc, Hàm lượng/Liều dùng, Cách dùng, Thời gian uống*) hoặc xóa bớt dòng thuốc sai chỉ bằng 1 cú nhấp chuột. Khi ấn *Hoàn thành khám & Kê đơn*, hệ thống đồng thời lưu hồ sơ bệnh án, lưu chi tiết đơn thuốc và tự động cập nhật trạng thái lịch hẹn sang *Đã hoàn thành* để bệnh nhân xem được kết quả ngay trên điện thoại.

---

### *3.2.6 Giao diện Phân hệ Quản trị viên và Lễ tân*

![Giao diện Thống kê biểu đồ Quản trị viên](anh_giao_dien_chuong_3/11_admin_thong_ke_tong_quan.png)

*Hình 3.12 Giao diện Bảng điều khiển Thống kê vận hành và Biểu đồ trực quan*

**Mô tả giao diện và trải nghiệm người dùng:**  
Phân hệ Quản trị viên và Lễ tân (`/admin`) là trung tâm điều hành toàn bộ hoạt động của phòng khám. Trên cùng là dải 5 thẻ chỉ số KPI thời gian thực: *Lịch khám hôm nay, Số ca đã khám xong (kèm tỷ lệ hoàn thành %), Số lịch chờ phân công bác sĩ, Số ca cần đổi bác sĩ gấp* và *Doanh thu khám bệnh*. Tại tab *Thống kê biểu đồ*, hệ thống sử dụng thư viện `Recharts` trực quan hóa dữ liệu vận hành thành biểu đồ vùng (*Xu hướng đặt khám và hoàn thành theo chuỗi 7 ngày / 14 ngày*) cùng biểu đồ tròn (*Cơ cấu tỷ trọng trạng thái các lịch hẹn*), giúp ban quản lý nắm bắt nhanh lưu lượng bệnh nhân và hiệu suất hoạt động của từng chuyên khoa.

![Giao diện Bảng tổng hợp và Điều phối lịch hẹn](anh_giao_dien_chuong_3/12_admin_dieu_phoi_lich_hen.png)

*Hình 3.13 Giao diện Bảng tổng hợp tra cứu và Điều phối lịch hẹn toàn phòng khám*

**Mô tả giao diện và cách sử dụng:**  
Tab *Bảng tổng hợp lịch hẹn* cung cấp công cụ tra cứu và điều phối mạnh mẽ cho bộ phận Lễ tân. Nhân viên lễ tân có thể gõ tìm kiếm tức thời theo *Họ tên bệnh nhân, Số điện thoại, Email* hoặc *Mã phiếu hẹn (`PK-...`)*, kết hợp cùng 3 bộ lọc thả xuống (*Lọc theo trạng thái, Lọc theo chuyên khoa, Lọc theo bác sĩ*). Đối với các ca bệnh nhân đặt theo hình thức *Hệ thống tự động xếp* hoặc các ca bác sĩ báo bận đột xuất tại tab *Xử lý đổi lịch khẩn*, lễ tân chỉ cần chọn bác sĩ cùng chuyên khoa đang còn trống ca trực để phân công và xác nhận lịch hẹn ngay trên bảng.

![Giao diện Modal Chi tiết cuộc hẹn và In phiếu tiếp đón](anh_giao_dien_chuong_3/13_admin_modal_tiep_don_in_phieu.png)

*Hình 3.14 Giao diện Hồ sơ chi tiết cuộc hẹn, Tiếp đón tại quầy và In phiếu khám*

**Mô tả giao diện và cách sử dụng:**  
Khi bệnh nhân đến quầy lễ tân làm thủ tục, nhân viên lễ tân chỉ cần nhấp chuột trực tiếp vào dòng lịch hẹn tương ứng để mở *Modal Hồ sơ chi tiết cuộc hẹn & Tiếp đón bệnh nhân*. Cửa sổ hiển thị rõ mã phiếu `PK-...`, toàn bộ thông tin liên hệ của bệnh nhân (có nút sao chép nhanh số điện thoại), ghi chú triệu chứng ban đầu, chuyên khoa và biểu phí khám dự kiến. Ngay trong cửa sổ này, lễ tân có thể điều chỉnh lại bác sĩ phụ trách hoặc đổi ngày/khung giờ khám nếu bệnh nhân đến sớm hoặc muộn hơn dự kiến, xác nhận/hủy lịch và nhấn nút **In phiếu tiếp đón** để xuất bản in phiếu khám bệnh chuẩn y khoa trao cho bệnh nhân cầm vào buồng khám.

![Giao diện Quản lý danh mục Bác sĩ](anh_giao_dien_chuong_3/14_admin_quan_ly_bac_si.png)

*Hình 3.15 Giao diện Quản lý danh mục Đội ngũ Bác sĩ và Chuyên khoa*

**Mô tả giao diện và cách sử dụng:**  
Tại hai tab *Quản lý chuyên khoa* và *Quản lý bác sĩ*, quản trị viên thực hiện toàn bộ nghiệp vụ quản trị danh mục nền tảng (Thêm mới, Xem chi tiết, Chỉnh sửa thông tin, Cập nhật giá khám, Cấu hình khung giờ trực và Xóa hồ sơ). Khi thêm mới một bác sĩ tại biểu mẫu quản trị, hệ thống tự động khởi tạo đồng bộ tài khoản đăng nhập phân quyền `DOCTOR`, liên kết hồ sơ chuyên môn `DoctorInfo` vào đúng chuyên khoa và sinh lịch trực tiêu chuẩn để bác sĩ có thể đăng nhập làm việc ngay lập tức.

---

## 3.3 Xây dựng chức năng sử dụng Chatbot

Trong thực tế khám chữa bệnh đa khoa, rất nhiều bệnh nhân gặp tình trạng không biết triệu chứng đau nhức của mình thuộc chuyên khoa nào dẫn đến đặt nhầm khoa, mất thời gian chờ chuyển buồng khám. Để giải quyết bài toán này, dự án đã xây dựng tích hợp **Trợ lý Bác sĩ Ảo CareBot AI** hoạt động xuyên suốt trên toàn hệ thống.

### *3.3.1 Kiến trúc và thuật toán xử lý của Trợ lý ảo CareBot*

Chức năng Chatbot được thiết kế theo mô hình Client – Server kết nối thời gian thực giữa thành phần giao diện nổi [`src/components/chat/AIChatBot.tsx`](file:///d:/PhongKham2026/src/components/chat/AIChatBot.tsx) và API phân tích ngữ nghĩa y khoa [`src/app/api/ai-chat/route.ts`](file:///d:/PhongKham2026/src/app/api/ai-chat/route.ts) qua quy trình 4 bước xử lý thông minh:

1. **Chuẩn hóa ngôn ngữ Tiếng Việt không dấu (`removeVietnameseTones`):** Khi người bệnh nhập tin nhắn mô tả triệu chứng (có thể gõ có dấu, không dấu hoặc viết tắt), hệ thống tự động chuẩn hóa chuỗi Unicode dạng `NFD`, loại bỏ dấu thanh và chuyển về chữ thường để nhận diện linh hoạt mọi cách diễn đạt tự nhiên của người Việt.
2. **Sàng lọc ưu tiên dấu hiệu cấp cứu nguy kịch (*Red-Flag Emergency Filter*):** Trước khi gợi ý đặt lịch thông thường, bộ máy đối chiếu tin nhắn với tập từ khóa triệu chứng đe dọa tính mạng (*đau ngực dữ dội, khó thở dữ dội, tím tái, hôn mê, bất tỉnh, co giật, đột quỵ, liệt nửa người, nôn/ho ra máu...*). Nếu phát hiện dấu hiệu nguy hiểm, hệ thống lập tức kích hoạt cờ `isEmergency = true` và trả về hộp cảnh báo khẩn cấp màu đỏ.
3. **Chấm điểm trọng số cụm triệu chứng theo Chuyên khoa (*Weighted Keyword Scoring*):** Đối với các triệu chứng thông thường, thuật toán quét qua bộ tập luật tri thức y khoa của các chuyên khoa. Các cụm từ khóa ghép chuyên biệt từ 2 từ trở lên (ví dụ: *trào ngược, đau khớp gối, nổi mề đay, mờ mắt*) được cộng trọng số cao (`+3 điểm`), từ khóa đơn cộng `+1 điểm`, từ đó xác định chính xác chuyên khoa có điểm khớp lâm sàng cao nhất kèm lời giải thích nguyên nhân sơ bộ và lời khuyên chăm sóc tại nhà an toàn.
4. **Truy vấn CSDL thời gian thực & Điều hướng đặt lịch 1 chạm:** Ngay sau khi xác định được chuyên khoa phù hợp, API truy vấn trực tiếp cơ sở dữ liệu qua Prisma để lấy ra thông tin chuyên khoa cùng **Top 3 bác sĩ giàu kinh nghiệm nhất** (`orderBy: { experienceYears: 'desc' }`) đang trực thuộc khoa đó, trả về thẻ gợi ý tương tác ngay trong khung chat.

### *3.3.2 Giao diện và trải nghiệm người dùng trên CareBot AI*

![Giao diện CareBot AI tư vấn triệu chứng và gợi ý bác sĩ](anh_giao_dien_chuong_3/15_chatbot_carebot_tu_van.png)

*Hình 3.16 Giao diện CareBot AI tư vấn triệu chứng, gợi ý chuyên khoa và bác sĩ tiêu biểu*

**Mô tả trải nghiệm người dùng khi tư vấn triệu chứng:**  
Ở bất kỳ trang nào trên hệ thống, người bệnh chỉ cần nhấp vào nút tròn *AI Khám* ở góc dưới bên phải màn hình để mở cửa sổ *CareBot — Bác sĩ AI 24/7*. Ngay khi mở, CareBot hiển thị lời chào thân thiện cùng các nút *gợi ý triệu chứng nhanh* (*Đau thắt ngực khó thở, Bé bị sốt và biếng ăn, Nổi mẩn ngứa dị ứng da, Đau dạ dày trào ngược ợ chua...*) giúp người dùng có thể bấm chọn ngay mà không cần gõ phím. Sau khi người dùng gửi mô tả triệu chứng, CareBot phản hồi tức thì gồm: phân tích định hướng bệnh lý ban đầu, lời khuyên sinh hoạt tạm thời, thẻ chuyên khoa phù hợp và danh sách 3 bác sĩ tiêu biểu của khoa kèm ảnh chân dung, học vị, số năm kinh nghiệm. Người bệnh chỉ cần nhấn nút **Đặt bác sĩ** hoặc **Đặt lịch khoa...** ngay trong khung hội thoại, hệ thống sẽ chuyển thẳng sang trang Đặt lịch khám và điền sẵn chuyên khoa/bác sĩ đó.

![Giao diện CareBot AI cảnh báo cấp cứu khẩn cấp 115](anh_giao_dien_chuong_3/16_chatbot_canh_bao_cap_cuu.png)

*Hình 3.17 Giao diện CareBot AI phát cảnh báo y tế khẩn cấp khi phát hiện triệu chứng nguy kịch*

**Mô tả trải nghiệm cảnh báo an toàn y tế:**  
Khi người bệnh nhập các biểu hiện nguy hiểm cấp tính (ví dụ: *"Bệnh nhân đau ngực dữ dội, khó thở dữ dội"*), giao diện CareBot lập tức chuyển sang chế độ **Cảnh báo y tế khẩn cấp** nổi bật với khung viền đỏ, hướng dẫn người nhà tuyệt đối không tự ý dùng thuốc hay để bệnh nhân tự di chuyển, đồng thời cung cấp ngay 2 nút bấm kết nối cuộc gọi trực tiếp: **Gọi 115 Cấp Cứu** và **Hotline Phòng Khám 24/7**. Thiết kế này đảm bảo tính nhân văn và chuẩn mực an toàn y khoa trong ứng dụng công nghệ thông tin chăm sóc sức khỏe.

---

## 3.4 Đánh giá tổng quan hệ thống

Qua quá trình xây dựng, tích hợp và chạy thử nghiệm thực tế trên máy tính cá nhân, em nhận thấy website Quản lý và Đặt lịch Phòng khám Đa khoa CarePlus+ đã cơ bản hoàn thiện, vận hành ổn định và đáp ứng tốt các nhu cầu nghiệp vụ cốt lõi đặt ra ban đầu. Hệ thống đã giải quyết trọn vẹn bài toán kết nối trực tuyến giữa người bệnh và cơ sở y tế, giúp người bệnh chủ động thực hiện đầy đủ các chức năng thiết yếu như tìm hiểu thông tin chuyên khoa và đội ngũ y bác sĩ, trò chuyện với trợ lý ảo CareBot AI để được tư vấn định hướng khoa khám phù hợp cũng như nhận cảnh báo sớm trước các triệu chứng cấp cứu nguy hiểm, đặt lịch hẹn khám nhanh chóng theo quy trình ba bước mà không xảy ra tình trạng trùng lặp khung giờ, đồng thời dễ dàng theo dõi tiến độ, chủ động hủy lịch hẹn, tra cứu lịch sử bệnh án và xuất in đơn thuốc điện tử. Bên cạnh đó, hệ thống cũng đã cung cấp không gian làm việc đồng bộ cho bác sĩ (quản lý hàng chờ, khám lâm sàng, kê đơn thuốc, báo bận đột xuất) và bộ công cụ điều hành toàn diện cho quản trị viên, lễ tân (tiếp đón và in phiếu khám, điều phối bác sĩ, quản lý danh mục, thống kê báo cáo). Nhìn chung, hệ thống đã đạt được đầy đủ các mục tiêu đề ra nhưng vẫn cần tiếp tục cải thiện thêm về mặt hiệu năng cơ sở dữ liệu quy mô lớn cũng như bổ sung một số tính năng nâng cao để đáp ứng ngày càng hoàn thiện hơn nhu cầu thực tế.

### *3.4.1 Kết quả đạt được*

#### **a) Về chức năng**

Hệ thống đã hoàn thiện đầy đủ quy trình nghiệp vụ khép kín liên thông giữa **3 phân hệ người dùng** (*Bệnh nhân – Bác sĩ – Quản trị viên / Lễ tân*) cùng mô-đun **Trợ lý ảo CareBot AI**:

- **Phân hệ Bệnh nhân:** Hoàn thiện chức năng đăng ký, đăng nhập bằng số điện thoại; xem danh mục chuyên khoa và đội ngũ bác sĩ; tư vấn triệu chứng sức khỏe và cảnh báo cấp cứu 115 qua CareBot AI; đặt lịch khám trực tuyến 3 bước (tự chọn bác sĩ hoặc để hệ thống sắp xếp) có kiểm tra chống trùng giờ thời gian thực; theo dõi trạng thái lịch hẹn, chủ động hủy lịch; xem lịch sử bệnh án, đơn thuốc điện tử, xuất in đơn thuốc PDF và cập nhật hồ sơ cá nhân.
- **Phân hệ Bác sĩ:** Hoàn thiện bàn làm việc quản lý danh sách hàng chờ bệnh nhân theo ngày; tiếp nhận khám lâm sàng, ghi nhận triệu chứng, kết luận chẩn đoán, kê đơn thuốc điện tử nhiều danh mục thuốc; tra cứu lịch sử ca khám và báo bận đột xuất tự động kích hoạt luồng điều phối lại.
- **Phân hệ Quản trị viên và Lễ tân:** Hoàn thiện bảng điều khiển thống kê biểu đồ trực quan theo thời gian thực; tra cứu đa tiêu chí, tiếp đón tại quầy, phân công/thay đổi bác sĩ phụ trách, xử lý đổi bác sĩ khẩn cấp, xuất in *Phiếu tiếp đón & Xác nhận khám bệnh* chuẩn A4; quản lý toàn diện danh mục chuyên khoa và hồ sơ bác sĩ.

*Bảng 3.2 Tổng hợp kết quả kiểm thử các luồng chức năng cốt lõi của hệ thống*

| STT | Kịch bản kiểm thử chức năng | Đầu vào kiểm thử | Kết quả thực tế ghi nhận | Đánh giá |
| :-: | :--- | :--- | :--- | :---: |
| 1 | Đăng ký & Đăng nhập theo vai trò | Nhập SĐT 10 số, mật khẩu hợp lệ / thử SĐT trùng | Kiểm tra trùng SĐT chính xác, mã hóa mật khẩu, tự động điều hướng đúng phân hệ theo vai trò | Đạt |
| 2 | Tư vấn triệu chứng & Cảnh báo cấp cứu trên CareBot AI | Gửi triệu chứng thường & triệu chứng cấp cứu nguy kịch | Gợi ý đúng chuyên khoa + Top 3 bác sĩ; bật cảnh báo đỏ 115 tức thì khi có từ khóa nguy kịch | Đạt |
| 3 | Đặt lịch khám 3 bước & Chống trùng giờ | Đặt tự chọn bác sĩ và đặt tự động xếp; thử đặt khung giờ đã kín | Chỉ mở các khung giờ trống, khóa ca đã đặt, lưu phiếu hẹn và gửi thông báo thành công | Đạt |
| 4 | Tiếp đón, Điều phối & In phiếu khám (Admin/Lễ tân) | Tìm kiếm phiếu hẹn, phân công/đổi bác sĩ, bấm In phiếu | Cập nhật lịch hẹn tức thời, bản in A4 sạch đẹp đúng mẫu y tế không lẫn nền giao diện | Đạt |
| 5 | Khám lâm sàng, Kê đơn thuốc & Báo bận đột xuất (Bác sĩ) | Nhập chẩn đoán, thêm nhiều dòng thuốc; thử Báo bận đột xuất | Lưu đồng bộ bệnh án + đơn thuốc; khi báo bận tự động chuyển ca sang Cần điều phối lại & báo Admin | Đạt |
| 6 | Xem lịch sử bệnh án, In đơn thuốc & Hủy lịch (Bệnh nhân) | Mở tab Đơn thuốc điện tử in PDF; thử Hủy lịch hẹn sắp tới | Hiển thị đầy đủ chẩn đoán & liều dùng, xuất PDF rõ nét; hủy lịch giải phóng ngay khung giờ khám | Đạt |

#### **b) Về ứng dụng**

- **Giá trị ứng dụng thực tiễn trong y tế:** Giải quyết hiệu quả tình trạng quá tải chờ đợi tại quầy tiếp đón truyền thống, giúp bệnh nhân chủ động sắp xếp thời gian đi khám, tránh đặt nhầm chuyên khoa và lưu trữ xuyên suốt hồ sơ bệnh án – đơn thuốc điện tử phục vụ các đợt tái khám lâu dài.
- **Trải nghiệm giao diện và khả năng triển khai:** Giao diện thiết kế theo chuẩn thẩm mỹ y khoa hiện đại, bố cục rõ ràng, dễ tiếp cận với cả người bệnh lớn tuổi, tương thích đa thiết bị (*Responsive*) từ máy tính để bàn tại quầy lễ tân/buồng khám đến điện thoại di động của bệnh nhân.
- **Tính ổn định và an toàn hệ thống:** Kiến trúc Next.js 14 Full-stack kết hợp TypeScript và Prisma ORM đảm bảo đồng bộ kiểu dữ liệu chặt chẽ, cơ sở dữ liệu chuẩn hóa `3NF` toàn vẹn tham chiếu, mật khẩu băm một chiều bằng `bcryptjs` và quản lý phiên đăng nhập an toàn qua `HTTP-Only Cookie`.

### *3.4.2 Hạn chế*

Bên cạnh các kết quả đã đạt được, trong phạm vi thời gian thực hiện đồ án, hệ thống vẫn còn tồn tại một số hạn chế nhất định:

- Cơ sở dữ liệu hiện đang triển khai trên SQLite phục vụ tối ưu cho môi trường phát triển, kiểm thử cục bộ và quy mô phòng khám đơn lẻ; khi mở rộng lên mô hình chuỗi nhiều chi nhánh với lượng truy cập đồng thời rất lớn sẽ cần chuyển đổi sang hệ quản trị PostgreSQL hoặc MySQL Server.
- Chức năng thanh toán phí đặt khám trực tuyến qua cổng thanh toán điện tử (VietQR, VNPay, MoMo) và gửi tin nhắn nhắc lịch tự động qua SMS Brandname / Zalo ZNS ra mạng viễn thông bên ngoài hiện mới dừng ở mức thông báo nội bộ trên hệ thống web.
- Trợ lý ảo CareBot hiện xử lý dựa trên tập luật từ khóa triệu chứng có trọng số kết hợp truy vấn cơ sở dữ liệu nhằm đảm bảo tốc độ phản hồi tức thì và kiểm soát an toàn y khoa, chưa tích hợp mô hình ngôn ngữ lớn (LLM) hội thoại đa lượt chuyên sâu.

### *3.4.3 Hướng phát triển trong tương lai*

Để hệ thống ngày càng hoàn thiện và sẵn sàng đưa vào thương mại hóa thực tế tại các cơ sở y tế, đề tài định hướng phát triển trong tương lai gồm:

- **Nâng cấp hạ tầng CSDL đám mây & Mở rộng đa cơ sở:** Chuyển đổi tầng lưu trữ sang PostgreSQL trên nền tảng Cloud, bổ sung quản lý đa chi nhánh phòng khám và phân quyền chi tiết tới từng vị trí nhân sự (bác sĩ, điều dưỡng, dược sĩ nhà thuốc, thu ngân).
- **Tích hợp thanh toán không tiền mặt và thông báo đa kênh:** Kết nối mã QR thanh toán động (*VietQR / VNPay*) ngay ở bước xác nhận đặt lịch và tự động gửi phiếu hẹn, nhắc lịch uống thuốc, nhắc tái khám qua *Zalo ZNS / SMS / Email*.
- **Nâng cấp CareBot tích hợp AI tạo sinh có kiểm soát (*RAG Medical AI*):** Kết hợp API mô hình ngôn ngữ lớn (Gemini) dựa trên kho tài liệu phác đồ chuẩn đã kiểm duyệt của phòng khám để hiểu ngữ cảnh hội thoại nhiều lượt tự nhiên hơn.
- **Mở rộng phân hệ Cận lâm sàng & Khám từ xa (*Telemedicine*):** Cho phép đính kèm trực tiếp ảnh chụp X-quang, siêu âm, kết quả xét nghiệm máu vào bệnh án điện tử và tích hợp gọi video tư vấn tái khám trực tuyến giữa bác sĩ với bệnh nhân ở xa.
