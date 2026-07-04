import React from 'react'

export default function Child(props) {
    let data = [
        {id : 1001, name : "Vishant", dsg : "Mern", salary : 200000, city : "Muzaffarnagar", State: "UP"},
        {id : 1002, name : "Vansh", dsg : "Mern", salary : 240000, city : "Muzaffarnagar", State: "UP"},
        {id : 1003, name : "Ravi", dsg : "Java", salary : 20000, city : "Muzaffarnagar", State: "UP"},
        {id : 1004, name : "Vivek", dsg : "Mern", salary : 100000, city : "Muzaffarnagar", State: "UP"},
        {id : 1005, name : "Vishu", dsg : "Mern", salary : 200000, city : "Muzaffarnagar", State: "UP"}
    ]

    function sendDataInParent(){
        props.getData(data)
    }
  return (
    <>
    <h2>This is Child Component</h2>
    <button onClick={sendDataInParent}>Click Here to Send Data to Parent</button>
    </>
  )
}
