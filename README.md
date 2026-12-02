# Finance Planner App

Ứng dụng quản lý chi tiêu cá nhân, giúp theo dõi thu nhập, chi tiêu và lập danh sách mong muốn (wishlist).

## Công nghệ sử dụng
- **Framework:** Next.js 16 (App Router, Turbopack)
- **Database:** PostgreSQL (Neon), Prisma ORM (v7)
- **Authentication:** BetterAuth
- **Styling:** Tailwind CSS
- **Testing:** Vitest (Unit/Component), Playwright (E2E)

## Cài đặt
1. Clone repo: `git clone <link-repo>`
2. Cài dependencies: `npm install`
3. Tạo file `.env` và thêm `DATABASE_URL`, `BETTER_AUTH_SECRET`.
4. Chạy migrate database: `npx prisma db push`
5. Chạy dev: `npm run dev`

## Tài khoản Demo
- Email: `demo@example.com`
- Mật khẩu: `password123`

## Các quyết định kỹ thuật
- Sử dụng Prisma 7 kết hợp BetterAuth đòi hỏi cấu hình Driver Adapter (PrismaPg) để tương thích với môi trường Edge/Serverless của Next.js.
- Tách biệt hoàn toàn logic Validation (Zod) ra khỏi UI để dễ dàng test.

## Giới hạn
- Chưa hỗ trợ xuất báo cáo ra PDF/Excel.
- Chưa có tính năng nhắc nhở thanh toán tự động.
