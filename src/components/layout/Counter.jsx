import { useState } from "react"
function Counter(){
    const[counter, setCounter]=useState(0)
    const[isVisable,manageCounterVisable]=useState(true)
    return(
        <div>
            {isVisable?<p>Counter : {counter}</p> :null}
            <button onClick={()=>setCounter(counter+ 1)}>Increase Counter</button>
            <button onClick={()=>setCounter(counter- 1)}>Decrease Counter</button>
            <button onClick={()=>manageCounterVisable(!isVisable)}>{isVisable?"Hide":"Show"} Counter</button>
        </div>
    )
}
export default Counter