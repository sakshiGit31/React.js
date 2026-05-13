// import './App.css'

// function Hello(){
//     const name = "SakshiBharti"

//     const headingStyle = {
//         color: "red",
//         textAlign: "center",
//         backgroundColor: "pink",
//         fontSize:"30px"
//     }
    // return <h2 style={headingStyle}>Hello {name}</h2>

    // return <h2 className="test">Hello</h2>

    // return <h2 style={{color: "red", textAlign: "center"}}>Hello</h2>

//     return (
//     <>
//     <h2 style={{color: "red", textAlign: "center"}}>Hello</h2>
//     <p className='test'>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Illo, eveniet!</p>
//     </>
//     )
// }
// export default Hello

// Function 

function Hello(){
    const getName = (yourname) => {
        return yourname;
    }
    function handleClick(){
    alert("Button was clicked")
    }
    const handleInput = (event) => {
        console.clear();
        console.log("Value : ", event.target.value);
    }
    const name = "SakshiBharti"
    const name1 = "SanyaNehwal"
    const handleMouseOver = () => console.log("Mouse is over the text");
    const handleDoubleClick = () => console.log("Text double clicked!");
    
    return(
        <>
        <h1>Hello {getName(name)}</h1>
        <h2>Bye {getName(name1)}</h2>

        <p onMouseOver={handleMouseOver} onDoubleClick={handleDoubleClick}>Lorem ipsum dolor sit amet.</p>

        <button onClick={handleClick}>Click Me</button>
        <button onClick={()=> alert("Hello from inline function!")}>Say Hello</button>
        <br />
        <input type="text" onChange={handleInput} placeholder="Type Something"/>
        </>
    )
}

export default Hello