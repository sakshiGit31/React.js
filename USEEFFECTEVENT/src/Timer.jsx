import { useState, useEffect, useEffectEvent } from 'react'

function Timer(){
    const[count, setCount] = useState(0);

    
        const onTick = useEffectEvent(() => {
            console.log("Count :", count)
            setCount(c => c + 1)
        })
        

        // useEffect(() => {
        // const id = setInterval(() => {
       // console.log("Count :", count); // yaha agar hm state variable ki value print karna chahe yaha props ki toh yaha jo intial value, rehti hain wahi reh jata hain koi change nahi hoga.... mtlb yaha 0 hi print hoga console pr. old value hi dikhata rehta hain jisko hm stale value bhi bolte hain.

    //   return () => clearInterval(id)
  //  }, [count]) // ab yaha pr console mein bhi value change hogi but yaha useEffect bhi baar baar run ho raha jb bhi count ki value change hoti hain toh ye function (useEffect) dubara se run hota hain jo ki unnecessary load daalta hain memory pe.iske liye ek hook aata hain taaki ek baar hi run ho useEffectEvent hook.


  useEffect(() => {
    const id = setInterval(() => {
    onTick();
    }, 1000)

    return () => clearInterval(id)
  }, [])

  return (
    <div>
        <h2>Count: {count}</h2>
    </div>
  )
    
}
   
      
export default Timer