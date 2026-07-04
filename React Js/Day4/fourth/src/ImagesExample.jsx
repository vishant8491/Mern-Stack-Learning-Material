import React from 'react'

import pic from "./assets/Images/image5.jpg"
export default function Images() {
  return (
   <>
        <h1>Images Example</h1>
        {/* <img src={pic} alt="Image"/> */}
        {/* <img src= {pic} height={333} width={500} alt="" /> */}
        {/* src mai import varna simple in public */}
        <img src= {pic} alt="Images" height={500} width={700}/>
        <img src="/image5.jpg" alt="" height={500} width={700}/>
   </>
  )
}
