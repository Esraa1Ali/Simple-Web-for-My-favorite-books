import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Home({ books, setBooks, trackViews, darkMode,setDarkMode }) {
  
  const [formData, setFormData] = useState({ title: '', author: '', description: '', image: '', pages: '', type: '' });

  const removeBook = (id) => {
    setBooks(books.filter(book => book.id !== id));
  };

  const handleAddBook = (e) => {
    e.preventDefault();
    const newBook = {
      id: Date.now(),
      ...formData
    };
    setBooks([...books, newBook]);
    setFormData({ title: '', author: '', description: '', image: '', pages: '', type: '' });
  };

  return (
<div className={darkMode ? "dark-theme" : "light-theme"}>      <div className="header">
          <button
    className="theme-btn"
    onClick={() => setDarkMode(!darkMode)}
  >
    {darkMode ? "☀️" : "🌙"}
  </button>
        <h1>Welcome to My Library</h1>
        <div className="main"> 
          <h2><b>رفوف الذاكرة: كتب وروايات تركت أثراً فيني</b></h2>
          <p>مرحباً بكم في مساحتي القرائية الخاصة. هنا ليس مكتبة لبيع الكتب بل مساحة لمشاركة الكتب التي عشت بين صفحاتها وأحببتها ولا زالت تعيش في ذاكرتي   .</p>
          <p>دومًا أعتز بلغتنا العربية، ولذلك سوف ترى هنا روائع الأدب والترجمات باللغة العربية فقط.</p>
        </div>
      </div>

      {/* قسم عرض الكتب */}
      <div className="books">
        {books.map((book, index) => (
          <div className="book-card" key={book.id}>
            <Link to={`/book/${book.id}`} onClick={() => trackViews(book.id)} className="card-link">
        <div className="book-cover-wrapper">
              <img src={book.image} alt={book.title} className="main-cover"/>
            </div>
                      <div className="stars">★★★★★</div>

            </Link>
            {/* 2.  بحذف  كتاب */}
            <button className="delete-btn" onClick={() => removeBook(book.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>

      {/* 3.   عند إضافة كتاب جديد */}
      <div className="add-book-form">
        <h2>إضافة كتاب جديد </h2>
          <h5>اضف كتاب جيد وعربي!!   إذ لم تفعل سوف ألاحقك </h5>
        <form onSubmit={handleAddBook}>
          <label>اسم الكتاب:</label><br />
          <input type="text" required value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} /><br />

          <label>اسم الكاتب:</label><br />
          <input type="text" value={formData.author} onChange={e => setFormData({...formData, author: e.target.value})} /><br />

          <label>التصنيف (مثال: رواية تاريخية، أدب ):</label><br />
          <input type="text" value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} /><br />

          <label>عدد الصفحات:</label><br />
          <input type="text" value={formData.pages} onChange={e => setFormData({...formData, pages: e.target.value})} /><br />

          <label>نبذة عن الكتاب وممكن مراجعتكِ له:</label><br />
          <textarea value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})}></textarea><br />

          <label>مسار غلاف الصورة:</label><br />
          <input type="text" required placeholder="مثال: /src/assets/images/book1.jpg" value={formData.image} onChange={e => setFormData({...formData, image: e.target.value})} /><br /><br />
          
          <button type="submit" style={{ backgroundColor: '#261a0d', color: '#ac7339' }}>إضافة إلى الرف</button>
        </form>
      </div>

      {/* 4. تعديل النص التعريفي السفلي */}
      <p className="intro-text">
        مساحة معرفية متكاملة تسعى لإضافة بُعد إثرائي وتبادل الآراء حول القراءة. نؤمن بقيمة العمل الثقافي، ونهدف لتكوين مجتمع يقربنا من شغف الكلمات، ومشاركة الأفكار الملهمة مع كافة القرّاء.
      </p>

      <div className="footer">
        <h2>"هذه العُلُومُ فَوارِدُ فاجْعَلُوا الكُتُبَ لها نِظَامًا، وهذه الأبيَاتُ شَوَارِد فَاجْعَلُوا الكُتُبَ لها زِمَامًا"</h2>
      </div>
    </div>
  );
}