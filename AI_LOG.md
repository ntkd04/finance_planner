# AI_LOG - Nhật ký sử dụng AI

> Mức AI của bài này: Mức 3 (AI cộng tác).

| Ngày | Công cụ | Việc nhờ AI | Prompt (tóm tắt) | Kết quả dùng thế nào | Mình đã kiểm chứng / sửa gì |
|---|---|---|---|---|---|
| 02/12/2026 | ChatGPT | Setup Prisma 7 với Next.js | Hướng dẫn cấu hình Prisma 7 kết hợp BetterAuth | Sửa lỗi missing schema, thêm bảng Session | Tự tạo file schema, chạy `prisma db push --force-reset` |
| 02/12/2026 | Gemini | Viết hàm kiểm tra mốc tiết kiệm | "Viết hàm checkMilestone trả về % mốc đã đạt" | Dùng hàm thuần, dễ viết unit test | Tự viết thêm các test case bao phủ trường hợp số dư âm |
| 02/12/2026 | ChatGPT | Tạo Route Handler xuất CSV | "Code xuất file CSV từ mảng object qua NextResponse" | Áp dụng được logic tạo chuỗi CSV | Xử lý thêm BOM `\uFEFF` để Excel không bị lỗi font tiếng Việt |

## Tự đánh giá cuối bài
- **Phần mình tự làm hoàn toàn:** Cấu trúc thư mục, giao diện Tailwind, logic chặn IDOR bằng `requireUser` và `where: { id, userId }`.
- **Phần AI giúp nhiều nhất:** Các đoạn cấu hình liên quan đến Prisma 7 và BetterAuth (do đây là phiên bản mới, tài liệu chưa nhiều).
- **Một lần AI sai và cách mình phát hiện:** AI từng hướng dẫn dùng `useState` trong Server Component gây lỗi, mình phát hiện qua đọc lỗi của Next.js và đã tách ra Client Component.