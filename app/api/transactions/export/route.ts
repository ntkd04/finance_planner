import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await auth.api.getSession({
      headers: await headers(),
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const transactions = await prisma.transaction.findMany({
      where: { userId: session.user.id },
      orderBy: { date: "desc" },
    });

    const headersList = ["ID", "Loại", "Số tiền (VND)", "Mô tả", "Danh mục", "Ngày tạo"];
    const csvRows = [headersList.join(",")];

    for (const t of transactions) {
      const row = [
        t.id,
        t.type,
        t.amount.toString(),
        `"${t.description.replace(/"/g, '""')}"`,
        t.category,
        t.date.toISOString().split("T")[0]
      ];
      csvRows.push(row.join(","));
    }

    const csvString = csvRows.join("\n");
    const bom = "\uFEFF";

    return new NextResponse(bom + csvString, {
      status: 200,
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": 'attachment; filename="giao_dich.csv"',
      },
    });
  } catch (error) {
    console.error("Lỗi xuất CSV:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}