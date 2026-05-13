import { useState, useEffect } from 'react'

function First() {

    const[count, setCount] = useState(0)
    const[name, setName] = useState("")

    // useEffect(() => {
    //     console.log("Component Re-rendered!");
    // })

    // useEffect(() => {
    //     console.log("Component Re-rendered!");
    // }, []) // iska mtlb ki useEffect method ek baar hi chalega


    //  useEffect(() => {
    //     console.log("Component Re-rendered!");
    // }, [count]) // yaha baar baar chalega

    //  useEffect(() => {
    //     console.log("Component Re-rendered!");
    // }, [name]) // koi effect nahi pdega

    //  useEffect(() => {
    //     console.log("Component Re-rendered!");
    // }, [name, count]) // yaha baar baar chalega

     useEffect(() => {
        document.title = `Count: ${count}`
        console.log("Component Re-rendered!");
    }, [count])

  return (
    <div>
        <h2>Count: {count}</h2>
        <button onClick={() => setCount(count + 1)}>Increment</button>

    </div>
  )
}

export default First