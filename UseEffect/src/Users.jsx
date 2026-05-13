import { useState, useEffect } from 'react'

function Users(){
    const[users, setUsers] = useState([])

    // useEffect(() => {
    //      fetch('https://jsonplaceholder.typicode.com/users')
    //      .then(response => response.json())
    //      .then(json => console.log(json))
    // }, [])

    useEffect(() => {
         fetch('https://jsonplaceholder.typicode.com/users')
         .then(response => response.json())
         .then(json => setUsers(json))
    }, [])

    return(
        <div>
            <h2>User List</h2>
        {/* jb bhi hm map loop se kisi data ko print krte hain toh hm key name ka attribute jrur pass krege jo unique identity ko prove krta */}
            {users.map((u) => (
                <li key={u.id}>{u.id} - {u.name}</li>
            ))}
        </div>
    )
}
export default Users