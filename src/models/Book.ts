//책정보설계
import mongoose from "mongoose";

// 1. 아키텍트님의 설계도를 Mongoose 스키마로 번역
const bookSchema = new mongoose.Schema({//책의 구조를 정의
   title: { type: String, required: true },//제목 필수
   author: { type: String, required: true },//저자 필수
   publishDate: { type: Date, required: true },//출판일 필수
   genre: { type: String, required: true },//장르 필수
   summary: { type: String },//요약 선택
   price: { type: Number, required: true }
},
   { timestamps: true }//생성일,수정일 자동기록(데이터가 생성되거나 수정된 시간을 자동으로 기록해 주는 마법의 옵션!)
);

// 2. Next.js 환경을 위한 아키텍트급 안전장치 🛡️
export const Book = mongoose.models.Book || mongoose.model("Book", bookSchema); //이미 Book 모델이 있으면 재사용하고, 없으면 새로 만든다.