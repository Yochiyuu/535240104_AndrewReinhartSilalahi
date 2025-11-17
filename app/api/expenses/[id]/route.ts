// /app/api/expenses/[id]/route.ts
import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

// [BARU] API Route - GET (Read One)
// Fungsi ini untuk mengambil SATU data spesifik berdasarkan ID
// (Penting untuk halaman Edit nanti)
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const expense = await prisma.expense.findUnique({
      where: { id: params.id },
    });
    if (!expense) {
      return NextResponse.json(
        { error: "Data tidak ditemukan" },
        { status: 404 }
      );
    }
    return NextResponse.json(expense);
  } catch (error) {
    return NextResponse.json(
      { error: "Gagal mengambil data" },
      { status: 500 }
    );
  }
}

// [Soal 3c] API Route - PUT (Update/Edit)
// Fungsi ini untuk meng-update data berdasarkan ID
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const updatedExpense = await prisma.expense.update({
      where: { id: params.id },
      data: {
        deskripsi: body.deskripsi,
        jumlah: body.jumlah,
        kategori: body.kategori,
      },
    });
    return NextResponse.json(updatedExpense);
  } catch (error) {
    return NextResponse.json(
      { error: "Gagal mengupdate data" },
      { status: 500 }
    );
  }
}

// [Soal 3c] API Route - DELETE
// Fungsi ini untuk menghapus data berdasarkan ID
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.expense.delete({
      where: { id: params.id },
    });
    return NextResponse.json(
      { message: "Data berhasil dihapus" },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { error: "Gagal menghapus data" },
      { status: 500 }
    );
  }
}
