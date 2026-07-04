// Function

// Arguments Type

// function test(a, b) {
// function test(a:any, b:any){
// function test(a:number, b:number){
//     console.log(`a = ${a} and b = ${b}`)
// }

// test(10, 20)
// test("Ducat","Hello")
// test(true,false)
// test(1,false)
// test("ducat", 43)



// return type

// function test():number {
//     return 10
    // return "Hello World"
// }
// console.log(test())



// Array

// var a[] = [10, 20, 30, 40, 50, 60, "Nitin", "Tarun", "Mohit", true, false, [10, 20, 30]]
// var a:number[] = [10, 20, 30, 40, 50, 60, "Nitin", "Tarun", "Mohit", true, false, [10, 20, 30]]
// var a:(number | string)[] = [10, 20, 30, 40, 50, 60, "Nitin", "Tarun", "Mohit", true, false, [10, 20, 30]]
// var a:(number|string)[] = [10, 20, 30, 40, 50, 60, "Nitin", "Tarun", "Mohit", true, false, [10, 20, 30]]
// var a: (number|string|boolean)[] = [10, 20, 30, 40, 50, 60, "Nitin", "Tarun", "Mohit", true, false, [10, 20, 30]]
// var a: (number | string | boolean | number[])[] = [10, 20, 30, 40, 50, 60, "Nitin", "Tarun", "Mohit", true, false, [10, 20, 30]]
// console.log(a)


// All Methods of Array and String are same as JS


// String

// var a = "Ducat Education Noida"
// var a:string = "Ducat Education Noida"
// console.log(a)



// Type Assertion
// var a:any
// a = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
// (a as number[]).reverse()
// (<number[]>a).reverse()

// a = "Hello World";
// (a as string).toLocaleLowerCase
// console.log(a)


/**
// Object
// Type Alias : A TypeScript object type alias provides a way to assign a name to a 
specific object structure. It enhances code readability and maintainability by
allowing the reuse of complex type definitions. The syntax involes using the type
keyword followed by the alias name and the object structure definition.
*/

// type Employee = {
//     id: number,
//     name: string,
//     dsg: string,
//     salary: number,
//     city: string,
//     state: string
// }

// var emp:Employee = {
//     id:1001,
//     name: "Vishant",
//     dsg: "Student",
//     salary: 120000,
//     city: "Muzaffarnagar",
//     state: "UP"
// }

// console.log(emp);



/* Intereface : An interface is a syntactical contract that an entity should conform
to. In other words, an interface defines the syntax that any entity must adhere to.

Interfaces define properties, methods, and events, which are the members of the 
intereface. Interefaces contain only the declaration of thr members. It is the the
responsibility of the deriving object to define the members. It often helps in
providing a standard structure that the deriving object would follow.
*/


// type alias vs interface
/* 1. in case of type alias we have to define alias single time, but in case of
intereface we can define it multiple times with same name
*/


// 2. Extend

// type Test1 = {
//     a:number,
//     b:number
// }

// type Test2 = Test1 & {
//     c:number,
//     d:number
// }



// interface Test1 {
//     a:number,
//     b:number
// }

// interface Test2 extends Test1 {
//     c:number,
//     d:number
// }



// ReadOnly and Optional property in Type Alias

// type Employee = {
//     readonly id: number,
//     name: string,
//     dsg: string,
//     salary: number,
//     city?: string,
//     state?: string
// }


// ReadOnly and optional property interface

// interface Employee {
//     readonly id: number,
//     name: string,
//     dsg: string,
//     salary: number,
//     city?: string,
//     state?: string
// }


/**
OOPS: class and Object
Access Modifiers:
    public      :   can access anywhere
    private     :   can access only within class
    protected   :   can access either class or in child classes

    Abstraction & Encapsulation
 */


// class Test {
//     public a: number = 10
//     protected b: number = 20
//     private c: number = 20

//     show() {
//         console.log(`In show() of Test Class a = ${this.a} b = ${this.b} c = ${this.c}`)
//     }
// }

// class Sample extends Test {
//     display() {
//         console.log(`In show() of Test Class a = ${this.a} b = ${this.b} c = ${this.c}`)
//     }
// }

// var obj = new Sample()
// obj.show()
// obj.display()
// console.log(`In main global scope a = ${obj.a}`)



/*
// Abstract Class   : Abstract classes are a fundamental concept in TypeScript, they
enable us to define classes that represent a base from which other classes may be
derived. They serve as a blueprint for other classes without being instantiated
themselves.
 */


// abstract class Test{
//     show(){
//         console.log("In show() of Test Class")
//     }
// }

// class sample extends Test{
//     display(){
//         console.log("In display() of Test Class")
//     }
// }

// var obj = new sample()
// obj.show()
// obj.display()