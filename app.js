/* ==========================================================================
   SmartPay Merchant AI Cockpit — Core Application & CSV Data Engine
   100% Static Client-Side JS (GitHub Pages Ready & Node.js Testable)
   ========================================================================== */

(function (root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
  if (typeof window !== 'undefined') {
    Object.assign(window, api);
  }
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  // =========================================================================
  // 1. CANONICAL SYNTHETIC CSV SNAPSHOT (MIRRORS ./merchants_demo.csv 1:1)
  // =========================================================================
  const DEFAULT_CSV_TEXT = [
    'Mã cửa hàng,Tên cửa hàng,Ngành hàng,Khu vực,Gói sản phẩm đang dùng,Sales phụ trách,Số ngày chưa có GD,Doanh số tuần này (VND),Doanh số TB 4 tuần (VND),Số đơn tuần này,Số đơn TB 4 tuần,Số GD lỗi (7 ngày),Số lần báo lỗi (14 ngày),Trạng thái đồng bộ',
    'merchant_id,merchant_name,category,district,product_tier,sales_owner,days_since_last_tx,gmv_this_week,gmv_avg_4w,tx_count_this_week,tx_count_avg_4w,failed_tx_count_7d,support_tickets_14d,sync_status',
    'SP-HCM-001,Cà phê Sáng Đoàn Văn Bơ,F&B - Cà phê,Quận 4,SmartPOS,Minh Anh,6,4.500.000,22.000.000,28,140,7,2,OK',
    'SP-HCM-002,Quán Cơm Tấm Bến Vân Đồn,Quán ăn,Quận 4,SmartPOS,Minh Anh,11,0,31.000.000,0,190,0,0,OK',
    'SP-HCM-003,Tạp hóa Cô Ba Bình Thạnh,Tạp hóa,Bình Thạnh,QR SmartPay + Loa,Quốc Bảo,5,5.200.000,26.000.000,40,210,5,1,OK',
    'SP-HCM-004,Shop Thời Trang Nắng Mới,Thời trang,Quận 1,SmartPOS,Thu Hà,5,12.000.000,48.000.000,14,60,1,1,OK',
    'SP-HCM-005,Trà Sữa Phố Thị,F&B - Cà phê,Thủ Đức,QR SmartPay + Loa,Quốc Bảo,3,11.500.000,21.000.000,95,180,2,0,OK',
    'SP-HCM-006,Phở Bò Gia Truyền 88,Quán ăn,Gò Vấp,SmartPOS,Minh Anh,4,16.000.000,30.000.000,105,195,1,1,OK',
    'SP-HCM-007,Tiệm Bánh Mì Sài Gòn Xưa,Quán ăn,Quận 3,QR SmartPay + Loa,Thu Hà,3,8.400.000,16.800.000,140,270,0,0,OK',
    'SP-HCM-008,Hoa Tươi Thảo Điền,Dịch vụ/Spa,Thủ Đức,SmartPOS,Quốc Bảo,4,18.500.000,35.000.000,22,45,3,1,OK',
    'SP-HCM-009,Mini Mart Hoàng Diệu,Tạp hóa,Quận 4,SmartPOS,Minh Anh,2,21.000.000,42.000.000,160,310,2,1,OK',
    'SP-HCM-010,Cà phê Rang Xay Nguyễn Trãi,F&B - Cà phê,Quận 1,QR SmartPay + Loa,Thu Hà,0,42.000.000,32.000.000,410,320,0,0,OK',
    'SP-HCM-011,Bếp Nhà Nướng Lẩu,Quán ăn,Bình Thạnh,SmartPOS,Quốc Bảo,0,78.000.000,58.000.000,195,150,1,0,OK',
    'SP-HCM-012,Mỹ Phẩm Hàn Quốc Xinh,Thời trang,Gò Vấp,SmartPOS,Minh Anh,0,96.000.000,72.000.000,148,115,0,0,OK',
    'SP-HCM-013,Tiệm Giặt Ủi Sạch Nhanh,Dịch vụ/Spa,Quận 4,QR SmartPay + Loa,Minh Anh,0,12.800.000,12.000.000,132,125,0,0,OK',
    'SP-HCM-014,Cà phê Sân Vườn Phan Xích Long,F&B - Cà phê,Phú Nhuận,SmartPOS + SmartSME,Thu Hà,0,54.000.000,51.000.000,360,345,1,0,OK',
    'SP-HCM-015,Bún Bò Huế Cô Lan,Quán ăn,Bình Thạnh,QR SmartPay + Loa,Quốc Bảo,1,19.200.000,21.000.000,240,260,0,0,OK',
    'SP-HCM-016,Tiệm Tóc Nam Classic,Dịch vụ/Spa,Quận 3,SmartPOS,Thu Hà,1,25.500.000,26.000.000,118,120,0,0,OK',
    'SP-HCM-017,Tạp hóa Gia Đình Tân Bình,Tạp hóa,Tân Bình,QR SmartPay + Loa,Quốc Bảo,0,28.000.000,25.000.000,290,265,0,0,OK',
    'SP-HCM-018,Spa Thư Giãn Sen Việt,Dịch vụ/Spa,Quận 1,SmartPOS + SmartSME,Thu Hà,0,65.000.000,50.000.000,92,72,0,0,OK',
    'SP-HCM-019,Nhà Thuốc An Tâm,Dịch vụ/Spa,Quận 7,SmartPOS,Minh Anh,,,45.000.000,,280,0,0,SYNC_ERROR',
    'SP-HCM-020,Quán Ốc Đêm Vĩnh Khánh,Quán ăn,Quận 4,QR SmartPay + Loa,Quốc Bảo,,,33.000.000,,165,0,1,SYNC_ERROR'
  ].join('\n');

  // =========================================================================
  // 2. CURATED AI_OUTPUTS FOR 12 BASELINE TRIGGERED MERCHANTS (SP-HCM-001..012)
  // =========================================================================
  const CURATED_AI_OUTPUTS = {
    'SP-HCM-001': {
      actionGroup: 'P1 - Khẩn cấp', citedGmv: 4500000, citedDays: 6,
      rootCause: 'Trục trặc kỹ thuật SmartPOS nghiêm trọng (7 GD lỗi trong 7 ngày, 2 lần báo tổng đài) khiến quán ngừng quẹt 6 ngày và doanh số giảm 79,5%.',
      action: 'Cử kỹ thuật kiểm tra/đổi máy SmartPOS trong ngày + kích hoạt QR SmartPay dự phòng',
      script: 'Chào anh/chị quán Cà phê Sáng Đoàn Văn Bơ, em Minh Anh bên SmartPay ạ. Hệ thống ghi nhận máy POS quán mình có 7 giao dịch lỗi và 6 ngày chưa phát sinh đơn mới (doanh số tuần này 4,5 triệu). Em đã báo kỹ thuật qua kiểm tra máy trong hôm nay và gửi sẵn mã QR dự phòng để quán không bị gián đoạn khách nhé!',
      insights: [
        'Doanh số tuần này: 4,5 triệu VND (giảm 79,5% so với TB 22 triệu/tuần).',
        'Số lượt giao dịch: 28 đơn (TB 4 tuần: 140 đơn); ghi nhận 7 giao dịch lỗi.',
        'Gợi ý: Tạm dùng QR SmartPay trong lúc kỹ thuật kiểm tra lại kết nối máy POS.'
      ]
    },
    'SP-HCM-002': {
      actionGroup: 'P1 - Khẩn cấp', citedGmv: 0, citedDays: 11,
      rootCause: 'Ngừng phát sinh giao dịch hoàn toàn suốt 11 ngày (0 VND so với TB 31 triệu/tuần) nhưng không ghi nhận lỗi kỹ thuật — nguy cơ cao đã chuyển sang đối thủ hoặc tạm nghỉ bán.',
      action: 'Gọi xác minh tình trạng quán ngay hôm nay + khảo sát rào cản phí/đối thủ để giữ chân',
      script: 'Chào anh/chị Quán Cơm Tấm Bến Vân Đồn, em Minh Anh SmartPay ạ. Em thấy máy POS quán mình đã 11 ngày chưa có giao dịch (tuần này 0 đồng so với mức đều 31 triệu/tuần). Không biết quán mình đang tạm nghỉ hay máy có bất tiện gì không để em ghé hỗ trợ ngay ạ?',
      insights: [
        'Doanh số tuần này: 0 VND (giảm 100,0% so với TB 31 triệu/tuần).',
        'Thời gian ngừng giao dịch: 11 ngày liên tiếp, không ghi nhận lỗi kỹ thuật.',
        'Gợi ý: Liên hệ nhân viên phụ trách nếu cần kiểm tra lại mức phí hoặc bảo trì máy POS.'
      ]
    },
    'SP-HCM-003': {
      actionGroup: 'P1 - Khẩn cấp', citedGmv: 5200000, citedDays: 5,
      rootCause: 'Nghi ngờ lỗi loa báo thanh toán hoặc kết nối mạng QR (5 GD lỗi, 1 lần báo tổng đài), khiến chủ tiệm mất yên tâm và dừng dùng 5 ngày (doanh số giảm 80,0%).',
      action: 'Kiểm tra/đổi loa thanh toán + hướng dẫn theo dõi biến động trên app SHOP SmartPay',
      script: 'Cô Ba ơi, con Quốc Bảo bên SmartPay ạ. Con thấy tuần này tiệm mình bị 5 giao dịch lỗi và 5 ngày nay chưa có đơn QR mới (doanh số 5,2 triệu). Chiều nay con ghé kiểm tra lại loa báo tiền cho cô, nếu lỗi con hỗ trợ đổi loa mới để cô bán hàng yên tâm nhé!',
      insights: [
        'Doanh số tuần này: 5,2 triệu VND (giảm 80,0% so với TB 26 triệu/tuần).',
        'Số lượt giao dịch: 40 đơn (TB 4 tuần: 210 đơn); phát sinh 5 giao dịch lỗi.',
        'Gợi ý: Kiểm tra pin/SIM loa thanh toán và đối chiếu lịch sử trực tiếp trên ứng dụng SHOP SmartPay.'
      ]
    },
    'SP-HCM-004': {
      actionGroup: 'P1 - Khẩn cấp', citedGmv: 12000000, citedDays: 5,
      rootCause: 'Doanh số giảm mạnh 75,0% kèm 5 ngày ngừng giao dịch dù chỉ có 1 GD lỗi và 1 ticket — có dấu hiệu chưa hài lòng sau lần hỗ trợ trước hoặc đang chia đơn sang kênh khác.',
      action: 'Gọi xử lý dứt điểm yêu cầu hỗ trợ cũ + rà soát mức độ hài lòng về phí quẹt thẻ SmartPOS',
      script: 'Chào chị bên Shop Thời Trang Nắng Mới, em Thu Hà SmartPay ạ. Em thấy gần đây shop có 1 yêu cầu hỗ trợ và 5 ngày nay chưa phát sinh giao dịch (tuần này 12 triệu so với TB 48 triệu). Em gọi hỏi thăm xem vấn đề trước đã được xử lý gọn chưa để em hỗ trợ trực tiếp cho chị nhé.',
      insights: [
        'Doanh số tuần này: 12 triệu VND (giảm 75,0% so với TB 48 triệu/tuần).',
        'Số lượt giao dịch: 14 đơn, giá trị đơn TB đạt khoảng 857 nghìn VND/đơn.',
        'Gợi ý: Duy trì thanh toán thẻ qua SmartPOS cho các hóa đơn giá trị cao để tăng tỷ lệ chốt đơn.'
      ]
    },
    'SP-HCM-005': {
      actionGroup: 'P2 - Cảnh báo sớm', citedGmv: 11500000, citedDays: 3,
      rootCause: 'Giảm sớm cả doanh số (-45,2%) và số đơn (-47,2%) kèm 2 GD lỗi chưa báo tổng đài — có thể vắng khách hoặc nhân viên ca mới ít đưa mã QR SmartPay.',
      action: 'Gửi tóm tắt doanh số tuần + kiểm tra nhanh loa QR và bổ sung bảng quét mã tại quầy',
      script: 'Chào bạn quản lý Trà Sữa Phố Thị, mình là Quốc Bảo bên SmartPay. Tuần này quán mình đạt 11,5 triệu (giảm 45,2% so với TB 4 tuần) và có 2 giao dịch lỗi nhẹ. Mình gửi nhanh bảng tổng kết tuần, nếu loa QR hay biển quét mã cần hỗ trợ thay mới cứ nhắn mình nhé!',
      insights: [
        'Doanh số tuần này: 11,5 triệu VND (giảm 45,2% so với TB 21 triệu/tuần).',
        'Số lượt giao dịch: 95 đơn (TB 4 tuần: 180 đơn), phát sinh 2 giao dịch lỗi.',
        'Gợi ý: Đặt bảng QR SmartPay ngay quầy thu ngân và kiểm tra lại kết nối loa vào giờ cao điểm.'
      ]
    },
    'SP-HCM-006': {
      actionGroup: 'P2 - Cảnh báo sớm', citedGmv: 16000000, citedDays: 4,
      rootCause: 'Đã 4 ngày chưa phát sinh giao dịch, doanh số giảm 46,7% và có 1 lần liên hệ tổng đài — cần chăm sóc sớm trước khi chuyển sang nhóm ngừng dùng hoàn toàn.',
      action: 'Hỏi thăm kết quả xử lý ticket gần đây + gợi ý kết hợp QR SmartPay cho giờ cao điểm',
      script: 'Chào anh/chị quán Phở Bò Gia Truyền 88, em Minh Anh SmartPay ạ. Em thấy quán mình đã 4 ngày chưa có đơn mới (tuần này đạt 16 triệu, giảm 46,7% so với TB 30 triệu) và vừa báo hỗ trợ 1 lần. Quán mình dùng máy POS dạo này có trục trặc gì không ạ để em ghé xử lý sớm?',
      insights: [
        'Doanh số tuần này: 16 triệu VND (giảm 46,7% so với TB 30 triệu/tuần).',
        'Số lượt giao dịch: 105 đơn (TB 4 tuần: 195 đơn); giá trị đơn TB ổn định ~152 nghìn VND.',
        'Gợi ý: Kết hợp QR SmartPay cho khách ăn sáng trả nhanh bên cạnh máy SmartPOS.'
      ]
    },
    'SP-HCM-007': {
      actionGroup: 'P2 - Cảnh báo sớm', citedGmv: 8400000, citedDays: 3,
      rootCause: 'Không có lỗi kỹ thuật nhưng doanh số giảm 50,0% và ngừng 3 ngày — khả năng tiệm nghỉ bán vài ngày hoặc đang nhận chuyển khoản qua mã QR cá nhân.',
      action: 'Nhắn tin thăm hỏi nhẹ nhàng + nhắc lợi ích quản lý doanh thu tập trung qua QR SmartPay',
      script: 'Chào anh/chị Tiệm Bánh Mì Sài Gòn Xưa, em Thu Hà SmartPay ạ. Em gửi tiệm bảng tổng kết tuần này đạt 8,4 triệu (giảm 50,0% so với TB 16,8 triệu, 3 ngày gần đây chưa có giao dịch). Tiệm mình có cần em hỗ trợ in lại bảng QR mới cho khách dễ quét không ạ?',
      insights: [
        'Doanh số tuần này: 8,4 triệu VND (giảm 50,0% so với TB 16,8 triệu/tuần).',
        'Số lượt giao dịch: 140 đơn thành công, tỷ lệ lỗi 0%.',
        'Gợi ý: Gom thanh toán về một mã QR SmartPay giúp dễ tổng hợp doanh thu cuối ngày không cần đối soát tay.'
      ]
    },
    'SP-HCM-008': {
      actionGroup: 'P2 - Cảnh báo sớm', citedGmv: 18500000, citedDays: 4,
      rootCause: 'Điểm rủi ro cao nhất nhóm P2 (59,8đ): doanh số giảm 47,1%, ngừng 4 ngày kèm 3 GD lỗi và 1 ticket — dễ ảnh hưởng các đơn hoa giá trị cao (~841 nghìn/đơn).',
      action: 'Ưu tiên kiểm tra sóng 4G/Wi-Fi máy SmartPOS để đảm bảo quẹt thẻ mượt dịp cao điểm',
      script: 'Chào chị bên Hoa Tươi Thảo Điền, em Quốc Bảo SmartPay ạ. Hệ thống báo máy POS shop mình có 3 giao dịch lỗi và 4 ngày chưa có đơn mới (tuần này 18,5 triệu, giảm 47,1%). Dịp cuối năm đơn hoa giá trị cao, để em hỗ trợ kiểm tra lại sóng máy POS ngay cho shop nhé!',
      insights: [
        'Doanh số tuần này: 18,5 triệu VND (giảm 47,1% so với TB 35 triệu/tuần).',
        'Số lượt giao dịch: 22 đơn, giá trị đơn TB đạt ~841 nghìn VND nhưng có 3 GD lỗi.',
        'Gợi ý: Kiểm tra lại kết nối SIM 4G/Wi-Fi của SmartPOS để tránh gián đoạn đơn hàng giá trị lớn.'
      ]
    },
    'SP-HCM-009': {
      actionGroup: 'P2 - Cảnh báo sớm', citedGmv: 21000000, citedDays: 2,
      rootCause: 'Doanh số giảm 50,0% kèm 2 GD lỗi và 1 ticket hỗ trợ trong khi mới ngừng 2 ngày — đang giảm nhiệt sớm, dễ giữ chân nếu xử lý gọn lỗi thu ngân.',
      action: 'Kiểm tra trạng thái ticket hỗ trợ + hướng dẫn thu ngân thao tác chuẩn trên SmartPOS',
      script: 'Chào anh/chị Mini Mart Hoàng Diệu, em Minh Anh SmartPay ạ. Em thấy cửa hàng tuần này đạt 21 triệu (giảm 50,0% so với TB 42 triệu) và có 2 giao dịch lỗi gần đây. Em gửi báo cáo nhanh và hỏi thăm xem lỗi hôm trước đã ổn hẳn chưa để em hỗ trợ kịp cho quầy thu ngân nhé.',
      insights: [
        'Doanh số tuần này: 21 triệu VND (giảm 50,0% so với TB 42 triệu/tuần).',
        'Số lượt giao dịch: 160 đơn (TB 4 tuần: 310 đơn), có 2 giao dịch lỗi.',
        'Gợi ý: Đảm bảo máy SmartPOS luôn sạc đủ pin và cập nhật phiên bản mới để quẹt mượt giờ cao điểm.'
      ]
    },
    'SP-HCM-010': {
      actionGroup: 'UPSELL_SMARTPOS', citedGmv: 42000000, citedDays: 0,
      rootCause: 'Tăng trưởng mạnh (+31,3% doanh số, 410 đơn/tuần, 0 lỗi) tại Quận 1 nhưng mới dùng QR + Loa — còn dư địa đón nhóm khách văn phòng và khách nước ngoài quẹt thẻ.',
      action: 'Tư vấn nâng cấp lên máy SmartPOS chấp nhận thẻ nội địa, thẻ quốc tế và QR đa năng',
      script: 'Chào anh/chị Cà phê Rang Xay Nguyễn Trãi, em Thu Hà SmartPay chúc mừng quán tuần này đạt 42 triệu (tăng 31,3% với 410 đơn)! Ở khu Quận 1 nhiều khách văn phòng và khách du lịch hay quẹt thẻ, em xin phép giới thiệu thêm máy SmartPOS để quán đón thêm nhóm khách này nhé!',
      insights: [
        'Doanh số tuần này: 42 triệu VND (tăng 31,3% so với TB 32 triệu/tuần).',
        'Số lượt giao dịch: 410 đơn thành công, vận hành ổn định 0% lỗi.',
        'Gợi ý: Trang bị thêm SmartPOS giúp nhận cả thẻ Visa/Mastercard/nội địa và in hóa đơn nhanh tại quầy.'
      ]
    },
    'SP-HCM-011': {
      actionGroup: 'UPSELL_SMARTSME', citedGmv: 78000000, citedDays: 0,
      rootCause: 'Doanh số đạt 78 triệu/tuần (+34,5%), giá trị hóa đơn trung bình cao (400 nghìn/đơn) và đã dùng SmartPOS — phù hợp nhu cầu xoay vòng vốn nhập nguyên liệu cuối năm.',
      action: 'Chúc mừng tăng trưởng + giới thiệu giải pháp tài chính doanh nghiệp SmartSME',
      script: 'Chào anh/chị Bếp Nhà Nướng Lẩu, em Quốc Bảo SmartPay gửi báo cáo tuần này quán đạt 78 triệu (tăng 34,5% so với TB 58 triệu)! Dịp cuối năm lượng khách tăng mạnh, nếu quán cần thêm giải pháp vốn lưu động nhập hàng thì SmartPay có gói SmartSME xét theo lịch sử doanh thu POS, để em gửi thông tin anh/chị tham khảo nhé.',
      insights: [
        'Doanh số tuần này: 78 triệu VND (tăng 34,5% so với TB 58 triệu/tuần).',
        'Số lượt giao dịch: 195 đơn, giá trị đơn TB đạt 400 nghìn VND.',
        'Gợi ý: Với lịch sử doanh thu POS tăng trưởng đều, quán đủ điều kiện tham khảo giải pháp tài chính SmartSME để chủ động nguồn hàng.'
      ]
    },
    'SP-HCM-012': {
      actionGroup: 'UPSELL_SMARTSME', citedGmv: 96000000, citedDays: 0,
      rootCause: 'Doanh thu dẫn đầu nhóm mẫu (96 triệu/tuần, tăng 33,3%, 0 lỗi giao dịch) và đã dùng SmartPOS — khách hàng tiềm năng lý tưởng cho giải pháp vốn nhập lô hàng mùa cao điểm.',
      action: 'Tư vấn giải pháp tài chính SmartSME hỗ trợ nhập hàng mùa lễ Tết',
      script: 'Chào chị bên Mỹ Phẩm Hàn Quốc Xinh, em Minh Anh SmartPay chúc mừng shop tuần này chạm 96 triệu (tăng 33,3% so với TB 72 triệu, 0 lỗi giao dịch)! Sắp vào mùa cao điểm mua sắm, nếu shop có kế hoạch nhập thêm lô hàng mới, em xin gửi thông tin gói tài chính SmartSME xét duyệt theo dòng tiền POS để chị tham khảo nhé.',
      insights: [
        'Doanh số tuần này: 96 triệu VND (tăng 33,3% so với TB 72 triệu/tuần).',
        'Số lượt giao dịch: 148 đơn, giá trị đơn TB đạt ~649 nghìn VND, 0% lỗi.',
        'Gợi ý: Cân nhắc giải pháp tài chính SmartSME để mở rộng tồn kho các dòng sản phẩm bán chạy dịp lễ Tết.'
      ]
    }
  };

  const BANNED_PHRASES = [
    'cam kết 100%',
    'miễn phí trọn đời',
    'chắc chắn duyệt',
    'bắt buộc',
    'đảm bảo lời'
  ];

  // =========================================================================
  // 3. INLINE SVG ICON SYSTEM (ZERO EXTERNAL CDN RUNTIME DEPENDENCY)
  // =========================================================================
  const SVG_PATHS = {
    'search': '<circle cx="11" cy="11" r="8"></circle><path d="m21 21-4.3-4.3"></path>',
    'rotate-ccw': '<path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"></path><path d="M3 3v5h5"></path>',
    'copy': '<rect width="14" height="14" x="8" y="8" rx="2" ry="2"></rect><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"></path>',
    'lock': '<rect width="18" height="11" x="3" y="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path>',
    'check': '<path d="M20 6 9 17l-5-5"></path>',
    'alert-circle': '<circle cx="12" cy="12" r="10"></circle><line x1="12" x2="12" y1="8" y2="12"></line><line x1="12" x2="12.01" y1="16" y2="16"></line>',
    'alert-triangle': '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"></path><path d="M12 9v4"></path><path d="M12 17h.01"></path>',
    'check-circle-2': '<circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path>',
    'upload': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" x2="12" y1="3" y2="15"></line>',
    'download': '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" x2="12" y1="15" y2="3"></line>',
    'link': '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>',
    'database': '<ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M3 5V19A9 3 0 0 0 21 19V5"></path><path d="M3 12A9 3 0 0 0 21 12"></path>',
    'x': '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>',
    'phone': '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"></path>',
    'message-square': '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>',
    'clock': '<circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>',
    'trending-up': '<polyline points="22 7 13.5 15.5 8.5 10.5 2 17"></polyline><polyline points="16 7 22 7 22 13"></polyline>',
    'shield-alert': '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="M12 8v4"></path><path d="M12 16h.01"></path>',
    'package': '<path d="m7.5 4.27 9 5.15"></path><path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"></path><path d="m3.3 7 8.7 5 8.7-5"></path><path d="M12 22V12"></path>',
    'trash-2': '<path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>',
    'arrow-left': '<path d="m12 19-7-7 7-7"></path><path d="M19 12H5"></path>'
  };

  function icon(name, extraClass) {
    const body = SVG_PATHS[name] || SVG_PATHS['alert-circle'];
    const cls = extraClass ? `icon ${extraClass}` : 'icon';
    return `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
  }

  // =========================================================================
  // 4. CSV PARSER & GOOGLE SHEETS URL NORMALIZER
  // =========================================================================
  function normalizeVietnameseText(str) {
    return String(str === null || str === undefined ? '' : str)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .replace(/Đ/g, 'D')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim();
  }

  function normalizeHeaderKey(str) {
    return normalizeVietnameseText(str)
      .replace(/[^a-z0-9]+/g, ' ')
      .trim();
  }

  const HEADER_ALIASES = {
    id: ['merchant id', 'id', 'ma cua hang', 'ma diem ban', 'ma merchant', 'merchant code'],
    name: ['merchant name', 'name', 'ten cua hang', 'ten diem ban', 'ten merchant', 'cua hang'],
    category: ['category', 'nganh hang', 'danh muc', 'loai hinh'],
    district: ['district', 'khu vuc', 'quan', 'quan huyen', 'dia ban'],
    product_tier: ['product tier', 'tier', 'goi san pham dang dung', 'goi san pham', 'goi dich vu'],
    sales_owner: ['sales owner', 'owner', 'sales phu trach', 'nhan vien phu trach', 'phu trach', 'sales'],
    days: ['days since last tx', 'days', 'so ngay chua co gd', 'so ngay ngung gd', 'ngay ngung gd'],
    gmv: ['gmv this week', 'gmv', 'doanh so tuan nay vnd', 'doanh so tuan nay'],
    gmv4w: ['gmv avg 4w', 'gmv4w', 'doanh so tb 4 tuan vnd', 'doanh so tb 4 tuan'],
    tx: ['tx count this week', 'tx', 'so don tuan nay', 'so gd tuan nay'],
    tx4w: ['tx count avg 4w', 'tx4w', 'so don tb 4 tuan', 'so gd tb 4 tuan'],
    fail: ['failed tx count 7d', 'fail', 'so gd loi 7 ngay', 'so gd loi', 'gd loi'],
    tickets: ['support tickets 14d', 'tickets', 'so lan bao loi 14 ngay', 'so lan bao loi', 'ticket'],
    sync: ['sync status', 'sync', 'trang thai dong bo']
  };

  function detectCsvDelimiter(firstLine) {
    const candidates = [',', ';', '\t'];
    let best = ',';
    let bestCount = -1;
    candidates.forEach(delim => {
      let inQuotes = false;
      let count = 0;
      for (let i = 0; i < firstLine.length; i++) {
        const ch = firstLine[i];
        if (ch === '"') {
          inQuotes = !inQuotes;
        } else if (!inQuotes && ch === delim) {
          count++;
        }
      }
      if (count > bestCount) {
        bestCount = count;
        best = delim;
      }
    });
    return best;
  }

  function tokenizeCsvRows(csvText, delimiter) {
    const rows = [];
    let currentRow = [];
    let currentCell = '';
    let inQuotes = false;
    const n = csvText.length;

    for (let i = 0; i < n; i++) {
      const ch = csvText[i];
      if (inQuotes) {
        if (ch === '"') {
          if (i + 1 < n && csvText[i + 1] === '"') {
            currentCell += '"';
            i++;
          } else {
            inQuotes = false;
          }
        } else {
          currentCell += ch;
        }
      } else {
        if (ch === '"') {
          inQuotes = true;
        } else if (ch === delimiter) {
          currentRow.push(currentCell.trim());
          currentCell = '';
        } else if (ch === '\r' || ch === '\n') {
          if (ch === '\r' && i + 1 < n && csvText[i + 1] === '\n') {
            i++;
          }
          currentRow.push(currentCell.trim());
          if (currentRow.some(cell => cell !== '')) {
            rows.push(currentRow);
          }
          currentRow = [];
          currentCell = '';
        } else {
          currentCell += ch;
        }
      }
    }

    currentRow.push(currentCell.trim());
    if (currentRow.some(cell => cell !== '')) {
      rows.push(currentRow);
    }
    return rows;
  }

  function buildColumnMap(headerRow) {
    const map = {};
    let matchedCount = 0;
    headerRow.forEach((rawHeader, idx) => {
      const norm = normalizeHeaderKey(rawHeader);
      if (!norm) return;
      for (const field of Object.keys(HEADER_ALIASES)) {
        if (map[field] !== undefined) continue;
        if (HEADER_ALIASES[field].includes(norm)) {
          map[field] = idx;
          matchedCount++;
          break;
        }
      }
    });
    return { map, matchedCount };
  }

  function parseCsvNumber(raw, emptyValue) {
    const fallback = emptyValue === undefined ? null : emptyValue;
    if (raw === null || raw === undefined) return fallback;
    const str = String(raw).trim();
    if (str === '' || str === '—' || str === '-' || str.toLowerCase() === 'null' || str.toLowerCase() === 'n/a') {
      return fallback;
    }

    const cleaned = str
      .replace(/\s*(vnd|vnđ|đ)\s*/gi, '')
      .replace(/\s+/g, '');

    if (!cleaned) return fallback;

    let normalized = cleaned;
    // Vietnamese thousand dots: e.g. 4.500.000 or 16.800.000 or 1.250.000,5
    if (/^-?\d{1,3}(\.\d{3})+(,\d+)?$/.test(cleaned)) {
      normalized = cleaned.replace(/\./g, '').replace(',', '.');
    } else if (/^-?\d{1,3}(,\d{3})+(\.\d+)?$/.test(cleaned)) {
      // English thousand commas: e.g. 4,500,000
      normalized = cleaned.replace(/,/g, '');
    } else if (/^-?\d+,\d+$/.test(cleaned)) {
      // Decimal comma: e.g. 12,5
      normalized = cleaned.replace(',', '.');
    }

    const num = Number(normalized);
    return Number.isFinite(num) ? num : fallback;
  }

  function parseMerchantsCsv(csvText) {
    if (typeof csvText !== 'string' || !csvText.trim()) {
      throw new Error('Tệp CSV rỗng hoặc không có nội dung.');
    }

    const cleanText = csvText.replace(/^\uFEFF/, '');
    const firstNewline = cleanText.search(/\r|\n/);
    const firstLine = firstNewline === -1 ? cleanText : cleanText.slice(0, firstNewline);
    const delimiter = detectCsvDelimiter(firstLine);
    const rows = tokenizeCsvRows(cleanText, delimiter);

    if (rows.length < 2) {
      throw new Error('Tệp CSV cần ít nhất 1 dòng tiêu đề và 1 dòng dữ liệu merchant.');
    }

    const row0Info = buildColumnMap(rows[0]);
    if (row0Info.matchedCount < 4) {
      throw new Error('Không nhận diện được cấu trúc cột chuẩn của SmartPay Merchant CSV.');
    }

    let colMap = row0Info.map;
    let dataStartIndex = 1;

    // Auto-detect 2-row dual header (Row 1 Vietnamese + Row 2 technical keys)
    if (rows.length >= 3) {
      const row1Info = buildColumnMap(rows[1]);
      if (row1Info.matchedCount >= 4) {
        colMap = { ...row0Info.map, ...row1Info.map };
        dataStartIndex = 2;
      }
    }

    if (colMap.id === undefined && colMap.name === undefined) {
      throw new Error('Thiếu cột Mã cửa hàng (merchant_id) hoặc Tên cửa hàng (merchant_name).');
    }

    const getCell = (row, field) => {
      const idx = colMap[field];
      return (idx !== undefined && idx < row.length) ? row[idx] : '';
    };

    const merchants = [];
    for (let r = dataStartIndex; r < rows.length; r++) {
      const row = rows[r];
      const rawId = getCell(row, 'id').trim();
      const rawName = getCell(row, 'name').trim();
      if (!rawId && !rawName) continue;

      const id = rawId || `SP-CSV-${String(merchants.length + 1).padStart(3, '0')}`;
      const name = rawName || id;
      const category = getCell(row, 'category').trim() || 'Chưa phân loại';
      const district = getCell(row, 'district').trim() || 'TP.HCM';
      const product_tier = getCell(row, 'product_tier').trim() || 'QR SmartPay + Loa';
      const sales_owner = getCell(row, 'sales_owner').trim() || 'Chưa gán';

      const days = parseCsvNumber(getCell(row, 'days'), null);
      const gmv = parseCsvNumber(getCell(row, 'gmv'), null);
      const gmv4w = parseCsvNumber(getCell(row, 'gmv4w'), 0);
      const tx = parseCsvNumber(getCell(row, 'tx'), null);
      const tx4w = parseCsvNumber(getCell(row, 'tx4w'), 0);
      const fail = parseCsvNumber(getCell(row, 'fail'), 0);
      const tickets = parseCsvNumber(getCell(row, 'tickets'), 0);

      const rawSync = getCell(row, 'sync').trim().toUpperCase();
      let sync = rawSync || 'OK';
      if (sync !== 'SYNC_ERROR' && (days === null || gmv === null || tx === null)) {
        sync = 'SYNC_ERROR';
      }

      merchants.push({
        id,
        name,
        category,
        district,
        product_tier,
        sales_owner,
        days,
        gmv,
        gmv4w,
        tx,
        tx4w,
        fail,
        tickets,
        sync
      });
    }

    if (merchants.length === 0) {
      throw new Error('Không tìm thấy dòng dữ liệu merchant hợp lệ nào trong tệp CSV.');
    }

    return merchants;
  }

  function normalizeGoogleSheetCsvUrl(inputUrl) {
    const raw = String(inputUrl || '').trim();
    if (!raw) {
      throw new Error('Vui lòng nhập đường dẫn CSV công khai từ Google Sheets.');
    }
    if (!/^https?:\/\//i.test(raw)) {
      throw new Error('Đường dẫn phải bắt đầu bằng http:// hoặc https://');
    }

    // Already a direct export or published CSV URL
    if (/output=csv/i.test(raw) || /format=csv/i.test(raw)) {
      return raw;
    }

    // Convert standard Google Sheets share/edit URL -> CSV export URL
    const sheetMatch = raw.match(/docs\.google\.com\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/i);
    if (sheetMatch && !/\/d\/e\//i.test(raw)) {
      const sheetId = sheetMatch[1];
      const gidMatch = raw.match(/[?&#]gid=(\d+)/i);
      const gidParam = gidMatch ? `&gid=${gidMatch[1]}` : '';
      return `https://docs.google.com/spreadsheets/d/${sheetId}/export?format=csv${gidParam}`;
    }

    // Published /d/e/<PUB_ID>/pubhtml -> /pub?output=csv
    if (/docs\.google\.com\/spreadsheets\/d\/e\//i.test(raw)) {
      return raw.replace(/\/pubhtml.*$/i, '/pub?output=csv').replace(/\/pub(\?.*)?$/i, '/pub?output=csv');
    }

    return raw;
  }

  // Build baseline dataset & lookup map for exact curated AI output matching
  const BASELINE_MERCHANTS = parseMerchantsCsv(DEFAULT_CSV_TEXT);
  const BASELINE_BY_ID = {};
  BASELINE_MERCHANTS.forEach(m => {
    BASELINE_BY_ID[m.id] = m;
  });

  // =========================================================================
  // 5. APPLICATION STATE
  // =========================================================================
  const FEEDBACK_STORAGE_KEY = 'smartpay_cockpit_feedbacks_v1';

  const state = {
    merchants: BASELINE_MERCHANTS.map(m => ({ ...m })),
    dataSource: {
      type: 'default', // 'default' | 'repo_csv' | 'upload' | 'gsheet'
      label: 'merchants_demo.csv (20 điểm bán mẫu)',
      isCustom: false,
      sheetUrlOpen: false,
      sheetUrl: ''
    },
    activeTab: 'cockpit',
    mobilePane: 'list', // 'list' | 'detail' (used when viewport <= 1024px)
    selectedMerchantId: 'SP-HCM-001',
    sandboxPresetId: 'SP-HCM-001',
    detailSubTab: 'sales', // 'sales' | 'merchant'
    merchantQaKey: 'gmv',
    filters: {
      search: '',
      priority: 'ALL',
      category: 'ALL',
      district: 'ALL',
      owner: 'ALL',
      tier: 'ALL'
    },
    feedbacks: {},
    auditFaultInjected: false,
    sandboxAuditMode: 'clean' // 'clean' | 'gmv_hallucination' | 'banned_phrase'
  };

  function loadFeedbacksFromStorage() {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return;
      const raw = window.localStorage.getItem(FEEDBACK_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          state.feedbacks = parsed;
        }
      }
    } catch (err) {
      console.warn('Không thể đọc localStorage:', err);
    }
  }

  function persistFeedbacksToStorage() {
    try {
      if (typeof window === 'undefined' || !window.localStorage) return;
      window.localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(state.feedbacks));
    } catch (err) {
      console.warn('Không thể ghi localStorage:', err);
    }
  }

  // =========================================================================
  // 6. FORMATTING & CLIPBOARD HELPERS
  // =========================================================================
  function formatVND(num) {
    if (num === null || num === undefined || Number.isNaN(num)) return '—';
    return new Intl.NumberFormat('vi-VN').format(Math.round(num)) + ' đ';
  }

  function formatShortVND(num) {
    if (num === null || num === undefined || Number.isNaN(num)) return '—';
    if (num === 0) return '0 đ';
    if (num >= 1000000) {
      const tr = Math.round((num / 1000000 + Number.EPSILON) * 10) / 10;
      return tr.toFixed(1).replace('.', ',') + ' tr đ';
    }
    return new Intl.NumberFormat('vi-VN').format(Math.round(num)) + ' đ';
  }

  function formatPct(pct) {
    if (pct === null || pct === undefined || Number.isNaN(pct)) return '—';
    const sign = pct > 0 ? '+' : (pct < 0 ? '-' : '');
    const rounded = Math.round((Math.abs(pct * 100) + Number.EPSILON) * 10) / 10;
    return sign + rounded.toFixed(1).replace('.', ',') + '%';
  }

  function formatScore(num) {
    if (num === null || num === undefined || typeof num !== 'number') return 'DATA_CHECK';
    const rounded = Math.round((num + Number.EPSILON) * 10) / 10;
    return rounded.toFixed(1).replace('.', ',');
  }

  function escapeHtml(str) {
    return String(str === null || str === undefined ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function showToast(message, type) {
    if (typeof document === 'undefined') return;
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    const mod = type === 'error' ? 'toast--error' : (type === 'warning' ? 'toast--warning' : '');
    const ic = type === 'error' ? icon('alert-triangle') : icon('check-circle-2');
    toast.className = `toast ${mod}`.trim();
    toast.innerHTML = `${ic}<span>${escapeHtml(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3000);
  }

  function copyTextSafe(text, label) {
    const itemLabel = label || 'Nội dung';
    if (typeof navigator !== 'undefined' && navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(`Đã sao chép ${itemLabel}!`, 'success');
      }).catch(() => {
        fallbackExecCopy(text, itemLabel);
      });
      return;
    }
    fallbackExecCopy(text, itemLabel);
  }

  function fallbackExecCopy(text, itemLabel) {
    try {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(textarea);
      if (ok) {
        showToast(`Đã sao chép ${itemLabel}!`, 'success');
      } else {
        showToast('Không thể sao chép tự động, vui lòng bôi đen văn bản.', 'warning');
      }
    } catch (err) {
      showToast('Không thể sao chép tự động, vui lòng bôi đen văn bản.', 'warning');
    }
  }

  // =========================================================================
  // 7. SCORING ENGINE (100% MATCH TO GOOGLE SHEETS FORMULAS)
  // =========================================================================
  function computeScore(m) {
    const isSyncError = m.sync === 'SYNC_ERROR' || m.gmv === null || m.days === null || m.tx === null;
    if (isSyncError) {
      return {
        gmvChangePct: null,
        sInactivity: null,
        sGmvDrop: null,
        sTxDrop: null,
        sFriction: null,
        score: 'DATA_CHECK',
        priority: 'SYS - Kiểm tra đồng bộ',
        upsell: 'NO',
        triggerAI: 'NO'
      };
    }

    const gmvChangePct = m.gmv4w > 0 ? (m.gmv - m.gmv4w) / m.gmv4w : 0;
    const sInactivity = Math.min(35, (m.days / 10) * 35);
    const sGmvDrop = m.gmv4w > 0
      ? Math.min(30, (Math.max(0, (m.gmv4w - m.gmv) / m.gmv4w) / 0.7) * 30)
      : 0;
    const sTxDrop = m.tx4w > 0
      ? Math.min(20, (Math.max(0, (m.tx4w - m.tx) / m.tx4w) / 0.7) * 20)
      : 0;
    const sFriction = Math.min(15, m.fail * 2 + m.tickets * 5);
    const score = Math.round((sInactivity + sGmvDrop + sTxDrop + sFriction + Number.EPSILON) * 10) / 10;

    let priority = 'P3 - Ổn định';
    if (score >= 70) priority = 'P1 - Khẩn cấp';
    else if (score >= 40) priority = 'P2 - Cảnh báo sớm';

    let upsell = 'NO';
    if (priority === 'P3 - Ổn định' && gmvChangePct >= 0.2 && m.gmv >= 30000000) {
      if (m.product_tier === 'QR SmartPay + Loa') upsell = 'UPSELL_SMARTPOS';
      else if (m.product_tier === 'SmartPOS') upsell = 'UPSELL_SMARTSME';
    }

    const triggerAI = (priority === 'P1 - Khẩn cấp' || priority === 'P2 - Cảnh báo sớm' || upsell !== 'NO') ? 'YES' : 'NO';

    return {
      gmvChangePct,
      sInactivity,
      sGmvDrop,
      sTxDrop,
      sFriction,
      score,
      priority,
      upsell,
      triggerAI
    };
  }

  // =========================================================================
  // 8. AUDIT GATE ENGINE (6 LIVE SENSORS MATCHING GOOGLE SHEETS)
  // =========================================================================
  function evaluateAudit(merchant, scoring, aiObj) {
    if (!aiObj) return null;

    // KT1: Đúng đối tượng bật AI
    const kt1 = scoring.triggerAI === 'YES' && merchant.sync === 'OK';

    // KT2: Khớp 100% doanh số VND
    const kt2 = aiObj.citedGmv === merchant.gmv;

    // KT3: Khớp 100% ngày ngừng GD
    const kt3 = aiObj.citedDays === merchant.days;

    // KT4: Đúng logic gợi ý sản phẩm
    let kt4 = false;
    if (aiObj.actionGroup === 'UPSELL_SMARTPOS') {
      kt4 = merchant.product_tier === 'QR SmartPay + Loa' && aiObj.action.toLowerCase().includes('smartpos');
    } else if (aiObj.actionGroup === 'UPSELL_SMARTSME') {
      kt4 = merchant.product_tier === 'SmartPOS' && aiObj.action.toLowerCase().includes('smartsme');
    } else {
      kt4 = aiObj.actionGroup === scoring.priority && aiObj.action.trim().length > 0;
    }

    // KT5: Tuân thủ ngôn từ & độ dài (50 - 400 ký tự, không từ cấm)
    const combinedText = (aiObj.script + ' ' + aiObj.insights.join(' ')).toLowerCase();
    const hasBanned = BANNED_PHRASES.some(phrase => combinedText.includes(phrase));
    const lenOk = aiObj.script.length >= 50 && aiObj.script.length <= 400;
    const kt5 = lenOk && !hasBanned;

    // KT6: Đủ 3 dòng Insights
    const kt6 = Array.isArray(aiObj.insights) && aiObj.insights.length >= 3;

    const passedCount = [kt1, kt2, kt3, kt4, kt5, kt6].filter(Boolean).length;
    const status = passedCount === 6 ? 'PASS' : 'FAIL';

    const reasons = [];
    if (!kt1) reasons.push('[Sai đối tượng AI]');
    if (!kt2) reasons.push('[Lệch doanh số VND]');
    if (!kt3) reasons.push('[Lệch ngày ngừng GD]');
    if (!kt4) reasons.push('[Sai logic sản phẩm]');
    if (!kt5) reasons.push('[Vi phạm ngôn từ/độ dài]');
    if (!kt6) reasons.push('[Thiếu 3 dòng Insights]');

    const note = status === 'PASS'
      ? 'Đạt 6/6 tiêu chí — Sẵn sàng đẩy lên Cockpit'
      : 'Cần sinh lại: ' + reasons.join(' ');

    return { kt1, kt2, kt3, kt4, kt5, kt6, passedCount, status, note };
  }

  // Dynamic rule-based AI generator for custom CSV rows or modified merchants
  function buildDynamicAiOutput(m, sc) {
    if (sc.triggerAI !== 'YES') return null;

    const ownerName = m.sales_owner && m.sales_owner !== 'Chưa gán' ? m.sales_owner : 'nhân viên hỗ trợ';
    const shortGmv = formatShortVND(m.gmv);
    const shortGmv4w = formatShortVND(m.gmv4w);
    const pctStr = formatPct(sc.gmvChangePct);

    let actionGroup = sc.upsell !== 'NO' ? sc.upsell : sc.priority;
    let rootCause = '';
    let action = '';
    let script = '';

    if (sc.priority === 'P1 - Khẩn cấp') {
      if (m.fail >= 3) {
        rootCause = `Thiết bị ${m.product_tier} phát sinh ${m.fail} GD lỗi (${m.tickets} ticket hỗ trợ), ngừng giao dịch ${m.days} ngày và doanh số biến động ${pctStr}.`;
        action = `Cử kỹ thuật kiểm tra/đổi thiết bị ${m.product_tier} trong ngày + kích hoạt QR SmartPay dự phòng`;
        script = `Chào anh/chị ${m.name}, em ${ownerName} bên SmartPay ạ. Hệ thống ghi nhận điểm bán có ${m.fail} giao dịch lỗi và ${m.days} ngày chưa phát sinh đơn mới (tuần này ${shortGmv}). Em đã báo kỹ thuật qua kiểm tra thiết bị hôm nay và gửi mã QR dự phòng để quán không gián đoạn khách nhé!`;
      } else {
        rootCause = `Ngừng giao dịch ${m.days} ngày liên tiếp (doanh số tuần này ${shortGmv}, biến động ${pctStr} so với TB ${shortGmv4w}) — nguy cơ chuyển sang đối thủ hoặc tạm nghỉ bán.`;
        action = 'Gọi xác minh tình trạng kinh doanh ngay hôm nay + rà soát chính sách phí và hỗ trợ giữ chân';
        script = `Chào anh/chị ${m.name}, em ${ownerName} bên SmartPay ạ. Em thấy điểm bán mình đã ${m.days} ngày chưa phát sinh giao dịch mới (tuần này đạt ${shortGmv} so với mức TB ${shortGmv4w}). Không biết quán đang tạm nghỉ hay thiết bị có bất tiện gì để em ghé hỗ trợ ngay ạ?`;
      }
    } else if (sc.priority === 'P2 - Cảnh báo sớm') {
      rootCause = `Cảnh báo giảm nhiệt sớm: doanh số tuần này đạt ${shortGmv} (${pctStr} so với TB 4 tuần), ngừng ${m.days} ngày kèm ${m.fail} GD lỗi và ${m.tickets} ticket.`;
      action = `Gửi tổng kết doanh số tuần + kiểm tra sớm kết nối ${m.product_tier} tại quầy thu ngân`;
      script = `Chào anh/chị ${m.name}, em ${ownerName} bên SmartPay gửi nhanh tổng kết tuần này quán đạt ${shortGmv} (${pctStr} so với TB 4 tuần, ${m.days} ngày chưa có đơn mới). Nếu thiết bị ${m.product_tier} hay bảng QR tại quầy cần kiểm tra hoặc thay mới cứ nhắn em hỗ trợ sớm nhé!`;
    } else if (sc.upsell === 'UPSELL_SMARTPOS') {
      rootCause = `Tăng trưởng tích cực (${pctStr} doanh số, đạt ${shortGmv} với ${m.tx} đơn/tuần) trên gói QR + Loa — dư địa tốt để mở rộng nhận thẻ qua SmartPOS.`;
      action = 'Tư vấn nâng cấp lên máy SmartPOS chấp nhận thẻ nội địa, thẻ quốc tế và QR đa năng';
      script = `Chào anh/chị ${m.name}, em ${ownerName} SmartPay chúc mừng quán tuần này đạt ${shortGmv} (tăng ${pctStr} với ${m.tx} đơn)! Để đón thêm khách thanh toán thẻ nội địa và quốc tế nhanh gọn tại quầy, em xin giới thiệu gói nâng cấp máy SmartPOS cho quán mình nhé!`;
    } else if (sc.upsell === 'UPSELL_SMARTSME') {
      rootCause = `Doanh số tăng trưởng tốt đạt ${shortGmv}/tuần (${pctStr}, ${m.tx} đơn) trên SmartPOS — phù hợp tiếp cận gói vốn lưu động SmartSME.`;
      action = 'Chúc mừng tăng trưởng + giới thiệu giải pháp tài chính doanh nghiệp SmartSME';
      script = `Chào anh/chị ${m.name}, em ${ownerName} SmartPay chúc mừng điểm bán tuần này đạt ${shortGmv} (${pctStr} so với TB ${shortGmv4w})! Với dòng tiền POS tăng trưởng ổn định, nếu mình cần thêm vốn lưu động nhập hàng, em xin gửi thông tin giải pháp tài chính SmartSME để anh/chị tham khảo nhé.`;
    }

    if (script.length > 395) {
      script = script.slice(0, 392) + '...';
    }

    return {
      actionGroup,
      citedGmv: m.gmv,
      citedDays: m.days,
      rootCause,
      action,
      script,
      insights: [
        `Doanh số tuần này: ${shortGmv} (${pctStr} so với TB ${shortGmv4w}/tuần).`,
        `Số lượt giao dịch: ${m.tx} đơn (TB 4 tuần: ${m.tx4w} đơn); ghi nhận ${m.fail} giao dịch lỗi.`,
        `Gợi ý: ${action}.`
      ]
    };
  }

  function isSameAsBaseline(m) {
    const base = BASELINE_BY_ID[m.id];
    if (!base) return false;
    return (
      base.gmv === m.gmv &&
      base.gmv4w === m.gmv4w &&
      base.days === m.days &&
      base.tx === m.tx &&
      base.tx4w === m.tx4w &&
      base.fail === m.fail &&
      base.tickets === m.tickets &&
      base.product_tier === m.product_tier &&
      base.sync === m.sync
    );
  }

  function getAuditFaultTargetId() {
    if (state.merchants.some(m => m.id === 'SP-HCM-001' && computeScore(m).triggerAI === 'YES')) {
      return 'SP-HCM-001';
    }
    const firstTriggered = state.merchants.find(m => computeScore(m).triggerAI === 'YES');
    return firstTriggered ? firstTriggered.id : 'SP-HCM-001';
  }

  function getEffectiveAiOutput(merchant, scoring) {
    if (scoring.triggerAI !== 'YES') return null;

    const base = (CURATED_AI_OUTPUTS[merchant.id] && isSameAsBaseline(merchant))
      ? CURATED_AI_OUTPUTS[merchant.id]
      : buildDynamicAiOutput(merchant, scoring);

    if (!base) return null;

    const faultTargetId = getAuditFaultTargetId();
    if (state.auditFaultInjected && merchant.id === faultTargetId) {
      const fakeGmv = (base.citedGmv || 0) + 500000;
      const baseScriptTrimmed = base.script.slice(0, 310);
      return {
        ...base,
        citedGmv: fakeGmv,
        script: `${baseScriptTrimmed} SmartPay cam kết 100% không bao giờ lỗi lại ạ!`
      };
    }
    return base;
  }

  // =========================================================================
  // 8B. CHURN RISK TIER CLASSIFICATION & DYNAMIC REASON CODES (MILESTONE 2)
  // =========================================================================
  function getRiskTierInfo(scoring) {
    if (scoring.priority === 'P1 - Khẩn cấp') {
      return {
        tierKey: 'HIGH',
        riskLabel: 'Rủi ro Cao',
        badgeLabel: 'Rủi ro Cao · P1',
        fullLabel: 'Rủi ro Cao (P1 ≥ 70)',
        subGroup: 'Khẩn cấp',
        badgeClass: 'badge--p1'
      };
    }
    if (scoring.priority === 'P2 - Cảnh báo sớm') {
      return {
        tierKey: 'MEDIUM',
        riskLabel: 'Rủi ro Trung bình',
        badgeLabel: 'Rủi ro Trung bình · P2',
        fullLabel: 'Rủi ro Trung bình (P2: 40–69,9)',
        subGroup: 'Cảnh báo sớm',
        badgeClass: 'badge--p2'
      };
    }
    if (scoring.priority === 'SYS - Kiểm tra đồng bộ') {
      return {
        tierKey: 'SYNC_ERROR',
        riskLabel: 'Lỗi đồng bộ',
        badgeLabel: 'Lỗi đồng bộ · SYNC_ERROR',
        fullLabel: 'Lỗi đồng bộ (SYNC_ERROR)',
        subGroup: 'Kiểm tra kỹ thuật',
        badgeClass: 'badge--sync'
      };
    }
    if (scoring.upsell === 'UPSELL_SMARTPOS') {
      return {
        tierKey: 'LOW',
        riskLabel: 'Rủi ro Thấp',
        badgeLabel: 'Rủi ro Thấp · Upsell SmartPOS',
        fullLabel: 'Rủi ro Thấp (P3 < 40) · Cơ hội Upsell SmartPOS',
        subGroup: 'Cơ hội Upsell',
        badgeClass: 'badge--upsell-pos'
      };
    }
    if (scoring.upsell === 'UPSELL_SMARTSME') {
      return {
        tierKey: 'LOW',
        riskLabel: 'Rủi ro Thấp',
        badgeLabel: 'Rủi ro Thấp · Upsell SmartSME',
        fullLabel: 'Rủi ro Thấp (P3 < 40) · Cơ hội Upsell SmartSME',
        subGroup: 'Cơ hội Upsell',
        badgeClass: 'badge--upsell-sme'
      };
    }
    return {
      tierKey: 'LOW',
      riskLabel: 'Rủi ro Thấp',
      badgeLabel: 'Rủi ro Thấp · Ổn định',
      fullLabel: 'Rủi ro Thấp (P3 < 40) · Ổn định',
      subGroup: 'Ổn định',
      badgeClass: 'badge--p3'
    };
  }

  function buildReasonCodes(m, scInput) {
    const sc = scInput || computeScore(m);
    const codes = [];

    if (sc.priority === 'SYS - Kiểm tra đồng bộ') {
      codes.push({ code: 'SYNC_ERROR', label: 'Lỗi đồng bộ dữ liệu', severity: 'sync' });
      codes.push({ code: 'MISSING_TX_DATA', label: 'Trống số liệu tuần này', severity: 'sync' });
      if (m.tickets > 0) {
        codes.push({
          code: m.tickets >= 2 ? `REPEAT_TICKET_${m.tickets}X` : 'SUPPORT_TICKET_1X',
          label: m.tickets >= 2 ? `Khiếu nại lặp lại (${m.tickets} lần)` : 'Báo lỗi tổng đài 1 lần',
          severity: 'medium'
        });
      }
      return codes;
    }

    // 1. Inactivity days
    if (m.days >= 5) {
      codes.push({ code: `INACTIVE_${m.days}D`, label: `Ngừng GD ${m.days} ngày`, severity: 'high' });
    } else if (m.days >= 2) {
      codes.push({ code: `INACTIVE_${m.days}D`, label: `Ngừng GD ${m.days} ngày`, severity: 'medium' });
    }

    // 2. GMV drop or growth
    if (typeof sc.gmvChangePct === 'number') {
      const absGmvPct = Math.round((Math.abs(sc.gmvChangePct * 100) + Number.EPSILON) * 10) / 10;
      const absGmvStr = absGmvPct.toFixed(1).replace('.', ',') + '%';
      if (m.gmv === 0 && m.gmv4w > 0) {
        codes.push({ code: 'ZERO_GMV_WEEK', label: 'Giảm GMV 100% (0đ/tuần)', severity: 'high' });
      } else if (sc.gmvChangePct <= -0.60) {
        codes.push({ code: `GMV_DROP_${Math.round(absGmvPct)}`, label: `Giảm GMV ${absGmvStr}`, severity: 'high' });
      } else if (sc.gmvChangePct <= -0.25) {
        codes.push({ code: `GMV_DROP_${Math.round(absGmvPct)}`, label: `Giảm GMV ${absGmvStr}`, severity: 'medium' });
      } else if (sc.gmvChangePct >= 0.20) {
        codes.push({ code: `GMV_UP_${Math.round(absGmvPct)}`, label: `Tăng trưởng GMV ${formatPct(sc.gmvChangePct)}`, severity: 'positive' });
      }
    }

    // 3. Device / Technical failures
    if (m.fail >= 5) {
      codes.push({ code: `DEVICE_FAIL_${m.fail}X`, label: `Lỗi thiết bị ${m.fail} lần`, severity: 'high' });
    } else if (m.fail >= 2) {
      codes.push({ code: `DEVICE_FAIL_${m.fail}X`, label: `Lỗi thiết bị ${m.fail} lần`, severity: 'medium' });
    } else if (m.fail === 1 && sc.priority !== 'P3 - Ổn định') {
      codes.push({ code: 'DEVICE_FAIL_1X', label: 'Lỗi thiết bị 1 lần', severity: 'low' });
    }

    // 4. Support tickets / Repeat complaints
    if (m.tickets >= 2) {
      codes.push({ code: `REPEAT_TICKET_${m.tickets}X`, label: `Khiếu nại lặp lại (${m.tickets} lần)`, severity: 'high' });
    } else if (m.tickets === 1) {
      codes.push({ code: 'SUPPORT_TICKET_1X', label: 'Báo lỗi tổng đài 1 lần', severity: 'medium' });
    }

    // 5. Transaction count drop
    if (m.tx4w > 0 && m.gmv > 0) {
      const txChange = (m.tx - m.tx4w) / m.tx4w;
      if (txChange <= -0.45) {
        const absTxPct = Math.round((Math.abs(txChange * 100) + Number.EPSILON) * 10) / 10;
        codes.push({
          code: `TX_DROP_${Math.round(absTxPct)}`,
          label: `Giảm đơn ${absTxPct.toFixed(1).replace('.', ',')}%`,
          severity: txChange <= -0.70 ? 'high' : 'medium'
        });
      }
    }

    // 6. Silent churn / Competitor diversion signal
    if ((m.days >= 3 || (typeof sc.gmvChangePct === 'number' && sc.gmvChangePct <= -0.40)) && m.fail === 0 && m.tickets === 0) {
      codes.push({
        code: 'SILENT_CHURN',
        label: m.days >= 7 ? 'Ngừng GD không báo lỗi (Nghi rời bỏ)' : 'Giảm GD không lỗi KT (Nghi chia đơn)',
        severity: m.days >= 7 ? 'high' : 'medium'
      });
    }

    // 7. Upsell eligibility, Anti-duplicate block, or Stable operational tags
    if (sc.upsell === 'UPSELL_SMARTPOS') {
      codes.push({ code: 'UPSELL_SMARTPOS', label: 'Đủ ĐK nâng cấp SmartPOS', severity: 'positive' });
    } else if (sc.upsell === 'UPSELL_SMARTSME') {
      codes.push({ code: 'UPSELL_SMARTSME', label: 'Đủ ĐK gói vốn SmartSME', severity: 'positive' });
    } else if (m.product_tier === 'SmartPOS + SmartSME') {
      if (typeof sc.gmvChangePct === 'number' && sc.gmvChangePct >= 0.2 && m.gmv >= 30000000) {
        codes.push({ code: 'ANTI_DUP_MAX_TIER', label: 'Đã dùng full gói (Chặn chào trùng)', severity: 'neutral' });
      } else {
        codes.push({ code: 'FULL_SUITE_ACTIVE', label: 'Trọn bộ SmartPOS + SmartSME', severity: 'neutral' });
      }
    }

    if (sc.priority === 'P3 - Ổn định') {
      if (m.days <= 1 && codes.length < 2) {
        codes.push({ code: 'ACTIVE_DAILY', label: 'Giao dịch đều đặn', severity: 'low' });
      }
      if (m.fail === 0 && m.tickets === 0) {
        codes.push({ code: 'ZERO_FRICTION', label: 'Vận hành 0 lỗi', severity: 'low' });
      } else if (codes.length < 2) {
        codes.push({ code: 'GMV_STABLE', label: `Doanh số ổn định (${formatPct(sc.gmvChangePct)})`, severity: 'low' });
      }
    }

    return codes;
  }

  function renderReasonChipsHtml(reasonCodes, opts) {
    const options = opts || {};
    const list = Array.isArray(reasonCodes) ? reasonCodes : [];
    if (list.length === 0) return '';

    const maxItems = options.maxItems || list.length;
    const visible = list.slice(0, maxItems);
    const hiddenCount = list.length - visible.length;
    const compactCls = options.compact ? 'reason-chip--compact' : '';
    const wrapCls = options.compact ? 'reason-chips reason-chips--queue' : 'reason-chips';

    const chipsHtml = visible.map(rc => {
      const sevCls = `reason-chip--${rc.severity || 'low'}`;
      const codeTag = options.showCode ? `<span class="reason-code-tag">${escapeHtml(rc.code)}</span>` : '';
      return `<span class="reason-chip ${compactCls} ${sevCls}" title="${escapeHtml(rc.code)}: ${escapeHtml(rc.label)}">${codeTag}<span>${escapeHtml(rc.label)}</span></span>`;
    }).join('');

    const moreHtml = hiddenCount > 0
      ? `<span class="reason-chip reason-chip--compact reason-chip--neutral">+${hiddenCount}</span>`
      : '';

    return `<div class="${wrapCls}">${chipsHtml}${moreHtml}</div>`;
  }

  // =========================================================================
  // 8C. SALES AI ASSISTANT & MERCHANT RECOMMENDATION / UPLIFT (MILESTONE 3)
  // =========================================================================
  function buildSalesAssistantPlan(m, scInput, reasonCodesInput, aiInput) {
    const sc = scInput || computeScore(m);
    const reasonCodes = reasonCodesInput || buildReasonCodes(m, sc);
    const ai = aiInput !== undefined ? aiInput : getEffectiveAiOutput(m, sc);
    const linkedCodes = reasonCodes.map(rc => rc.code);
    const ownerName = m.sales_owner && m.sales_owner !== 'Chưa gán' ? m.sales_owner : 'nhân viên phụ trách';

    if (sc.priority === 'SYS - Kiểm tra đồng bộ') {
      return {
        profileSummary: `Điểm bán ngành ${m.category} tại ${m.district}, đang sử dụng gói ${m.product_tier} (Sales phụ trách: ${m.sales_owner}). Mức nền TB 4 tuần đạt ${formatVND(m.gmv4w)}/tuần (${m.tx4w} đơn/tuần), nhưng dữ liệu giao dịch tuần hiện tại đang gián đoạn đồng bộ (SYNC_ERROR).`,
        linkedCodes,
        diagnosis: 'Trường ngày ngừng giao dịch, doanh số và số đơn tuần này bị trống do lỗi đồng bộ dữ liệu (khác với giá trị 0 VND thực tế của điểm bán ngừng hoạt động). Hệ thống tự động khóa tiếp cận thương mại để tránh gọi nhầm khách hàng.',
        nextBestAction: 'Tạo phiếu kỹ thuật kiểm tra kết nối đồng bộ dữ liệu trước; tuyệt đối KHÔNG gọi chào bán hay hỏi doanh số chủ quán trước khi trạng thái đồng bộ trở về OK.',
        slaText: 'SLA Kỹ thuật: Kiểm tra trong 4 giờ · KHÓA GỌI CHÀO BÁN',
        slaClass: 'sla-badge--hold',
        channel: 'Phiếu kỹ thuật nội bộ (Data / POS Sync)',
        allowSalesCall: false,
        callScript: null,
        zaloMessage: null,
        itTicketTemplate: [
          `[PHIẾU KIỂM TRA ĐỒNG BỘ DỮ LIỆU — SYNC_ERROR]`,
          `• Điểm bán: ${m.id} — ${m.name} (${m.district} · ${m.category})`,
          `• Gói đang dùng: ${m.product_tier} | Sales phụ trách: ${m.sales_owner}`,
          `• Hiện trạng: Thiếu dữ liệu giao dịch tuần này (Nền TB 4 tuần: ${formatVND(m.gmv4w)} / ${m.tx4w} đơn; ${m.tickets} ticket 14 ngày).`,
          `• Đề nghị: Đối soát kết nối đồng bộ trong 4 giờ. Tạm khóa hàng đợi gọi Sales tới khi sync_status = OK.`
        ].join('\n')
      };
    }

    const aov = (m.tx && m.tx > 0)
      ? Math.round(m.gmv / m.tx)
      : (m.tx4w > 0 ? Math.round(m.gmv4w / m.tx4w) : 0);
    const activityNote = m.days === 0
      ? 'phát sinh giao dịch đều hôm nay'
      : `đã ${m.days} ngày chưa phát sinh giao dịch mới`;

    const profileSummary = `Điểm bán ngành ${m.category} tại ${m.district}, đang dùng gói ${m.product_tier} (Sales: ${m.sales_owner}). Tuần này đạt ${formatVND(m.gmv)} (${formatPct(sc.gmvChangePct)} so với TB 4 tuần ${formatVND(m.gmv4w)}), ${m.tx} đơn (giá trị đơn TB ~${formatVND(aov)}), ${activityNote}, ghi nhận ${m.fail} GD lỗi (7 ngày) và ${m.tickets} ticket (14 ngày).`;

    if (sc.triggerAI !== 'YES' || !ai) {
      const isFullSuiteHighGrowth = m.product_tier === 'SmartPOS + SmartSME' && sc.gmvChangePct >= 0.2 && m.gmv >= 30000000;
      return {
        profileSummary,
        linkedCodes,
        diagnosis: isFullSuiteHighGrowth
          ? `Doanh số tăng trưởng mạnh (${formatPct(sc.gmvChangePct)}, đạt ${formatVND(m.gmv)}/tuần), vận hành 0% lỗi nhưng điểm bán đã đăng ký đầy đủ trọn bộ cao nhất SmartPOS + SmartSME (kích hoạt quy tắc ANTI_DUP_MAX_TIER).`
          : `Vận hành ổn định (Churn Score ${formatScore(sc.score)}/100): giao dịch duy trì đều (${formatPct(sc.gmvChangePct)} so với TB 4 tuần), không có dấu hiệu rời bỏ và chưa chạm ngưỡng kích hoạt bán chéo (+20% & ≥ 30 triệu/tuần).`,
        nextBestAction: isFullSuiteHighGrowth
          ? 'Tắt toàn bộ kịch bản chào bán chéo trùng lặp để bảo vệ trải nghiệm khách hàng VIP; duy trì gửi báo cáo doanh thu tuần tự động qua SHOP SmartPay.'
          : 'Không kích hoạt cuộc gọi Sales thủ công nhằm tối ưu nguồn lực cho nhóm P1/P2; duy trì gửi bản tin tổng kết doanh thu tự động trên ứng dụng SHOP SmartPay.',
        slaText: isFullSuiteHighGrowth
          ? 'SLA: Chăm sóc VIP định kỳ hàng tháng (Chặn chào trùng)'
          : 'SLA: Tự động hóa qua App (Không cần gọi thủ công)',
        slaClass: 'sla-badge--routine',
        channel: 'Thông báo tự động trên ứng dụng SHOP SmartPay',
        allowSalesCall: false,
        callScript: null,
        zaloMessage: [
          `[SmartPay Tổng kết Tuần] Chào anh/chị ${m.name}, ${ownerName} gửi nhanh kết quả giao dịch tuần qua:`,
          `• Doanh số ghi nhận: ${formatShortVND(m.gmv)} (${m.tx} đơn thành công, biến động ${formatPct(sc.gmvChangePct)} so với TB 4 tuần).`,
          `• Hệ thống ${m.product_tier} đang vận hành ổn định. Anh/chị cần hỗ trợ thêm ấn phẩm quầy thu ngân cứ nhắn em nhé!`
        ].join('\n'),
        itTicketTemplate: null
      };
    }

    // Trigger_AI === 'YES' (P1, P2, or Upsell)
    let slaText = 'SLA: Xử lý trong 24 giờ';
    let slaClass = 'sla-badge--early';
    let channel = 'Nhắn Zalo chăm sóc chủ động + Gọi kiểm tra nhanh';
    let zaloHeader = '[SmartPay Tổng kết & Hỗ trợ]';
    let zaloClosing = 'Quán mình cần kiểm tra thiết bị hay bổ sung bảng QR mới cứ nhắn em ghé hỗ trợ ngay nhé!';

    if (sc.priority === 'P1 - Khẩn cấp') {
      slaText = m.fail >= 3
        ? 'SLA: Xử lý khẩn trong 2–4 giờ (Ưu tiên kỹ thuật)'
        : 'SLA: Liên hệ xác minh trong 2–4 giờ';
      slaClass = 'sla-badge--urgent';
      channel = m.fail >= 3
        ? 'Gọi điện trực tiếp + Điều phối kỹ thuật tận nơi'
        : 'Gọi điện xác minh + Ghé thăm điểm bán trong ca';
      zaloHeader = '[SmartPay Hỗ trợ Khẩn]';
      zaloClosing = 'Anh/chị phản hồi tin nhắn hoặc nghe máy giúp em để bên em hỗ trợ dứt điểm ngay hôm nay nhé!';
    } else if (sc.upsell !== 'NO') {
      slaText = 'SLA: Tư vấn mở rộng trong 48 giờ';
      slaClass = 'sla-badge--upsell';
      channel = 'Gọi chúc mừng tăng trưởng + Gửi đề xuất qua Zalo';
      zaloHeader = '[SmartPay Chúc mừng Tăng trưởng]';
      zaloClosing = 'Em xin phép gửi thông tin gói ưu đãi phù hợp với đà tăng trưởng của quán qua Zalo để anh/chị tham khảo nhé!';
    }

    const zaloMetricBullet = sc.upsell !== 'NO'
      ? `• Ghi nhận tuần này: doanh số đạt ${formatShortVND(ai.citedGmv)} (${formatPct(sc.gmvChangePct)} so với TB 4 tuần, ${m.tx} đơn giao dịch thông suốt).`
      : `• Ghi nhận tuần này: doanh số ${formatShortVND(ai.citedGmv)} (${formatPct(sc.gmvChangePct)} so với TB 4 tuần; ${ai.citedDays} ngày chưa phát sinh đơn mới${m.fail > 0 ? `, ${m.fail} GD lỗi` : ''}).`;

    const zaloMessage = [
      `${zaloHeader} Chào anh/chị ${m.name}, em là ${ownerName} phụ trách hỗ trợ điểm bán bên SmartPay.`,
      zaloMetricBullet,
      `• Hướng hỗ trợ ưu tiên: ${ai.action}.`,
      zaloClosing
    ].join('\n');

    return {
      profileSummary,
      linkedCodes,
      diagnosis: ai.rootCause,
      nextBestAction: ai.action,
      slaText,
      slaClass,
      channel,
      allowSalesCall: true,
      callScript: ai.script,
      zaloMessage,
      itTicketTemplate: null
    };
  }

  function buildMerchantRecommendation(m, scInput) {
    const sc = scInput || computeScore(m);
    const monthlyBase = (m.gmv4w || 0) * 4;

    // 1. SYNC_ERROR -> Locked pending data sync
    if (sc.priority === 'SYS - Kiểm tra đồng bộ') {
      return {
        status: 'LOCKED_SYNC_ERROR',
        categoryTag: 'Tạm khóa đề xuất chờ đồng bộ',
        badgeClass: 'badge--sync',
        packageName: 'Tạm khóa mọi gói đề xuất Giữ chân / Bán chéo — Chờ khôi phục đồng bộ dữ liệu',
        offerDetails: 'Dữ liệu giao dịch tuần hiện tại đang trống (SYNC_ERROR). Hệ thống khóa đề xuất sản phẩm để tránh chào sai gói hoặc hiểu nhầm khách ngừng sử dụng.',
        upliftType: 'NA',
        upliftEyebrow: 'Expected Uplift (Tác động dự kiến)',
        monthlyBaselineGmv: monthlyBase,
        upliftRate: null,
        expectedMonthlyVnd: null,
        displayUplift: 'N/A (Chờ đồng bộ)',
        upliftSubtext: `Nền lịch sử: ${formatShortVND(m.gmv4w)}/tuần (${formatShortVND(monthlyBase)}/tháng)`,
        boxStyle: 'uplift-box--locked',
        formulaNote: `Công thức minh bạch: Expected Uplift = N/A khi sync_status = SYNC_ERROR (gmv_avg_4w lịch sử = ${formatVND(m.gmv4w)}/tuần). Hệ thống chỉ ước tính Uplift sau khi dữ liệu tuần hiện tại đồng bộ thành công. Đây là ước tính mô phỏng tham khảo, không phải cam kết doanh thu.`
      };
    }

    // 2. P1 High Risk -> Retention & Technical Recovery / Win-back
    if (sc.priority === 'P1 - Khẩn cấp') {
      const isTechIssue = m.fail >= 3;
      const rate = isTechIssue ? 0.70 : 0.55;
      const pctLabel = isTechIssue ? '70%' : '55%';
      const expectedVnd = Math.round(monthlyBase * rate);

      return {
        status: isTechIssue ? 'RETENTION_TECH_P1' : 'RETENTION_WINBACK_P1',
        categoryTag: 'Giữ chân & Phục hồi kỹ thuật (P1)',
        badgeClass: 'badge--p1',
        packageName: isTechIssue
          ? `Gói Cứu hộ Thiết bị ${m.product_tier} Trong Ngày + Cấp Bộ QR & Loa Dự Phòng Miễn Phí`
          : 'Gói Giữ Chân Win-Back: Ưu Đãi Phí Giao Dịch 30 Ngày & Bảo Trì Thiết Bị Tận Nơi',
        offerDetails: isTechIssue
          ? 'Miễn 100% phí kỹ thuật kiểm tra/đổi thiết bị tận nơi trong 2–4 giờ; kích hoạt ngay mã QR dự phòng không gián đoạn thanh toán; tặng kiểm tra định kỳ sóng 4G/pin.'
          : 'Áp dụng ưu đãi giảm phí MDR có điều kiện trong 30 ngày khi điểm bán giao dịch trở lại; hỗ trợ in mới bộ ấn phẩm quầy thu ngân & đối soát doanh thu tự động.',
        upliftType: 'PROTECTED_GMV',
        upliftEyebrow: 'Expected Uplift · GMV rủi ro bảo vệ/tháng',
        monthlyBaselineGmv: monthlyBase,
        upliftRate: rate,
        expectedMonthlyVnd: expectedVnd,
        displayUplift: `${formatVND(expectedVnd)}/tháng`,
        upliftSubtext: `Bảo vệ ~${pctLabel} dòng tiền nền tháng (${formatShortVND(monthlyBase)}/tháng)`,
        boxStyle: 'uplift-box--retention',
        formulaNote: `Công thức minh bạch: GMV rủi ro bảo vệ dự kiến/tháng = (gmv_avg_4w × 4 tuần) × ${pctLabel} hệ số khôi phục nhóm P1 = (${formatVND(m.gmv4w)} × 4) × ${pctLabel} = ${formatVND(expectedVnd)}/tháng. Đây là ước tính mô phỏng tham khảo từ dữ liệu giả lập, không phải cam kết doanh thu.`
      };
    }

    // 3. P2 Medium Risk -> Early Retention & Activation
    if (sc.priority === 'P2 - Cảnh báo sớm') {
      const rate = 0.45;
      const expectedVnd = Math.round(monthlyBase * rate);
      return {
        status: 'RETENTION_EARLY_P2',
        categoryTag: 'Giữ chân sớm & Ổn định vận hành (P2)',
        badgeClass: 'badge--p2',
        packageName: m.product_tier.includes('SmartPOS')
          ? 'Gói Chăm Sóc Sớm SmartPOS: Tối Ưu Kết Nối 4G/Wi-Fi + Bổ Sung Bảng QR Giờ Cao Điểm'
          : 'Gói Kích Hoạt Quầy Thu Ngân: Thay Mới Standee QR Chống Nước & Kiểm Tra Loa Báo Tiền',
        offerDetails: 'Kiểm tra sức khỏe thiết bị trong 24 giờ; hướng dẫn nhanh nhân viên ca mới thao tác thu ngân chuẩn & bật thông báo tổng kết doanh thu cuối ngày trên SHOP SmartPay.',
        upliftType: 'PROTECTED_GMV',
        upliftEyebrow: 'Expected Uplift · GMV rủi ro bảo vệ/tháng',
        monthlyBaselineGmv: monthlyBase,
        upliftRate: rate,
        expectedMonthlyVnd: expectedVnd,
        displayUplift: `${formatVND(expectedVnd)}/tháng`,
        upliftSubtext: `Bảo vệ ~45% dòng tiền nền tháng (${formatShortVND(monthlyBase)}/tháng)`,
        boxStyle: 'uplift-box--retention',
        formulaNote: `Công thức minh bạch: GMV rủi ro bảo vệ dự kiến/tháng = (gmv_avg_4w × 4 tuần) × 45% hệ số ngăn suy giảm sớm P2 = (${formatVND(m.gmv4w)} × 4) × 45% = ${formatVND(expectedVnd)}/tháng. Đây là ước tính mô phỏng tham khảo từ dữ liệu giả lập, không phải cam kết doanh thu.`
      };
    }

    // 4. Upsell SmartPOS (QR + Loa -> SmartPOS)
    if (sc.upsell === 'UPSELL_SMARTPOS') {
      const rate = 0.15;
      const expectedVnd = Math.round(monthlyBase * rate);
      return {
        status: 'UPSELL_SMARTPOS',
        categoryTag: 'Bán chéo · Nâng cấp SmartPOS',
        badgeClass: 'badge--upsell-pos',
        packageName: 'Gói Nâng Cấp Máy SmartPOS Đa Năng (Thẻ Nội Địa, Quốc Tế, NFC & In Hóa Đơn Nhanh)',
        offerDetails: 'Miễn phí lắp đặt tận nơi & ưu đãi phí thuê bao thiết bị 3 tháng đầu cho điểm bán tăng trưởng tốt (GMV ≥ 30 triệu/tuần); mở rộng đón nhóm khách thanh toán thẻ.',
        upliftType: 'GROWTH_GMV',
        upliftEyebrow: 'Expected Uplift · GMV tăng thêm/tháng',
        monthlyBaselineGmv: monthlyBase,
        upliftRate: rate,
        expectedMonthlyVnd: expectedVnd,
        displayUplift: `+${formatVND(expectedVnd)}/tháng (+15%)`,
        upliftSubtext: `Tăng thêm +15%/tháng trên nền ${formatShortVND(monthlyBase)}/tháng`,
        boxStyle: 'uplift-box--growth',
        formulaNote: `Công thức minh bạch: GMV tăng thêm dự kiến/tháng = (gmv_avg_4w × 4 tuần) × 15% hệ số mở rộng phương thức quẹt thẻ = (${formatVND(m.gmv4w)} × 4) × 15% = +${formatVND(expectedVnd)}/tháng. Đây là ước tính mô phỏng tham khảo (khung +12% đến +20%/tháng), không phải cam kết doanh thu.`
      };
    }

    // 5. Upsell SmartSME (SmartPOS -> SmartSME working capital)
    if (sc.upsell === 'UPSELL_SMARTSME') {
      const rate = 0.18;
      const expectedVnd = Math.round(monthlyBase * rate);
      return {
        status: 'UPSELL_SMARTSME',
        categoryTag: 'Bán chéo · Vốn lưu động SmartSME',
        badgeClass: 'badge--upsell-sme',
        packageName: 'Gói Giải Pháp Tài Chính SmartSME — Ứng Vốn Nhập Hàng Xét Duyệt Theo Dòng Tiền POS',
        offerDetails: 'Xét duyệt hạn mức nhanh dựa trên lịch sử giao dịch SmartPOS tăng trưởng ổn định; hỗ trợ xoay vòng vốn nhập hàng mùa cao điểm và đối soát khấu trừ linh hoạt.',
        upliftType: 'GROWTH_GMV',
        upliftEyebrow: 'Expected Uplift · GMV tăng thêm/tháng',
        monthlyBaselineGmv: monthlyBase,
        upliftRate: rate,
        expectedMonthlyVnd: expectedVnd,
        displayUplift: `+${formatVND(expectedVnd)}/tháng (+18%)`,
        upliftSubtext: `Tăng thêm +18%/tháng trên nền ${formatShortVND(monthlyBase)}/tháng`,
        boxStyle: 'uplift-box--growth',
        formulaNote: `Công thức minh bạch: GMV tăng thêm dự kiến/tháng = (gmv_avg_4w × 4 tuần) × 18% hệ số mở rộng vòng quay hàng hóa = (${formatVND(m.gmv4w)} × 4) × 18% = +${formatVND(expectedVnd)}/tháng. Đây là ước tính mô phỏng tham khảo (khung +12% đến +20%/tháng), không phải cam kết doanh thu.`
      };
    }

    // 6. Anti-Duplicate Block (e.g. SP-HCM-018: SmartPOS + SmartSME & high growth)
    if (m.product_tier === 'SmartPOS + SmartSME' && typeof sc.gmvChangePct === 'number' && sc.gmvChangePct >= 0.2 && m.gmv >= 30000000) {
      return {
        status: 'BLOCKED_ANTI_DUP',
        categoryTag: 'Chặn chào trùng (Anti-Duplicate)',
        badgeClass: 'badge--sync',
        packageName: 'Chặn chào trùng — Điểm bán đã sử dụng trọn bộ cao nhất (SmartPOS + SmartSME)',
        offerDetails: 'Doanh số vượt ngưỡng tăng trưởng (+20% & ≥ 30 triệu/tuần) nhưng khách hàng đã kích hoạt đầy đủ cả SmartPOS và SmartSME. Hệ thống khóa cờ Upsell để tránh làm phiền khách hàng.',
        upliftType: 'ZERO',
        upliftEyebrow: 'Expected Uplift (Chặn chào trùng)',
        monthlyBaselineGmv: monthlyBase,
        upliftRate: 0,
        expectedMonthlyVnd: 0,
        displayUplift: '0 đ (Đã tối ưu gói)',
        upliftSubtext: `Đang vận hành trọn gói trên nền ${formatShortVND(monthlyBase)}/tháng`,
        boxStyle: 'uplift-box--locked',
        formulaNote: `Công thức minh bạch: Expected Uplift = 0 đ do quy tắc Anti-Duplicate gán Upsell_Flag = NO khi product_tier = "SmartPOS + SmartSME" (gmv_avg_4w = ${formatVND(m.gmv4w)}/tuần). Đây là ước tính mô phỏng tham khảo, không phải cam kết doanh thu.`
      };
    }

    // 7. Stable P3 (Low risk, below upsell threshold)
    return {
      status: 'STABLE_NO_OFFER',
      categoryTag: 'Duy trì ổn định (P3)',
      badgeClass: 'badge--p3',
      packageName: `Duy trì gói ${m.product_tier} hiện tại & Chăm sóc tự động qua SHOP SmartPay`,
      offerDetails: 'Điểm bán giao dịch đều đặn, rủi ro rời bỏ thấp và chưa chạm ngưỡng đề xuất nâng cấp (+20% tăng trưởng & GMV ≥ 30 triệu/tuần). Tiếp tục nuôi dưỡng tự động không tốn ca gọi Sales.',
      upliftType: 'ZERO',
      upliftEyebrow: 'Expected Uplift (Nhóm ổn định)',
      monthlyBaselineGmv: monthlyBase,
      upliftRate: 0,
      expectedMonthlyVnd: 0,
      displayUplift: '0 đ (Duy trì nền)',
      upliftSubtext: `Dòng tiền nền ổn định: ${formatShortVND(monthlyBase)}/tháng`,
      boxStyle: 'uplift-box--locked',
      formulaNote: `Công thức minh bạch: Expected Uplift = 0 đ đối với nhóm P3 Ổn định chưa phát sinh rủi ro rời bỏ hoặc tín hiệu bán chéo (gmv_avg_4w = ${formatVND(m.gmv4w)}/tuần). Đây là ước tính mô phỏng tham khảo, không phải cam kết doanh thu.`
    };
  }

  function getEnrichedMerchants() {
    const items = state.merchants.map(m => {
      const scoring = computeScore(m);
      const riskTier = getRiskTierInfo(scoring);
      const reasonCodes = buildReasonCodes(m, scoring);
      const ai = getEffectiveAiOutput(m, scoring);
      const audit = ai ? evaluateAudit(m, scoring, ai) : null;
      const salesAssistant = buildSalesAssistantPlan(m, scoring, reasonCodes, ai);
      const recommendation = buildMerchantRecommendation(m, scoring);
      return { ...m, scoring, riskTier, reasonCodes, ai, audit, salesAssistant, recommendation };
    });

    const rank = item => {
      if (item.scoring.priority === 'P1 - Khẩn cấp') return 1;
      if (item.scoring.priority === 'P2 - Cảnh báo sớm') return 2;
      if (item.scoring.upsell !== 'NO') return 3;
      if (item.scoring.priority === 'P3 - Ổn định') return 4;
      return 5;
    };

    items.sort((a, b) => {
      const rDiff = rank(a) - rank(b);
      if (rDiff !== 0) return rDiff;
      if (typeof a.scoring.score === 'number' && typeof b.scoring.score === 'number') {
        if (b.scoring.score !== a.scoring.score) return b.scoring.score - a.scoring.score;
      }
      return (b.gmv || 0) - (a.gmv || 0);
    });

    return items;
  }

  // =========================================================================
  // 9. CSV DATA LAYER ACTIONS (UPLOAD, GOOGLE SHEETS, DOWNLOAD, RESET)
  // =========================================================================
  function applyCsvDataset(csvText, sourceMeta, options) {
    const opts = options || {};
    const parsedMerchants = parseMerchantsCsv(csvText);

    state.merchants = parsedMerchants;
    state.dataSource.type = (sourceMeta && sourceMeta.type) || 'custom';
    state.dataSource.label = (sourceMeta && sourceMeta.label) || `Dữ liệu CSV (${parsedMerchants.length} điểm bán)`;
    state.dataSource.isCustom = Boolean(sourceMeta && sourceMeta.isCustom);
    state.auditFaultInjected = false;

    const enriched = getEnrichedMerchants();
    if (!enriched.some(m => m.id === state.selectedMerchantId)) {
      state.selectedMerchantId = enriched[0] ? enriched[0].id : '';
    }
    if (!state.merchants.some(m => m.id === state.sandboxPresetId)) {
      state.sandboxPresetId = state.merchants[0] ? state.merchants[0].id : '';
    }

    if (typeof document !== 'undefined') {
      syncAllTabsUI(true);
      if (!opts.silent) {
        showToast(`Đã nạp ${parsedMerchants.length} điểm bán (${state.dataSource.label}) — Đồng bộ cả 3 tab!`, 'success');
      }
    }

    return parsedMerchants;
  }

  function handleCsvFileUpload(inputEl) {
    const file = inputEl && inputEl.files && inputEl.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (evt) {
      try {
        const text = String(evt.target.result || '');
        applyCsvDataset(text, {
          type: 'upload',
          label: `Tệp tải lên: ${file.name}`,
          isCustom: true
        });
      } catch (err) {
        showToast(err.message || 'Tệp CSV không hợp lệ.', 'error');
      } finally {
        inputEl.value = '';
      }
    };
    reader.onerror = function () {
      showToast('Không thể đọc tệp CSV từ thiết bị.', 'error');
      inputEl.value = '';
    };
    reader.readAsText(file, 'UTF-8');
  }

  function toggleSheetUrlDrawer() {
    state.dataSource.sheetUrlOpen = !state.dataSource.sheetUrlOpen;
    renderDataSourceBar();
    if (state.dataSource.sheetUrlOpen) {
      const inp = document.getElementById('sheet-csv-url');
      if (inp) inp.focus();
    }
  }

  async function loadFromGoogleSheetUrl() {
    const inp = document.getElementById('sheet-csv-url');
    const rawUrl = inp ? inp.value.trim() : '';
    let csvUrl = '';

    try {
      csvUrl = normalizeGoogleSheetCsvUrl(rawUrl);
    } catch (err) {
      showToast(err.message, 'warning');
      return;
    }

    const btn = document.getElementById('btn-fetch-sheet');
    if (btn) {
      btn.disabled = true;
      btn.textContent = 'Đang tải...';
    }

    try {
      const res = await fetch(csvUrl, { cache: 'no-cache' });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const text = await res.text();
      if (/^\s*<!doctype html/i.test(text) || /^\s*<html/i.test(text)) {
        throw new Error('Link trả về trang đăng nhập HTML thay vì CSV công khai.');
      }
      state.dataSource.sheetUrl = rawUrl;
      state.dataSource.sheetUrlOpen = false;
      applyCsvDataset(text, {
        type: 'gsheet',
        label: 'Google Sheets CSV công khai',
        isCustom: true
      });
    } catch (err) {
      showToast(
        'Không thể nạp CSV từ link này. Hãy bật Chia sẻ công khai hoặc chọn Tệp → Chia sẻ → Công bố lên web (CSV).',
        'error'
      );
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.textContent = 'Nạp dữ liệu';
      }
    }
  }

  function downloadSampleCsv() {
    try {
      const bomCsv = '\uFEFF' + DEFAULT_CSV_TEXT;
      const blob = new Blob([bomCsv], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'merchants_demo.csv';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast('Đã tải tệp mẫu merchants_demo.csv!', 'success');
    } catch (err) {
      showToast('Không thể tạo tệp tải xuống trên trình duyệt này.', 'warning');
    }
  }

  function resetToDefaultDataset() {
    state.filters = {
      search: '',
      priority: 'ALL',
      category: 'ALL',
      district: 'ALL',
      owner: 'ALL',
      tier: 'ALL'
    };
    state.dataSource.sheetUrlOpen = false;
    const searchEl = document.getElementById('filter-search');
    if (searchEl) searchEl.value = '';
    applyCsvDataset(DEFAULT_CSV_TEXT, {
      type: 'default',
      label: 'merchants_demo.csv (20 điểm bán mẫu)',
      isCustom: false
    }, { silent: true });
    showToast('Đã khôi phục bộ dữ liệu chuẩn 20 điểm bán (merchants_demo.csv).', 'success');
  }

  // =========================================================================
  // 10. UI BADGE & HEADER HELPERS
  // =========================================================================
  function getPriorityBadgeHtml(scoring) {
    const tierInfo = getRiskTierInfo(scoring);
    return `<span class="badge ${tierInfo.badgeClass}">${escapeHtml(tierInfo.badgeLabel)}</span>`;
  }

  function getScoreColorClass(score) {
    if (typeof score !== 'number') return 'score--neutral';
    if (score >= 70) return 'score--high';
    if (score >= 40) return 'score--medium';
    return 'score--low';
  }

  function renderDataSourceBar() {
    const bar = document.getElementById('data-source-bar');
    if (!bar) return;

    const count = state.merchants.length;
    const badgeCls = state.dataSource.isCustom
      ? 'data-source-badge data-source-badge--custom'
      : 'data-source-badge';

    bar.innerHTML = `
      <div class="data-source-info">
        <span class="${badgeCls}">
          ${icon('database', 'icon-sm')}
          <span>Nguồn: ${escapeHtml(state.dataSource.label)}</span>
          <span class="tabular-nums">(${count})</span>
        </span>
        <span class="data-source-hint">Mở sẵn dữ liệu mô phỏng &bull; Hỗ trợ nạp CSV hoặc Google Sheets đồng bộ cả 3 tab</span>
      </div>
      <div class="data-source-actions">
        <label for="csv-file-input" class="btn btn-xs btn-outline" style="cursor:pointer">
          ${icon('upload', 'icon-sm')}
          <span>Tải tệp CSV</span>
        </label>
        <input id="csv-file-input" type="file" accept=".csv,text/csv" class="sr-only" onchange="handleCsvFileUpload(this)" />
        <button type="button" id="btn-toggle-sheet" onclick="toggleSheetUrlDrawer()" class="btn btn-xs btn-outline">
          ${icon('link', 'icon-sm')}
          <span>Link Google Sheets</span>
        </button>
        <button type="button" id="btn-download-sample" onclick="downloadSampleCsv()" class="btn btn-xs btn-ghost">
          ${icon('download', 'icon-sm')}
          <span>CSV mẫu</span>
        </button>
        ${state.dataSource.isCustom ? `
          <button type="button" id="btn-reset-dataset" onclick="resetToDefaultDataset()" class="btn btn-xs btn-danger-outline">
            ${icon('rotate-ccw', 'icon-sm')}
            <span>Khôi phục mẫu gốc</span>
          </button>
        ` : ''}
      </div>
      ${state.dataSource.sheetUrlOpen ? `
        <div id="sheet-loader-drawer" class="sheet-loader-drawer">
          <input
            id="sheet-csv-url"
            type="url"
            value="${escapeHtml(state.dataSource.sheetUrl)}"
            placeholder="Dán link Google Sheets công khai (.../edit#gid=0 hoặc .../pub?output=csv)..."
            class="sheet-url-input"
            onkeydown="if(event.key==='Enter'){event.preventDefault();loadFromGoogleSheetUrl();}"
          />
          <button type="button" id="btn-fetch-sheet" onclick="loadFromGoogleSheetUrl()" class="btn btn-xs btn-primary">
            Nạp dữ liệu
          </button>
          <button type="button" onclick="toggleSheetUrlDrawer()" class="btn btn-xs btn-ghost" aria-label="Đóng">
            ${icon('x', 'icon-sm')}
          </button>
        </div>
      ` : ''}
    `;
  }

  function updateHeaderStatus() {
    const items = getEnrichedMerchants();
    const total = items.length;
    const triggered = items.filter(x => x.scoring.triggerAI === 'YES');
    const skipped = total - triggered.length;
    const skippedPct = total > 0 ? Math.round((skipped / total) * 100) : 0;

    const navCount = document.getElementById('nav-cockpit-count');
    if (navCount) navCount.textContent = `(${total})`;

    const metaEl = document.getElementById('topbar-skip-meta');
    if (metaEl) {
      metaEl.innerHTML = `Dữ liệu chốt: 06:00 &bull; Bỏ qua ${skippedPct}% điểm không cần gọi AI`;
    }

    const passCount = triggered.filter(x => x.audit && x.audit.status === 'PASS').length;
    const failCount = triggered.length - passCount;
    const badge = document.getElementById('header-audit-badge');
    if (!badge) return;

    if (failCount === 0) {
      badge.className = 'status-pill status-pill--pass tabular-nums';
      badge.innerHTML = `<span class="dot dot--emerald"></span><span>Kiểm duyệt: ${passCount}/${triggered.length} Đạt</span>`;
    } else {
      badge.className = 'status-pill status-pill--fail tabular-nums';
      badge.innerHTML = `<span class="dot dot--red"></span><span>Kiểm duyệt: ${failCount} Lỗi (Đã khóa)</span>`;
    }
  }

  function switchTab(tabName) {
    state.activeTab = tabName;
    ['cockpit', 'sandbox', 'audit'].forEach(t => {
      const sec = document.getElementById('tab-' + t);
      const btn = document.getElementById('nav-' + t);
      if (!sec || !btn) return;
      if (t === tabName) {
        sec.classList.remove('hidden');
        btn.classList.add('nav-tab--active');
      } else {
        sec.classList.add('hidden');
        btn.classList.remove('nav-tab--active');
      }
    });

    if (tabName === 'sandbox') updateSandbox();
    if (tabName === 'audit') renderAuditTab();
  }

  // =========================================================================
  // 11. TAB 1: COCKPIT, MULTI-FILTER & ACCENT-INSENSITIVE SEARCH
  // =========================================================================
  function countByField(items, field) {
    const counts = {};
    items.forEach(item => {
      const val = item[field];
      if (!val) return;
      counts[val] = (counts[val] || 0) + 1;
    });
    return counts;
  }

  function syncDynamicFilterSelects() {
    const all = getEnrichedMerchants();
    const cTotal = all.length;
    const cP1 = all.filter(m => m.scoring.priority === 'P1 - Khẩn cấp').length;
    const cP2 = all.filter(m => m.scoring.priority === 'P2 - Cảnh báo sớm').length;
    const cUpsell = all.filter(m => m.scoring.upsell !== 'NO').length;
    const cStable = all.filter(m => m.scoring.priority === 'P3 - Ổn định' && m.scoring.upsell === 'NO').length;
    const cLowAll = cUpsell + cStable;
    const cSys = all.filter(m => m.scoring.priority === 'SYS - Kiểm tra đồng bộ').length;

    const validPriorities = ['ALL', 'P1 - Khẩn cấp', 'P2 - Cảnh báo sớm', 'LOW_ALL', 'UPSELL', 'P3_STABLE', 'SYS - Kiểm tra đồng bộ'];
    if (!validPriorities.includes(state.filters.priority)) {
      state.filters.priority = 'ALL';
    }

    const priSel = document.getElementById('filter-priority');
    if (priSel) {
      priSel.innerHTML = [
        `<option value="ALL">Mức rủi ro: Tất cả (${cTotal})</option>`,
        `<option value="P1 - Khẩn cấp">Rủi ro Cao · P1 ≥ 70 (${cP1})</option>`,
        `<option value="P2 - Cảnh báo sớm">Rủi ro Trung bình · P2 (${cP2})</option>`,
        `<option value="LOW_ALL">Rủi ro Thấp · Tất cả P3 (${cLowAll})</option>`,
        `<option value="UPSELL">↳ Rủi ro Thấp · Cơ hội Upsell (${cUpsell})</option>`,
        `<option value="P3_STABLE">↳ Rủi ro Thấp · Ổn định (${cStable})</option>`,
        `<option value="SYS - Kiểm tra đồng bộ">Lỗi đồng bộ · SYNC_ERROR (${cSys})</option>`
      ].join('');
      priSel.value = state.filters.priority;
    }

    // Dynamic Category select
    const catCounts = countByField(state.merchants, 'category');
    const categories = Object.keys(catCounts).sort((a, b) => a.localeCompare(b, 'vi'));
    if (state.filters.category !== 'ALL' && !categories.includes(state.filters.category)) {
      state.filters.category = 'ALL';
    }
    const catSel = document.getElementById('filter-category');
    if (catSel) {
      catSel.innerHTML = `<option value="ALL">Ngành hàng: Tất cả (${categories.length})</option>` +
        categories.map(cat => `<option value="${escapeHtml(cat)}">${escapeHtml(cat)} (${catCounts[cat]})</option>`).join('');
      catSel.value = state.filters.category;
    }

    // Dynamic District select
    const distCounts = countByField(state.merchants, 'district');
    const districts = Object.keys(distCounts).sort((a, b) => a.localeCompare(b, 'vi', { numeric: true }));
    if (state.filters.district !== 'ALL' && !districts.includes(state.filters.district)) {
      state.filters.district = 'ALL';
    }
    const distSel = document.getElementById('filter-district');
    if (distSel) {
      distSel.innerHTML = `<option value="ALL">Khu vực: Tất cả (${districts.length})</option>` +
        districts.map(d => `<option value="${escapeHtml(d)}">${escapeHtml(d)} (${distCounts[d]})</option>`).join('');
      distSel.value = state.filters.district;
    }

    // Dynamic Sales Owner select
    const ownerCounts = countByField(state.merchants, 'sales_owner');
    const owners = Object.keys(ownerCounts).sort((a, b) => a.localeCompare(b, 'vi'));
    if (state.filters.owner !== 'ALL' && !owners.includes(state.filters.owner)) {
      state.filters.owner = 'ALL';
    }
    const ownerSel = document.getElementById('filter-owner');
    if (ownerSel) {
      ownerSel.innerHTML = `<option value="ALL">Sales: Tất cả (${owners.length})</option>` +
        owners.map(o => `<option value="${escapeHtml(o)}">${escapeHtml(o)} (${ownerCounts[o]})</option>`).join('');
      ownerSel.value = state.filters.owner;
    }

    // Dynamic Product Tier select
    const tierCounts = countByField(state.merchants, 'product_tier');
    const tiers = Object.keys(tierCounts);
    if (state.filters.tier !== 'ALL' && !tiers.includes(state.filters.tier)) {
      state.filters.tier = 'ALL';
    }
    const tierSel = document.getElementById('filter-tier');
    if (tierSel) {
      tierSel.innerHTML = `<option value="ALL">Gói SP: Tất cả (${tiers.length})</option>` +
        tiers.map(t => `<option value="${escapeHtml(t)}">${escapeHtml(t)} (${tierCounts[t]})</option>`).join('');
      tierSel.value = state.filters.tier;
    }
  }

  function renderKpiCards() {
    const all = getEnrichedMerchants();
    const cTotal = all.length;
    const cP1 = all.filter(m => m.scoring.priority === 'P1 - Khẩn cấp').length;
    const cP2 = all.filter(m => m.scoring.priority === 'P2 - Cảnh báo sớm').length;
    const cUpsell = all.filter(m => m.scoring.upsell !== 'NO').length;
    const cStable = all.filter(m => m.scoring.priority === 'P3 - Ổn định' && m.scoring.upsell === 'NO').length;
    const cSys = all.filter(m => m.scoring.priority === 'SYS - Kiểm tra đồng bộ').length;

    const cards = [
      { key: 'ALL', label: 'Tổng điểm bán', count: cTotal, sub: '100% danh mục', dot: 'dot--slate-dark' },
      { key: 'P1 - Khẩn cấp', label: 'Rủi ro Cao · P1', count: cP1, sub: 'Điểm ≥ 70 · Gọi ngay', dot: 'dot--red' },
      { key: 'P2 - Cảnh báo sớm', label: 'Rủi ro TB · P2', count: cP2, sub: 'Điểm 40–69,9', dot: 'dot--amber' },
      { key: 'UPSELL', label: 'Rủi ro Thấp · Upsell', count: cUpsell, sub: 'P3 < 40 · Tăng trưởng', dot: 'dot--emerald' },
      { key: 'P3_STABLE', label: 'Rủi ro Thấp · Ổn định', count: cStable, sub: 'P3 < 40 · Không gọi AI', dot: 'dot--slate-light' },
      { key: 'SYS - Kiểm tra đồng bộ', label: 'Lỗi đồng bộ', count: cSys, sub: 'SYNC_ERROR · Chuyển IT', dot: 'dot--slate' }
    ];

    const grid = document.getElementById('kpi-cards-grid');
    if (!grid) return;

    grid.innerHTML = cards.map(c => {
      const isActive = state.filters.priority === c.key;
      return `
        <button type="button" onclick="setPriorityFilter('${c.key}')" class="kpi-cell ${isActive ? 'kpi-cell--active' : ''}">
          <div class="kpi-label">
            <span class="dot ${c.dot}"></span>
            <span>${c.label}</span>
          </div>
          <div class="kpi-value-row">
            <span class="kpi-count tabular-nums">${c.count}</span>
            <span class="kpi-sub">${c.sub}</span>
          </div>
        </button>
      `;
    }).join('');
  }

  function setPriorityFilter(val) {
    state.filters.priority = val;
    state.mobilePane = 'list';
    const sel = document.getElementById('filter-priority');
    if (sel) sel.value = val;
    renderCockpit();
  }

  function updateFilters() {
    const searchEl = document.getElementById('filter-search');
    const priEl = document.getElementById('filter-priority');
    const catEl = document.getElementById('filter-category');
    const distEl = document.getElementById('filter-district');
    const ownerEl = document.getElementById('filter-owner');
    const tierEl = document.getElementById('filter-tier');

    state.filters.search = (searchEl ? searchEl.value : '').trim();
    state.filters.priority = priEl ? priEl.value : 'ALL';
    state.filters.category = catEl ? catEl.value : 'ALL';
    state.filters.district = distEl ? distEl.value : 'ALL';
    state.filters.owner = ownerEl ? ownerEl.value : 'ALL';
    state.filters.tier = tierEl ? tierEl.value : 'ALL';
    state.mobilePane = 'list';
    renderCockpit();
  }

  function clearSearchInput() {
    state.filters.search = '';
    state.mobilePane = 'list';
    if (typeof document !== 'undefined') {
      const searchEl = document.getElementById('filter-search');
      if (searchEl) {
        searchEl.value = '';
        searchEl.focus();
      }
      renderCockpit();
    }
  }

  function clearSingleFilter(filterKey) {
    if (filterKey === 'search') {
      clearSearchInput();
      return;
    }
    if (Object.prototype.hasOwnProperty.call(state.filters, filterKey)) {
      state.filters[filterKey] = 'ALL';
      state.mobilePane = 'list';
      if (typeof document !== 'undefined') {
        const elMap = {
          priority: 'filter-priority',
          category: 'filter-category',
          district: 'filter-district',
          owner: 'filter-owner',
          tier: 'filter-tier'
        };
        const el = document.getElementById(elMap[filterKey]);
        if (el) el.value = 'ALL';
        renderCockpit();
      }
    }
  }

  function resetFilters() {
    state.filters = {
      search: '',
      priority: 'ALL',
      category: 'ALL',
      district: 'ALL',
      owner: 'ALL',
      tier: 'ALL'
    };
    state.mobilePane = 'list';
    if (typeof document !== 'undefined') {
      const s = document.getElementById('filter-search');
      const p = document.getElementById('filter-priority');
      const c = document.getElementById('filter-category');
      const d = document.getElementById('filter-district');
      const o = document.getElementById('filter-owner');
      const t = document.getElementById('filter-tier');
      if (s) s.value = '';
      if (p) p.value = 'ALL';
      if (c) c.value = 'ALL';
      if (d) d.value = 'ALL';
      if (o) o.value = 'ALL';
      if (t) t.value = 'ALL';
      renderCockpit();
    }
  }

  function buildMerchantRawHaystack(m) {
    const reasonText = Array.isArray(m.reasonCodes)
      ? m.reasonCodes.map(rc => `${rc.code} ${rc.label}`).join(' ')
      : '';
    const riskText = m.riskTier
      ? `${m.riskTier.riskLabel} ${m.riskTier.badgeLabel} ${m.riskTier.fullLabel}`
      : '';
    return `${m.id} ${m.name} ${m.category} ${m.district} ${m.sales_owner} ${m.product_tier} ${m.sync} ${m.scoring.priority} ${riskText} ${reasonText}`;
  }

  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function matchesMerchantSearch(m, rawSearch) {
    const trimmed = String(rawSearch || '').trim();
    if (!trimmed) return true;

    const rawHay = buildMerchantRawHaystack(m).toLowerCase();
    const normHay = normalizeVietnameseText(rawHay);
    const normQuery = normalizeVietnameseText(trimmed);
    if (!normQuery) return true;

    const rawTokens = trimmed.toLowerCase().split(/\s+/).filter(Boolean);
    const normTokens = normQuery.split(' ').filter(Boolean);

    // When user types accented Vietnamese syllables (or đ/Đ), preserve diacritic specificity
    for (let i = 0; i < rawTokens.length; i++) {
      const rTok = rawTokens[i];
      const nTok = normalizeVietnameseText(rTok);
      if (rTok !== nTok && !rawHay.includes(rTok)) {
        return false;
      }
    }

    if (normHay.includes(normQuery)) {
      return true;
    }

    const idAndTierNorm = normalizeVietnameseText(`${m.id} ${m.product_tier}`);
    return normTokens.every((tok, idx) => {
      const isLast = idx === normTokens.length - 1;
      const isNumeric = /^\d+$/.test(tok);
      const pattern = (isLast && !isNumeric)
        ? new RegExp(`(^|[^a-z0-9])${escapeRegExp(tok)}`)
        : new RegExp(`(^|[^a-z0-9])${escapeRegExp(tok)}($|[^a-z0-9])`);
      return pattern.test(normHay) || (tok.length >= 3 && idAndTierNorm.includes(tok));
    });
  }

  function getFilteredMerchants() {
    return getEnrichedMerchants().filter(m => {
      if (state.filters.search && !matchesMerchantSearch(m, state.filters.search)) {
        return false;
      }

      if (state.filters.priority !== 'ALL') {
        const pf = state.filters.priority;
        if (pf === 'UPSELL') {
          if (m.scoring.upsell === 'NO') return false;
        } else if (pf === 'P3_STABLE') {
          if (!(m.scoring.priority === 'P3 - Ổn định' && m.scoring.upsell === 'NO')) return false;
        } else if (pf === 'LOW_ALL' || pf === 'LOW') {
          if (m.riskTier.tierKey !== 'LOW') return false;
        } else if (pf === 'HIGH') {
          if (m.riskTier.tierKey !== 'HIGH') return false;
        } else if (pf === 'MEDIUM') {
          if (m.riskTier.tierKey !== 'MEDIUM') return false;
        } else if (pf === 'SYNC_ERROR') {
          if (m.riskTier.tierKey !== 'SYNC_ERROR') return false;
        } else {
          if (m.scoring.priority !== pf) return false;
        }
      }

      if (state.filters.category !== 'ALL' && m.category !== state.filters.category) return false;
      if (state.filters.district !== 'ALL' && m.district !== state.filters.district) return false;
      if (state.filters.owner !== 'ALL' && m.sales_owner !== state.filters.owner) return false;
      if (state.filters.tier !== 'ALL' && m.product_tier !== state.filters.tier) return false;

      return true;
    });
  }

  function renderFilterStatus(filteredCount, totalCount) {
    const clearBtn = document.getElementById('btn-clear-search');
    if (clearBtn) {
      clearBtn.classList.toggle('hidden', !state.filters.search);
    }

    const resultCountEl = document.getElementById('filter-result-count');
    if (resultCountEl) {
      resultCountEl.textContent = `Đang hiển thị ${filteredCount} / ${totalCount} điểm bán`;
    }

    const chipsEl = document.getElementById('active-filter-chips');
    if (!chipsEl) return;

    const priorityLabels = {
      'P1 - Khẩn cấp': 'Rủi ro Cao (P1)',
      'P2 - Cảnh báo sớm': 'Rủi ro TB (P2)',
      'LOW_ALL': 'Rủi ro Thấp (Tất cả P3)',
      'UPSELL': 'Rủi ro Thấp · Upsell',
      'P3_STABLE': 'Rủi ro Thấp · Ổn định',
      'SYS - Kiểm tra đồng bộ': 'Lỗi đồng bộ'
    };

    const activeChips = [];
    if (state.filters.search) {
      activeChips.push({ key: 'search', text: `Tìm: "${state.filters.search}"` });
    }
    if (state.filters.priority !== 'ALL') {
      activeChips.push({ key: 'priority', text: priorityLabels[state.filters.priority] || state.filters.priority });
    }
    if (state.filters.category !== 'ALL') {
      activeChips.push({ key: 'category', text: `Ngành: ${state.filters.category}` });
    }
    if (state.filters.district !== 'ALL') {
      activeChips.push({ key: 'district', text: `Khu vực: ${state.filters.district}` });
    }
    if (state.filters.owner !== 'ALL') {
      activeChips.push({ key: 'owner', text: `Sales: ${state.filters.owner}` });
    }
    if (state.filters.tier !== 'ALL') {
      activeChips.push({ key: 'tier', text: `Gói: ${state.filters.tier}` });
    }

    chipsEl.innerHTML = activeChips.map(ch => `
      <button type="button" onclick="clearSingleFilter('${ch.key}')" class="active-filter-pill" title="Bỏ điều kiện lọc này">
        <span>${escapeHtml(ch.text)}</span>
        <span aria-hidden="true">&#10005;</span>
      </button>
    `).join('');
  }

  function syncMobilePaneVisibility(filteredCount) {
    if (typeof document === 'undefined') return;
    const queueCard = document.getElementById('queue-panel-card');
    const detailCard = document.getElementById('merchant-detail');
    const btnList = document.getElementById('btn-mobile-pane-list');
    const btnDetail = document.getElementById('btn-mobile-pane-detail');

    const isDetail = state.mobilePane === 'detail';
    if (queueCard) queueCard.classList.toggle('mobile-pane-hidden', isDetail);
    if (detailCard) detailCard.classList.toggle('mobile-pane-hidden', !isDetail);

    if (btnList) {
      btnList.classList.toggle('mobile-pane-btn--active', !isDetail);
      const countLabel = typeof filteredCount === 'number' ? ` (${filteredCount})` : '';
      btnList.innerHTML = `<span>Danh sách hàng đợi${countLabel}</span>`;
    }
    if (btnDetail) {
      btnDetail.classList.toggle('mobile-pane-btn--active', isDetail);
      const idLabel = state.selectedMerchantId ? ` (${escapeHtml(state.selectedMerchantId)})` : '';
      btnDetail.innerHTML = `<span>Hồ sơ chi tiết${idLabel}</span>`;
    }
  }

  function setMobilePane(pane, shouldScroll) {
    state.mobilePane = pane === 'detail' ? 'detail' : 'list';
    syncMobilePaneVisibility();
    if (shouldScroll && typeof window !== 'undefined' && typeof document !== 'undefined' && window.innerWidth <= 1024) {
      const switcher = document.getElementById('mobile-pane-switcher');
      if (switcher && typeof switcher.scrollIntoView === 'function') {
        switcher.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  }

  function selectMerchant(id) {
    state.selectedMerchantId = id;
    state.detailSubTab = 'sales';
    state.merchantQaKey = 'gmv';
    state.mobilePane = 'detail';
    if (typeof document !== 'undefined') {
      renderCockpit();
      if (typeof window !== 'undefined' && window.innerWidth <= 1024) {
        const switcher = document.getElementById('mobile-pane-switcher');
        if (switcher && typeof switcher.scrollIntoView === 'function') {
          switcher.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }
  }

  function switchDetailSubTab(subTab) {
    state.detailSubTab = subTab;
    renderMerchantDetail();
  }

  function selectMerchantQa(qaKey) {
    state.merchantQaKey = qaKey;
    renderMerchantDetail();
  }

  function saveSalesFeedback(merchantId, overridePayload) {
    let channel = 'Đã gọi điện';
    let status = 'Đã cử kỹ thuật kiểm tra thiết bị';
    let note = '';

    if (overridePayload && typeof overridePayload === 'object') {
      channel = overridePayload.channel || channel;
      status = overridePayload.status || status;
      note = overridePayload.note || '';
    } else if (typeof document !== 'undefined') {
      const channelEl = document.getElementById('fb-channel-' + merchantId);
      const outcomeEl = document.getElementById('fb-outcome-' + merchantId);
      const noteEl = document.getElementById('fb-note-' + merchantId);
      if (channelEl) channel = channelEl.value;
      if (outcomeEl) status = outcomeEl.value;
      if (noteEl) note = noteEl.value.trim();
    }

    const now = new Date();
    const timeStr = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    state.feedbacks[merchantId] = { channel, status, note, timestamp: timeStr };
    persistFeedbacksToStorage();
    if (typeof document !== 'undefined') {
      showToast(`Đã lưu kết quả chăm sóc ${merchantId} (${channel} · ${status})!`, 'success');
      renderCockpit();
    }
  }

  function clearSalesFeedback(merchantId) {
    delete state.feedbacks[merchantId];
    persistFeedbacksToStorage();
    if (typeof document !== 'undefined') {
      showToast(`Đã xóa trạng thái xử lý của ${merchantId}.`, 'success');
      renderCockpit();
    }
  }

  function renderCockpit() {
    syncDynamicFilterSelects();
    renderKpiCards();

    const totalCount = state.merchants.length;
    const filtered = getFilteredMerchants();
    renderFilterStatus(filtered.length, totalCount);

    const handledInDataset = state.merchants.filter(m => Boolean(state.feedbacks[m.id])).length;
    const countBadge = document.getElementById('list-count-badge');
    if (countBadge) {
      countBadge.textContent = handledInDataset > 0
        ? `${filtered.length} / ${totalCount} điểm bán · Đã xử lý ${handledInDataset}`
        : `${filtered.length} / ${totalCount} điểm bán`;
    }

    if (filtered.length > 0 && !filtered.some(m => m.id === state.selectedMerchantId)) {
      state.selectedMerchantId = filtered[0].id;
    }

    const listEl = document.getElementById('merchant-list');
    if (listEl) {
      if (filtered.length === 0) {
        listEl.innerHTML = `
          <div class="empty-state">
            <div>Không tìm thấy điểm bán nào khớp điều kiện lọc hiện tại.</div>
            <button type="button" onclick="resetFilters()" class="btn btn-xs btn-outline" style="margin-top:10px">
              Đặt lại bộ lọc
            </button>
          </div>
        `;
      } else {
        listEl.innerHTML = filtered.map(m => {
          const isSelected = m.id === state.selectedMerchantId;
          const fb = state.feedbacks[m.id];
          const scoreDisplay = formatScore(m.scoring.score);
          const scoreCls = getScoreColorClass(m.scoring.score);
          const pctStr = formatPct(m.scoring.gmvChangePct);
          const pctCls = m.scoring.gmvChangePct === null
            ? 'text-muted'
            : (m.scoring.gmvChangePct < 0 ? 'text-red' : 'text-emerald');

          const auditMini = m.audit
            ? (m.audit.status === 'PASS' ? '' : '<span class="badge badge--blocked">Chặn xuất bản</span>')
            : '<span class="text-faint" style="font-size:10px;font-weight:500">Không gọi AI</span>';

          return `
            <div onclick="selectMerchant('${escapeHtml(m.id)}')" class="merchant-row ${isSelected ? 'merchant-row--selected' : ''}">
              <div class="merchant-row-main">
                <div class="merchant-row-left">
                  <div class="merchant-meta-top">
                    <span class="merchant-id mono">${escapeHtml(m.id)}</span>
                    ${getPriorityBadgeHtml(m.scoring)}
                    ${auditMini}
                  </div>
                  <h4 class="merchant-name">${escapeHtml(m.name)}</h4>
                  <div class="merchant-sub">
                    ${escapeHtml(m.category)} &middot; ${escapeHtml(m.district)} &middot; ${escapeHtml(m.product_tier)} &middot; <span style="color:#334155">${escapeHtml(m.sales_owner)}</span>
                  </div>
                  ${renderReasonChipsHtml(m.reasonCodes, { compact: true, maxItems: 3 })}
                </div>
                <div class="merchant-row-right tabular-nums">
                  <div class="score-pill ${scoreCls}" title="Churn Score: ${scoreDisplay}">${scoreDisplay}</div>
                  <div style="font-size:11px;font-weight:600;margin-top:4px" class="${pctCls}">${pctStr}</div>
                </div>
              </div>
              ${fb ? `
                <div class="merchant-feedback-strip">
                  ${icon('check', 'icon-sm')}
                  <span>Đã xử lý (${escapeHtml(fb.channel || 'Sales')}) &bull; ${escapeHtml(fb.timestamp)} — ${escapeHtml(fb.status)}${fb.note ? ' · ' + escapeHtml(fb.note) : ''}</span>
                </div>
              ` : ''}
            </div>
          `;
        }).join('');
      }
    }

    renderMerchantDetail();
    syncMobilePaneVisibility(filtered.length);
    updateHeaderStatus();
  }

  function getMerchantQaAnswer(m, qaKey) {
    const avgTicket = (m.tx && m.tx > 0) ? Math.round(m.gmv / m.tx) : 0;
    const pctText = formatPct(m.scoring.gmvChangePct);
    if (qaKey === 'gmv') {
      return `Tuần này <strong>${escapeHtml(m.name)}</strong> ghi nhận doanh số <strong>${formatVND(m.gmv)}</strong> với <strong>${m.tx} giao dịch</strong> thành công (giá trị đơn trung bình khoảng <strong>${formatVND(avgTicket)}</strong>).`;
    }
    if (qaKey === 'compare') {
      return `So với mức trung bình 4 tuần trước (<strong>${formatVND(m.gmv4w)}</strong> / ${m.tx4w} đơn), doanh số tuần này biến động <strong>${pctText}</strong>. Thời gian kể từ giao dịch gần nhất: <strong>${m.days} ngày</strong>.`;
    }
    if (qaKey === 'health') {
      return `Trong 7 ngày qua hệ thống ghi nhận <strong>${m.fail} giao dịch lỗi</strong> và <strong>${m.tickets} yêu cầu hỗ trợ</strong> trong 14 ngày gần nhất trên gói <strong>${escapeHtml(m.product_tier)}</strong>.`;
    }
    return m.ai
      ? `<strong>Gợi ý hành động từ SHOP SmartPay:</strong> ${escapeHtml(m.ai.insights[2] || m.ai.action)}`
      : 'Cửa hàng đang vận hành ổn định, duy trì thanh toán tập trung qua SmartPay để tự động tổng hợp báo cáo cuối ngày.';
  }

  function renderChurnScaleHtml(sc, riskTier) {
    const hasNumericScore = typeof sc.score === 'number';
    const markerPct = hasNumericScore ? Math.min(100, Math.max(0, sc.score)) : null;

    return `
      <div class="churn-scale-wrap">
        <div class="flex-between" style="font-size:11px;margin-bottom:5px">
          <span class="text-muted">Phân tầng thang điểm Churn Score (0–100)</span>
          <strong style="color:#0F172A">${escapeHtml(riskTier.fullLabel)}</strong>
        </div>
        <div class="churn-scale-track">
          <span class="churn-scale-seg churn-scale-seg--low" title="Rủi ro Thấp: 0 – 39,9"></span>
          <span class="churn-scale-seg churn-scale-seg--med" title="Rủi ro Trung bình: 40 – 69,9"></span>
          <span class="churn-scale-seg churn-scale-seg--high" title="Rủi ro Cao: 70 – 100"></span>
          ${markerPct !== null ? `<span class="churn-scale-marker" style="left:${markerPct}%" title="Churn Score: ${formatScore(sc.score)}/100"></span>` : ''}
        </div>
        <div class="churn-scale-legend tabular-nums">
          <span>0 · Thấp (P3 &lt; 40)</span>
          <span>40 · Trung bình (P2: 40–69,9)</span>
          <span>70 · Cao (P1 ≥ 70) · 100</span>
        </div>
      </div>
    `;
  }

  function renderRecommendationSectionHtml(m) {
    const rec = m.recommendation;
    return `
      <section class="subsystem-section" aria-label="Merchant Recommendation và Expected Uplift">
        <div class="subsystem-header">
          <div class="subsystem-title">
            ${icon('package', 'icon-sm')}
            <span>Merchant Recommendation &amp; Expected Uplift</span>
          </div>
          <span class="badge ${rec.badgeClass}">${escapeHtml(rec.categoryTag)}</span>
        </div>

        <div class="subsystem-body">
          <div class="rec-grid">
            <div class="rec-offer-box">
              <div>
                <div class="section-eyebrow">Gói giải pháp / Ưu đãi đề xuất theo phân khúc</div>
                <div class="rec-package-name" style="margin-top:4px">${escapeHtml(rec.packageName)}</div>
                <p class="rec-offer-desc" style="margin-top:6px">${escapeHtml(rec.offerDetails)}</p>
              </div>
              <div style="font-size:11px;color:#64748B">
                Gói hiện tại: <strong style="color:#334155">${escapeHtml(m.product_tier)}</strong>
                &bull; Nền TB 4 tuần (<code class="mono">gmv_avg_4w</code>): <strong style="color:#334155" class="tabular-nums">${formatVND(m.gmv4w)}/tuần</strong>
              </div>
            </div>

            <div class="uplift-box ${rec.boxStyle} tabular-nums">
              <div class="uplift-eyebrow">${escapeHtml(rec.upliftEyebrow)}</div>
              <div class="uplift-value">${escapeHtml(rec.displayUplift)}</div>
              <div class="uplift-sub">${escapeHtml(rec.upliftSubtext)}</div>
            </div>
          </div>
        </div>

        <div class="rec-formula-bar tabular-nums">
          ${escapeHtml(rec.formulaNote)}
        </div>
      </section>
    `;
  }

  function renderSalesFeedbackSectionHtml(m) {
    const fb = state.feedbacks[m.id];
    const isSyncError = m.scoring.priority === 'SYS - Kiểm tra đồng bộ';
    const isUpsell = m.scoring.upsell !== 'NO';

    const channels = isSyncError
      ? ['Phiếu kỹ thuật IT', 'Kiểm tra nội bộ']
      : ['Đã gọi điện', 'Đã nhắn Zalo', 'Ghé thăm trực tiếp'];

    const outcomes = isSyncError
      ? [
          'Đã chuyển phiếu IT kiểm tra đồng bộ',
          'Đã khôi phục kết nối thiết bị — Chờ chốt số liệu'
        ]
      : isUpsell
      ? [
          'Chủ quán quan tâm nâng cấp SmartPOS / SmartSME',
          'Đã gửi bảng phí & hẹn tư vấn lại',
          'Chưa có nhu cầu mở rộng ở thời điểm này'
        ]
      : [
          'Đã cử kỹ thuật kiểm tra thiết bị',
          'Quán nghỉ tạm thời (Báo động giả)',
          'Đang dùng đối thủ — Đã tư vấn gói giữ chân',
          'Đã hướng dẫn lại thu ngân & khôi phục giao dịch'
        ];

    return `
      <div class="subtle-box">
        <div class="flex-between">
          <span style="font-size:12px;font-weight:700;color:#1E293B">Ghi nhận kết quả chăm sóc của Sales (Lưu bền localStorage)</span>
          <span class="text-faint" style="font-size:11px">Đồng bộ tức thì lên hàng đợi</span>
        </div>

        ${fb ? `
          <div class="saved-feedback-banner">
            <div class="flex-wrap-gap">
              ${icon('check-circle-2', 'icon-sm')}
              <span><strong>${escapeHtml(fb.channel || 'Sales')}</strong> &bull; ${escapeHtml(fb.timestamp)} — ${escapeHtml(fb.status)}${fb.note ? ` ("${escapeHtml(fb.note)}")` : ''}</span>
            </div>
            <button type="button" onclick="clearSalesFeedback('${escapeHtml(m.id)}')" class="btn btn-xs btn-outline" title="Xóa trạng thái đã lưu">
              ${icon('trash-2', 'icon-sm')}
              <span>Xóa</span>
            </button>
          </div>
        ` : ''}

        <div class="feedback-row">
          <select id="fb-channel-${escapeHtml(m.id)}" aria-label="Kênh liên hệ" class="select-control">
            ${channels.map(ch => `<option value="${escapeHtml(ch)}" ${fb && fb.channel === ch ? 'selected' : ''}>${escapeHtml(ch)}</option>`).join('')}
          </select>
          <select id="fb-outcome-${escapeHtml(m.id)}" aria-label="Kết quả xử lý" class="select-control">
            ${outcomes.map(out => `<option value="${escapeHtml(out)}" ${fb && fb.status === out ? 'selected' : ''}>${escapeHtml(out)}</option>`).join('')}
          </select>
          <input id="fb-note-${escapeHtml(m.id)}" type="text" value="${escapeHtml((fb && fb.note) || '')}" placeholder="Ghi chú thực tế..." class="input-control" />
          <button type="button" onclick="saveSalesFeedback('${escapeHtml(m.id)}')" class="btn btn-dark">Lưu kết quả</button>
        </div>
      </div>
    `;
  }

  function renderSalesAssistantSectionHtml(m) {
    const sc = m.scoring;
    const sa = m.salesAssistant;
    const isSyncError = sc.priority === 'SYS - Kiểm tra đồng bộ';
    const linkedChipsHtml = sa.linkedCodes.map(code =>
      `<span class="badge badge--p3 mono" style="font-size:10px">${escapeHtml(code)}</span>`
    ).join('');

    let scriptsAreaHtml = '';

    if (isSyncError) {
      scriptsAreaHtml = `
        <div class="sync-guard-banner">
          <strong>Khóa an toàn vận hành (SYNC_ERROR):</strong> Tuyệt đối <strong>KHÔNG gọi chào bán</strong> hoặc hỏi doanh số tuần này với chủ quán để tránh báo động nhầm. Vui lòng chuyển phiếu kiểm tra kỹ thuật trước.
        </div>
        <div class="script-card">
          <div class="script-card-header">
            <div class="flex-wrap-gap" style="font-size:12px;font-weight:600;color:#1E293B">
              ${icon('shield-alert', 'icon-sm')}
              <span>Mẫu phiếu yêu cầu IT đối soát đồng bộ</span>
            </div>
            <button type="button" onclick="copySalesText('${escapeHtml(m.id)}', 'it_ticket')" class="btn btn-xs btn-dark">
              ${icon('copy', 'icon-sm')}
              <span>Sao chép phiếu IT</span>
            </button>
          </div>
          <div class="script-card-body script-card-body--preline">${escapeHtml(sa.itTicketTemplate)}</div>
        </div>
      `;
    } else if (sc.triggerAI !== 'YES' || !m.ai) {
      const isFullPackage = m.product_tier === 'SmartPOS + SmartSME' && sc.gmvChangePct >= 0.2 && m.gmv >= 30000000;
      scriptsAreaHtml = `
        <div class="subtle-box flex-between">
          <span style="font-size:12px;color:#334155">
            ${isFullPackage
              ? '<strong>Chế độ Anti-Duplicate:</strong> Đã khóa kịch bản gọi chào bán chéo vì điểm bán đang dùng trọn bộ cao nhất (SmartPOS + SmartSME).'
              : '<strong>Tối ưu chi phí AI (Trigger_AI = NO):</strong> Điểm bán ổn định — không tốn lượt gọi LLM và không cần Sales gọi điện thủ công.'}
          </span>
          <span class="badge badge--sync mono">Trigger_AI = NO</span>
        </div>
        <div class="script-card">
          <div class="script-card-header">
            <div class="flex-wrap-gap" style="font-size:12px;font-weight:600;color:#1E293B">
              ${icon('message-square', 'icon-sm')}
              <span>Mẫu tin nhắn Zalo gửi tổng kết tuần (Tùy chọn chăm sóc nhẹ)</span>
            </div>
            <button type="button" onclick="copySalesText('${escapeHtml(m.id)}', 'zalo')" class="btn btn-xs btn-outline">
              ${icon('copy', 'icon-sm')}
              <span>Sao chép tin Zalo</span>
            </button>
          </div>
          <div class="script-card-body script-card-body--preline">${escapeHtml(sa.zaloMessage)}</div>
        </div>
      `;
    } else {
      const ai = m.ai;
      const audit = m.audit;
      const isAuditBlocked = audit.status !== 'PASS';
      const sensors = [
        { code: 'KT1', label: 'Đối tượng', ok: audit.kt1 },
        { code: 'KT2', label: 'Khớp VND', ok: audit.kt2 },
        { code: 'KT3', label: 'Khớp ngày', ok: audit.kt3 },
        { code: 'KT4', label: 'Logic SP', ok: audit.kt4 },
        { code: 'KT5', label: 'Chính sách', ok: audit.kt5 },
        { code: 'KT6', label: '3 Insights', ok: audit.kt6 }
      ];

      scriptsAreaHtml = `
        <div class="scripts-grid">
          <!-- Phone Call Script -->
          <div class="script-card ${isAuditBlocked ? 'script-card--blocked' : ''}">
            <div class="script-card-header">
              <div class="flex-wrap-gap" style="font-size:12px;font-weight:600;color:#1E293B">
                ${icon('phone', 'icon-sm')}
                <span>Kịch bản gọi điện</span>
                <span class="text-faint tabular-nums" style="font-size:11px;font-weight:400">(${sa.callScript.length} ký tự)</span>
              </div>
              ${isAuditBlocked ? `
                <button type="button" disabled title="Đã khóa xuất bản do không đạt 6/6 tiêu chí Audit_Gate" class="btn btn-xs btn-locked">
                  ${icon('lock', 'icon-sm')}
                  <span>Đã khóa</span>
                </button>
              ` : `
                <button type="button" onclick="copySalesText('${escapeHtml(m.id)}', 'call')" class="btn btn-xs btn-primary">
                  ${icon('copy', 'icon-sm')}
                  <span>Sao chép kịch bản gọi</span>
                </button>
              `}
            </div>
            <div class="script-card-body">${escapeHtml(sa.callScript)}</div>
          </div>

          <!-- Zalo Message Template -->
          <div class="script-card ${isAuditBlocked ? 'script-card--blocked' : ''}">
            <div class="script-card-header">
              <div class="flex-wrap-gap" style="font-size:12px;font-weight:600;color:#1E293B">
                ${icon('message-square', 'icon-sm')}
                <span>Mẫu tin nhắn Zalo</span>
              </div>
              ${isAuditBlocked ? `
                <button type="button" disabled title="Đã khóa xuất bản do không đạt 6/6 tiêu chí Audit_Gate" class="btn btn-xs btn-locked">
                  ${icon('lock', 'icon-sm')}
                  <span>Đã khóa</span>
                </button>
              ` : `
                <button type="button" onclick="copySalesText('${escapeHtml(m.id)}', 'zalo')" class="btn btn-xs btn-outline">
                  ${icon('copy', 'icon-sm')}
                  <span>Sao chép tin Zalo</span>
                </button>
              `}
            </div>
            <div class="script-card-body script-card-body--preline">${escapeHtml(sa.zaloMessage)}</div>
          </div>
        </div>

        <div class="audit-strip ${audit.status === 'PASS' ? '' : 'audit-strip--fail'}">
          <div class="flex-between">
            <div class="flex-wrap-gap" style="font-size:12px;font-weight:600;color:${audit.status === 'PASS' ? '#1E293B' : '#991B1B'}">
              <span class="dot ${audit.status === 'PASS' ? 'dot--emerald' : 'dot--red'}"></span>
              <span>Đối soát tự động (Audit_Gate): ${audit.passedCount}/6 tiêu chí</span>
            </div>
            <span style="font-size:11px;${audit.status === 'PASS' ? 'color:#64748B' : 'color:#B91C1C;font-weight:600'}">${escapeHtml(audit.note)}</span>
          </div>
          <div class="flex-wrap-gap tabular-nums" style="margin-top:6px;font-size:11px;color:#475569;column-gap:20px">
            <span>
              Doanh số trích dẫn:
              <strong style="${audit.kt2 ? 'color:#0F172A' : 'color:#B91C1C;text-decoration:underline'}">${formatVND(ai.citedGmv)}</strong>
              <span class="text-faint">(Gốc: ${formatVND(m.gmv)})</span>
            </span>
            <span>
              Ngày ngừng GD trích dẫn:
              <strong style="${audit.kt3 ? 'color:#0F172A' : 'color:#B91C1C;text-decoration:underline'}">${ai.citedDays} ngày</strong>
              <span class="text-faint">(Gốc: ${m.days} ngày)</span>
            </span>
          </div>
          <div class="sensor-chips">
            ${sensors.map(s => `
              <span class="sensor-chip ${s.ok ? '' : 'sensor-chip--fail'}">
                ${s.code} ${s.label}: ${s.ok ? 'Đạt' : 'Lỗi'}
              </span>
            `).join('')}
          </div>
        </div>
      `;
    }

    return `
      <section class="subsystem-section" aria-label="Sales AI Assistant">
        <div class="subsystem-header">
          <div class="subsystem-title">
            ${icon('phone', 'icon-sm')}
            <span>Sales AI Assistant — Hồ sơ &amp; Next Best Action</span>
          </div>
          <span class="sla-badge ${sa.slaClass}">
            ${icon('clock', 'icon-sm')}
            <span>${escapeHtml(sa.slaText)}</span>
          </span>
        </div>

        <div class="subsystem-body stack-md">
          <div class="profile-summary-box">
            <strong style="color:#0F172A">Hồ sơ tóm tắt:</strong> ${escapeHtml(sa.profileSummary)}
          </div>

          <div class="diag-grid">
            <div class="subtle-box stack-sm">
              <div class="section-eyebrow">Chẩn đoán nguyên nhân (Liên kết Reason Codes)</div>
              <p style="font-size:12px;color:#1E293B;line-height:1.55">${escapeHtml(sa.diagnosis)}</p>
              <div class="flex-wrap-gap">${linkedChipsHtml}</div>
            </div>
            <div class="subtle-box stack-sm">
              <div class="section-eyebrow">Next Best Action (Hành động ưu tiên)</div>
              <p style="font-size:12px;font-weight:700;color:#0F172A;line-height:1.55">${escapeHtml(sa.nextBestAction)}</p>
              <div style="font-size:11px;color:#475569">
                Kênh thực thi: <strong style="color:#1E293B">${escapeHtml(sa.channel)}</strong>
              </div>
            </div>
          </div>

          ${scriptsAreaHtml}
        </div>
      </section>
    `;
  }

  function renderMerchantDetail() {
    const container = document.getElementById('merchant-detail');
    if (!container) return;

    const all = getEnrichedMerchants();
    const m = all.find(x => x.id === state.selectedMerchantId) || all[0];
    if (!m) {
      container.innerHTML = `<div class="empty-state">Chưa có dữ liệu điểm bán.</div>`;
      return;
    }

    const sc = m.scoring;
    const scoreCls = getScoreColorClass(sc.score);

    const barHtml = (label, val, max, barMod) => {
      const safeVal = typeof val === 'number' ? val : 0;
      const pct = Math.min(100, Math.round((safeVal / max) * 100));
      return `
        <div>
          <div class="bar-row-top tabular-nums">
            <span class="text-muted">${label}</span>
            <span style="font-weight:600;color:#1E293B">${typeof val === 'number' ? formatScore(val) : '—'} / ${max}</span>
          </div>
          <div class="bar-track">
            <div class="bar-fill ${barMod}" style="width:${pct}%"></div>
          </div>
        </div>
      `;
    };

    const salesWorkspaceHtml = `
      <div class="stack-md">
        ${renderSalesAssistantSectionHtml(m)}
        ${renderRecommendationSectionHtml(m)}
        ${renderSalesFeedbackSectionHtml(m)}
      </div>
    `;

    let bodySection = salesWorkspaceHtml;

    if (sc.triggerAI === 'YES' && m.ai && m.audit) {
      const ai = m.ai;
      const isAuditBlocked = m.audit.status !== 'PASS';
      const qaButtons = [
        { key: 'gmv', label: 'Doanh số tuần này?' },
        { key: 'compare', label: 'So với TB 4 tuần?' },
        { key: 'health', label: 'Tình trạng thiết bị?' },
        { key: 'advice', label: 'Gợi ý cho quán?' }
      ];

      const merchantTabHtml = `
        <div class="subtle-box stack-md">
          <div class="flex-between" style="padding-bottom:10px;border-bottom:1px solid #E2E8F0">
            <div>
              <div class="section-eyebrow" style="color:#F15A24">Xem trước trên SHOP SmartPay</div>
              <div style="font-size:14px;font-weight:700;margin-top:2px">${escapeHtml(m.name)}</div>
            </div>
            ${isAuditBlocked ? `
              <button type="button" disabled class="btn btn-xs btn-locked">
                ${icon('lock', 'icon-sm')}
                <span>Đã khóa (Lỗi kiểm duyệt)</span>
              </button>
            ` : `
              <button type="button" onclick="copyMerchantInsights('${escapeHtml(m.id)}')" class="btn btn-xs btn-outline">
                ${icon('copy', 'icon-sm')}
                <span>Sao chép bản tin</span>
              </button>
            `}
          </div>

          <div class="card" style="padding:13px;border-color:${isAuditBlocked ? '#FCA5A5' : '#E2E8F0'}">
            <div class="section-eyebrow" style="color:${isAuditBlocked ? '#B91C1C' : '#64748B'}">
              ${isAuditBlocked ? 'Bản tin đang bị chặn (Không đạt kiểm duyệt)' : 'Tóm tắt kinh doanh tuần này'}
            </div>
            <ul style="margin-top:8px" class="stack-sm">
              ${ai.insights.map(line => `<li style="display:flex;align-items:flex-start;gap:8px;font-size:13px;color:#1E293B"><span class="text-orange" style="font-weight:700">&bull;</span><span>${escapeHtml(line)}</span></li>`).join('')}
            </ul>
          </div>

          <div class="stack-sm">
            <div class="section-eyebrow">Hỏi nhanh số liệu (Trích xuất trực tiếp từ bảng dữ liệu)</div>
            <div class="flex-wrap-gap">
              ${qaButtons.map(b => `
                <button type="button" onclick="selectMerchantQa('${b.key}')" class="btn btn-xs ${state.merchantQaKey === b.key ? 'btn-dark' : 'btn-outline'}">
                  ${b.label}
                </button>
              `).join('')}
            </div>
            <div class="card" style="padding:13px;font-size:13px;color:#1E293B;line-height:1.6">
              <p>${getMerchantQaAnswer(m, state.merchantQaKey)}</p>
            </div>
          </div>
        </div>
      `;

      bodySection = `
        <div>
          <div class="subtabs">
            <button type="button" onclick="switchDetailSubTab('sales')" class="subtab-btn ${state.detailSubTab === 'sales' ? 'subtab-btn--active' : ''}">
              Trợ lý Sales AI &amp; Đề xuất Gói
            </button>
            <button type="button" onclick="switchDetailSubTab('merchant')" class="subtab-btn ${state.detailSubTab === 'merchant' ? 'subtab-btn--active' : ''}">
              Bản tin Chủ quán (SHOP SmartPay)
            </button>
          </div>
          ${state.detailSubTab === 'sales' ? salesWorkspaceHtml : merchantTabHtml}
        </div>
      `;
    }

    container.innerHTML = `
      <div class="mobile-back-bar">
        <button type="button" id="btn-mobile-back-list" onclick="setMobilePane('list', true)" class="btn btn-xs btn-outline">
          ${icon('arrow-left', 'icon-sm')}
          <span>Quay lại danh sách hàng đợi</span>
        </button>
        <span class="mono text-faint" style="font-size:11px">${escapeHtml(m.id)}</span>
      </div>

      <div class="detail-header">
        <div>
          <div class="flex-wrap-gap">
            <span class="mono" style="font-size:12px;font-weight:600;color:#64748B">${escapeHtml(m.id)}</span>
            ${getPriorityBadgeHtml(sc)}
            <span class="text-muted" style="font-size:12px">&middot; ${escapeHtml(m.product_tier)}</span>
          </div>
          <h2 class="detail-title">${escapeHtml(m.name)}</h2>
          <p class="detail-subtitle">
            ${escapeHtml(m.category)} &middot; ${escapeHtml(m.district)} &middot; Phụ trách: <strong style="font-weight:600;color:#334155">${escapeHtml(m.sales_owner)}</strong>
          </p>
        </div>
        <div style="text-align:right" class="tabular-nums">
          <div style="font-size:11px;font-weight:500;color:#64748B">Churn Score (0–100)</div>
          <div style="margin-top:3px" class="score-pill score-pill--lg ${scoreCls}">
            <span>${formatScore(sc.score)}</span>
            ${typeof sc.score === 'number' ? '<span style="font-size:12px;font-weight:400;opacity:0.75">/100</span>' : ''}
          </div>
          <div style="font-size:11px;font-weight:600;color:#475569;margin-top:2px">${escapeHtml(m.riskTier.riskLabel)}</div>
        </div>
      </div>

      <!-- Reason Codes Strip -->
      <div class="subtle-box stack-sm">
        <div class="flex-between">
          <span class="section-eyebrow" style="color:#334155">Lý do cảnh báo &amp; Tín hiệu nhận diện (Reason Codes)</span>
          <span class="text-faint" style="font-size:11px">${m.reasonCodes.length} mã tín hiệu</span>
        </div>
        ${renderReasonChipsHtml(m.reasonCodes, { showCode: true })}
      </div>

      <div class="metrics-strip tabular-nums">
        <div class="metric-box">
          <div class="metric-label">Doanh số tuần này</div>
          <div class="metric-val">${formatShortVND(m.gmv)}</div>
          <div class="metric-sub ${sc.gmvChangePct === null ? 'text-muted' : (sc.gmvChangePct < 0 ? 'text-red' : 'text-emerald')}" style="font-weight:600">
            ${formatPct(sc.gmvChangePct)} <span class="text-faint" style="font-weight:400">vs ${formatShortVND(m.gmv4w)}</span>
          </div>
        </div>
        <div class="metric-box">
          <div class="metric-label">Số đơn tuần này</div>
          <div class="metric-val">${m.tx === null ? '—' : m.tx + ' đơn'}</div>
          <div class="metric-sub">TB 4 tuần: ${m.tx4w}</div>
        </div>
        <div class="metric-box">
          <div class="metric-label">Ngừng giao dịch</div>
          <div class="metric-val ${m.days !== null && m.days >= 5 ? 'text-red' : ''}">${m.days === null ? 'Trống' : m.days + ' ngày'}</div>
          <div class="metric-sub">Đồng bộ: ${escapeHtml(m.sync)}</div>
        </div>
        <div class="metric-box">
          <div class="metric-label">Sự cố kỹ thuật</div>
          <div class="metric-val ${m.fail >= 3 ? 'text-red' : ''}">${m.fail} GD lỗi</div>
          <div class="metric-sub">${m.tickets} ticket (14 ngày)</div>
        </div>
      </div>

      <div class="subtle-box">
        <div class="flex-between">
          <span style="font-size:12px;font-weight:600;color:#334155">Cấu thành điểm rủi ro (Scoring_Engine)</span>
          <span class="mono text-faint" style="font-size:11px">35 + 30 + 20 + 15 = 100</span>
        </div>
        <div class="score-bars-grid">
          ${barHtml('Ngừng giao dịch (S_Inactivity)', sc.sInactivity, 35, 'bar-fill--orange')}
          ${barHtml('Giảm doanh số (S_GMV_Drop)', sc.sGmvDrop, 30, 'bar-fill--red')}
          ${barHtml('Giảm số lượng đơn (S_Tx_Drop)', sc.sTxDrop, 20, 'bar-fill--amber')}
          ${barHtml('Sự cố & Tickets (S_Friction)', sc.sFriction, 15, 'bar-fill--slate')}
        </div>
        ${renderChurnScaleHtml(sc, m.riskTier)}
      </div>

      ${bodySection}
    `;
  }

  function copySalesText(merchantId, mode) {
    const item = getEnrichedMerchants().find(x => x.id === merchantId);
    if (!item || !item.salesAssistant) return;

    if (item.audit && item.audit.status !== 'PASS') {
      showToast('Đã khóa sao chép vì đầu ra AI đang FAIL Audit Gate!', 'error');
      return;
    }

    if (mode === 'call') {
      if (!item.salesAssistant.callScript) {
        showToast('Điểm bán này đang khóa kịch bản gọi điện.', 'warning');
        return;
      }
      copyTextSafe(item.salesAssistant.callScript, `kịch bản gọi điện (${merchantId})`);
      return;
    }

    if (mode === 'zalo') {
      if (!item.salesAssistant.zaloMessage) {
        showToast('Điểm bán này đang khóa mẫu tin nhắn Zalo.', 'warning');
        return;
      }
      copyTextSafe(item.salesAssistant.zaloMessage, `mẫu tin nhắn Zalo (${merchantId})`);
      return;
    }

    if (mode === 'it_ticket') {
      if (!item.salesAssistant.itTicketTemplate) return;
      copyTextSafe(item.salesAssistant.itTicketTemplate, `phiếu kỹ thuật IT (${merchantId})`);
    }
  }

  function copyMerchantScript(merchantId) {
    copySalesText(merchantId, 'call');
  }

  function copyMerchantInsights(merchantId) {
    const item = getEnrichedMerchants().find(x => x.id === merchantId);
    if (!item || !item.ai) return;
    if (item.audit && item.audit.status !== 'PASS') {
      showToast('Đã khóa sao chép vì đầu ra AI đang FAIL Audit Gate!', 'error');
      return;
    }
    const text = item.ai.insights.map(line => '• ' + line).join('\n');
    copyTextSafe(text, '3 dòng Merchant Insights');
  }

  // =========================================================================
  // 12. TAB 2: LIVE SANDBOX SIMULATOR (100% SYNCED WITH ACTIVE CSV)
  // =========================================================================
  function getShortGroupTag(sc, m) {
    if (sc.priority === 'P1 - Khẩn cấp') return 'P1 Khẩn cấp';
    if (sc.priority === 'P2 - Cảnh báo sớm') return 'P2 Cảnh báo';
    if (sc.upsell === 'UPSELL_SMARTPOS') return 'Upsell SmartPOS';
    if (sc.upsell === 'UPSELL_SMARTSME') return 'Upsell SmartSME';
    if (sc.priority === 'SYS - Kiểm tra đồng bộ') return 'SYNC_ERROR';
    if (m.product_tier === 'SmartPOS + SmartSME') return 'P3 Chặn chào trùng';
    return 'P3 Ổn định';
  }

  function syncSandboxPresetOptions() {
    const presetSel = document.getElementById('sandbox-preset');
    if (!presetSel) return;

    const sortedById = [...state.merchants].sort((a, b) => a.id.localeCompare(b.id));
    if (!sortedById.some(m => m.id === state.sandboxPresetId)) {
      state.sandboxPresetId = sortedById[0] ? sortedById[0].id : '';
    }

    presetSel.innerHTML = sortedById.map(m => {
      const sc = computeScore(m);
      const tag = getShortGroupTag(sc, m);
      return `<option value="${escapeHtml(m.id)}">${escapeHtml(m.id)} — ${escapeHtml(m.name)} (${tag})</option>`;
    }).join('');
    presetSel.value = state.sandboxPresetId;

    // Ensure product tier select inside sandbox also contains any custom tier from CSV
    const sbTier = document.getElementById('sb-tier');
    if (sbTier) {
      const baseTiers = ['QR SmartPay + Loa', 'SmartPOS', 'SmartPOS + SmartSME'];
      const extraTiers = Array.from(new Set(state.merchants.map(m => m.product_tier).filter(t => t && !baseTiers.includes(t))));
      const allTiers = [...baseTiers, ...extraTiers];
      const currentVal = sbTier.value;
      sbTier.innerHTML = allTiers.map(t => `<option value="${escapeHtml(t)}">${escapeHtml(t)}</option>`).join('');
      if (allTiers.includes(currentVal)) sbTier.value = currentVal;
    }
  }

  function setRangeValueSafe(id, value, defaultMax) {
    const el = document.getElementById(id);
    if (!el) return;
    const numeric = value !== null && value !== undefined ? Number(value) : 0;
    if (numeric > defaultMax) {
      el.max = String(Math.ceil(numeric * 1.2));
    } else {
      el.max = String(defaultMax);
    }
    el.value = String(numeric);
  }

  function resetSandboxPreset() {
    const firstId = state.merchants[0] ? state.merchants[0].id : 'SP-HCM-001';
    loadSandboxPreset(firstId);
  }

  function loadSandboxPreset(merchantId) {
    const m = state.merchants.find(x => x.id === merchantId) || state.merchants[0];
    if (!m) return;
    state.sandboxPresetId = m.id;

    const presetSel = document.getElementById('sandbox-preset');
    if (presetSel) presetSel.value = m.id;

    const tierEl = document.getElementById('sb-tier');
    const syncEl = document.getElementById('sb-sync');
    if (tierEl) tierEl.value = m.product_tier;
    if (syncEl) syncEl.value = m.sync === 'SYNC_ERROR' ? 'SYNC_ERROR' : 'OK';

    setRangeValueSafe('sb-days', m.days, 15);
    setRangeValueSafe('sb-gmv', m.gmv, 120000000);
    setRangeValueSafe('sb-gmv4w', m.gmv4w, 100000000);
    setRangeValueSafe('sb-tx', m.tx, 500);
    setRangeValueSafe('sb-tx4w', m.tx4w, 450);
    setRangeValueSafe('sb-fail', m.fail, 10);
    setRangeValueSafe('sb-tickets', m.tickets, 5);

    state.sandboxAuditMode = 'clean';
    updateSandbox();
  }

  function setSandboxAuditMode(mode) {
    state.sandboxAuditMode = mode;
    updateSandbox();
  }

  function updateSandbox() {
    const tierEl = document.getElementById('sb-tier');
    const syncEl = document.getElementById('sb-sync');
    if (!tierEl || !syncEl) return;

    const tier = tierEl.value;
    const sync = syncEl.value;
    const days = Number(document.getElementById('sb-days').value);
    const gmv = Number(document.getElementById('sb-gmv').value);
    const gmv4w = Number(document.getElementById('sb-gmv4w').value);
    const tx = Number(document.getElementById('sb-tx').value);
    const tx4w = Number(document.getElementById('sb-tx4w').value);
    const fail = Number(document.getElementById('sb-fail').value);
    const tickets = Number(document.getElementById('sb-tickets').value);

    const isSyncErr = sync === 'SYNC_ERROR';
    ['sb-days', 'sb-gmv', 'sb-tx'].forEach(elId => {
      const el = document.getElementById(elId);
      if (el) el.disabled = isSyncErr;
    });

    document.getElementById('sb-days-val').textContent = isSyncErr ? 'Trống (SYNC_ERROR)' : `${days} ngày`;
    document.getElementById('sb-gmv-val').textContent = isSyncErr ? 'Trống (SYNC_ERROR)' : formatShortVND(gmv);
    document.getElementById('sb-gmv4w-val').textContent = formatShortVND(gmv4w);
    document.getElementById('sb-tx-val').textContent = isSyncErr ? 'Trống' : `${tx} đơn`;
    document.getElementById('sb-tx4w-val').textContent = `${tx4w} đơn`;
    document.getElementById('sb-fail-val').textContent = `${fail}`;
    document.getElementById('sb-tickets-val').textContent = `${tickets}`;

    const simMerchant = {
      id: 'SIM-LIVE',
      name: 'Cửa hàng Giả lập Sandbox',
      product_tier: tier,
      sync,
      days: isSyncErr ? null : days,
      gmv: isSyncErr ? null : gmv,
      gmv4w,
      tx: isSyncErr ? null : tx,
      tx4w,
      fail,
      tickets
    };

    const sc = computeScore(simMerchant);
    const out = document.getElementById('sandbox-output');
    if (!out) return;

    let actionGroup = sc.upsell !== 'NO' ? sc.upsell : sc.priority;
    let actionText = 'Theo dõi định kỳ, không cần gọi AI.';
    let simScript = '';

    if (sc.priority === 'P1 - Khẩn cấp') {
      if (fail >= 3) {
        actionText = 'Cử kỹ thuật kiểm tra/đổi thiết bị trong ngày + bật QR SmartPay dự phòng';
        simScript = `Chào anh/chị chủ quán, em bên SmartPay ạ. Hệ thống ghi nhận tuần này quán đạt ${formatShortVND(gmv)} (${formatPct(sc.gmvChangePct)} so với TB 4 tuần) với ${fail} giao dịch lỗi${days > 0 ? ` và ${days} ngày chưa phát sinh đơn mới` : ''}. Em đã báo kỹ thuật qua kiểm tra thiết bị trong hôm nay và gửi sẵn mã QR dự phòng để quán không gián đoạn khách nhé!`;
      } else {
        actionText = 'Gọi xác minh tình trạng quán ngay hôm nay + khảo sát rào cản giữ chân';
        simScript = `Chào anh/chị chủ quán, em bên SmartPay ạ. Em thấy thiết bị quán mình ${days > 0 ? `đã ${days} ngày chưa có giao dịch mới` : 'đang giảm mạnh giao dịch'} (tuần này đạt ${formatShortVND(gmv)}, biến động ${formatPct(sc.gmvChangePct)} so với TB 4 tuần). Không biết quán đang tạm nghỉ hay có bất tiện gì không để em ghé hỗ trợ ngay ạ?`;
      }
    } else if (sc.priority === 'P2 - Cảnh báo sớm') {
      actionText = 'Gửi bản tin doanh số tuần + hỏi thăm sớm về thiết bị và thao tác thu ngân';
      simScript = `Chào anh/chị chủ quán, em bên SmartPay gửi nhanh tổng kết tuần này quán đạt ${formatShortVND(gmv)} (${formatPct(sc.gmvChangePct)} so với TB 4 tuần)${fail > 0 ? `, ghi nhận ${fail} giao dịch lỗi nhẹ` : ''}${days > 0 ? ` và ${days} ngày chưa có đơn mới` : ''}. Nếu thiết bị hay bảng QR cần hỗ trợ kiểm tra sớm cứ nhắn em nhé!`;
    } else if (sc.upsell === 'UPSELL_SMARTPOS') {
      actionText = 'Tư vấn nâng cấp máy SmartPOS chấp nhận thẻ nội địa, quốc tế và QR đa năng';
      simScript = `Chào anh/chị chủ quán, em bên SmartPay chúc mừng quán tuần này đạt ${formatShortVND(gmv)} (tăng ${formatPct(sc.gmvChangePct)} với ${tx} đơn thành công)! Để đón thêm khách thanh toán thẻ nội địa và quốc tế tại quầy, em xin phép giới thiệu giải pháp nâng cấp máy SmartPOS cho quán mình tham khảo nhé!`;
    } else if (sc.upsell === 'UPSELL_SMARTSME') {
      actionText = 'Chúc mừng tăng trưởng + giới thiệu giải pháp tài chính doanh nghiệp SmartSME';
      simScript = `Chào anh/chị chủ quán, em bên SmartPay chúc mừng quán tuần này đạt ${formatShortVND(gmv)} (tăng ${formatPct(sc.gmvChangePct)} với ${tx} đơn)! Với lịch sử dòng tiền POS tăng trưởng đều, nếu quán cần bổ sung vốn lưu động nhập hàng, em xin gửi thông tin gói tài chính SmartSME để anh/chị tham khảo nhé.`;
    }

    let citedGmv = gmv;
    if (state.sandboxAuditMode === 'gmv_hallucination') {
      citedGmv = gmv + 500000;
      simScript = `Chào anh/chị chủ quán, hệ thống AI tự viết nhầm doanh số tuần này là ${formatShortVND(citedGmv)} (lệch +500k VND so với bảng gốc ${formatShortVND(gmv)}). Quán cần hỗ trợ kiểm tra thiết bị cứ nhắn em ngay nhé!`;
    } else if (state.sandboxAuditMode === 'banned_phrase') {
      simScript = `Chào anh/chị chủ quán, tuần này quán đạt ${formatShortVND(gmv)}. SmartPay cam kết 100% duyệt gói ưu đãi và miễn phí trọn đời cho quán mình nhé!`;
    }

    const simAiObj = sc.triggerAI === 'YES' ? {
      actionGroup,
      citedGmv,
      citedDays: days,
      action: actionText,
      script: simScript,
      insights: [
        `Doanh số tuần này: ${formatShortVND(gmv)} (${formatPct(sc.gmvChangePct)} so với TB ${formatShortVND(gmv4w)}).`,
        `Số lượt giao dịch: ${tx} đơn (TB 4 tuần: ${tx4w} đơn), ghi nhận ${fail} GD lỗi.`,
        `Gợi ý: ${actionText}.`
      ]
    } : null;

    const simAudit = simAiObj ? evaluateAudit(simMerchant, sc, simAiObj) : null;
    const simRiskTier = getRiskTierInfo(sc);
    const simReasonCodes = buildReasonCodes(simMerchant, sc);

    out.innerHTML = `
      <div class="card detail-panel stack-md">
        <div class="flex-between" style="padding-bottom:12px;border-bottom:1px solid #F1F5F9">
          <div>
            <div class="section-eyebrow">Kết quả chấm điểm (Scoring_Engine)</div>
            <div class="flex-wrap-gap" style="margin-top:6px">
              ${getPriorityBadgeHtml(sc)}
              <span class="badge mono" style="${sc.triggerAI === 'YES' ? 'background:#FFF4EF;color:#F15A24;border:1px solid #FED7C3' : 'background:#F1F5F9;color:#475569;border:1px solid #E2E8F0'}">
                Trigger_AI = ${sc.triggerAI}
              </span>
              <span style="font-size:12px;color:#475569" class="tabular-nums">
                Biến động GMV: <strong>${formatPct(sc.gmvChangePct)}</strong>
              </span>
            </div>
          </div>
          <div class="score-pill score-pill--xl tabular-nums ${getScoreColorClass(sc.score)}">
            ${formatScore(sc.score)}${typeof sc.score === 'number' ? '<span style="font-size:12px;font-weight:400;opacity:0.75">/100</span>' : ''}
          </div>
        </div>

        ${renderReasonChipsHtml(simReasonCodes, { showCode: true })}

        <div class="sandbox-mini-grid tabular-nums">
          <div class="subtle-box" style="padding:10px">
            <div style="font-size:11px;color:#64748B">S_Inactivity</div>
            <div style="font-size:14px;font-weight:700;margin-top:2px">${typeof sc.sInactivity === 'number' ? formatScore(sc.sInactivity) : '—'} / 35</div>
          </div>
          <div class="subtle-box" style="padding:10px">
            <div style="font-size:11px;color:#64748B">S_GMV_Drop</div>
            <div style="font-size:14px;font-weight:700;margin-top:2px">${typeof sc.sGmvDrop === 'number' ? formatScore(sc.sGmvDrop) : '—'} / 30</div>
          </div>
          <div class="subtle-box" style="padding:10px">
            <div style="font-size:11px;color:#64748B">S_Tx_Drop</div>
            <div style="font-size:14px;font-weight:700;margin-top:2px">${typeof sc.sTxDrop === 'number' ? formatScore(sc.sTxDrop) : '—'} / 20</div>
          </div>
          <div class="subtle-box" style="padding:10px">
            <div style="font-size:11px;color:#64748B">S_Friction</div>
            <div style="font-size:14px;font-weight:700;margin-top:2px">${typeof sc.sFriction === 'number' ? formatScore(sc.sFriction) : '—'} / 15</div>
          </div>
        </div>

        ${renderChurnScaleHtml(sc, simRiskTier)}
      </div>

      <div class="card detail-panel stack-md">
        <div>
          <h3 class="section-eyebrow" style="color:#334155">Kiểm thử cổng đối soát (Audit_Gate)</h3>
          <p style="font-size:12px;color:#64748B;margin-top:2px">Chọn kịch bản đầu ra để kiểm tra cơ chế phát hiện lệch số liệu hoặc từ ngữ vi phạm chính sách.</p>
        </div>

        <div class="flex-wrap-gap">
          <button type="button" onclick="setSandboxAuditMode('clean')" class="btn ${state.sandboxAuditMode === 'clean' ? 'btn-dark' : 'btn-outline'}">
            1. Dữ liệu chuẩn (Đạt 6/6)
          </button>
          <button type="button" onclick="setSandboxAuditMode('gmv_hallucination')" class="btn ${state.sandboxAuditMode === 'gmv_hallucination' ? 'btn-primary' : 'btn-danger-outline'}">
            2. Giả lập lệch +500k VND
          </button>
          <button type="button" onclick="setSandboxAuditMode('banned_phrase')" class="btn ${state.sandboxAuditMode === 'banned_phrase' ? 'btn-dark' : 'btn-outline'}">
            3. Giả lập từ cấm "cam kết 100%"
          </button>
        </div>

        ${sc.triggerAI === 'NO' ? `
          <div class="subtle-box" style="font-size:12px;color:#475569">
            <strong>Trigger_AI = NO:</strong> ${isSyncErr
              ? 'Dữ liệu đang báo SYNC_ERROR — hệ thống không gọi LLM và chuyển sang IT xử lý.'
              : 'Điểm bán đang ổn định hoặc đã dùng đủ gói cao nhất (SmartPOS + SmartSME). Hãy kéo tăng số ngày ngừng GD hoặc giảm doanh số để kích hoạt nhánh AI.'}
          </div>
        ` : `
          <div class="audit-strip ${simAudit.status === 'PASS' ? '' : 'audit-strip--fail'} stack-sm">
            <div class="flex-between">
              <span style="font-size:12px;font-weight:700;color:${simAudit.status === 'PASS' ? '#047857' : '#B91C1C'}">
                Trạng thái: ${simAudit.status === 'PASS' ? 'READY_FOR_COCKPIT (Đạt 6/6)' : 'BLOCKED_REVIEW_REQUIRED (Đã chặn)'}
              </span>
              <span style="font-size:12px;${simAudit.status === 'PASS' ? 'color:#475569' : 'color:#B91C1C;font-weight:600'}">${escapeHtml(simAudit.note)}</span>
            </div>
            <div class="card flex-wrap-gap tabular-nums" style="padding:7px 11px;font-size:11px;color:#475569;column-gap:20px">
              <span>
                Doanh số trích dẫn:
                <strong style="${simAudit.kt2 ? 'color:#0F172A' : 'color:#B91C1C;text-decoration:underline'}">${formatVND(simAiObj.citedGmv)}</strong>
                <span class="text-faint">(Gốc: ${formatVND(simMerchant.gmv)})</span>
              </span>
              <span>
                Ngày ngừng GD trích dẫn:
                <strong style="${simAudit.kt3 ? 'color:#0F172A' : 'color:#B91C1C;text-decoration:underline'}">${simAiObj.citedDays} ngày</strong>
                <span class="text-faint">(Gốc: ${simMerchant.days} ngày)</span>
              </span>
            </div>
            <div class="sensor-chips">
              <span class="sensor-chip ${simAudit.kt1 ? '' : 'sensor-chip--fail'}">KT1: ${simAudit.kt1 ? 'Đạt' : 'Lỗi'}</span>
              <span class="sensor-chip ${simAudit.kt2 ? '' : 'sensor-chip--fail'}">KT2: ${simAudit.kt2 ? 'Đạt' : 'Lỗi'}</span>
              <span class="sensor-chip ${simAudit.kt3 ? '' : 'sensor-chip--fail'}">KT3: ${simAudit.kt3 ? 'Đạt' : 'Lỗi'}</span>
              <span class="sensor-chip ${simAudit.kt4 ? '' : 'sensor-chip--fail'}">KT4: ${simAudit.kt4 ? 'Đạt' : 'Lỗi'}</span>
              <span class="sensor-chip ${simAudit.kt5 ? '' : 'sensor-chip--fail'}">KT5: ${simAudit.kt5 ? 'Đạt' : 'Lỗi'}</span>
              <span class="sensor-chip ${simAudit.kt6 ? '' : 'sensor-chip--fail'}">KT6: ${simAudit.kt6 ? 'Đạt' : 'Lỗi'}</span>
            </div>
            <div class="card" style="padding:11px;font-size:12px;color:#1E293B;line-height:1.6">
              <div class="text-faint" style="font-size:11px;font-weight:600;margin-bottom:4px">Kịch bản đầu ra được kiểm duyệt:</div>
              ${escapeHtml(simAiObj.script)}
            </div>
          </div>
        `}
      </div>
    `;
  }

  // =========================================================================
  // 13. TAB 3: AUDIT GATE MATRIX & COST CONTROL (SYNCED WITH ACTIVE CSV)
  // =========================================================================
  function syncFaultButtonUI() {
    const btn = document.getElementById('btn-toggle-audit-fault');
    if (!btn) return;
    const faultId = getAuditFaultTargetId();
    const items = getEnrichedMerchants();
    const triggeredCount = items.filter(x => x.scoring.triggerAI === 'YES').length;

    if (state.auditFaultInjected) {
      btn.className = 'btn btn-dark';
      btn.innerHTML = `${icon('rotate-ccw', 'icon-sm')}<span>Khôi phục ${escapeHtml(faultId)} (${triggeredCount}/${triggeredCount} Đạt)</span>`;
    } else {
      btn.className = 'btn btn-danger-outline';
      btn.innerHTML = `${icon('alert-circle', 'icon-sm')}<span>Giả lập lỗi ở ${escapeHtml(faultId)}</span>`;
    }
  }

  function toggleAuditTableFault() {
    state.auditFaultInjected = !state.auditFaultInjected;
    const faultId = getAuditFaultTargetId();
    if (state.auditFaultInjected) {
      showToast(`Đã giả lập lệch +500k VND & từ cấm ở ${faultId} — Hệ thống đã khóa xuất bản.`, 'error');
    } else {
      showToast(`Đã khôi phục ${faultId} — Hệ thống đạt kiểm duyệt 100%.`, 'success');
    }
    renderAuditTab();
    renderCockpit();
  }

  function renderAuditTab() {
    const items = getEnrichedMerchants();
    const total = items.length;
    const triggered = items.filter(x => x.scoring.triggerAI === 'YES');
    const skipped = total - triggered.length;
    const passRows = triggered.filter(x => x.audit && x.audit.status === 'PASS').length;
    const failRows = triggered.length - passRows;
    const isReady = failRows === 0;

    const trigPct = total > 0 ? ((triggered.length / total) * 100).toFixed(1).replace('.', ',') : '0,0';
    const skipPct = total > 0 ? ((skipped / total) * 100).toFixed(1).replace('.', ',') : '0,0';

    const step3Note = document.getElementById('pipeline-step3-desc');
    if (step3Note) {
      step3Note.textContent = `Chỉ gọi LLM cho ${triggered.length}/${total} quán cần xử lý, cắt giảm ${skipPct}% lượt gọi không cần thiết.`;
    }

    const matrixTitle = document.getElementById('audit-matrix-title');
    if (matrixTitle) {
      matrixTitle.textContent = `Bảng kiểm duyệt ${triggered.length} đầu ra AI (Audit_Gate)`;
    }

    syncFaultButtonUI();

    const summaryEl = document.getElementById('audit-summary-cards');
    if (summaryEl) {
      const cStable = items.filter(m => m.scoring.priority === 'P3 - Ổn định' && m.scoring.upsell === 'NO').length;
      const cSys = items.filter(m => m.scoring.priority === 'SYS - Kiểm tra đồng bộ').length;

      summaryEl.innerHTML = `
        <div class="audit-summary-cell tabular-nums">
          <div style="font-size:11px;font-weight:500;color:#64748B">Kích hoạt AI (Trigger_AI = YES)</div>
          <div style="font-size:20px;font-weight:700;margin-top:4px">${triggered.length} / ${total} <span style="font-size:12px;font-weight:600;color:#64748B">(${trigPct}%)</span></div>
          <div style="font-size:11px;color:#94A3B8;margin-top:2px">Nhóm P1, P2 và cơ hội Upsell</div>
        </div>
        <div class="audit-summary-cell tabular-nums">
          <div style="font-size:11px;font-weight:500;color:#64748B">Bỏ qua không gọi AI</div>
          <div style="font-size:20px;font-weight:700;color:#047857;margin-top:4px">${skipped} / ${total} <span style="font-size:12px;font-weight:600;color:#059669">(${skipPct}%)</span></div>
          <div style="font-size:11px;color:#94A3B8;margin-top:2px">${cStable} điểm ổn định + ${cSys} lỗi đồng bộ</div>
        </div>
        <div class="audit-summary-cell tabular-nums">
          <div style="font-size:11px;font-weight:500;color:#64748B">Đạt kiểm duyệt 6/6 tiêu chí</div>
          <div style="font-size:20px;font-weight:700;color:${failRows === 0 ? '#0F172A' : '#B91C1C'};margin-top:4px">${passRows} / ${triggered.length} <span style="font-size:12px;font-weight:600;color:${failRows === 0 ? '#047857' : '#DC2626'}">(${failRows} lỗi)</span></div>
          <div style="font-size:11px;color:#94A3B8;margin-top:2px">Yêu cầu 0 lỗi trước khi xuất bản</div>
        </div>
        <div class="audit-summary-cell ${isReady ? '' : 'audit-summary-cell--alert'}">
          <div style="font-size:11px;font-weight:500;color:${isReady ? '#64748B' : '#B91C1C'}">Cổng xuất bản (Audit_Gate)</div>
          <div class="mono" style="font-size:14px;font-weight:700;margin-top:6px;color:${isReady ? '#047857' : '#B91C1C'}">
            ${isReady ? 'READY_FOR_COCKPIT' : 'BLOCKED_REVIEW_REQUIRED'}
          </div>
          <div style="font-size:11px;margin-top:2px;color:${isReady ? '#94A3B8' : '#B91C1C'}">
            ${isReady ? 'Đủ điều kiện hiển thị cho Sales' : 'Đã tự động khóa nút sao chép'}
          </div>
        </div>
      `;
    }

    const orderedTriggered = [...triggered].sort((a, b) => a.id.localeCompare(b.id));
    const pill = ok => ok
      ? '<span class="pill-pass">Đạt</span>'
      : '<span class="pill-fail">Lỗi</span>';

    const tbody = document.getElementById('audit-table-body');
    if (tbody) {
      if (orderedTriggered.length === 0) {
        tbody.innerHTML = `<tr><td colspan="10" class="empty-state">Không có điểm bán nào cần kích hoạt AI trong tập dữ liệu hiện tại.</td></tr>`;
      } else {
        tbody.innerHTML = orderedTriggered.map(m => {
          const a = m.audit;
          return `
            <tr class="${a.status === 'FAIL' ? 'row-fail' : ''}">
              <td>
                <div class="mono text-faint" style="font-size:11px">${escapeHtml(m.id)}</div>
                <div style="font-weight:600;color:#0F172A">${escapeHtml(m.name)}</div>
              </td>
              <td style="white-space:nowrap">${getPriorityBadgeHtml(m.scoring)}</td>
              <td class="text-center">${pill(a.kt1)}</td>
              <td class="text-center">${pill(a.kt2)}</td>
              <td class="text-center">${pill(a.kt3)}</td>
              <td class="text-center">${pill(a.kt4)}</td>
              <td class="text-center">${pill(a.kt5)}</td>
              <td class="text-center">${pill(a.kt6)}</td>
              <td class="text-center">
                <span class="${a.status === 'PASS' ? 'pill-pass' : 'pill-fail'}" style="font-size:11px;padding:2px 8px">
                  ${a.status}
                </span>
              </td>
              <td style="${a.status === 'PASS' ? 'color:#475569' : 'color:#B91C1C;font-weight:600'}">${escapeHtml(a.note)}</td>
            </tr>
          `;
        }).join('');
      }
    }

    updateHeaderStatus();
  }

  // =========================================================================
  // 14. INITIALIZATION & FULL 3-TAB SYNCHRONIZATION
  // =========================================================================
  function syncAllTabsUI(reloadSandboxPresetValues) {
    renderDataSourceBar();
    renderCockpit();
    syncSandboxPresetOptions();
    if (reloadSandboxPresetValues) {
      loadSandboxPreset(state.sandboxPresetId);
    } else {
      updateSandbox();
    }
    renderAuditTab();
  }

  async function hydrateFromRepoCsv() {
    if (typeof window === 'undefined' || typeof fetch !== 'function') return;
    if (window.location && window.location.protocol === 'file:') return;

    try {
      const res = await fetch('./merchants_demo.csv', { cache: 'no-cache' });
      if (!res.ok) return;
      const csvText = await res.text();
      if (!state.dataSource.isCustom) {
        applyCsvDataset(csvText, {
          type: 'repo_csv',
          label: 'merchants_demo.csv (Kho lưu trữ)',
          isCustom: false
        }, { silent: true });
      }
    } catch (err) {
      // Fallback dataset from DEFAULT_CSV_TEXT is already active
    }
  }

  function initApp() {
    loadFeedbacksFromStorage();
    syncAllTabsUI(true);
    hydrateFromRepoCsv();
  }

  if (typeof window !== 'undefined' && typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', initApp);
    } else {
      initApp();
    }
  }

  return {
    DEFAULT_CSV_TEXT,
    CURATED_AI_OUTPUTS,
    BANNED_PHRASES,
    state,
    icon,
    normalizeVietnameseText,
    parseCsvNumber,
    parseMerchantsCsv,
    normalizeGoogleSheetCsvUrl,
    computeScore,
    evaluateAudit,
    getRiskTierInfo,
    buildReasonCodes,
    buildDynamicAiOutput,
    buildSalesAssistantPlan,
    buildMerchantRecommendation,
    getEnrichedMerchants,
    getFilteredMerchants,
    applyCsvDataset,
    handleCsvFileUpload,
    toggleSheetUrlDrawer,
    loadFromGoogleSheetUrl,
    downloadSampleCsv,
    resetToDefaultDataset,
    switchTab,
    setPriorityFilter,
    updateFilters,
    clearSearchInput,
    clearSingleFilter,
    resetFilters,
    setMobilePane,
    selectMerchant,
    switchDetailSubTab,
    selectMerchantQa,
    saveSalesFeedback,
    clearSalesFeedback,
    copySalesText,
    copyMerchantScript,
    copyMerchantInsights,
    resetSandboxPreset,
    loadSandboxPreset,
    setSandboxAuditMode,
    updateSandbox,
    toggleAuditTableFault,
    renderCockpit,
    renderAuditTab
  };
});
