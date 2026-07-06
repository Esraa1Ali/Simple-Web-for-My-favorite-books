import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Home({ books, setBooks, trackViews, darkMode,setDarkMode }) {
  // تخرين بيانات حقول الإدخال عند إضافة كتاب جديد
  const [formData, setFormData] = useState({ title: '', author: '', description: '', image: '' });

  // دالة حذف الكتاب المتوافقة مع React
  const removeBook = (id) => {
    setBooks(books.filter(book => book.id !== id));
  };

  // دالة إضافة كتاب جديد وتصفير الحقول المتوافقة مع React
  const handleAddBook = (e) => {
    e.preventDefault();
    const newBook = {
      id: Date.now(), // إنشاء معرّف فريد للكتاب الجديد
      ...formData
    };
    setBooks([...books, newBook]);
    setFormData({ title: '', author: '', description: '', image: '' });
  };

  return (
    <div>
      {/* قسم الهيدر والترحيب */}
      <div className="header">
         <button
    className="theme-btn"
    onClick={() => setDarkMode(!darkMode)}
  >
    {darkMode ? "☀️" : "🌙"}
  </button>
        <h1>Welcome to My Library</h1>
        <div className="main"> 
          <h2><b>من محبة للكتب  </b></h2>
          <p>نحن هنا لنلبي شغفك بالمعرفة ونتطلع إلى أن تكون رحلتك في مكتبتنا ملهمة وممتعة.</p>
          <p>وهنا في موقعنا نحن نعتز بلغتنا العربية لذلك لن تجد إلا كتب باللغة العربية فقط</p>
        </div>
      </div>

      {/* قسم عرض الكتب ديناميكياً */}
      <div className="books">
        {books.map((book) => (
          <div className="book-item" key={book.id}>
            {/* Link في رياكت تقوم بدور وسم الـ a ولكن بدون إعادة تحميل الصفحة */}
            <Link to={`/book/${book.id}`} onClick={() => trackViews(book.id)}>
              <img src={book.image} alt={book.title} />
            </Link>
            <button onClick={() => removeBook(book.id)}>Remove</button>
          </div>
        ))}
      </div>

      {/* نموذج إضافة كتاب جديد */}
      <div className="add-book-form">
        <h2>Add a New Book</h2>
        <form onSubmit={handleAddBook}>
          <label>Title:</label><br />
          <input 
            type="text" 
            required 
            value={formData.title} 
            onChange={e => setFormData({...formData, title: e.target.value})} 
          /><br />

          <label>Author:</label><br />
          <input 
            type="text" 
            value={formData.author} 
            onChange={e => setFormData({...formData, author: e.target.value})} 
          /><br />

          <label>Description:</label><br />
          <textarea 
            value={formData.description} 
            onChange={e => setFormData({...formData, description: e.target.value})}
          ></textarea><br />

          <label>Image URL / Path:</label><br />
          <input 
            type="text" 
            required 
            placeholder="مثال: /src/assets/images/book1.jpg"
            value={formData.image} 
            onChange={e => setFormData({...formData, image: e.target.value})} 
          /><br /><br />
          
          <button type="submit">Add Book</button>
        </form>
      </div>

      {/* النص التعريفي */}
      <p className="intro-text">
        مجتمع معرفي متكامل يسعى لإضافة بعد إثرائي في عملية بيع الكتب، ونؤمن بمعنى العمل الثقافي، 
        ونهدف لتكوين قيمنا لتقربنا من قرائنا، كما نطمح لخلق علاقة تبادلية إثرائية مع كافة القراء.
      </p>

      {/* الفوتر */}
      <div className="footer">
        <h2>     " هذه العُلُومُ فَوارِدُ فاجْعَلُوا الكُتُبَ لها نِظَامًا، وهذه الأبيَاتُ شَوَارِد فَاجْعَلُوا الكُتُبَ لها زِمَامًا"           </h2>
      </div>
    </div>
  );
}