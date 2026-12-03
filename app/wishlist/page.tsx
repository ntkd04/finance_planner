import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireUser } from "@/lib/dal";
import { formatVND } from "@/lib/finance";
import { WishlistActions } from "./wishlist-actions";

export const dynamic = "force-dynamic";

export default async function WishlistPage() {
  const user = await requireUser();
  const items = await prisma.wishlistItem.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="p-6 max-w-lg mx-auto">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-bold">Danh sách món muốn mua</h1>
        <Link
          href="/wishlist/new"
          className="bg-pink-500 text-white px-4 py-2 rounded hover:bg-pink-600 text-sm font-semibold"
        >
          + Thêm mới
        </Link>
      </div>

      {items.length === 0 ? (
        <p className="text-gray-500 text-center py-10 border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300 rounded">
          Chưa có món nào trong wishlist.
        </p>
      ) : (
        <ul className="mt-6 space-y-4">
          {items.map((item) => (
            <li
              key={item.id}
              className="border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-300 p-4 rounded flex justify-between items-center shadow-sm bg-white/80 backdrop-blur-md border-pink-100"
            >
              <div>
                <p><strong>{item.name}</strong></p>
                <p className="text-sm text-gray-600">Giá: {formatVND(item.cost)}</p>
                <p className="text-xs text-gray-500">Mức ưu tiên: {item.priority}</p>
              </div>
              <WishlistActions
                item={{
                  id: item.id,
                  name: item.name,
                  cost: item.cost,
                  priority: item.priority as "LOW" | "MEDIUM" | "HIGH",
                }}
              />
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
