function Obfun(){

    const user = {firstName: "Sakshi", lastName: "Bharti", age: 27}

    function fullName(user){
        return user.firstName + " " + user.lastName;
    }

    return(
        <div>
            <h3>Person Details</h3>
            <p>FullName: {fullName(user)}</p>
            <p>Age: {user.age}</p>
        </div>
    )
}

export default Obfun