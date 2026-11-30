import { useState } from "react";
import './counter.css';

function Counter() {
    const [counter, setCounter] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    return (
        <div className="counter-container">
            <h2 className="counter-title">Interactive Counter</h2>
            {isVisible && (
                <div className={`counter-display ${counter > 0 ? 'positive' : counter < 0 ? 'negative' : ''}`}>
                    {counter}
                </div>
            )}
            <div className="counter-controls">
                <button disabled={counter==0} className="btn" onClick={() => setCounter(counter - 1)}>
                    <span>-</span> Decrease
                </button>
                <button className="btn toggle" onClick={() => setIsVisible(!isVisible)}>
                    {isVisible ? "Hide" : "Show"}
                </button>
                <button className="btn" disabled={counter>=10} onClick={() => setCounter(counter + 1)}>
                    Increase <span>+</span>
                </button>
                <button className="btn " disabled={counter==0} onClick={() => setCounter(0)}>
                    Reset 
                </button>
            </div>
        </div>
    );
}

export default Counter;