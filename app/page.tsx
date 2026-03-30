"use client";
import { useEffect, useState } from "react";

// 폼 데이터의 타입 정의
interface formData {
   title: string;
   author: string;
   publishDate: string;
   genre: string;
   summary: string;
   price: string;
}

// 초기 빈 폼 상태 (재사용을 위해 상수로 분리)
const EMPTY_FORM: formData = {
   title: "",
   author: "",
   publishDate: "",
   genre: "",
   summary: "",
   price: "",
};

export default function Home() {
   const [formData, setFormData] = useState<formData>(EMPTY_FORM);     // 1. 상태(State) 관리 바구니들
   const [books, setBooks] = useState([]); // 📦 서버에서 가져온 책 목록을 담을 바구니
   const [editingId, setEditingId] = useState<string | null>(null); // 현재 수정 중인 책의 ID

   // 2. 서버에서 책 목록 가져오기 (GET)
   const fetchBooks = async () => {
      try {
         const response = await fetch("/api/books");
         const result = await response.json();
         if (response.ok) {
            setBooks(result.data); // 📦 가져온 데이터를 리액트 상태 (state) 바구니에 저장합니다.(바구니에 최신 데이터 담기)
         }
      } catch (error) {
         console.error("책 목록 불러오기 중 오류 발생:", error);
      }
   }
   // 3. 페이지가 처음 켜질 때 한 번만 목록 불러오기
   useEffect(() => { fetchBooks(); }, [])//[]:이것은 "화면이 처음 켜질 때 딱 한 번만 실행해줘!"라는 뜻입니다.




   // 사용자가 입력할 때마다 바구니(formData) 업데이트
   const handleChange = (
      e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
   ) => {
      // e.target.name을 이용해 어떤 칸이 바뀌었는지 파악하고 값을 넣습니다.
      setFormData({ ...formData, [e.target.name]: e.target.value });
   };

   // 버튼을 눌렀을 때 수정 모드로 변경
   const handleEditClick = (book: any) => {
      setEditingId(book._id);
      setFormData({
         title: book.title,
         author: book.author,
         publishDate: book.publishDate ? new Date(book.publishDate).toISOString().split('T')[0] : "",
         genre: book.genre,
         summary: book.summary || "",
         price: book.price ? book.price.toString() : "",
      });
   };

   // 수정 취소
   const handleCancelEdit = () => {
      setEditingId(null);
      setFormData(EMPTY_FORM);
   };

   // 5. 새로운 책 등록하기 (POST) 및 기존 책 수정 (PUT)
   // 폼 제출 핸들러 (async로 선언해서 await를 사용할 수 있게 함)
   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => { //e는 이벤트 객체 
      e.preventDefault(); // 브라우저 기본 제출 동작(페이지 새로고침) 막기

      try {
         const url = editingId ? `/api/books/${editingId}` : "/api/books";
         const method = editingId ? "PUT" : "POST";

         const response = await fetch(url, {
            method,
            headers: {
               "Content-Type": "application/json",
            },
            body: JSON.stringify(formData), // 바구니의 데이터를 JSON 문자열로 변환해서 전송
         });

         if (response.ok) {
            // response.ok === true  →  상태 코드 200~299  →  성공!
            alert(editingId ? "책이 성공적으로 수정되었습니다!" : "책이 성공적으로 저장되었습니다!");
            setFormData(EMPTY_FORM); // 폼 비우고 최신 목록 다시 불러오기
            setEditingId(null); // 수정 상태 초기화
            fetchBooks(); // 데이터 갱신
         }
      } catch (error) {
         console.error("책 등록/수정 중 오류 발생:", error);
      }
   };





   // 3. 특정 책 삭제하는 함수
   const handleDelete = async (id: string) => {
      if (!confirm("정말 삭제하시겠습니까?")) return;//취소하면 함수 종료

      try {
         const response = await fetch(`/api/books/${id}`, {
            method: "DELETE",
         });

         if (response.ok) {
            alert("책이 성공적으로 삭제되었습니다!");
            fetchBooks();//삭제 후 목록 새로고침
         } else {
            alert("책 삭제 실패");
         }
      } catch (error) {
         console.error("책 삭제 중 오류 발생:", error);
      }
   };

   return (
      <main style={{ padding: "20px" }}>
         <h1>📚 도서 관리 대시보드</h1>

         {/* 등록 폼 영역 */}

         <form onSubmit={handleSubmit} style={{ marginBottom: "40px", display: "flex", gap: "10px" }}>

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

            <div style={{ display: "flex", gap: "10px", alignItems: "flex-end" }}>
               <button type="submit">{editingId ? "수정완료" : "등록"}</button>
               {editingId && (
                  <button type="button" onClick={handleCancelEdit}>
                     취소
                  </button>
               )}
            </div>
         </form>
         <hr />
         {/* 리스트 출력 영역 */}
         <h2>저장된 도서 목록</h2>
         <ul>
            {books.map((book: any) => (
               <li key={book._id} style={{ marginBottom: "10px" }}>
                  <strong>{book.title}</strong> - {book.author} ({book.genre})
                  {/* 삭제 버튼 연결! */}
                  <button
                     onClick={() => handleEditClick(book)}
                     style={{ marginLeft: "10px", color: "blue", cursor: "pointer" }}
                  >
                     수정 ✏️
                  </button>
                  <button
                     onClick={() => handleDelete(book._id)}
                     style={{ marginLeft: "10px", color: "red", cursor: "pointer" }}
                  >
                     삭제 🗑️
                  </button>
               </li>
            ))}
         </ul>
      </main>
   );
}