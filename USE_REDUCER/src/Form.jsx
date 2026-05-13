import { useReducer } from "react";

function Form(){
    function reducer(state, action){
        return{
            ...state,
            [action.name] : action.value
        }
    }
    const [formData, dispatch] = useReducer(reducer, { // formData ek state variable hain aur uski key hain username and email
        username: "",
        email: ""
    })

    function handleChange(e){
        dispatch({
             name:  e.target.name,
             value: e.target.value
        })
    }
  return (
    <form>
        <input type="text" name="username" placeholder="User name"
               value={formData.username}
               onChange={handleChange}
        />
        <input type="text" name="email" placeholder="Email"
               value={formData.email}
               onChange={handleChange}
        />
        <p>
             {formData.username} - {formData.email}
        </p>
    </form>
   
  )
}

export default Form

/*
Spread operator tab use hota hai jab:
State object ho (multiple values ho)
Tum sirf ek value update karna chahte ho
Baaki data safe rakhna ho


Spread operator use hota hai taaki purani state delete na ho aur sirf required value update ho

if(action.name === "username"){
  return { ...state, username: action.value }
}

if(action.name === "email"){
  return { ...state, email: action.value }
}


Full concept ek flow me samjho
👉 User input me likhta hai:
<input name="username" />

👉 User ne likha: Sakshi

👉 handleChange me kya aata hai?
dispatch({
  name: e.target.name,   // "username"
  value: e.target.value // "Sakshi"
})
👉 Reducer me:
[action.name]: action.value

👉 Ban gaya:

username: "Sakshi"
🔹 Final meaning

👉
User jo likhta hai → wo action.value me aata hai
👉
Input ka name → action.name me aata hai

👉
Phir:

[action.name]: action.value

👉
"username": "Sakshi"

*/