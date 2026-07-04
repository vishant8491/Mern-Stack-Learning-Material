import React, { useState } from 'react'
import FormValidator from '../../Validators/FormValidator'
import { Link, useNavigate } from 'react-router-dom'

export default function SignupPage() {
    let [data, setData] = useState({
        name: "",
        username: "",
        email: "",
        phone: "",
        password: "",
        cpassword: "",
    })
    let [errorMessage, setErrorMessage] = useState({
        name: "Name Field is Mendatory",
        username: "User Name is Mendatory",
        email: "Email Address Field is Mendatory",
        phone: "Phone Number Field is Mendatory",
        password: "Password Field is Mendatory"
    })


    let [show, setShow] = useState(true)
    let navigate = useNavigate("")

    function getInputData(e){
        let {name,value} = e.target
        setData({...data,[name]:value})
        setErrorMessage({...errorMessage,[name]:FormValidator(e)})
    }

    async function postData(e) {
        e.preventDefault()
        let error = Object.values(errorMessage).find(x=> x!=="")
        if(error)
            setShow(true)
        else{
            if(data.password !== data.cpassword) {
                setErrorMessage({
                    ...errorMessage,
                    password:"Password and Confirm Password Doesn't Matched"
                })
                setShow(true)
                return
            }
            let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user`)
            response = await response.json()

            let item = response.filter(x=>x.username.toLocaleLowerCase()===data.username.toLocaleLowerCase() || x.email.toLocaleLowerCase()===data.email.toLocaleLowerCase())
            setShow(true)
            if(item.length>0){
                setErrorMessage({
                    ...errorMessage,
                    username: x.username.toLocaleLowerCase()===data.username.toLocaleLowerCase()?"Username Already Taken":"",
                    email: item.email.toLocaleLowerCase()===data.email.toLocaleLowerCase()?"Email Address Already Taken":"",
                })
            }
            else{
                let response = await fetch(`${import.meta.env.VITE_APP_BACKEND_SERVER}/user`,{
                    method:"POST",
                    headers:{
                        "content-type":"application/json"
                    },
                    body:JSON.stringify({
                        name: data.name,
                        username:data.username,
                        email:data.email,
                        phone:data.phone,
                        password:data.password,
                        role:"Buyer",
                        status:true
                    })
                })
                response = await response.json()
                if(response)
                    navigate("/login")
                else
                    alert("Something Went Wrong")
            }
        }
    }
  return (
    <div className='container my-3'>
        <div className="row">
            <div className="col-lg-8 col-md-10 col-sm-11 m-auto">
                <h5 className='bg-primary text-center text-light p-2'>Create Your Free Account</h5>
                <form onSubmit={postData}>
                    <div className="row">
                        <div className="col-lg-6 mb-3">
                            <label>Name*</label>
                            <input type="text" onChange={getInputData} name='name' placeholder='Full Name' className={`form-control ${show && errorMessage.name ? 'border-danger' : 'border-primary'}`}/>
                            {show && errorMessage.name? <p className='text-danger'>{errorMessage.name}</p> : null}
                        </div>
                        <div className="col-lg-6 mb-3">
                            <label>Phone*</label>
                            <input type="text" onChange={getInputData} name='phone' placeholder='Phone Number' className={`form-control ${show && errorMessage.phone ? 'border-danger' : 'border-primary'}`}/>
                            {show && errorMessage.phone? <p className='text-danger'>{errorMessage.phone}</p> : null}
                        </div>
                        <div className="col-lg-6 mb-3">
                            <label>Username*</label>
                            <input type="text" onChange={getInputData} name='username' placeholder='Enter the Username' className={`form-control ${show && errorMessage.username ? 'border-danger' : 'border-primary'}`}/>
                            {show && errorMessage.username? <p className='text-danger'>{errorMessage.username}</p> : null}
                        </div>
                        <div className="col-lg-6 mb-3">
                            <label>Email*</label>
                            <input type="email" onChange={getInputData} name='email' placeholder='Enter Your Email' className={`form-control ${show && errorMessage.email ? 'border-danger' : 'border-primary'}`}/>
                            {show && errorMessage.email? <p className='text-danger'>{errorMessage.email}</p> : null}
                        </div>
                        <div className="col-lg-6 mb-3">
                            <label>Password*</label>
                            <input type="password" onChange={getInputData} name='password' placeholder='Enter Password' className={`form-control ${show && errorMessage.password ? 'border-danger' : 'border-primary'}`}/>
                            {show && errorMessage.password? <p className='text-danger'>{errorMessage.password}</p> : null}
                        </div>
                        <div className="col-lg-6 mb-3">
                            <label>Confirm Password*</label>
                            <input type="password" onChange={getInputData} name='cpassword' placeholder='EnterConfirm Password' className={`form-control ${show && errorMessage.password ? 'border-danger' : 'border-primary'}`}/>
                        </div>
                        <div className="col-12 mb-3">
                            <button type='submit' className='btn btn-primary w-100'>Signup</button>
                        </div>
                    </div>
                </form>
                <Link to="/login">Already Have an Account? Login</Link>
            </div>
        </div>
    </div>
  )
}
