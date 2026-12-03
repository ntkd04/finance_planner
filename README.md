# Finance Planner

Ứng dụng quản lý chi tiêu cá nhân giúp theo dõi thu chi, trực quan hóa dữ liệu bằng biểu đồ và quản lý danh sách món đồ mong muốn (wishlist).

- **Link Production:** [Điền link Vercel của bạn, VD: https://finance-planner-abc.vercel.app]
- **Tài khoản Demo:** Email: demo@example.com / Mật khẩu: password123

## Ảnh chụp màn hình
*(Chèn ảnh chụp trang Dashboard và trang Giao dịch của bạn vào đây)*

## Công nghệ sử dụng
- Next.js 16 (App Router, Turbopack)
- Prisma ORM 7 + PostgreSQL (Neon)
- Better Auth (Email + GitHub)
- Tailwind CSS
- Recharts (Biểu đồ)
- Zod, Sonner (Thông báo)

## Chạy Local
1. `npm install`
2. Tạo file `.env` dựa trên `.env.example` và điền các thông số.
3. `npx prisma db push`
4. `npx prisma generate`
5. `npm run dev`

## Chạy Kiểm thử
- Unit Test: `npx vitest run`
- E2E Test: `npx playwright test`

## Checklist Tính năng
- [x] Xác thực (Email, GitHub)
- [x] Quản lý giao dịch (Thêm, sửa, xóa)
- [x] Quản lý Wishlist (Thêm, sửa, xóa)
- [x] Dashboard & Biểu đồ tròn
- [x] Lọc dữ liệu bằng URL SearchParams
- [x] Thông báo mốc tiết kiệm (Milestone)
- [x] Tính năng mở rộng: Xuất file CSV
- [x] Bảo mật phân quyền (requireUser, lọc userId)
- [x] CI/CD với GitHub Actions

## Quyết định kỹ thuật
- Sử dụng Prisma Driver Adapter (`@prisma/adapter-pg`) để tương thích với môi trường Serverless của Vercel.
- Tối ưu UX bằng cách thay thế `alert()` mặc định bằng thư viện `sonner` để hiển thị thông báo (toast).
