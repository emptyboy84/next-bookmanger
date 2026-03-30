export default function RootLayout({ children }: { children: React.ReactNode }) {
   return (
      <html lang="ko">
         <body>
            {/* 우리가 만든 page.tsx 화면이 이 children 자리에 쏙 들어갑니다! */}

            {children}
         </body>
      </html>
   )
}