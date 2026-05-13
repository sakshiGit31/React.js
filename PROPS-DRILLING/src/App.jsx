// Shared State
import { useState } from "react"

function Parents(){
  const[text, setText] = useState("")


return (
  <div>
    <InputBox onChange={setText} />
    <Display value={text} />
  </div>
)
}

function InputBox({ onChange }){
  return <input type="text" onChange={(e) => onChange(e.target.value)} />
}
function Display({ value }) {
  return <h3>Typed: {value}</h3>
}


/*
State Lifting

import { useState } from "react"

function Parents(){
  const[text, setText] = useState("")


return (
  <div>
    <InputBox onChange={setText} />
    <h3>Typed: {text}</h3>
  </div>
)
}

function InputBox({ onChange }){
  return <input type="text" onChange={(e) => onChange(e.target.value)} />
}

*/


/* Props Drilling
function Parent(){
    const userName = "SakshiBharti"
    return <Child name = {userName} />
}

function Child({ name }){
   return <GrandChild name = {name} />
}

function GrandChild({ name }){
   return <h3>My name is {name}</h3>
}

*/

function App() {
  

  return (
    <>
     {/* <Parent/> */}
     {/* <Parents/> */}
     <Parents/>

    </>
  )
}

export default App
