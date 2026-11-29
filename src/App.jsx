import './App.css';
import CourseCard from './components/CourseCard';
import Header from './components/layout/header';
import Footer from './components/layout/footer';
import courses from './data/courses';


function App() {

  // const testArr= [1,2,3,4]
  // const result = testArr.map(item=>item*2)
  // console.log('result',result);
  // مينفعش احط متغيرات جوا كود ال Html
  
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
       {courses.filter(item=>item.isSpecial).map(item=>{
          return <CourseCard {...item} key={item.id} />
        })}

      </div>
      <Footer />
    </div>
  );
}

export default App;