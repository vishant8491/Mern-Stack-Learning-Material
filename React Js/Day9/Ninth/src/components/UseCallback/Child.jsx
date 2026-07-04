import React from 'react'

export default function Child({num1,num2,num3}) {
    console.log("Child Component is rendered")
  return (
    <>
        <h2>This is Child Component</h2>
        <h2>num1 = {num1} | num2 = {num2} | num3 = {num3} </h2>
    </>
  )
}
