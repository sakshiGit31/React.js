import Navbar from "./auth-example/Navbar";
import { AuthProvider } from "./auth-example/AuthContext";



function App() {
  return (
    <>
    <AuthProvider>
      <Navbar/>
    </AuthProvider>
    </>
  )
}

export default App






/*
// Theme Switch Example
import { createContext, useContext, useState } from "react"
import ThemeContext from "./theme-example/ThemeContext";
import Toolbar from "./theme-example/Toolbar";

const ThemeContext = createContext();

function App() {
  const[theme, setTheme] = useState("light");

  return (
    <>
    <ThemeContext.Provider value={{theme, setTheme}}>
      <Toolbar />
    </ThemeContext.Provider>
    </>
  )
}

export default App
*/


/*
import { createContext, useContext } from "react"
const UserContext = createContext();
function App() {
const user = {name: "SakshiBharti", role: "Admin"}; // when we pass object

  return (
    <>
      <UserContext.Provider value={user}>
       <Parent/>
       </UserContext.Provider>
    </>
  )
}

function Parent(){
    
    return <Child/>  // Passing down
}

function Child(){
   return (
    <div>
    <GrandChild />  
    </div>
   ); 
}

function GrandChild(){
   const { name, role } = useContext(UserContext)
   return (
    <div>
      <h3>Welcome {name} - your role is {role}</h3>

    </div>
   )
}


export default App
*/




/*
import { createContext, useContext } from "react"
const UserContext = createContext();
function App() {
const user = "sakshibharti";

  return (
    <>
      <UserContext.Provider value={user}>
       <Parent/>
       </UserContext.Provider>
    </>
  )
}

function Parent(){
    
    return <Child/>  // Passing down
}

function Child(){
   return
    <GrandChild />  
}

function GrandChild(){
   const user = useContext(UserContext)
   return (
    <div>
      <h3>My name is {user}</h3>

    </div>
   )
}

export default App 
*/



/*
import { createContext, useContext } from "react"
const UserContext = createContext();
function App() {
const user = "sakshibharti";

  return (
    <>
      <UserContext.Provider value={user}>
       <Parent/>
       </UserContext.Provider>
    </>
  )
}

function Parent(){
    
    return <Child/>  // Passing down
}

function Child(){
  const user = useContext(Usercontext)
   return (
   <div>
   <h1 style={{color:"blue"}}>Name: {user}</h1>
   <GrandChild/>
   </div>
   );
}

function GrandChild(){
   const user = useContext(UserContext)
   return (
    <div>
      <h3>My name is {user}</h3>

    </div>
   )
}

export default App 
*/