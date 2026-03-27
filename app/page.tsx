"use client";
import { useState } from "react";

// 폼 데이터의 타입 정의
interface FormData {
   title: string;
   author: string;
   publishDate: string;
   genre: string;
   summary: string;
   price: string;
}

// 초기 빈 폼 상태 (재사용을 위해 상수로 분리)
const EMPTY_FORM: FormData = {
   title: "",
   author: "",
   publishDate: "",
   genre: "",
   summary: "",
   price: "",
};

export default function Home() {
   // 책 정보를 담을 빈 바구니(상태) 만들기
   const [formData, setFormData] = useState<FormData>(EMPTY_FORM);

   // 사용자가 입력할 때마다 바구니(formData) 업데이트
   const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
   ) => {
      // e.target.name을 이용해 어떤 칸이 바뀌었는지 파악하고 값을 넣습니다.
      setFormData({ ...formData, [e.target.name]: e.target.value });
   };

   // 폼 제출 핸들러 (async로 선언해서 await를 사용할 수 있게 함)
   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault(); // 브라우저 기본 제출 동작(페이지 새로고침) 막기

      try {
         // 우리가 만든 POST API 주소로 데이터를 보냅니다.
         const response = await fetch("/api/books", {
            method: "POST",
            headers: {
               "Content-Type": "application/json",
            },
            body: JSON.stringify(formData), // 바구니의 데이터를 JSON 문자열로 변환해서 전송
         });

         if (response.ok) {
            // response.ok === true  →  상태 코드 200~299  →  성공!
            alert("책이 성공적으로 저장되었습니다!");
            setFormData(EMPTY_FORM); // 저장 성공 후 입력 칸 비우기
         } else {
            alert("책 저장 실패");
         }
      } catch (error) {
         console.error("책 등록 중 오류 발생:", error);
         alert("서버와 통신 중 에러가 발생했습니다.");
      }
   };

   return (

      <main style={{ padding: "20px" }}>
         <h1>📚 도서 관리 대시보드</h1>

         <form onSubmit={handleSubmit}>
            <div>
               <label htmlFor="title">제목 *</label>
               <input
                  id="title"
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
               />
            </div>

            <div>
               <label htmlFor="author">저자 *</label>
               <input
                  id="author"
                  type="text"
                  name="author"
                  value={formData.author}
                  onChange={handleChange}
                  required
               />
            </div>

            <div>
               <label htmlFor="publishDate">출판일 *</label>
               <input
                  id="publishDate"
                  type="date"
                  name="publishDate"
                  value={formData.publishDate}
                  onChange={handleChange}
                  required
               />
            </div>

            <div>
               <label htmlFor="genre">장르 *</label>
               <input
                  id="genre"
                  type="text"
                  name="genre"
                  value={formData.genre}
                  onChange={handleChange}
                  required
               />
            </div>

            <div>
               <label htmlFor="price">가격 *</label>
               <input
                  id="price"
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
               />
            </div>

            <div>
               <label htmlFor="summary">요약</label>
               <textarea
                  id="summary"
                  name="summary"
                  value={formData.summary}
                  onChange={handleChange}
               />
            </div>

            <button type="submit">책 저장하기</button>
         </form>
      </main>
   );
}