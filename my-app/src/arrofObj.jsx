function Arrobj(){

    const users = [
                  {firstName: "Sakshi", lastName: "Bharti", age: 14},
                  {firstName: "Sachin", lastName: "kare", age: 19},
                  {firstName: "Nishant", lastName: "Sharma", age: 13}
                ]
                function fullName(user){
                    return user.firstName + " " + user.lastName;
                }

                return(
                    <div>
                        <h2>Person Details: </h2>
                        <ul>
                            {users.map((user, index) => (
                                <li>{fullName(user)} is {user.age} years old</li>
                            ))}
                        </ul>
                    </div>
                )
}

export default Arrobj