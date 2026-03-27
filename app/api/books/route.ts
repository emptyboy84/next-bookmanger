import { connectDB } from "@/lib/dbConnet";
import { Book } from "@/models/Book";
import { NextResponse } from "next/server";


//POST: 새 책 등록
export async function POST(request: Request) {
   try {
      // 1. 프론트엔드(화면)에서 보낸 데이터(책 정보) 꺼내기
      const body = await request.json();

      // 2. 몽고디비 창고 문 열기 (우리가 만든 만능 열쇠 사용!)
      await connectDB();
      // 3. 설계도(Book)에 맞춰서 새로운 책 데이터 만들기 & 창고에 저장!
      const newBook = await Book.create(body);
      // 4. 성공적으로 저장됐다고 프론트엔드에 응답 보내기 (상태 코드 201: Created)
      return NextResponse.json({ message: "책이 성공적으로 저장되었습니다!", data: newBook }, { status: 201 });

   } catch (error) {
      // 혹시라도 에러가 나면 터미널에 에러 내용 띄우고 실패 응답 보내기
      console.error("책 등록 중 오류 발생:", error);
      return NextResponse.json({ message: "책 등록 실패" }, { status: 500 });
   }
}

// GET 요청을 처리하는 함수 (창고에 있는 모든 책 불러오기)
export async function GET(request: Request) {
   try {
      // 1. 창고 문 열기
      await connectDB();
      // 2. 창고(Book 모델)에 있는 p모든 책 데이터를 싹 다 가져오기
      // find() 괄호 안을 {}로 비워두면 "조건 없이 전부 다 가져와!"라는 뜻입니다.
      const allBooks = await Book.find({});//몽구스에게 데이터를 찾아달라고 명령하는 아주 강력한 함수

      // 3. 프론트엔드에 책 목록 보내주기 (상태 코드 200: OK)
      return NextResponse.json({ message: "책 목록을 성공적으로 불러왔습니다!", data: allBooks }, { status: 200 });

   }
   catch (error) {
      console.error("책 목록 불러오기 중 오류 발생:", error);
      return NextResponse.json({ message: "책 목록 불러오기 실패" }, { status: 500 });
   }



}