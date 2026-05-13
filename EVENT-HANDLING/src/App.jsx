

function App() {

  function handleClick(){
    alert("I am clicked")
  }

  function handleMouseOver(){
    alert("Para ke upar mouse lekr aaye ho")
  }

  // function handleInputChange(){
  //   console.log("Input mein value change huii hain");
  // }
  function handleInputChange(e){
    console.log("Value till now: ", e.target.value);
  }

  function handleSubmit(e){
    e.preventDefault();
    // i am writing my custom behavior down
    alert("Form Submit krdu kya") 
  }
  
  return (
   
      <div>

        {/* Immediate Invocation(Invoke)
        
        <button onClick={alert("Button Click Huaa hain")}>
          Click me
        </button>
        */}

        <form onSubmit={handleSubmit}>
          <input type="text" onChange={handleInputChange} />
          <button type='submit'>Submit</button>
        </form>

        <p onMouseOver={handleMouseOver} style={{border: "1px solid black"}}>
            I am para
        </p>

        <button onClick={handleClick}>
          Click me
        </button>

        {/* <button onClick={() => {alert("I got clicked")}}>  ayse likhne se code thoda bulky ho jaega
          Click me
        </button> */}

      </div>
    
  )
}

export default App
