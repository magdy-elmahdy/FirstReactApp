// App.js
import './App.css';
import CourseCard from './components/CourseCard';
import Header from './components/layout/header';
import Footer from './components/layout/footer';
import courses from './data/courses';
import Stats from './components/CourseStats'; // تم تصحيح الاسم ليتطابق مع الملف
import Counter from './components/layout/Counter';

function App() {
  // تم تصحيح الخطأ الإملائي من lessions إلى lessons
  const bigCourses = courses.filter(item => item.lessons > 1);

  return (
    <div className="app">
      <Header />
      <Stats courses={courses}/>
      
      <section style={{padding: "1rem", textAlign: "center"}}>
        <h1 style={{color: "#1f2937", marginBottom: "2rem"}}>Our Courses</h1>
        <div className='courseContainer' style={{display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1.5rem"}}>
          {bigCourses.length > 0 ? (
            courses.filter(item => item.isSpecial).map(item => (
              <CourseCard {...item} key={item.id} />
            ))
          ) : (
            <h2 style={{color: "#6b7280"}}>No Courses Found</h2>
          )}
        </div>
      </section>

      <Counter/>
      <Footer />
    </div>
  );
}

export default App;