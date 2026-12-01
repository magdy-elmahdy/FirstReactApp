// App.js
import './App.css';
import CourseCard from './components/CourseCard';
import Header from './components/layout/header';
import Footer from './components/layout/footer';
import courses from './data/courses';
import Stats from './components/CourseStats'; // تم تصحيح الاسم ليتطابق مع الملف
import Counter from './components/layout/Counter';
import { useState } from 'react';
function App() {
  // تم تصحيح الخطأ الإملائي من lessions إلى lessons
  const bigCourses = courses.filter(item => item.lessons > 1);
   const [userName , setUserName]=useState("")
   const [searchTerm , setSearchTerm]=useState("")
   const [typeFilter, setTypeFilter]=useState("all")
   let filteredCourses = courses.filter(item=>{
    return item.title.toLowerCase().includes(searchTerm.toLowerCase())
   })
   let typeFilteredCourses = filteredCourses.filter(item=>{
    if(typeFilter==="free"){
      return item.price===0 ||!item.price
    }else if(typeFilter==="paid"){
      return item.price>0
    }
    else return true
   })
  //  مع الارو فانكشن طالما هتستعمل اقواس يبقي لازم احط ريتيرن
  return (
    <div className="app">
      <Header />
      <Stats courses={typeFilteredCourses}/>
      <div>
        <label htmlFor="">Search with Course Title</label>
        <input onChange={(e)=>setSearchTerm(e.target.value)} type="text" />
        <select onChange={(event)=>setTypeFilter(event.target.value)}>
          <option value="all">All Courses</option>
          <option value="free">Free</option>
          <option value="paid">Paid</option>
        </select>
      </div>
      
      <section style={{padding: "1rem", textAlign: "center"}}>
        <h1 style={{color: "#1f2937", marginBottom: "2rem"}}>Our Courses</h1>
        <div className='courseContainer' style={{display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "1.5rem"}}>
          {bigCourses.length > 0 ? (
            typeFilteredCourses.filter(item => item.isSpecial).map(item => (
              <CourseCard {...item} key={item.id} />
            ))
          ) : (
            <h2 style={{color: "#6b7280"}}>No Courses Found</h2>
          )}
        </div>
      </section>

      <Counter/>
      <div>
        <label htmlFor="">Username</label>
        <input onChange={(e)=>setUserName(e.target.value)} type="text" />
        {userName?<p>Welcome ,{userName}</p>:null}
        <button onClick={(e)=>setUserName("")}>Reset Username</button>

      </div>
      <Footer />
    </div>
  );
}

export default App;