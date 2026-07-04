import { createRoot } from 'react-dom/client'
import JSModuleExamples, {name, arr, emp, obj} from './Components/JSModuleExamples'
createRoot(document.getElementById('root')).render(
  <>
    <JSModuleExamples />
    <h3>Name : {name}</h3>
    <h3>Array : {arr.join()}</h3>
    <h3>Employee Id : {emp.id}</h3>
    <h3>Name : {emp.name}</h3>
    <h3>Designation : {emp.dsg}</h3>
    <h3>Salary : {emp.salary}</h3>
    <h3>City : {emp.city}</h3>
    <h3>State : {emp.state}</h3>
    {obj.show()}
  </>
)


// import { createRoot } from 'react-dom/client'
// import TestComponent from './Components/TestComponent'


// createRoot(document.getElementById('root')).render(
//   <TestComponent/>
// )
// createRoot(document.getElementById('root')).render(
//   <>
//     <h1>Hello World1</h1>
//     <h2>Hello World2</h2>
//     <h3>Hello World3</h3>
//     <h4>Hello World4</h4>
//     <h5>Hello World5</h5>
//     <h6>Hello World6</h6>
//   </>
// )

// <></> React Fragment Syntactic Sugar Format 


// createRoot(document.getElementById('root')).render(
//  <div>
//      <h1>Hello World1</h1>
//      <h2>Hello World2</h2>
//      <h3>Hello World3</h3>
//      <h4>Hello World4</h4>
//      <h5>Hello World5</h5>
//      <h6>Hello World6</h6>
//  </div>
// )


// createRoot(document.getElementById('root')).render(
//  [
//   <h1>Hello World1</h1>,
//   <h2>Hello World2</h2>,
//   <h3>Hello World3</h3>,
//   <h4>Hello World4</h4>,
//   <h5>Hello World5</h5>,
//   <h6>Hello World6</h6>
//  ]
// )
// createRoot(document.getElementById('root')).render(
//  <h1>Hello World</h1>
// )
