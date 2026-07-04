import React from 'react'
import Child1 from './Child1'
import { createContext } from 'react'

export const NameContext = createContext()
export const DesignationContext = createContext()
export const SalaryContext = createContext()

export default function Parent() {
  return (
    <>
        <h1>ContextAPI Examples</h1>
        <h2>This is Parent Component</h2>
        <hr />
        <NameContext.Provider value="Vishant Pal">
            <DesignationContext.Provider value= "Developer">
                <SalaryContext.Provider value={189000}>
                    <Child1/>
                </SalaryContext.Provider>
            </DesignationContext.Provider>
        </NameContext.Provider>
    </>
  )
}
