---
name: Wedding Site
description: Ceremony Folio — a quiet paper-and-green wedding invitation.
colors:
  paper: "#f7f8f3"
  ink: "#26352e"
  muted: "#58645d"
  accent: "#65744f"
  photo-slot: "#d9ded5"
  border: "#d3d9d1"
typography:
  display:
    fontFamily: "Palatino Linotype, Palatino, Georgia, serif"
    fontSize: "clamp(2.6rem, 8vw, 5rem)"
    fontWeight: 500
    lineHeight: 0.98
    letterSpacing: "-0.055em"
  body:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.7
rounded:
  sm: "0px"
  md: "2px"
  lg: "4px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "32px"
  xl: "64px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "12px 24px"
  divider:
    color: "{colors.border}"
    width: "1px"
---

# Design System: Ceremony Folio

## Creative direction

Bản thiết kế B tạo cảm giác một tờ chương trình cưới được in trên giấy sáng: bố cục biên tập, chữ serif cho tên và tiêu đề, sans-serif dễ đọc cho thông tin, đường kẻ mảnh và khoảng trắng rộng. Màu xanh olive chỉ dùng làm điểm nhấn; không dùng glow, glassmorphism hay hiệu ứng trang trí.

## Palette

- **Paper** `#f7f8f3`: nền chính.
- **Ink** `#26352e`: tiêu đề, nội dung và nút chính.
- **Muted** `#58645d`: nội dung phụ và nhãn.
- **Accent** `#65744f`: nhãn, liên kết và dấu nhấn.
- **Photo slot** `#d9ded5`: vùng ảnh trung tính có nhãn cho tới khi có ảnh cưới thật.
- **Border** `#d3d9d1`: đường phân cách.

Văn bản thường đạt tương phản tối thiểu 4.5:1 trên nền paper; giữ focus ring rõ khi điều hướng bàn phím.

## Typography and layout

- Display: system serif (`Palatino Linotype`, `Palatino`, `Georgia`), dành cho tên đôi và tiêu đề.
- Body: system sans (`Arial`, `Helvetica`), không tải font bên ngoài.
- Desktop cover chia hai cột; ảnh ở bên phải. Mobile xếp ảnh trước, nội dung sau.
- Nội dung logistics dùng lưới và danh sách phân cách bằng đường kẻ; tránh card nổi, viền bo lớn, bóng và gradient.
- Chuyển động không cần thiết; tôn trọng `prefers-reduced-motion`.

## Components

- CTA chính: nền ink, chữ paper, góc vuông, vùng chạm tối thiểu 44px.
- Liên kết chỉ đường mở Google Maps và có nhãn mô tả.
- Ảnh hero hiện là placeholder phẳng, có nhãn nhìn thấy được và tên truy cập; không dùng ảnh cũ thay thế.
