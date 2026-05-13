
/* Create Basis Component With Props   */
/*
function Hello(props){
    return (
        <div>
            <h2>Hello, {props.name}</h2>
            <p>Age : {props.age}</p>
            <p>City : {props.city}</p>
        </div>
    )
}
export default Hello
*/

/*  Props As Destructing Object   

function Hello(props){
    const{name, age, city} = props
    return(
        <div>
            <h2>Hello, {name}</h2>
            <p>Age: {age}</p>
            <p>City: {city}</p>
        </div>
    )
}
export default Hello
*/

/*  Set Default Parameter Value  */

function Hello({name, age, city, hobbies}){
    
    return(
        <div>
            <h2>Hello, {name}</h2>
            <p>Age: {age}</p>
            <p>City: {city}</p>
            <ul>
                {hobbies.map((hobby, index)=> (
                    <li key={index}>{hobby}</li>
                ))}
            </ul>
        </div>
    )
}
export default Hello