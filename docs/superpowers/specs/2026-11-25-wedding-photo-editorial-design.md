# Thiệp cưới photo-led editorial — đề xuất thiết kế

**Trạng thái:** bản đề xuất để duyệt; chưa được phép sửa giao diện sản phẩm.

## Mục tiêu

Thay cách trình bày hiện tại bằng một thiệp cưới giàu cá tính hơn, nhưng giúp gia đình và khách mời tìm nhanh ngày giờ, địa điểm/chỉ đường và RSVP trên điện thoại. Hướng đã chọn cho vòng mockup: **photo-led editorial**.

## Phạm vi và nội dung giữ nguyên

- Restyle toàn bộ trang mời `/` và hệ trình bày liên quan.
- Giữ nguyên tên, ngày giờ, lịch trình, hai địa chỉ và link bản đồ, lời mời, FAQ, RSVP và cơ chế Google Sheets.
- Ảnh hero hiện tại là ảnh mẫu. Không lấy màu sắc, motif hay tuyên bố thương hiệu từ ảnh này. Mockup dùng một ô ảnh thay thế được, không giả là ảnh thật.
- Không sửa API, dữ liệu sự kiện, copy sự kiện, cấu hình, hoặc deploy.

## Định hướng đã chọn

Một bố cục editorial lấy ảnh cưới thật làm điểm nhớ khi ảnh được cung cấp; tên cặp đôi, ngày cưới và RSVP vẫn đọc được ngay trên màn đầu. Lịch, địa điểm, chỉ đường và RSVP đứng trước các phần kể chuyện dài. Bỏ cảm giác các khối navy lặp; palette và type sẽ được chốt qua mockup, không suy từ ảnh placeholder.

## Các cách đã cân nhắc

1. **Photo-led editorial — chọn cho mockup:** ảnh và thông tin có thứ bậc rõ, tạo bản sắc mà không che khuất tác vụ khách mời.
2. **Cinematic story — không chọn:** hiệu ứng và các chương ảnh có thể ấn tượng, nhưng tăng chi phí tải/chuyển động và làm lịch, đường đi khó tìm.
3. **Minimal information-first — không chọn:** dễ quét thông tin, nhưng chưa đủ không gian kể câu chuyện và thể hiện tính riêng của thiệp.

## Cổng duyệt trước khi build

- Dựng 3 mockup cùng hướng photo-led editorial; mỗi mockup có slot ảnh placeholder rõ ràng, desktop và mobile.
- Chỉ dùng dữ kiện đã xác nhận; không dùng ảnh mẫu làm bằng chứng màu/thương hiệu.
- Người dùng chọn một mockup và ghi feedback thị giác cụ thể. Reviewer độc lập đánh giá từ zero context trước build.
- Acceptance: tên/ngày/CTA RSVP đọc rõ ở màn đầu; khách tìm lịch, hai địa chỉ/link bản đồ và RSVP nhanh trên mobile; không phát sinh lỗi overflow, focus, reduced-motion hoặc tương phản.
- Chưa sửa source cho tới khi bản thiết kế này và mockup được duyệt riêng.

## Tham khảo đã xem

- Awwwards — [Wedding Invitation | Y & T](https://www.awwwards.com/sites/wedding-invitation-y-t), [live site](https://wedding.s-tmro.com/): ảnh kiến trúc lớn, ngày và điều hướng đặt trong bố cục editorial.
- Awwwards — [Susie & Jay](https://www.awwwards.com/sites/susie-jay-a-journey-of-love), [live site](https://wedding.jongjeonglee.com/): tham khảo kể chuyện theo chương; không bê nguyên motion.
- [Annie & Tommy trên Joy](https://withjoy.com/annieandtommy/): website cưới thật, ảnh và thông tin/CTA có phân cấp rõ.
- Inspo photographic/editorial: [UAL](https://arts.ac.uk/), [BASIC/DEPT.](https://basicagency.com/), [BBC Earth](https://bbcearth.com/), [Audo](https://audocph.com/). Chỉ tham khảo bố cục/đặt ảnh, không sao chép hệ nhận diện.
