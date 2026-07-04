import React, { useRef, useState } from 'react'

export default function UseRefHookExample() {
    let [name, setName] = useState("")
    let email = useRef("")

    function postData(){
        alert(`
            Name        :   ${name}
            Email       :   ${email.current}
            `)
    }

    console.log("Component is Rendered")
  return (
    <>
        <h1>useRef Example</h1>
        <input type="text" name='name' onChange={(e) => setName(e.target.value)} placeholder='Enter Full Name'/>
        <input type="email" name='email' onChange={(e) => email.current = e.target.value} placeholder='Email Address'/>
        <button onClick={postData}>Submit</button>
    </>
  )
}
