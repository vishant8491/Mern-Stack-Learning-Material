import React, { useMemo, useState } from 'react'

function calculate(num) {
    let sum = 0
    for(let i = 1; i<= 50000000+num; i++){
        sum = sum + i
    }
    return sum
}
export default function UseMemoHookExample() {
    let [num1, setNum1] = useState(1)
    let [num2, setNum2] = useState(1)
    let [num3, setNum3] = useState(1)

    let sum = useMemo(()=> calculate(num2),[num2])
  return (
    <>
        <h1>UseMemo Hook Example</h1>
        <h2>Sum = {sum}</h2>
        <h2>num1 = {num1} | num2 = {num2}  num3= {num3}</h2>
        <button onClick={()=> setNum1(num1+1)}>Increment num1</button>
        <button onClick={()=> setNum2(num2+1)}>Increment num2</button>
        <button onClick={()=> setNum3(num3+1)}>Increment num3</button>
    </>
  )
}
