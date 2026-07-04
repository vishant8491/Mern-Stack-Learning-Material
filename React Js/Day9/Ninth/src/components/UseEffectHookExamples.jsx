import React, { useEffect, useState } from 'react'

export default function UseEffectHookExamples() {
    let count = 0
    let [num1, setNum1] = useState(1)
    let [num2, setNum2] = useState(1)
    let [num3, setNum3] = useState(1)

    useEffect(() => {
        let time = setInterval(() => {
            console.log(count)
            if(count === 30){
                alert("Session Timeout")
                count = 0
            } 
            else 
                count++
        },1000)
        return () => clearInterval(time)
    })
     
  return (
    <>
        <h1>useEffect Hook Examples</h1>
        <h2>num1 = {num1} | num2 = {num2} | num3 = {num3}</h2>
        <button onClick={()=> setNum1(num1 + 1)}>Increment num1</button>
        <button onClick={()=> setNum2(num2 + 1)}>Increment num2</button>
        <button onClick={()=> setNum3(num3 + 1)}>Increment num3</button>
    </>
  )
}





// import React, { useEffect, useState } from 'react'

// export default function UseEffectHookExamples() {
//     let [num1, setNum1] = useState(1)
//     let [num2, setNum2] = useState(1)
//     let [num3, setNum3] = useState(1)

//     useEffect(()=>{
//         console.log("useEffect without dependency is called")
//     })  //useEffect call setup function every time when component state is change

//     useEffect(()=> {
//         console.log("useEffect with empty dependency array is called")
//     },[])   //useEffect call setup function only one time when component mounted

//     useEffect(()=> {
//         console.log("useEffect with dependency array is called")
//     },[num1, num3])  //useEffect call setup function every time when num1 and num3 update
//   return (
//     <>
//         <h1>useEffect Hook Examples</h1>
//         <h2>num1 = {num1} | num2 = {num2} | num3 = {num3}</h2>
//         <button onClick={()=> setNum1(num1 + 1)}>Increment num1</button>
//         <button onClick={()=> setNum2(num2 + 1)}>Increment num2</button>
//         <button onClick={()=> setNum3(num3 + 1)}>Increment num3</button>
//     </>
//   )
// }
