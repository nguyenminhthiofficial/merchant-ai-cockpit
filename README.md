# merchant-ai-cockpit

> **Live Demo (GitHub Pages):** [https://nguyenminhthiofficial.github.io/merchant-ai-cockpit/](https://nguyenminhthiofficial.github.io/merchant-ai-cockpit/)  
> **Kiến trúc:** Web tĩnh 100% Client-Side (`HTML5` / `Vanilla CSS` / `Vanilla JS`) — Không cần Backend, không lộ API Key, tương thích mượt trên cả **Desktop (`1280×800`)** và **Mobile (`375×812`)**.

---

## 1. Tổng quan Sản phẩm (AI Product & FinTech Portfolio)

**Merchant AI Cockpit** là nguyên mẫu điều hành điểm bán dành cho đội ngũ Kinh doanh & Quản trị rủi ro trong lĩnh vực Thanh toán số / FinTech (mô phỏng hệ sinh thái QR Thanh toán, `SmartPOS` và giải pháp vốn `SmartSME`). Sản phẩm giải quyết bài toán phân bổ nguồn lực Sales hàng sáng bằng cách kết hợp **công thức chấm điểm định lượng minh bạch (`Scoring_Engine`)**, **trợ lý kịch bản tiếp cận theo ngữ cảnh (`Sales AI Assistant`)**, **gợi ý gói giữ chân/bán chéo kèm ước tính tác động (`Merchant Recommendation & Expected Uplift`)** và **cổng kiểm soát chất lượng đầu ra AI (`Audit_Gate`)**.

---

## 2. Ba Phân hệ Cốt lõi (Core Subsystems)

### (a) Merchant Churn Detection — Cảnh báo Rời bỏ & Bộ lọc Đa chiều
- **Thang điểm `Churn Score` (0–100):** Tổng hợp từ 4 nhóm tín hiệu định lượng:
  - `S_Inactivity` (tối đa **35 điểm**): Số ngày ngừng phát sinh giao dịch.
  - `S_GMV_Drop` (tối đa **30 điểm**): Mức sụt giảm doanh số tuần so với trung bình 4 tuần (`gmv_avg_4w`).
  - `S_Tx_Drop` (tối đa **20 điểm**): Mức sụt giảm số lượng đơn giao dịch.
  - `S_Friction` (tối đa **15 điểm**): Số giao dịch lỗi thiết bị (7 ngày) và ticket hỗ trợ tổng đài (14 ngày).
- **Phân tầng mức độ rủi ro:**
  - **Rủi ro Cao (`P1 ≥ 70`):** Cần xử lý khẩn cấp ngay trong ca.
  - **Rủi ro Trung bình (`P2: 40–69,9`):** Cảnh báo giảm nhiệt sớm, chăm sóc phòng ngừa rời bỏ.
  - **Rủi ro Thấp (`P3 < 40`):** Tách rõ nhóm **Cơ hội Upsell** (tăng trưởng `≥ +20%` và `GMV ≥ 30 triệu/tuần`) và nhóm **Ổn định**.
  - **Lỗi đồng bộ (`SYNC_ERROR`):** Tách riêng các điểm bán bị trống dữ liệu tuần hiện tại để chuyển IT kiểm tra, tránh báo động nhầm với điểm bán có doanh số `0 VND` thực tế.
- **Thẻ `Reason Codes` & Tìm kiếm tiếng Việt không dấu:** Tự động gắn mã tín hiệu thực tế (`INACTIVE_6D`, `DEVICE_FAIL_7X`, `REPEAT_TICKET_2X`, `SILENT_CHURN`, `ANTI_DUP_MAX_TIER`...) kết hợp bộ lọc nhanh theo Mức rủi ro, Ngành hàng, Khu vực, Sales phụ trách, Gói sản phẩm và tìm kiếm có dấu / không dấu (`đ`/`Đ`).

### (b) Sales AI Assistant — Trợ lý Bán hàng & Next Best Action
- **Hồ sơ tóm tắt & Chẩn đoán nguyên nhân:** Tóm tắt đặc thù ngành hàng, giá trị đơn trung bình (AOV), biến động giao dịch và liên kết trực tiếp với các thẻ `Reason Codes`.
- **Next Best Action kèm SLA xử lý:** Gắn SLA cụ thể theo mức độ ưu tiên (`P1`: **2–4 giờ**; `P2`: **24 giờ**; `Upsell`: **48 giờ**; `SYNC_ERROR`: **khóa gọi chào bán**, chuyển phiếu kỹ thuật đối soát trong **4 giờ**).
- **Kịch bản Gọi điện & Mẫu tin nhắn Zalo 1 chạm:** Tách riêng lời thoại gọi điện và mẫu tin nhắn Zalo kèm nút **Sao chép 1 chạm** (hỗ trợ clipboard fallback an toàn).
- **Vòng lặp phản hồi (`Feedback Loop`):** Lưu kết quả chăm sóc của Sales bền vững trong `localStorage` và cập nhật trạng thái `Đã xử lý` trực tiếp trên hàng đợi.

### (c) Merchant Recommendation & Expected Uplift — Gợi ý Giữ chân / Bán chéo
- **Đề xuất theo phân khúc:**
  - `P1 / P2`: Gói **Cứu hộ thiết bị tận nơi / Win-Back ưu đãi phí** & kích hoạt quầy thu ngân.
  - `Upsell`: Gói nâng cấp máy **`SmartPOS`** (từ `QR + Loa`) hoặc gói vốn lưu động **`SmartSME`** (từ `SmartPOS`).
  - **Chặn chào trùng (`Anti-Duplicate`):** Tự động khóa đề xuất bán chéo khi khách hàng đã dùng trọn bộ cao nhất `SmartPOS + SmartSME` (ví dụ `SP-HCM-018`).
  - **Khóa đề xuất khi `SYNC_ERROR`:** Hiển thị `N/A (Chờ đồng bộ)` cho tới khi dữ liệu giao dịch khôi phục (`SP-HCM-019`, `SP-HCM-020`).
- **Công thức `Expected Uplift` minh bạch:** Tính toán định lượng trực tiếp từ nền doanh số trung bình 4 tuần (`gmv_avg_4w × 4 tuần × hệ số phân khúc`) kèm chú thích công thức rõ ràng ngay trên giao diện (ước tính mô phỏng tham khảo, không phải cam kết doanh thu).

---

## 3. Kiểm soát Chất lượng AI (`Audit_Gate` 6 Tiêu chí) & Live Sandbox

- **Tiết kiệm 40% chi phí gọi LLM (`Trigger_AI`):** Chỉ kích hoạt sinh kịch bản cho nhóm cần can thiệp (`P1`, `P2`, `Upsell`), bỏ qua nhóm `P3 Ổn định` và `SYNC_ERROR`.
- **Cổng đối soát tự động `Audit_Gate` (6 cảm biến `KT1`–`KT6`):**
  1. `KT1` — Đúng đối tượng bật AI (`Trigger_AI = YES` & `sync_status = OK`).
  2. `KT2` — Khớp 1:1 số tiền doanh số VND trích dẫn với dữ liệu gốc.
  3. `KT3` — Khớp 1:1 số ngày ngừng giao dịch trích dẫn.
  4. `KT4` — Đúng logic gói sản phẩm đề xuất (không chào sai/trùng gói).
  5. `KT5` — Tuân thủ chính sách ngôn từ (chặn từ ngữ cam kết quá mức như `"cam kết 100%"`, `"miễn phí trọn đời"`) và độ dài chuẩn (50–400 ký tự).
  6. `KT6` — Đảm bảo đủ 3 dòng tóm tắt `Merchant Insights`.
  - Khi bất kỳ tiêu chí nào `FAIL`, hệ thống chuyển sang trạng thái `BLOCKED_REVIEW_REQUIRED` và **tự động khóa nút sao chép kịch bản**.
- **Tab Mô phỏng điểm rủi ro (`Live Sandbox`):** Cho phép kéo thanh trượt thử độ nhạy của `Scoring_Engine` và giả lập lỗi bịa số liệu / từ cấm để kiểm chứng phản ứng chặn tức thì của `Audit_Gate`.

---

## 4. Hướng dẫn Nạp Tệp CSV & Google Sheets Công khai

Ứng dụng mở sẵn bộ dữ liệu mẫu 20 điểm bán từ [`merchants_demo.csv`](./merchants_demo.csv) để tương tác ngay không cần đăng nhập, đồng thời hỗ trợ nạp dữ liệu mới đồng bộ xuyên suốt cả 3 tab:

1. **Tải tệp CSV từ máy tính:** Bấm **Tải tệp CSV** trên thanh nguồn dữ liệu (có thể bấm **CSV mẫu** để tải tệp cấu trúc chuẩn về chỉnh sửa rồi nạp lại).
2. **Kết nối Google Sheets công khai:** Bấm **Link Google Sheets**, dán đường dẫn trang tính đã bật *Chia sẻ công khai* hoặc *Tệp → Chia sẻ → Công bố lên web (Định dạng CSV)* rồi bấm **Nạp dữ liệu**.
3. **Tương thích định dạng linh hoạt:** Bộ đọc CSV hỗ trợ cả tệp có **2 dòng tiêu đề** (tiếng Việt + mã cột kỹ thuật `merchant_id` → `sync_status`) hoặc **1 dòng tiêu đề**, số tiền định dạng dấu chấm Việt Nam (`4.500.000`), phân biệt chuẩn giá trị `0` thực tế với ô trống `SYNC_ERROR`.

---

## 5. Tuyên bố Tuân thủ Dữ liệu (Synthetic Data Disclaimer)

- Toàn bộ tên cửa hàng, mã định danh (`SP-HCM-001` → `SP-HCM-020`), doanh số, số lượng đơn hàng và nhân viên phụ trách trong kho mã nguồn này là **100% dữ liệu mô phỏng (synthetic data)** được thiết kế độc lập nhằm mục đích trình diễn tư duy thiết kế sản phẩm AI & FinTech.
- Dự án **không chứa thông tin định danh cá nhân (PII)**, không kết nối hệ thống nội bộ và không sử dụng bất kỳ dữ liệu khách hàng thực tế nào.