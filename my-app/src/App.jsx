 import { useState } from 'react'
 import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
// import Hello from "./Hello" (iski call bhi hatana pdta hain return se <Hello/>)
// import Bye from "./Bye"      (iski call bhi hatana pdta hain return se <Bye/>)
//import Mapping from "./ArrayMap"
// import Obj from './object'
// import Obfun from './ObjwithFun'
// import Arrobj from './arrofObj'
// import Condition from './Conditional'
import Hello from "./props"
import Button from './Button'


  

//   return (
//       <>
//        <h1>App Component</h1> 
     
//        <img src={reactLogo} width="200px"/>  
      
//        <Mapping/>
//        <Obj/>
//        <Obfun/>
//        <Arrobj/>
//        <Condition/>
//      </>
//   )








function App() {
  const hobbies = ["walking", "traveling", "dancing"]

  function Message(){
    alert("Hello from Message Box");
  }
  function ByeMessage(){
    alert("Hello from ByeMessage Box");
  }
    return (
        <>
        <Hello name="sakshi" age={26} city="Delhi" hobbies={hobbies}/>
        {/* <Hello name="siaa" age={23} city="Mumbai"/> */}
        <Button label="Click Me" handleClick={Message}/>
        <Button label="Just Click" handleClick={ByeMessage}/>
        </>
      
    )

}
export default App




