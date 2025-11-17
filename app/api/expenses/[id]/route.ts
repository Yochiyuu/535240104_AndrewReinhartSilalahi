import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

function getIdFromRequest(request: Request) {
  const url = new URL(request.url);
  const pathParts = url.pathname.split("/");
  return pathParts[pathParts.length - 1];
}

export async function GET(request: Request) {
  try {
    const id = getIdFromRequest(request);
    const expense = await prisma.expense.findUnique({
      where: { id: id },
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

export async function PUT(request: Request) {
  try {
    const id = getIdFromRequest(request);
    const body = await request.json();
    const updatedExpense = await prisma.expense.update({
      where: { id: id },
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

export async function DELETE(request: Request) {
  try {
    const id = getIdFromRequest(request);
    await prisma.expense.delete({
      where: { id: id },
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
