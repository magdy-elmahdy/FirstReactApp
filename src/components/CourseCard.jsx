import { useState } from 'react';
import './course-card.css';

function CourseCard({ id, title: courseTitle = "Unknown", description, price = 0, lessons = 0, duration = 0, category = "Unknown", isSpecial = false, children }) {
    const totalDuration = lessons * duration;
    const hours = Math.floor(totalDuration / 60);
    const minutes = totalDuration % 60;
    const formattedDuration = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
    
    // نجعل الوصف مخفياً افتراضياً للحفاظ على صغر حجم الكارد
    const [isVisibleDesc, setVisibleDesc] = useState(false);

    return (
        <div className="course-card" id={`card-${id}`}>
            <div className="card-header">
                <span className="card-badge">{category}</span>
                {isSpecial && <span className="special-badge">Special</span>}
            </div>

            <div className="card-content">
                <h2 className="card-title">{courseTitle}</h2>

                <div className="card-info">
                    <div className="info-item">
                        <span className="info-icon">📚</span>
                        <span className="info-text"><strong>{lessons}</strong> Lessons</span>
                    </div>
                    <div className="info-item">
                        <span className="info-icon">⏱️</span>
                        <span className="info-text"><strong>{formattedDuration}</strong></span>
                    </div>
                    <div className="info-item">
                        <span className="info-icon">💰</span>
                        <span className="info-text price">{price === 0 ? "Free" : `${price} EGP`}</span>
                    </div>
                    {children}
                </div>

                {description && (
                    <div className="description-section">
                        <button className="toggle-btn" onClick={() => setVisibleDesc(!isVisibleDesc)}>
                            {isVisibleDesc ? "Hide Details" : "Show Details"}
                        </button>
                        {isVisibleDesc && <p className="description-text">{description}</p>}
                    </div>
                )}

                <button className="card-button">
                    View Details <span className="button-arrow">→</span>
                </button>
            </div>
        </div>
    );
}

export default CourseCard;