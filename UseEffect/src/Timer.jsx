import { useState, useEffect } from 'react'

function Timer(){
     const[seconds, setSeconds] = useState(0)

    //  useEffect(() => {
    //         const interval = setInterval(() => {
    //             setSeconds(seconds + 1)
    //         }, 1000) // setInterval ke baad hmme timer bhi btana hota hain
    //  }, [])

    //  useEffect(() => {
    //         const interval = setInterval(() => {
    //             setSeconds((prev) => prev + 1)
    //         }, 1000) // setInterval ke baad hmme timer bhi btana hota hain
    //  }, [])

     useEffect(() => {
            const interval = setInterval(() => {
                setSeconds((prev) => prev + 1)
            }, 1000) 
            // cleanup Function
            return () => {
                clearInterval(interval)
                console.log("Timer Cleared." );
                
            }
     }, [])

     return (
        <div>
            <h2>Seconds: {seconds}</h2>
        </div>
     )
}


export default Timer