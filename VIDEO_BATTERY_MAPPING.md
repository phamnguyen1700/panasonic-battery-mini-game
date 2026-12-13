# Đối chiếu video và pin

Tài liệu này là nguồn đối chiếu cho việc gắn video với pin trong mini game. Khi đổi tên video, thay pin, hoặc sửa mapping, hãy cập nhật cả tài liệu này, `src/game/batteryTopics.ts` và `src/features/video/index.tsx`.

## Mapping đang dùng

| Battery ID | Tên pin trên UI | Đề tài video | File trong `public/videos` | Mức độ xác nhận và căn cứ |
|---|---|---|---|---|
| `evolta` | Evolta | Pin mạnh nhất | `evolta-pin-manh-nhat.mp4` | **Cao.** Video thử nghiệm khóa cửa điện tử; biểu đồ so sánh cho thấy Panasonic Evolta có số lần sử dụng cao nhất trong các pin được hiển thị. |
| `alkaline` | Alkaline | Bảo vệ thiết bị, bền bỉ dài lâu | `alkaline-bao-ve-thiet-bi.mp4` | **Cao.** Khung hình cuối nêu rõ Panasonic Alkaline, thiết kế bảo vệ và độ bền lâu. |
| `super-saver-alkaline` | Super Saver Alkaline | Tin cậy qua thời gian | `super-saver-alkaline-tin-cay-qua-thoi-gian.mp4` | **Thấp / cần xác nhận.** Video kể lịch sử và độ tin cậy của thương hiệu Panasonic nói chung; chưa thấy Super Saver Alkaline được nêu rõ. Đây là ghép tạm để đủ sáu pin và sáu video. |
| `eneloop-pro` | eneloop pro | Chọn pin phù hợp với thiết bị | `eneloop-pro-chon-pin-dung-thiet-bi.mp4` | **Trung bình.** Video nói về việc chọn pin tương thích với thiết bị; chưa xác nhận eneloop pro xuất hiện hoặc được gọi tên trong nội dung. |
| `eneloop` | eneloop | An toàn với môi trường | `eneloop-an-toan-moi-truong.mp4` | **Trung bình / cần xác nhận.** Video nói về việc hạn chế chì, cadmium và thủy ngân, nhưng hình ảnh có Panasonic NEO và Extra Heavy Duty; không xác nhận riêng dòng eneloop. |
| `button-cell` | Pin nút | An toàn cho trẻ em | `button-cell-an-toan-cho-tre-em.mp4` | **Cao.** Video nói trực tiếp về pin cúc áo lithium CR2032 và nguy cơ trẻ nuốt phải; có nhắc Double Child Guard. |

## Quy tắc cho dev

- `Battery ID` phải có mặt trong `BATTERY_TOPICS` tại `src/game/batteryTopics.ts` và khớp với key trong `videoPaths` tại `src/features/video/index.tsx`.
- File được phục vụ từ `public/videos`, nên đường dẫn trong code có dạng `/videos/<tên-file>`.
- Không suy ra rằng video đã xác nhận sản phẩm chỉ từ tên file. Hai mapping mức **Thấp / cần xác nhận** và các mapping mức **Trung bình** cần được đối chiếu với nội dung đầy đủ hoặc brief chiến dịch trước khi dùng như tuyên bố sản phẩm.
- Tiêu đề trên màn hình mũ và màn hình video lấy từ cùng `BATTERY_TOPICS`; giữ định dạng `Tên pin - Đề tài`.
- Nếu thay đổi mapping, cập nhật bảng này, `BATTERY_TOPICS` và `videoPaths` cùng lúc.

## Trạng thái triển khai

Sau khi random được pin, tiêu đề chuyển thành `Tên pin - Đề tài` trên màn hình chiếc mũ và giữ nguyên khi sang màn hình video. Video phát tự động, âm lượng đặt mức tối đa, không hiện bộ điều khiển và chặn tua.

Hiện game dùng video thật (`useMockVideo = false`). Sáu video đã được đổi tên theo mapping ở trên. Ba mapping còn cần xác nhận rõ nhất là `super-saver-alkaline`, `eneloop-pro` và `eneloop`.


## Câu hỏi theo đề tài

Nội dung câu hỏi, lựa chọn và đáp án đúng được lưu tập trung tại `src/features/quiz/questions.ts`. Mỗi `BatteryId` ánh xạ tới đúng một câu hỏi; khi trả lời xong câu đó, game hiển thị kết quả. Hai dạng kéo thả trong brief được chuyển thành câu trắc nghiệm chọn cách sắp xếp/ghép phù hợp để dùng với màn quiz hiện tại.
