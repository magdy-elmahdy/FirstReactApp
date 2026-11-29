import './course-card.css';

// استقبال data كـ prop واحد ثم فك خصائصه
function CourseCard(Props) {
    const {id, title: courseTitle = "UnKown", price = 0, lessions = 0, duration = 0, image='https://via.placeholder.com/400x250', category = "UnKown", isSpecial = false, children } = Props;
    // حساب المدة الإجمالية بالدقائق
    const totalDuration = lessions * duration;

    // تحويل الدقائق إلى ساعات ودقائق
    const hours = Math.floor(totalDuration / 60);
    const minutes = totalDuration % 60;
    const formattedDuration = hours > 0
        ? `${hours}h ${minutes}m`
        : `${minutes}m`;
    function showCourseName(data){
        console.log("Course name is :"+courseTitle);
        console.log(data);
    }
    return (
        <div className="course-card" id={`Card+${id}`}>
            <div className="card-image">
                <img src={image} alt={courseTitle} />
                <div className="card-badge">{category || 'Programming'}</div>
            </div>

            <div className="card-content">
                <h2 className="card-title">{courseTitle}</h2>

                <div className="card-info">
                    <div className="info-item">
                        <span className="info-icon">📚</span>
                        <span className="info-label">Lessons:</span>
                        <span className="info-value">{lessions}</span>
                    </div>

                    <div className="info-item">
                        <span className="info-icon">⏱️</span>
                        <span className="info-label">Duration:</span>
                        <span className="info-value">{formattedDuration}</span>
                    </div>

                    <div className="info-item">
                        <span className="info-icon">💰</span>
                        <span className="info-label">Price:</span>
                        <span className="info-value price">{price === 0 ? "Free" : `${price} EGP`}</span>
                    </div>
                    {isSpecial&&<span className='Special'>Special</span>}
                    {children}

                </div>

                <button className="card-button">
                    View Details
                    <span className="button-arrow">→</span>
                </button>
                <button onClick={()=>showCourseName("Hello From Click")}>Click to show Course Details</button>
            </div>
        </div>
    );
}

export default CourseCard;