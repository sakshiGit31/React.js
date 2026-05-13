import { useState, useEffect, useEffectEvent } from 'react'

function AutoSaveForm() {
    const[formData, setFormData] = useState({name:"", email:""})

    const saveData =   useEffectEvent(() => {
            console.log("Form Data :", formData) // ab yaha pr jo bhi updated value hoga wahi print krega . isliye hm use krte hain useEffectEvent hook ko 
        });

    useEffect(() => {
        const interval = setInterval(() => {
        saveData();

        //    console.log("Form Data :", formData)    // yaha bhi old value hi print krta rahega(No Change/Update)
        }, 3000)
    return () => clearInterval(interval)
    }, []) // empty array yaha pass kr rahe hain kunki hm useEffect ko sirf ek baar hi chalana chahte hain.

  return (
    <form>
    <input type="text"  
    placeholder='Name' 
    value={formData.name} 
    onChange={e => setFormData({...formData, name: e.target.value})} 
    />
    <br /> <br />
    <input type="email"  
    placeholder='Email' 
    value={formData.email} 
    onChange={e => setFormData({...formData, email: e.target.value})}  // spread operator => remaining value same (as it is) rakhne ke liye use kr rahe hain. yaha sirf email ki value ko change kr rahe 
    />
    </form>
  )
}

export default AutoSaveForm