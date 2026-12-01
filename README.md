# Di Sản Võ Học Từ Thiện – Đại Lão Võ Sư Hồ Văn Lành

> **“MỘT ĐỜI TRUYỀN VÕ – MỘT ĐỜI HƯỚNG THIỆN – MUÔN ĐỜI LƯU DANH.”**

Bảo tàng số tưởng niệm **Đại lão Võ sư Từ Thiện Hồ Văn Lành (1914–2005)** – Cố Chưởng môn đời thứ VI của môn phái **Võ Lâm Tân Khánh – Bà Trà (TAKHADO)**, người sáng lập **Võ đường Từ Thiện** tại Cầu Muối (Sài Gòn).

## Kiến trúc 8 phân hệ

1. **Trang chủ (`/`):** Không gian tưởng niệm, chân dung, thông điệp, dòng thời gian tóm tắt, tư liệu nổi bật, bài viết tuyển chọn và lời tưởng nhớ.
2. **Cuộc đời và Sự nghiệp (`/cuoc-doi`):** Tiểu sử theo dòng thời gian, lọc theo 10 giai đoạn cuộc đời, kèm nguồn tham khảo và nhãn xác thực.
3. **Võ đường Từ Thiện (`/vo-duong-tu-thien`):** Lịch sử võ đường Cầu Muối, ý nghĩa đạo hiệu Từ Thiện, tinh thần giáo dục và hồi ức học trò.
4. **Di sản Võ học (`/di-san-vo-hoc`):** Nguồn gốc Võ Lâm Tân Khánh – Bà Trà, danh quyền, binh khí, bài thiệu 10 thế Đả hổ, tuyệt kỹ Xuyên tâm cước.
5. **Thế hệ Môn sinh (`/the-he-mon-sinh`):** Cây truyền thừa, tìm kiếm và lọc theo thế hệ.
6. **Thư viện Di sản (`/thu-vien-di-san`):** Trưng bày ảnh, bằng cấp, sách tài liệu, video, báo chí, kỷ vật với trình xem toàn màn hình và phóng to/thu nhỏ.
7. **Báo chí và Tư liệu (`/bao-chi-tu-lieu`):** Phân loại rõ bài viết của Võ sư Hồ Tường, bài phỏng vấn Võ sư Hồ Tường và bài báo của tác giả khác (chỉ đăng tóm tắt và liên kết bài gốc).
8. **Lưu bút và Góp tư liệu (`/luu-but-gop-tu-lieu`):** Tiếp nhận lời tưởng nhớ, kỷ niệm, ảnh, video, tài liệu và thông tin môn sinh ở trạng thái chờ duyệt.

## Khu vực Quản trị (`/quan-tri`)

- Xác thực bằng Web Crypto API (`SHA-256`), **không lưu mật khẩu hoặc khóa bí mật trong mã nguồn JavaScript**.
- Cho phép duyệt/từ chối đóng góp cộng đồng, thêm/xóa sự kiện dòng thời gian, bài viết, thư viện media, môn sinh, nguồn tham khảo và xuất/nhập bản sao lưu JSON.

## Phát triển & Triển khai GitHub Pages

```bash
npm install
npm run dev      # Chạy môi trường phát triển
npm run build    # Kiểm tra TypeScript & đóng gói thư mục dist/
```

Tệp `.github/workflows/deploy.yml` đã được cấu hình sẵn. Sau khi đẩy mã nguồn lên GitHub (nhánh `main` hoặc `master`), vào **Settings → Pages → Source: GitHub Actions** để website tự động xuất bản.
