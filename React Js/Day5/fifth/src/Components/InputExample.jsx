import React, { useState } from 'react'
import './InputExample.css'

export default function InputExample() {
    let [data, setData] = useState({
        name: " ",
        email: " ",
        phone: " ",
        designation: " ",
        salary: " ",
        city: " ",
        state: " ",
    })
    
    

    function getInputData(e) {
        let {data, value} = e.target
        setData({ ...data, [name]: value})
    }

    function postData(e) {
        e.preventDefault()
        alert(`
            Name : ${data.name}
            Email : ${data.email}
            Phone : ${data.phone}
            Designation : ${data.designation}
            Salary : ${data.salary}
            City : ${data.city}
            state : ${data.state}
            `)
    }
  return (
    <>
        <div className="main">
            <div className="center">
                <h1>Input Example</h1>
                <h2>Name        : {name}</h2>
                <h2>Email       : {email}</h2>
                <h2>Phone       : {phone}</h2>
                <h2>Designation : {designation}</h2>
                <h2>Salary      : {salary}</h2>
                <h2>City        : {city}</h2>
                <h2>State       : {state}</h2>
                <input type="text" name="name" onChange={getInputData} required placeholder='Full Name'/>
                <input type="email" name="email" onChange={getInputData} required placeholder='Enter Your Email'/>
                <input type="text" name="phone" onChange={getInputData} required placeholder='Enter Your Phone NUmber'/>
                <input type="text" name="designation" onChange={getInputData} required placeholder='Enter Your Designation'/>
                <input type="number" name="salary" onChange={getInputData} required placeholder='Enter Your Salary'/>
                <input type="text" name="city" onChange={getInputData} required placeholder='Enter the City'/>
                <input type="text" name="state" onChange={getInputData} required placeholder='Enter the State'/>
                <button onClick={postData}>Submit</button>
            </div>
        </div>
    </>
  )
}


// export default function InputExample() {
//     let [name, setName] = useState(" ")
//     let [email, setEmail] = useState(" ")
//     let [phone, setPhone] = useState(" ")
//     let [designation, setDesignation] = useState(" ")
//     let [salary, setSalary] = useState(" ")
//     let [city, setCity] = useState(" ")
//     let [state, setState] = useState(" ")
    

//     function getInputData(e) {
//         let {name, value} = e.target
//         if (name === "name")
//             setName(value)
//         else if (name === "email")
//             setEmail(value)
//         else if (name === "phone")
//             setPhone(value)
//         else if (name === "designation")
//             setDesignation(value)
//         else if (name === "salary")
//             setSalary(value)
//         else if (name === "city")
//             setCity(value)
//         else 
//             setState(value)
//     }

//     function postData() {
//         alert(`
//             Name : ${name}
//             Email : ${email}
//             Phone : ${phone}
//             Designation : ${designation}
//             Salary : ${salary}
//             City : ${city}
//             state : ${state}
//             `)
//     }
//   return (
//     <>
//         <div className="main">
//             <div className="center">
//                 <h1>Input Example</h1>
//                 <h2>Name        : {name}</h2>
//                 <h2>Email       : {email}</h2>
//                 <h2>Phone       : {phone}</h2>
//                 <h2>Designation : {designation}</h2>
//                 <h2>Salary      : {salary}</h2>
//                 <h2>City        : {city}</h2>
//                 <h2>State       : {state}</h2>
//                 <input type="text" name="name" onChange={getInputData} placeholder='Full Name'/>
//                 <input type="email" name="email" onChange={getInputData} placeholder='Enter Your Email'/>
//                 <input type="text" name="phone" onChange={getInputData} placeholder='Enter Your Phone NUmber'/>
//                 <input type="text" name="designation" onChange={getInputData} placeholder='Enter Your Designation'/>
//                 <input type="number" name="salary" onChange={getInputData} placeholder='Enter Your Salary'/>
//                 <input type="text" name="city" onChange={getInputData} placeholder='Enter the City'/>
//                 <input type="text" name="state" onChange={getInputData} placeholder='Enter the State'/>
//                 <button onClick={postData}>Submit</button>
//             </div>
//         </div>
//     </>
//   )
// }
