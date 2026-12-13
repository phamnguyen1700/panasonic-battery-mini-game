# Đấu trường kiến thức Pin Panasonic

## Chạy dự án

- Cài dependencies: `pnpm install` (hoặc `npm install`)
- Chạy môi trường phát triển: `pnpm dev` / `npm run dev`
- Tạo bản static: `pnpm build` / `npm run build`
- Xem thử bản build: `pnpm preview` / `npm run preview`

Bản production được xuất vào thư mục `dist/`, có thể triển khai như static site trên Cloudflare Pages.

## Thay mock assets

Ảnh và SVG nằm trong `public/mock-assets/`. Các đường dẫn sản phẩm và linh vật được khai báo tại `src/features/welcome/index.tsx`; đường dẫn các lớp mũ nằm tại `src/features/magic-hat/index.tsx`; hình nền sân khấu và video mẫu nằm trong feature tương ứng. Thay file tại đúng đường dẫn hoặc cập nhật cấu hình của feature; game engine không cần thay đổi. Sản phẩm Super Saver Alkaline hiện dùng cùng ảnh tham khảo Alkaline để làm asset tạm.

## Thay nội dung câu hỏi

Sửa `mockQuestions` trong `src/features/quiz/index.tsx`. Mỗi pin có hai câu hỏi, mỗi câu có bốn lựa chọn A–D và một đáp án đúng. Nội dung hiện tại là câu hỏi an toàn pin dạng mẫu, không phải thông tin giới thiệu sản phẩm chính thức.

## Dùng video thật

Đặt video tương ứng trong `public/mock-assets/videos/`, cập nhật `videoPaths` tại `src/features/video/index.tsx`, rồi chuyển `useMockVideo` thành `false`. Video dùng native HTML5 player, `playsInline`, `preload="metadata"` và chỉ tải video của sản phẩm đang chọn. Nếu tự chạy bị chặn, giao diện sẽ hiện nút phát thủ công.

## Điều chỉnh animation

Nhịp mở mũ được cấu hình trong `timing` tại `src/features/magic-hat/components/MagicHatStage.tsx`. Các chuyển cảnh, nhịp sản phẩm, quiz và kết quả dùng GSAP ở component tương ứng. Tôn trọng `prefers-reduced-motion`.

## Triển khai Cloudflare

Chạy `pnpm build` hoặc `npm run build`, sau đó cấu hình Cloudflare Pages để phục vụ thư mục output `dist/`. Không cần backend, API hoặc biến môi trường.
