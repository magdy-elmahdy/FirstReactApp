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
                <button className="btn decrease" onClick={() => setCounter(counter - 1)}>
                    <span>-</span> Decrease
                </button>
                <button className="btn toggle" onClick={() => setIsVisible(!isVisible)}>
                    {isVisible ? "Hide" : "Show"}
                </button>
                <button className="btn increase" onClick={() => setCounter(counter + 1)}>
                    Increase <span>+</span>
                </button>
            </div>
        </div>
    );
}

export default Counter;