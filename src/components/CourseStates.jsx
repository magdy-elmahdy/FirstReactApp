function Stats({courses}){
    console.log("States Prps",courses);
    let total = courses.length
    let free = courses.filter(item=>!item.price).length
    let special = courses.filter(item=>item.isSpecial).length
    console.log(free);
    
    return(
        <div className="courseStats">
            <div>Total Courses : {total}</div>
            <div>Free Courses: {free}</div>
            <div>Special Courses: {special}</div>
        </div>
    )
}
export default Stats;