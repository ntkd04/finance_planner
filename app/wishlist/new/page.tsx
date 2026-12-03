import Link from "next/link";
import { WishlistForm } from "../wishlist-form";

export default function NewWishlistPage() {
  return (
    <main className="p-6 max-w-lg mx-auto">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">Thêm món đồ mới</h1>
        <Link href="/wishlist" className="text-pink-600 hover:text-pink-700 hover:underline">
          Quay lại
        </Link>
      </div>
      <WishlistForm />
    </main>
  );
}