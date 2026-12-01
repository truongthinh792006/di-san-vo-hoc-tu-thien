# Hướng Dẫn Bổ Sung Nội Dung & Vận Hành Bảo Tàng Số

Tài liệu này hướng dẫn gia đình, môn sinh và Ban biên tập cách bổ sung tư liệu thật (ảnh gốc, bài viết, danh sách môn sinh, bằng cấp) vào website **Di Sản Võ Học Từ Thiện – Hồ Văn Lành**.

## 1. Quy chuẩn trung thực lịch sử
- **Không tự sáng tác** sự kiện, năm tháng, giai thoại hoặc kỹ thuật võ học khi chưa có tư liệu gốc.
- Mọi thông tin chưa đủ chứng cứ đối chiếu phải giữ trạng thái `pending_verification` (**Chờ xác minh**).
- Các bài báo chỉ đăng **tóm tắt do ban biên tập viết lại**, kèm tên tác giả, cơ quan báo chí và **liên kết bài gốc**.

## 2. Cách thêm ảnh chân dung và ảnh tư liệu gốc
1. Đặt tệp ảnh đã tối ưu dung lượng (khuyến nghị `< 500 KB`, định dạng `.jpg` hoặc `.webp`) vào thư mục `public/images/` (ví dụ `public/images/chan-dung-ho-van-lanh.jpg`).
2. Vào **Khu vực Quản trị (`/quan-tri`)** → tab **Thư viện**, thêm mục mới (hoặc cập nhật trong `src/data/initialHeritageData.json`) với đường dẫn `./images/chan-dung-ho-van-lanh.jpg`.
3. Khi có mục thuộc danh mục `chan-dung` có đường dẫn ảnh hợp lệ, **Trang chủ** sẽ tự động hiển thị ảnh chân dung đó trong khung tưởng niệm.

## 3. Quy trình cập nhật vĩnh viễn cho mọi người xem
Phiên bản 1.0 sử dụng kiến trúc **Static JSON + LocalStorage** (miễn phí 100%, không phụ thuộc máy chủ ngoài):
1. Mở `/quan-tri`, thiết lập cụm mật khẩu quản trị (lần đầu) và thực hiện thêm/sửa/duyệt nội dung.
2. Chuyển sang tab **Sao lưu & Khôi phục**, nhấn **Tải tệp JSON**.
3. Ghi đè nội dung tệp vừa tải vào `src/data/initialHeritageData.json`.
4. Commit và push lên GitHub; GitHub Actions sẽ tự động build và cập nhật lên GitHub Pages sau ~1 phút.

## 4. Lộ trình nâng cấp cơ sở dữ liệu (tùy chọn về sau)
Tầng lưu trữ được trừu tượng hóa trong `src/services/storageAdapter.ts` (`HeritageStorageAdapter`). Khi muốn cho phép nhiều người dùng lưu bút trực tuyến mà không cần xuất JSON thủ công, có thể viết thêm `SupabaseStorageAdapter` hoặc `FirebaseStorageAdapter` thay thế cho `StaticLocalStorageAdapter` mà không cần sửa giao diện.
