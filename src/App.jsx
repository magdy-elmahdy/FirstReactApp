import './App.css';
import CourseCard from './components/CourseCard';
import Header from './components/layout/header';
import Footer from './components/layout/footer';
import courses from './data/courses';
import Stats from './components/CourseStates';
import Counter from './components/layout/Counter';

function App() {

  // const testArr= [1,2,3,4]
  // const result = testArr.map(item=>item*2)
  // console.log('result',result);
  // مينفعش احط متغيرات جوا كود ال Html
  
  const bigCourses= courses.filter(item =>item.lessions>1)
  console.log("bigCourses: ",bigCourses);

  return (
    <div className="app">

      <Header />
      <Stats courses={courses}/>
      <h1>Our Courses</h1>
      <div className='courseContainer'>
        
        {bigCourses.length>0?(courses.filter(item=>item.isSpecial).map(item=>{
          return <CourseCard {...item} key={item.id} />
        })):  (<h1>No Courses Found</h1>)}

        {/* بحط في الشرط الكود بين ال عشان لو هكتب اكتر من سطر )()  */}
      </div>
      <Counter/>
      <Footer />
    </div>
  );
}

export default App;