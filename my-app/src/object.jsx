function Obj(){

    const user = {firstName: "Sakshi", lastName: "Bharti", age: 27}

    return (
        <div>
            <h2>Person Details</h2>
            <p>FirstName: {user.firstName}</p>
            <p>LastName: {user.lastName}</p>
            <p>Age: {user.age}</p>
        </div>
    )
}

export default Obj