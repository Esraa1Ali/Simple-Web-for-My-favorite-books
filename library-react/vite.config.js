import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // نكتب اسم المستودع وبجانبه اسم المجلد الفرعي لكي يتعرف غيت هاب على مسار الصور والملفات بدقة
  base: '/Simple-Web-for-My-favorite-books/library-react/',
})
