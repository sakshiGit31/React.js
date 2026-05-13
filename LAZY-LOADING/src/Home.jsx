// export default function Home(){
//     return <h2>Welcome To Home Page</h2>
// }

import { useNavigate } from "react-router-dom"
export default function Home(){

    const navigate = useNavigate();

    const gotoAbout = () => {
       navigate("/about")
    }
    return (
        <div>
            <h2>Welcome To Home Page</h2>
            <button onClick={gotoAbout}>Go to About</button>
        </div>
    )
}

// Benefits of useNavigate Hook
// ye pure page ko load nahi krta hain, sirf usse component ko load krega jisko hm call kiye hain.
// jaise navigate("/about") yaha call kiye hain about ko toh sirf about component ka hi code lekr ayega. na ki pure page ki HTML load krega. 