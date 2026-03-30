import { connectDB } from "@/lib/dbConnet";
import { Book } from "@/models/Book";
import { NextResponse } from "next/server";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await connectDB();
    const book = await Book.findById(id);

    if (!book) {
      return NextResponse.json({ message: "책을 찾을 수 없습니다." }, { status: 404 });
    }

    return NextResponse.json({ message: "책을 성공적으로 불러왔습니다.", data: book }, { status: 200 });
  } catch (error) {
    console.error("책 정보 불러오기 실패:", error);
    return NextResponse.json({ message: "책 정보 불러오기 실패" }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    await connectDB();

    const updatedBook = await Book.findByIdAndUpdate(id, body, {
      new: true, // 업데이트된 후의 문서를 반환하도록 설정
      runValidators: true, // 스키마의 유효성 검사 실행
    });

    if (!updatedBook) {
      return NextResponse.json({ message: "책을 찾을 수 없습니다." }, { status: 404 });
    }

    return NextResponse.json({ message: "책이 성공적으로 수정되었습니다!", data: updatedBook }, { status: 200 });
  } catch (error) {
    console.error("책 정보 수정 실패:", error);
    return NextResponse.json({ message: "책 정보 수정 실패" }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await connectDB();
    
    const deletedBook = await Book.findByIdAndDelete(id);

    if (!deletedBook) {
      return NextResponse.json({ message: "책을 찾을 수 없습니다." }, { status: 404 });
    }

    return NextResponse.json({ message: "책이 성공적으로 삭제되었습니다!" }, { status: 200 });
  } catch (error) {
    console.error("책 삭제 중 오류 발생:", error);
    return NextResponse.json({ message: "책 삭제 실패" }, { status: 500 });
  }
}
