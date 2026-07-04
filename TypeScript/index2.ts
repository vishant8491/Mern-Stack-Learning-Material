/**
to install typescript
step1: Open CMD
step2: execute following command
        npm i -g typescript
        npm -> node package manager
        tsc filname -w 

npm or node package manager is a cli tool of node js which helps us to 
install uninstall node packages and library[Third Party].

Poweshell run as admin
1. to allow running scripts in Windows
Set-ExecutionPolicy RemoteSigned

and press Y
Set-ExecutionPolicy RemoteSigned
2. to block running scripts in Windows
Set-ExecutionPolicy Restricted

and Press Y

to run ts with html we sholud convert ts file into js
by write tsc index.ts
 */



// console.log("Hello World1")
// console.log("Hello World2")
// console.log("Hello World3")
// console.log("Hello World4")
// console.log("Hello World5")
// console.log("Hello World6")
// console.log("Hello World7")



// Type Anotations

// var a: number = 10
// console.log(a)

// a = 20
// console.log(a)



// Type Inference

// var a = 10
// console.log(a)

// a = false
// console.log(a)



// Any Type or No type

// var a
// a = 10
// console.log(a)

// a = true
// console.log(a)


// var a: any = 20
// console.log(a)

// a = true
// console.log(a)



// sum of 2 numbers

// var a: number = 10
// var b: number = 20
// var sum: number = a+b
// console.log(`${a} + ${b} = ${sum}`)


// Operators
// Arithmetic Operators
// console.log(15 + 6)             //21
// console.log(15 + "6")           //156
// console.log("15" + "6")         //156
// console.log("15" + "Hello")     //15Hello



// console.log(15 - 6)              // 9
// console.log(15 - "6")            //Error
// console.log("15" - "6")          //Error
// console.log("15" - "Hello")      //Error

// In Typescript we can only use numbers as operand for - * / % and ** operators

// Assignment Operator and Short Hand Operators are Same as JS

// Relational Operators
// console.log(155 < 18)        //false
// console.log(155 < "18")      //error
// console.log("155" < "18")    //true



// In Relational Operators Both Operands Must Have Same Type


// Logical Operators
// console.log(10 && 20)        //error
// console.log(1 && 20)         //true i.e 20
// console.log(true && 20)      //true i.e 20
// console.log(0 && 20)         //false i.e 0
// console.log(false && 20)     // false i.e 0


// console.log(10 || 20)        //error
// console.log(1 || 20)         //true i.e 1
// console.log(true || 20)      //true i.e true
// console.log(0 || 20)         //true i.e 20
// console.log(false || 20)     //true i.e 0


// In Logical Operators First Operand Must be 1, 0 or Boolean

// Bitwise Operators, Conditional Operators, Increament and Decrement Operators are same 

// Flow Control Statements same as js