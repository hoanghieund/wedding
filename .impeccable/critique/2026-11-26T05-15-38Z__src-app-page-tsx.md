---
target: thiệp cưới Hoàng Hiếu & Kim Liên
total_score: 31
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 1
target_identity: "file:/Users/hoanghieu/Documents/MySelf/wedding/src/app/page.tsx"
target_fingerprint: "sha256:ff0157a5009b7b666f64305ad6e0522adc40b634f08ee0d69e7f68dbd50656d6"
target_path: /Users/hoanghieu/Documents/MySelf/wedding/src/app/page.tsx
timestamp: 2026-11-26T05-15-38Z
slug: src-app-page-tsx
---
⚠️ DEGRADED: single-context (Assessment A incomplete)

# Đánh giá giao diện — Thiệp cưới Hoàng Hiếu & Kim Liên

**Phạm vi:** `src/app/page.tsx`, trang local hiện tại; xem desktop 1440×1000 và mobile 390×844, gồm hero, thông tin nhanh, lịch trình, RSVP và ảnh quà mừng. Review thiết kế độc lập không trả findings cuối; các nhận xét dưới đây dựa trên kiểm tra trực tiếp và source đã đọc.

## Điểm sức khỏe thiết kế — 31/40, Good (77.5%)

| # | Heuristic | Điểm | Vấn đề chính |
|---|---|---:|---|
| 1 | Hiển thị trạng thái hệ thống | 3 | Countdown đang khớp ngày cưới; RSVP có trạng thái đang gửi/lỗi/thành công trong source. |
| 2 | Khớp thế giới thực | 4 | Tiếng Việt tự nhiên; ngày, lịch trình, địa chỉ và chỉ đường rõ. |
| 3 | Quyền kiểm soát | 3 | CTA RSVP, liên kết neo và lối tắt; thanh điều khiển mobile ẩn ở một số phần chính. |
| 4 | Nhất quán và chuẩn mực | 4 | Giấy sáng, serif/sans và olive dùng nhất quán theo DESIGN.md. |
| 5 | Ngăn ngừa lỗi | 3 | Tên bắt buộc, giới hạn lời nhắn, lựa chọn số khách; có thể làm rõ trạng thái chưa chắc chắn. |
| 6 | Nhận diện thay vì ghi nhớ | 3 | Thông tin nhanh và bản đồ dễ thấy; thanh nổi dùng icon không có nhãn chữ hiển thị. |
| 7 | Linh hoạt và hiệu quả | 2 | Có anchor, nhưng trang dài; không có lối chuyển nhanh thường trực ở phần logistics mobile. |
| 8 | Tối giản, thẩm mỹ | 3 | Phân cấp gọn, nhưng placeholder chiếm vùng hero rất lớn. |
| 9 | Khôi phục lỗi | 3 | Source có lỗi theo trường, giữ dữ liệu và focus trường sai; chưa gửi form trong review. |
| 10 | Trợ giúp, hướng dẫn | 3 | FAQ và hướng dẫn di chuyển giải đáp việc khách cần làm. |
| **Tổng** |  | **31/40** | **Good — nền tốt; hoàn thiện ảnh hero và tương phản trước.** |

## Đặc thù thiết kế

Trang có nhận diện thiệp cưới biên tập: tên đôi, ngày cưới, địa điểm, lịch trình, FAQ và RSVP dùng nội dung đúng ngữ cảnh. Màu giấy/olive và kiểu chữ bám DESIGN.md; không cần restyle toàn trang. Hiện hero vẫn ghi rõ “ẢNH CƯỚI THẬT SẼ ĐƯỢC THAY SAU”, nên cảm giác cá nhân còn thiếu ở phần thị giác lớn nhất.

**Detector tĩnh:** `impeccable detect --json src/app/page.tsx` trả `[]` (0 finding, chỉ scan file route). **Detector trên trang live:** overlay ghi 3 gợi ý — `wide-tracking`, `overused-font` (Arial 62%) và `nested-cards`; không có file/line chính xác. Hai mục đầu có thể là false positive: tracking nằm ở nhãn placeholder viết hoa; Arial là font body được DESIGN.md chỉ định. `nested-cards` nằm ở vùng DOM khoảng y≈8545, chưa xác minh được là lỗi. Tab browser headless của worker đã đóng; không có overlay nào còn mở trong tab của bạn.

**Accessibility evidence:** axe-core 4.13 ghi 1 vi phạm serious `color-contrast`, 6 node: các số countdown và 2 liên kết “Chỉ đường” trong quick facts. Tương phản đo được **4.47:1** (`#65744f` trên `#f0f2ec`), thấp hơn ngưỡng 4.5:1 của WCAG AA. Có 45 pass; kết quả này không phải audit đầy đủ.

**Countdown hiện tại:** lúc kiểm tra 26/11/2026, hiển thị 9 ngày 21 giờ tới 06/12/2026 09:00 GMT+7 — khớp giờ sự kiện. Lỗi countdown trong critique cũ không tái hiện ở bản hiện tại.

## Ấn tượng chung

Trang dễ quét trên điện thoại; thông tin thiết yếu và nút RSVP hiện sớm. Bản sắc nền tảng tốt. Hai điểm cần xử lý rõ nhất: placeholder hero nhìn như việc còn dang dở và tương phản olive sát dưới chuẩn AA.

## Điểm đang làm tốt

- **CTA rõ:** “Xác nhận tham dự” nổi bật trên nền tối, thấy ngay ở hero mobile.
- **Thông tin thực dụng ở gần đầu trang:** lịch, hạn RSVP, địa chỉ và link bản đồ; khách không cần đọc hết câu chuyện mới tìm đường.
- **RSVP có cấu trúc tốt trong source:** nhãn trường rõ, fieldset cho lựa chọn, giới hạn nhập, báo lỗi gần trường và focus trường đầu tiên sai.

## Vấn đề ưu tiên

1. **[P1] Hero còn placeholder công khai.** Ở desktop, nửa hero là một mảng phẳng lớn; trên mobile ảnh placeholder đứng trước tên đôi. Dòng “sẽ được thay sau” làm thiệp trông chưa hoàn thiện và giảm cảm xúc tin cậy. **Sửa:** thay bằng ảnh cưới thật đã được duyệt trước khi phát hành; không dùng ảnh cũ hay ảnh tạo giả. **Lệnh gợi ý:** `/impeccable polish`.
2. **[P2] Một số chữ chưa đạt tương phản AA.** Countdown và 2 link bản đồ đo 4.47:1, dưới mức 4.5:1 dù chỉ một chút. Điều này ảnh hưởng khách thị lực yếu và làm các link thực dụng khó đọc hơn. **Sửa:** làm tối olive riêng cho chữ nhỏ trên nền quick-facts, giữ màu tổng thể. **Lệnh gợi ý:** `/impeccable audit`.
3. **[P2] Lối tắt mobile biến mất đúng lúc khách xem lịch/địa điểm.** Header không sticky; source ẩn thanh điều khiển khi hero, logistics hoặc RSVP đang hiện. Khách ở lịch trình phải cuộn lên/xuống để đổi khu vực; các icon nổi cũng không có nhãn chữ nhìn thấy. **Sửa:** giữ một lối tắt RSVP/lịch/địa điểm có nhãn rõ, hoặc thêm CTA neo trong phần logistics; tránh che nội dung. **Lệnh gợi ý:** `/impeccable adapt`.

## Persona red flags

- **Jordan — khách lần đầu:** hiểu ngay ngày cưới và CTA; dòng placeholder khiến trang có vẻ chưa sẵn sàng.
- **Casey — khách dùng điện thoại:** địa chỉ/map link ở gần đầu trang, nút chạm cao ít nhất 44px; nhưng thanh điều khiển biến mất trong phần lịch/địa điểm.
- **Sam — khách dùng screen reader/low vision:** skip link, focus ring và label form có trong source; 6 node tương phản chưa đạt AA.

## Tải nhận thức và hành trình cảm xúc

Checklist cognitive load: **1/8 mục fail**, mức thấp. Các phần được chia nhóm và CTA chính rõ. Điểm hơi vượt ngưỡng là chọn số khách 1–10 trong RSVP; native select giữ danh sách ẩn cho tới khi mở. Hero tạo cảm giác nhẹ và trang trọng; placeholder làm giảm cao trào cảm xúc. CTA sớm bù cho việc RSVP nằm cuối trang.

## Ghi chú nhỏ

- Trang mobile có quick facts 2 cột; nội dung vẫn đọc được ở 390px.
- Runtime overlay báo `overused-font`, nhưng body Arial đúng với design system hiện tại; chưa có lý do đổi font.
- Không test gửi RSVP thật, không đo performance, và review độc lập A chưa trả kết quả. Không thay các giới hạn đó bằng kết luận chắc chắn.

## Câu hỏi gợi mở

- Nếu chưa có ảnh cưới được duyệt, nên giữ placeholder có nhãn hay dùng bố cục hero ít phụ thuộc ảnh hơn?
- CTA RSVP có cần luôn dễ tìm khi khách đang xem lịch trình và địa điểm trên điện thoại không?
