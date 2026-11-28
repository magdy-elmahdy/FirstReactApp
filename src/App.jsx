import './App.css';
import CourseCard from './components/CourseCard';
import Header from './components/layout/header';
import Footer from './components/layout/footer';
import courses from './data/courses';


function App() {
  // const HtmlCourse = {
  //   title: 'React Masterclass',
  //   lessions: 11,
  //   // price: 2600,
  //   duration: 70,
  //   image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop",
  //   category: "Frontend"
  // };
  // const ReactCourse = {
  //   title: 'React Masterclass',
  //   lessions: 11,
  //   price: 2600,
  //   duration: 70,
  //   image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=400&h=250&fit=crop",
  //   category: "Backend"
  // };

  return (
    <div className="app">

      <Header />
      <h1>Our Courses</h1>
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        padding: '2rem'
      }}>
        <CourseCard {...courses[0]} isSpecial={true} />
        <CourseCard {...courses[1]} />
      </div>
      <Footer />
    </div>
  );
}

export default App;