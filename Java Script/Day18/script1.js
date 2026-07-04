/**
How JS Work


Hoisting in js

during execution of a program we have two phase
1. creation phase
2. execution phase

create phase:   this phase contains defination of all variables
                and functions prototype of a program


execution phase:    this phase contains program program statements

so hoisting in js is a machanism where variables and function
declarations(creation phase) are moved to the top of their scope 
before the code execute(execution phase)
 */


// code we write

// console.log(a);
// var a = 10
// console.log(a)


// code send for execution

// var a                //Creation Phase Statement
// console.log(a)       //Creation Phase Statements
// a = 10               //Creation Phase Statements
// console.log(a)       //EXecution Phase Statements


/* 
in ES6 i.e ECMASCRIPT 2015 hoisting is avoided by let or const
     keyword by using the let or const keyword instead of var we can
     avoid hoisting
 */


// console.log(a)
// let a = 10
// console.log(a)



//use strict mode

// "use strict"
// a = 10
// console.log(a)


// "use strict"
// var a = 10
// console.log(a)
// delete a
// console.log(a)


/*
Scope Chain and lexical Scoping:
the scope chain is used to resolve the value of variable in js, scope chain in js is lexically defined
which means that we can see what the scope chain will be only by looking at the code

at the top we have global scope which is window object
then local scope(function)

so lexical scoping means the inner function can access variables defined in outer function and global 
scope

outer function can't access variables defined in inner function but can access variables
defined in global scope

global scope can't access variables defined inside any function
 */    


// var a = 10
// function outer(){
//     var b = 20
//     function inner(){
//         var c = 30
//         console.log(`In inner function a = ${a} b = ${b} c = ${c}`)
//     }
//     inner()
//     console.log(`In outer function a = ${a} b = ${b}`)
// }
// outer()
// console.log(`In main global scope a = ${a}`)



/*
closure:
    closure is a function object that remembers values 
    in enclosing scope even if they are not present in memory

    it is a record that store a function together its environment

    a closure unlike a plain function allow the function to
    access those captured variables through   the closure's copy
    of their values or reference,even when the function is 
    invoked outside their scope
 */


// var fun = function test() {
//     console.log(`In test function`)
// }
// console.log(fun)




// var a = 10
// function outer(){
//     var b = 20
//     function inner(){
//         var c = 30
//         console.log(`In inner function a = ${a} b = ${b} c = ${c}`)
//     }
//     return inner
// }
//  var c1 = outer()
//  c1()
//  c1()



/*
Synchronous and Asynchronous Programming in JS

Synchronous: one task has to wait to complete previous task
             i.e line by line execution

Asynchronous: one task doesn't have to wait to complete 
             previous task it is also called non blocking IO Model
 */


// Synchronous

// function fun1(){
//     console.log("fun1 function is called")
// }
// function fun2(){
//     console.log("fun2 function is called")
// }
// function fun3(){
//     console.log("fun3 function is called")
// }
// function fun4(){
//     console.log("fun4 function is called")
// }
// function fun5(){
//     console.log("fun5 function is called")
// }


// fun1()
// fun2()
// fun3()
// fun4()
// fun5()




// Asynchronous

function fun1() {
    setTimeout(() => {
        console.log("fun1 function is called")
    }, 5000)
}

function fun2() {
    setTimeout(() => {
        console.log("fun2 function is called")
    }, 3000)
}
function fun3() {
    setTimeout(() => {
        console.log("fun3 function is called")
    }, 1000)
}
function fun4() {
    setTimeout(() => {
        console.log("fun4 function is called")
    }, 2000)
}
function fun5() {
    setTimeout(() => {
        console.log("fun5 function is called")
    }, 1000)
}

fun1()
fun2()
fun3()
fun4()
fun5()

