import { useState, useCallback } from "react";

function Counter(){
    const[count, setCount] = useState(0)

    // const increment = () => {
    //    setCount((prev) => prev + 1) 
    // }
// hr baar jb bhi Counter naam ka component reload hoga tb ye baar baar increment function bhi create hoga. toh hm ye naahi chahte isliye use krege useCallback.


     // use-callback
     const increment = useCallback(() => {
        setCount((prev) => prev + 1) 
     }, [])

    return(
        <div>
            <h2>Count: {count}</h2>
            <button onClick={increment}>Increase</button>
        </div>
    )
}
export default Counter