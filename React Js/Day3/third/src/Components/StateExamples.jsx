import { useState } from "react";
export default function StateExamples() {
    let [num1, setNum1] = useState(1)
    let [num2, setNum2] = useState(1)
    let [num3, setNum3] = useState(1)

    function decrement(option) {
        if(option === "num1" && num1 > 1)
            setNum1(num1-1)
        else if(option === "num2" && num2 > 1)
            setNum2(num2 - 1)
        else if(option === "num3" && num3 > 1)
            setNum3(num3 -1)
    }

    function increment(option){
        if(option === "num1")
            setNum1(num1 + 1)
        else if(option === "num2")
            setNum2(num2 + 1)
        else if(option === "num3")
            setNum3(num3 + 1)
    }

    return(
        <>
        <h1>State Examples</h1>
        <h2>num1 = {num1}</h2>
        <button onClick={() => decrement('num1')}>Decrement</button>
        <button onClick={() => increment('num1')}>Increment</button>
        <hr />
         <h2>num2 = {num2}</h2>
        <button onClick={() => decrement('num2')}>Decrement</button>
        <button onClick={() => increment('num2')}>Increment</button>
        <hr />
         <h2>num3 = {num3}</h2>
        <button onClick={() => decrement('num3')}>Decrement</button>
        <button onClick={() => increment('num3')}>Increment</button>
        <hr />
        </>
    )
}

// import { useState } from "react";
// export default function StateExamples() {
//     let [num1, setNum1] = useState(1)
//     let [num2, setNum2] = useState(1)
//     let [num3, setNum3] = useState(1)


//     return(
//         <>
//         <h1>State Examples</h1>
//         <h2>num1 = {num1}</h2>
//         <button onClick={() => num1 > 1 ? setNum1(num1-1) : null}>Decrement</button>
//         <button onClick={() => setNum1(num1+1)}>Increment</button>
//         <hr />
//          <h2>num2 = {num2}</h2>
//         <button onClick={() => num2 > 1 ? setNum2(num2-1) : null}>Decrement</button>
//         <button onClick={() => setNum2(num2+1)}>Increment</button>
//         <hr />
//          <h2>num3 = {num3}</h2>
//         <button onClick={() => num3 > 1 ? setNum3(num3-1) : null}>Decrement</button>
//         <button onClick={() => setNum3(num3+1)}>Increment</button>
//         <hr />
//         </>
//     )
// }

// export default function StateExamples() {
//     let [num, setNum] = useState(1)

//     return(
//         <>
//         <h1>State Examples</h1>
//         <h2>num = {num}</h2>
//         <button onClick={() => num > 1 ? setNum(num-1) : null}>Decrement</button>
//         <button onClick={() => setNum(num+1)}>Increment</button>
//         </>
//     )
// }

// export default function StateExamples() {
//     let [num, setNum] = useState(1)

//     function decrement() {
//         if(num > 1)
//         // setNum(num-1)
//         setNum(--num)
//         // console.log(num)
//     }

//     function increment() {
//         // setNum(num+1)
//         setNum(++num)
//         // console.log(num)
    
//     }

//     return(
//         <>
//         <h1>State Examples</h1>
//         <h2>num = {num}</h2>
//         <button onClick={decrement}>Decrement</button>
//         <button onClick={increment}>Increment</button>
//         </>
//     )
// }
