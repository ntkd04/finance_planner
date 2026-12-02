import { prisma } from "../lib/prisma";

async function main() {
  // Xóa dữ liệu cũ nếu có
  await prisma.transaction.deleteMany({});
  await prisma.wishlistItem.deleteMany({});
  await prisma.user.deleteMany({});

  // Tạo user demo
  const user = await prisma.user.create({
    data: {
      email: "demo@phy10615.vn",
      name: "Sinh viên demo",
    },
  });

  // Tạo sample giao dịch
  await prisma.transaction.createMany({
    data: [
      {
        userId: user.id,
        type: "INCOME",
        amount: 10000000,
        description: "Lương tháng 11",
        category: "SALARY",
        date: new Date("2026-11-01"),
      },
      {
        userId: user.id,
        type: "EXPENSE",
        amount: 2500000,
        description: "Tiền ăn",
        category: "FOOD",
        date: new Date("2026-11-05"),
      },
      // thêm giao dịch mẫu tùy ý
    ],
  });

  // Tạo sample wishlist
  await prisma.wishlistItem.createMany({
    data: [
      {
        userId: user.id,
        name: "Máy tính mới",
        cost: 20000000,
        priority: "HIGH",
      },
      {
        userId: user.id,
        name: "Điện thoại",
        cost: 10000000,
        priority: "MEDIUM",
      },
    ],
  });
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

