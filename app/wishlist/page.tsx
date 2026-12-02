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
      <h1 className="text-xl font-bold mb-4">Danh sách món muốn mua</h1>

      {items.length === 0 ? (
        <p>Chưa có món nào trong wishlist.</p>
      ) : (
        <ul className="mt-6 space-y-4">
          {items.map((item) => (
            <li
              key={item.id}
              className="border p-4 rounded flex justify-between items-center"
            >
              <div>
                <p><strong>{item.name}</strong></p>
                <p>Giá: {formatVND(item.cost)}</p>
                <p>Mức ưu tiên: {item.priority}</p>
              </div>
              
              <WishlistActions 
                item={{
                  id: item.id,
                  name: item.name,
                  cost: item.cost,
                  priority: item.priority as "LOW" | "MEDIUM" | "HIGH"
                }} 
              />
              
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
