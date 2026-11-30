import {useState } from 'react';
import './course-card.css';
// استقبال data كـ prop واحد ثم فك خصائصه
function CourseCard(Props) {
    const {id, title: courseTitle = "UnKown",description, price = 0, lessions = 0, duration = 0, image='https://via.placeholder.com/400x250', category = "UnKown", isSpecial = false, children } = Props;
    // حساب المدة الإجمالية بالدقائق
    const totalDuration = lessions * duration;

    // تحويل الدقائق إلى ساعات ودقائق
    const hours = Math.floor(totalDuration / 60);
    const minutes = totalDuration % 60;
    const formattedDuration = hours > 0
        ? `${hours}h ${minutes}m`
        : `${minutes}m`;
        // Show MSg
    function cardClicked(){
        console.log('Card Clicked');
    }
    function BtnClicked(e){
        e.stopPropagation()
        console.log('Button Clicked');
    }
    const [isVisibleDesc, setVisibleDesc] = useState(true)
    return (
        <div className="course-card" onClick={()=>cardClicked()} id={`Card+${id}`}>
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
                <button onClick={(e)=>BtnClicked(e)} className='showBtn'>Show MSG</button>
                {description&&<button onClick={()=>setVisibleDesc(!isVisibleDesc)}>{isVisibleDesc?"Hide Desc":"Show Desc"}</button>}
                {isVisibleDesc? <span>{description}</span>: null}
            </div>
        </div>
    );
}
// test
export default CourseCard;