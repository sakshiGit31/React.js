// function Condition(){
//     const isLoggedIn = true;

//     if(isLoggedIn){
//         return <h1>Welcome User!</h1>
//     }else{
//         return <h2>Please login</h2>
//     }
// }
// export default Condition

// Ternary Operator
/*
function Condition(){
    const isLoggedIn = true;

   return(
      <div>
        {isLoggedIn ? <h1>Welcome User!</h1> : <h2>Please login</h2>}
      </div>
   )
}
export default Condition
*/

/*

function Condition(){
    const isLoggedIn = true;
    let message;

    if(isLoggedIn){
        message =  <h1>Welcome User!</h1>
    }else{
        message = <h2>Please login</h2>
    }
    return <div>{message}</div>
}
export default Condition

 */

/*   Ternary Operator
    condition ? true : false
*/

// Logical Operator
/*
function Hello(){
    const hasMessage = false;

    return(
       <div>
          {hasMessage && <p>You have new message!</p>}
       </div>
    )
 }

*/

// logical Operator

import './App.css'

function Condition(){
    const isVisible = false;
    const visibility = isVisible ? "visible" : "unvisible";
    return(
        <div>
           <h1 className={visibility}>
              Conditional rendering
           </h1>
           <p>
             Lorem ipsum dolor sit amet consectetur adipisicing elit.
           </p>
        </div>
    )
}

export default Condition