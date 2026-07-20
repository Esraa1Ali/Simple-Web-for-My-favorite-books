import React from 'react';
import { useParams, Link } from 'react-router-dom';

export default function BookDetails({ books, darkMode }) {
  // useParams تلتقط رقم الـ id المكتوب في رابط الصفحة الحالي
  const { id } = useParams(); 
  
  // البحث عن الكتاب المطابق للرقم داخل مصفوفة الكتب
  const book = books.find(b => b.id.toString() === id.toString());

  // رسالة أمان في حال لم يتم العثور على الكتاب
  if (!book) {
    return <div style={{ textAlign: 'center', padding: '50px', fontSize: '22px' }}>عذراً، هذا الكتاب غير موجود في المكتبة!</div>;
  }

  return (
    <div className={darkMode ? "dark-theme" : "light-theme"} style={{ maxWidth: '800px', margin: '50px auto', padding: '20px', background: '#f5ebe0', display: 'flex', gap: '30px', borderRadius: '24px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', direction: 'rtl' }}>
      {/* عرض صورة الكتاب */}
      <img src={book.image} alt={book.title} style={{ width: '250px', height: '380px', objectFit: 'cover', borderRadius: '5px', boxShadow: '0 10px 30px rgba(95,77,53,0.15)' }} />
      
      {/* تفاصيل ونبذة الكتاب */}
      <div style={{ flex: 1, textAlign: 'right' }}>
        <h1 style={{ color: '#5f4d35', marginTop: '0' }}>{book.title}</h1>
        <p style={{ fontSize: '16px', color: '#5f4d35' }}><strong> الكاتب:</strong> {book.author || "غير محدد"}</p>
        <p style={{ fontSize: '16px', color: '#5f4d35' }}><strong> عدد الصفحات:</strong> {book.pages || "غير محدد"}</p>
        <p style={{ fontSize: '16px', color: '#5f4d35' }}><strong> التصنيف:</strong> {book.type || "غير محدد"}</p>


        <hr style={{ border: '0', borderTop: '1px solid #e3d5ca', margin: '20px 0' }} />
        <h3 style={{ color: '#634f3a' }}>نبذة عن الكتاب:</h3>
        <p style={{ fontSize: '18px', lineHeight: '1.6', color: '#333' }}>
          {book.description || "لا توجد نبذة متوفرة لهذا الكتاب حالياً."}
        </p>
        
        {/* زر العودة للمكتبة */}
        <Link to="/" style={{ display: 'inline-block', marginTop: '25px', padding: '10px 20px', backgroundColor: '#7f5539', color: '#f5ebe0', textDecoration: 'none', borderRadius: '24px', fontWeight: 'bold' }}>
          العودة للمكتبة
        </Link>
      </div>
    </div>
  );
}