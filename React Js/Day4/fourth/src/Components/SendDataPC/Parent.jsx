import React from 'react'
import Child from './Child'
export default function Parent() {
    let data = [
        {id : 1001, name : "Vishant", dsg : "Mern", salary : 200000, city : "Muzaffarnagar", State: "UP"},
        {id : 1002, name : "Vansh", dsg : "Mern", salary : 240000, city : "Muzaffarnagar", State: "UP"},
        {id : 1003, name : "Ravi", dsg : "Java", salary : 20000, city : "Muzaffarnagar", State: "UP"},
        {id : 1004, name : "Vivek", dsg : "Mern", salary : 100000, city : "Muzaffarnagar", State: "UP"},
        {id : 1005, name : "Vishu", dsg : "Mern", salary : 200000, city : "Muzaffarnagar", State: "UP"}
    ]
  return (
        <>
            <h1>Props Examples i.e Sending Data From Parent to Child Component</h1>
            <h2>This is Parent Component</h2>
            <hr />
            <Child 
            name = "Vishant"
            arr = {[10, 20, 30, 40, 50]}
            data = {data}
            />
        </>
  )
}
