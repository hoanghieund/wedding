---
target: thiệp cưới Hoàng Hiếu & Kim Liên
total_score: 28
max_score: 40
na_heuristics: 
p0_count: 0
p1_count: 1
target_identity: "file:/Users/hoanghieu/Documents/MySelf/wedding/src/app/page.tsx"
target_fingerprint: "sha256:6e9c0e25c358f2026bf5ccae830e696740bc6d57da15f515b202a56017d1cbfb"
target_path: /Users/hoanghieu/Documents/MySelf/wedding/src/app/page.tsx
timestamp: 2026-11-25T04-35-28Z
slug: src-app-page-tsx
---
Method: dual-agent (A: DesignAssessment · B: DetectorAssessment)

# Đánh giá thiệp cưới — Hoàng Hiếu & Kim Liên

**Đích xem:** trang live `https://wedding-hieu-lien.vercel.app/`; đối chiếu `src/app/page.tsx`, `DESIGN.md` và `PRODUCT.md`. Đã xem ảnh chụp desktop 1440×1000 và mobile 390×844, mở thiệp, đi từ CTA tới RSVP. Không có overlay detector trên trang.

## Điểm sức khỏe thiết kế — 28/40, Good (70%)

| # | Heuristic | Điểm | Vấn đề chính |
|---|---|---:|---|
| 1 | Hiển thị trạng thái hệ thống | 3 | Form phản hồi; số countdown nhìn thấy lệch với giá trị screen reader. |
| 2 | Khớp thế giới thực | 3 | Nghi lễ tiếng Việt rõ; nhãn “Địa điểm” lại chứa giờ/nghi lễ thay vì địa chỉ. |
| 3 | Quyền kiểm soát | 2 | Mở thiệp tự bật nhạc; điều khiển mobile ẩn khi hero đang hiện. |
| 4 | Nhất quán và chuẩn mực | 3 | Navy/champagne, serif/script và CTA nhất quán. |
| 5 | Ngăn ngừa lỗi | 3 | Form RSVP có nhãn, trường bắt buộc và giới hạn nhập. |
| 6 | Nhận diện thay vì ghi nhớ | 3 | Quick facts và lối tắt giúp tìm nội dung; địa chỉ thật vẫn ở phần sâu hơn. |
| 7 | Linh hoạt và hiệu quả | 3 | Có CTA RSVP và shortcut tới lịch trình/địa điểm. |
| 8 | Tối giản, thẩm mỹ | 3 | Bản sắc rõ; trang dài và một số lớp trang trí cạnh tranh thông tin thực dụng. |
| 9 | Khôi phục lỗi | 3 | Lỗi RSVP hiển thị theo trường, có focus trường đầu tiên sai và trạng thái thành công. |
| 10 | Trợ giúp, hướng dẫn | 2 | FAQ và hướng dẫn di chuyển hữu ích; âm thanh không có lựa chọn trước khi phát. |
| **Tổng** |  | **28/40** | **Good — nền tảng tốt, sửa các lỗi thông tin trước.** |

### Đặc thù thiết kế

Trang có chất riêng của một thiệp cưới: ảnh cặp đôi, tên, câu chuyện yêu xa, lời mời mở thiệp và tông “Midnight Champagne & Starry Sky”. Bố cục one-page hợp mục tiêu; thông tin thực tế và chuyện tình cùng tồn tại, có lối tắt tới RSVP, lịch và địa điểm.

**Detector:** `impeccable detect --json src/app/page.tsx` kết thúc mã 0, JSON `[]`: không thấy finding tĩnh trên file route. Phạm vi scan chỉ file này, không phải toàn bộ component. Browser không có overlay detector nên không có highlight để báo.

### Ấn tượng chung

Trang đẹp, rõ là của cặp đôi, dùng được trên mobile; trang mở đầu và RSVP nhìn gọn. Lỗi đáng xử lý đầu tiên không phải màu hay layout: countdown hiển thị sai số ngày so với đồng hồ hiện tại, còn label “Địa điểm” chưa đưa khách đến địa chỉ.

### Điểm đang làm tốt

- **Bản sắc nhất quán:** ảnh thật, tên cặp đôi và typography tạo cảm giác thiệp riêng, không phải landing page mẫu.
- **Luồng khách mời có đường tắt:** hero có CTA RSVP; trang có quick facts, lối tắt lịch/địa điểm, bản đồ, FAQ và hướng dẫn đi lại.
- **RSVP rõ trên điện thoại:** nhãn trường, lựa chọn tham dự và form dễ quét; trạng thái lỗi/thành công được thiết kế trong mã nguồn.

### Vấn đề ưu tiên

1. **[P1] Countdown hiển thị số cũ.** Trên live page ngày 25/11/2026, con số nhìn thấy là **22 ngày 16 giờ**, nhưng `role=timer` báo **10 ngày 21 giờ**; ngày cưới trong dữ liệu là 06/12/2026 09:00 GMT+7. Khách nhìn thấy thời gian còn lại sai, còn screen reader nghe số khác. Source: `src/components/ui/CountdownTimer.tsx:6,15-21,47-65`; `suppressHydrationWarning` ở dòng 61 là điểm cần kiểm tra. **Sửa:** đồng bộ số hiển thị và `aria-label` sau hydration; không để markup build cũ giữ nguyên phần số. **Lệnh gợi ý:** `/impeccable harden`.
2. **[P2] Quick fact “Địa điểm” chưa có địa chỉ.** Trên mobile, thẻ này hiển thị hai mốc giờ và “Lễ Vu Quy tại nhà gái / Lễ Thành Hôn tại nhà trai”, không có địa chỉ hoặc link bản đồ. Khách đang tìm đường vẫn phải đi tiếp xuống phần venue. Source: `src/components/sections/QuickFactsBand.tsx:8-18`. **Sửa:** đổi nhãn thành “Nghi lễ” và thêm địa chỉ/map CTA rõ; hoặc đặt tên hai địa điểm dưới từng mốc. **Lệnh gợi ý:** `/impeccable clarify`.
3. **[P2] “Mở Thiệp” tự phát nhạc.** `handleOpen` bật nhạc khi đang tắt; trên mobile rail điều khiển bị ẩn trong lúc hero hiện. Người mở thiệp không được chọn trước có âm thanh hay không và không thấy cách tắt ngay. Source: `EnterInvitationOverlay.tsx:60-65`, `FloatingControls.tsx:11-22,81-88`. **Sửa:** nhạc opt-in bằng điều khiển riêng; giữ nút tắt nhạc dễ thấy trên hero mobile. **Lệnh gợi ý:** `/impeccable onboard`.

### Persona red flags

- **Casey — khách dùng điện thoại khi di chuyển:** cần địa chỉ ngay; quick fact có giờ và tên nghi lễ nhưng chưa có địa chỉ/map link.
- **Sam — khách dùng screen reader/low vision:** thuộc tính timer báo 10 ngày, số nhìn thấy báo 22 ngày; thông tin không nhất quán giữa hai cách đọc.
- **Jordan — khách lần đầu:** màn mở thiệp thêm một bước và phát nhạc ngay; label “Địa điểm” khiến kỳ vọng có địa chỉ.

### Tải nhận thức và hành trình cảm xúc

- Màn thiệp đầu có một hành động rõ (“Mở Thiệp”), nhưng chặn nội dung và phát nhạc cùng lúc.
- Hero tạo cảm xúc tốt; countdown sai làm suy giảm độ tin cậy ngay đầu trang.
- Quick facts tới lịch/địa điểm giúp định hướng, song khách vẫn cần tìm phần địa chỉ chi tiết.
- Story/gallery đem lại chiều sâu cảm xúc; RSVP được đặt cuối trang nhưng CTA hero và shortcut bù được phần lớn độ dài.

### Ghi chú nhỏ

- Ảnh chụp mobile và desktop cho thấy card, chữ và CTA có thứ bậc rõ; phần RSVP dễ quét trên 390px.
- Chưa chạy kiểm tra tương phản WCAG hoặc performance tự động; nhận xét về hình ảnh không thay thế audit số đo.
- Scan detector sạch chỉ phản ánh `src/app/page.tsx`, không chứng minh toàn bộ trang không có vấn đề.

### Câu hỏi gợi mở

- Khách cần thấy countdown chính xác hay cần ưu tiên địa chỉ/map ngay trong quick facts hơn?
- Âm nhạc có nên tự phát khi mở thiệp, hay chỉ phát sau khi khách bật nút riêng?
