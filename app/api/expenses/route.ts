// /app/api/expenses/route.ts
import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

// Buat satu instance PrismaClient untuk digunakan
const prisma = new PrismaClient();

// [Soal 3c] API Route - GET (Read All)
// Fungsi ini akan mengambil SEMUA data expenses
export async function GET() {
  try {
    const expenses = await prisma.expense.findMany({
      orderBy: { createdAt: "desc" }, // Urutkan dari yg terbaru
    });
    return NextResponse.json(expenses);
  } catch (error) {
    return NextResponse.json(
      { error: "Gagal mengambil data" },
      { status: 500 }
    );
  }
}

// [Soal 3c] API Route - POST (Create)
// Fungsi ini untuk membuat data expense BARU
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newExpense = await prisma.expense.create({
      data: {
        deskripsi: body.deskripsi,
        jumlah: body.jumlah,
        kategori: body.kategori,
      },
    });
    return NextResponse.json(newExpense, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Gagal membuat data" }, { status: 500 });
  }
}
