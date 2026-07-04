import React from 'react'
import Child4 from './Child4'
import { DesignationContext, NameContext, SalaryContext } from './Parent'
import { useContext } from 'react'

export default function Child3() {
    let name = useContext(NameContext)
    let dsg = useContext(DesignationContext)
    let salary = useContext(SalaryContext)
  return (
    <>
        <h2>This is Child3 Component</h2>
        <h3>Name : {name}</h3>
        <h3>Designation : {dsg}</h3>
        <h3>Salary : {salary}</h3>
        <hr />
        <Child4/>
    </>
  )
}
