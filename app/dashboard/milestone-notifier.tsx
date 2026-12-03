"use client";

import { useEffect } from "react";
import { toast } from "sonner";
import { checkMilestone } from "@/lib/finance";

type WishlistItem = {
  id: string;
  name: string;
  cost: number;
};

export function MilestoneNotifier({
  balance,
  wishlistItems,
}: {
  balance: number;
  wishlistItems: WishlistItem[];
}) {
  useEffect(() => {
    wishlistItems.forEach((item) => {
      const storageKey = `notified_milestones_${item.id}`;
      const saved = localStorage.getItem(storageKey);
      const notified: number[] = saved ? JSON.parse(saved) : [];

      const newMilestone = checkMilestone(balance, item.cost, notified);

      if (newMilestone !== null) {
        if (newMilestone === 100) {
          toast.success(`Tuyệt vời! Bạn đã tiết kiệm đủ 100% để mua "${item.name}"!`, {
            duration: 5000,
          });
        } else {
          toast.success(`Cố lên! Bạn đã tiết kiệm được ${newMilestone}% cho "${item.name}"!`, {
            duration: 5000,
          });
        }

        const updatedNotified = [...notified, newMilestone];
        localStorage.setItem(storageKey, JSON.stringify(updatedNotified));
      }
    });
  }, [balance, wishlistItems]);

  return null;
}