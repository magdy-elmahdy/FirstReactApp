import './App.css';
import { useState } from 'react';
import CourseCard from './components/CourseCard';
import Header from './components/layout/header';
import Footer from './components/layout/footer';
import courses from './data/courses';
import Stats from './components/CourseStats';
import Counter from './components/layout/Counter';

function App() {
  const [userName, setUserName] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [isSpecialFilter, setIsSpecialFilter] = useState(false);

  // دمج الفلاتر في سلسلة واحدة + تصحيح شرط العرض
  const filteredCourses = courses
    .filter(item => item.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter(item => {
      if (typeFilter === 'free') return !item.price || item.price === 0;
      if (typeFilter === 'paid') return item.price > 0;
      return true;
    })
    .filter(item => (isSpecialFilter ? item.isSpecial : true));
    // All Filtered Courses
    // مبدأ اطير العناصر اللي انا مش عاوزها 
    const allFilteredCourses = courses.filter(item=>{
      if(searchTerm && !item.title.toLowerCase().includes(searchTerm.toLowerCase())){
        return false
      }
      if(typeFilter=='free'&& item.price>0){
        return false
      }
      if(typeFilter=='paid'&& item.price==0){
        return false
      }
      if(isSpecialFilter && !item.isSpecial){
        return false
      }
      // معني الترو غير كده هاته 
      return true
    })

  return (
    <div className="app">
      <Header />

      <Stats courses={allFilteredCourses} />

      {/* شريط فلترة منسق */}
      <div className="filter-bar">
        <div className="filter-group">
          <label htmlFor="search">Search with Course Title</label>
          <input
            id="search"
            className="search-input"
            type="text"
            placeholder="e.g. HTML..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-group">
          <label htmlFor="type">Price</label>
          <select
            id="type"
            className="filter-select"
            value={typeFilter}
            onChange={e => setTypeFilter(e.target.value)}
          >
            <option value="all">All Courses</option>
            <option value="free">Free</option>
            <option value="paid">Paid</option>
          </select>
        </div>

        <label className="checkbox-label">
          <input
            type="checkbox"
            checked={isSpecialFilter}
            onChange={e => setIsSpecialFilter(e.target.checked)}
          />
          <span>Special Only ⭐</span>
        </label>
      </div>

      <section className="courses-section">
        <h1 className="section-title">Our Courses</h1>
        <div className="courseContainer">
          {allFilteredCourses.length > 0 ? (
            allFilteredCourses.map(item => <CourseCard {...item} key={item.id} />)
          ) : (
            <div className="empty-state">🔍 No Courses Found</div>
          )}
        </div>
      </section>

      <Counter />

      {/* قسم اسم المستخدم */}
      <div className="user-box">
        <label htmlFor="username">Username</label>
        <div className="user-row">
          <input
            id="username"
            className="search-input"
            type="text"
            placeholder="Enter your name"
            value={userName}
            onChange={e => setUserName(e.target.value)}
          />
          <button className="btn-reset" onClick={() => setUserName('')}>
            Reset Username
          </button>
        </div>
        {userName && <p className="welcome">Welcome, {userName} 👋</p>}
      </div>

      <Footer />
    </div>
  );
}

export default App;