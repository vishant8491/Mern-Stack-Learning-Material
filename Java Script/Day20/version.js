/**
JavaSCript : 1995

ECMA Script :
    ES2 :   1997
    ES3 :   1998
    ES4 :   1999
    ES4 :   2003
    ES5 :   2009
    -----------------------
    ES6 :   2015
    ECMA Script 2016
    ECMA Script 2017
    ECMA Script 2018
    ECMA Script 2019
    ECMA Script 2020
    ECMA Script 2021
    ECMA Script 2022
    ECMA Script 2023
    ECMA Script 2024
 */

/*
ES6 new Features :
    1. let
    2. const
    3. Arrow function
    4. MAP
    5. SET
    6. FOR OF
    7. classes
    8. Promises
    9. Default Parameters
    10. string.include()
    11. string.startwith()
    12. string.endwith()
    13. Array and Object Destructuring
    14. rest and spread operator(...)
    15. Template Literals String
        `a = ${a}`
    16. Genrators
    17. Async/await
    18. Array.from()
    19. Array.keys(),Array.values(),Array.entries()
    20. Array.findIndex()
    21. New Math Methods
    22. Number Properties
    23. New Number Methods
    24. New Global Methods
    25. Iterables Object.entries()
    26. JavaScript Modules
    27. use strict
 */


/*
    Rest Operator: allow a function to accept an indefinite
    number of arguments as an array
 */
// function test(a, b, c, ...x){
//     console.log(`a = ${a}, b = ${b}, c = ${c} and Extra Params : ${x}`)
// }

// test(10,20,30)
// test(10,20,30, 40)
// test(10,20,30,40, 50)
// test(10,20,30, 40, 50, 60)
// test(10,20,30, 40, 50, 60, 70)
// test(10,20,30, 40, 50, 60, 70, 80)
// test(10,20,30, 40, 50, 60, 70, 80, 90)
// test(10,20,30, 40, 50, 60, 70, 80, 90, 100)


/*
    spread operator : Spread operator allows an iterable to expand
    in places where 0+ arguments are expected. It is mostly used
    in the variable array ehere there is more than 1 values are 
    expected. It allows us the privilege to obtain a list of
    parameters from an array. Syntax of Spread operator is same as
    Rest parameter but it works completely opposite of it.
 */

// function test(a, b, c, d, e){
//     console.log(`a = ${a} b = ${b} c = ${c} d = ${d} e = ${e}`)
// }

// var arr = [10, 20, 30, 40, 50]
// test(...arr)


// shallow Copy && Deep Copy

// var obj1 = {
//     a: 10,
//     b: 20
// }

// var obj2 = obj1      // Shallow Copy
// var obj2 = { ...obj1}    // Deep Copy
// console.log(obj1, obj2)
// obj2.a = 100
// obj2.b = 200
// console.log(obj1, obj2)



// var a = [10, 20, 30, 40, 50]
// var b = a        //shallow copy
// var b = [...a]   //Deep Copy
// console.log(a, b)
// b[2] = 300
// console.log(a, b)


/*
Generators : 
What is a generator JavaScript?
In ECMASCript 2015, generators were introduced to the JavaScriptlanguage. A generator is a process
that can be paused and resumed and can yield multiple values. A genertaor in Java Script consists of a 
generator function, which returns an iterable Generator object
 */

// function* test() {
//     console.log("Hello World1")
//     yield 1
//     console.log("Hello World2")
//     yield 2
//     console.log("Hello World3")
//     yield 3
//     console.log("Hello World4")
//     yield 4
//     console.log("Hello World5")
//     yield 5
// }

// for(let i of test()){
//     console.log(i)
// }



/*
New Math Methods
ES6 added the following methods to the Math object :

Math.trunc()
Math.sign()
Math.cbrt()
Math.log2()
Math.log10()


New Number Properties
ES6 added the following properties to the Number object :

EPSILON
MIN_SAFE_INTEGER
MAX_SAFE_INTEGER

New Global Methods
ES6 added 2 new global number methods :

isFinite()
isNaN()
 */


// console.log(Number.MIN_SAFE_INTEGER)
// console.log(Number.MAX_SAFE_INTEGER)

// console.log(Number.isInteger(10/2))
// console.log(Number.isFinite(10/0))

// console.log(Number.isSafeInteger(99**7))
// console.log(Number.isSafeInteger(99**8))
// console.log(Number.isSafeInteger(99**9))
// console.log(Number.isSafeInteger(99**10))


// console.log(isFinite(10/2))
// console.log(isFinite(10/0))

// console.log(isNaN(10*"10"))
// console.log(isNaN(10*"Hello"))


/*
    ECMAScript 2016 :
    JavaScript Exponentiation (**)
    JavaScript Exponentiation assignment (**=)
    JavaScript Array.prototype.includes
 */


/*
    ECMAScript 2017 :
    JavaScript String padding
    JavaScript Object.entries
    JavaSCript Object.values
    JavaScript Object.keys
    JavaScript async functions
 */




// JavaScript String padding

// var a = "Ducat Education Noida"
// console.log(a.padStart(50, "-"))
// console.log(a.padEnd(50, "-"))


// for(let i=1; i<=10; i++){
//     console.log(Number(Number(Math.random().toString().slice(2,8).toString().padEnd(6,"1"))))
// }



/*

    ECMAScript 2018
    Asynchronous Iteration
    Promise Finally
    Object Rest Properties
    New RegExp Features
    JavaScript shared memory :

    JavaSCript Threads
    In JavaSCript you use the Web Workers API to create threads

    Worker threads are used to execute code in the background so that the main program can continue
    execution

    Worker threads are used to execute code in the background so that the main program can continue
    execution.

    Worker threads run simultaneously with the main program. Simultaneous execution of different parts
    of a program can be time-saving.

    JavaScript Shared Memory
    Shared memory is a feature that allow threads (different parts of a program) to access and update
    the same data in the same memory.

    Instead of passing data between threads, you can pass a SharedArrayBuffer object that points to the 
    memory where data is saved.

    SharedArrayBuffer
    A SharedArrayBuffer object represents a fixed-length raw binary data buffer similar to the
    ArrayBuffer object.
 */


// Asynchronous Iterations

// async function* fun() {
//     setTimeout(() => {
//         console.log("Hello World1")
//     }, 1000)
//     yield 1
//     setTimeout(() => {
//         console.log("Hello World2")
//     }, 2000)
//     yield 2
//     setTimeout(() => {
//         console.log("Hello World3")
//     }, 3000)
//     yield 3
//     setTimeout(() => {
//         console.log("Hello World4")
//     }, 4000)
//     yield 4
//     setTimeout(() => {
//         console.log("Hello World5")
//     }, 5000)
//     yield 5
// }

// async function test() {
//     for await(let i of fun()) {
//         console.log(i)
//     }
// }

// test()


// Promise finally

// var p = new Promise((res, rej) => {
//     setTimeout(() => {
//         res("Promise is Resolved")
//         rej("Promise1 is Rejected")
//     }, 2000)
// })

// p
//     .then((value) => {
//         console.log(value)
//     })
//     .catch((error) => {
//         console.log(error)
//     })
//     .finally(() => {
//         console.log("Finally Block is Called")
//     })


// Object Rest Properties
// var emp = {
//     id: 1001,
//     name: "Vishant Pal",
//     dsg: "Student",
//     salary: 189000,
//     city: "Muzaffarnagar",
//     state: "Uttar Pradesh"
// }

// var {id, name, ...x} = emp
// console.log(id)
// console.log(name)
// console.log(x)


/*
    ECMAScript 2019
    Well-formed JSON.stringify
    Revised Array.sort()
    Revised Function toString()

    Array.prototype.{flat,flatMap}
    Object.fromEntries
    String.prototype.{trimStart, trimEnd}

    Symbol.prototype.description
 */

/*
Well-formed JSON.stringify : ES2019 revised the JSON.stringify() method.

Before 2019, JSON could not stringify character encoded with \.
Before ES2019, using JSON.stringify()JSON on UTF-8 code points (U+D800 to U+DFFF) returned broken
Unicode characters like ???.

After this revision, strings with UTF-8 code points convert safely with JSON.stringify(), and back to
the original using JSON.parse()
 */


/*
Revised Function toString()

ES2019 revised the Function toSTring() method.

The toString() method returns a string representing the source code of a function

From 2019, toString() must return the source code of the function including comments, spaces, and syntax
details.

Before 2019, different browsers returned different variants of the function (like without comments and
space). From 2019 the function should exactly as it is written.
 */

// function test(){
//     console.log("Hello World")
//     // console.log("Hello World")
//     // console.log("Hello World")
//     console.log("Hello World")
// }

// console.log(test.toString())


/*
Stable Array sort()
ES2019 revised the Array sort() method.

Before 2019, the specification allowed unstable sorting algorithms such as QuickSort.

After ES2019, browsers must use a stable sorting algorithm :
 */


// Array Flat

// var a = [[10, 20, 30], [40, 50, 60], [70, 80, 90]]
// console.log(a)
// console.log(a.flat(1))
// console.log(a.flat(1).map(x => x*5))

// var a = [[[10, 20, 30], [40, 50, 60], [70, 80, 90]]]
// console.log(a)
// console.log(a.flat(2))
// console.log(a.flat(2).map(x => x*5))

// var a = [[[[[[[[[[[[[[[[10, 20, 30], [40, 50, 60], [70, 80, 90]]]]]]]]]]]]]]]]
// console.log(a)
// console.log(a.flat(Infinity))
// console.log(a.flat(Infinity).map(x => x*5))


// flatMap()
// var a = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
// console.log(a.map(x => [x*5]))
// console.log(a.flatMap(x => [x*5]))

// console.log(a.map(x => [[x*5]]))
// console.log(a.flatMap(x => [[x*5]]))



// Object.fromEntries()

// var data = [
//     ['id',1001],
//     ['name',"Vishant Pal"],
//     ['dsg',"Student"],
//     ['salary',189000],
//     ['city', "Muzaffarnagar"],
//     ['state', "Uttar Pradesh"]
// ]

// let emp = Object.fromEntries(data)
// console.log(emp)


/*

ECMAScript 2020
BigInt
Nullish coalescing
Optional Chaining
Promise.allSettled
global This

String#matchAll     // regex
Module NAmespace Exports
import.meta
Dynamic import

Well defined for-in order
*/

// BigInt

// var num = 10n
// var f = 10n
// for(let i = num; i>=1; i--){
//     f *= i
// }
// console.log(`Factorial of ${num} = ${f}`)


/*
Nullish Coalescing(??)
    syntax:
        statement1??statement2

    this operator execute second statement only if first statement result is undefined or null else only
    first statement will execute
 */


// Optional Chaining

// var emp = {
//     id: 1001,
//     name: "Vishant Pal",
//     dsg: "Student",
//     status: false
// }

// console.log(emp.id ?? "N/A")
// console.log(emp.name ?? "N/A")
// console.log(emp.dsg ?? "N/A")
// console.log(emp.status ?? "N/A")
// console.log(emp.address ?? "N/A")
// console.log(emp.address?.city ?? "N/A")



// Promise.allSettled

// var p1 = new Promise((res, rej) => {
//     setTimeout(() => {
//         res("Promise1 is Resolved")
//         rej("Promise1 is Rejected")
//     }, 1000)
// })

// var p2 = new Promise((res, rej) => {
//     setTimeout(() => {
//         res("Promise2 is Resolved")
//         rej("Promise2 is Rejected")
//     }, 2000)
// })

// var p3 = new Promise((res, rej) => {
//     setTimeout(() => {
//         res("Promise3 is Resolved")
//         rej("Promise3 is Rejected")
//     }, 3000)
// })

// Promise.allSettled([p1, p2, p3])
//     .then((data) =>{
//         console.log(data)
//     })



// ECMA 2021
// String replaceAll()

// logical short Hand Operator i.e a = a&&b i.e a&& = b
// logical short Hand Operator i.e a=a||b i.e a||=b

// numeric seperation   i.e 1_000_000
// console.log(1_000_000)


// Primitive class methods

// class Test{
//     #show(){
//         console.log('In show() of Test Class')
//     }
//     display(){
//         this.#show()
//         console.log('In display() of Test Class')
//     }
// }

// var obj = new Test()
// obj.display()


// Private Getters and Setters


// class Employee {
//     constructor(id, name, dsg, city, state) {
//         this.id = id
//         this.name = name
//         this.dsg = dsg
//         this.city = city
//         this.state = state
//     }

//     set #setSalary(num) {
//         this.salary = num
//     }

//     get #display() {
//         console.log(`
//             Employee Id         :   ${this.id}
//             Name                :   ${this.name}
//             Designation         :   ${this.dsg}
//             Salary              :   ${this.salary}
//             City                :   ${this.city}
//             State               :   ${this.state}
//             `)  
//     }

//     show(num) {
//         this.#setSalary = num
//         this.#display
//     }
// }

// var obj = new Employee(1001, "Vishant Pal", "Student", "Muzaffarnagar", "Uttar Pradesh")
// obj.show(150000)



// promise any


// var p1 = new Promise((res, rej) => {
//     setTimeout(() => {
//         res("Promise1 is Resolved")
//         rej("Promise1 is Rejected")
//     }, 4000)
// })

// var p2 = new Promise((res, rej) => {
//     setTimeout(() => {
//         res("Promise2 is Resolved")
//         rej("Promise2 is Rejected")
//     }, 2000)
// })

// var p3 = new Promise((res, rej) => {
//     setTimeout(() => {
//         res("Promise3 is Resolved")
//         rej("Promise3 is Rejected")
//     }, 3000)
// })

// Promise.any([p1, p2, p3])
//     .then((data) => {
//         console.log(data)
//     })
//     .catch((error) => {
//         console.log(error)
//     })

 
// ECMA 2022

/*
Array at()
String at()
Object.hasOwn()
error.cause
Class field declrations
Private methods and fields

RegExp /d
await import
 */

// Array at()

// var a = [10, 20, 30, 40, 50]
// console.log(a[1])
// console.log(a.at(1))
// console.log(a[3])
// console.log(a.at(-3))


// String at()

// var a = "Ducat"
// console.log(a[1])
// console.log(a.at(1))
// console.log(a[3])
// console.log(a.at(-3))


// Object.hasOwn()

// var emp = {
//     id: 1001,
//     name: "Vishant Pal",
//     dsg: "Student"
// }

// console.log(Object.hasOwn(emp, "id"))
// console.log(Object.hasOwn(emp, "name"))
// console.log(Object.hasOwn(emp, "dsg"))
// console.log(Object.hasOwn(emp, "salary"))



// Error Cause

// try {
//     var a = 10
//     var b = 0
//     if(b == 0)
//         throw new Error("Division Not Possible", {
//             cause: "Can't Divide By Zero"
//         })
//     else
//         console.log(a/b)
//     } catch (error) {
//         console.log(error)
// }


// Class field declarations

// class Test {
//     a = 10
//     b = 20
//     show(){
//         console.log(`a = ${this.a} b = ${this.b}`)
//     }
// }

// var obj = new Test()
// obj.show()


// Primitive methods and fields

// class Test {
//     #a = 10
//     #b = 20
//     #show(){
//         console.log(`a = ${this.#a} b = ${this.#b}`)
//     }

//     display() {
//         this.#show()
//     }
// }

// var obj = new Test()
// obj.display()



// ECMA 2023

/*
Array findLast()
Array findLastIndex()
Array toReversed()  : return an reversed array, and doesn't change the Original Array
Array toSorted()    : return a sorted array, and doesn't change the Original Array
Array toSpliced()   : return an updated array after deletion or insertion, and does't change the
Original Array
Array with()        : updated indexed value with value and return updated array, and doesn't change the
Original Array
*/

// var a = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
// console.log(a)
// // a.reverse()
// var b = a.toReversed()
// console.log(a)
// console.log(b)


// var a = [2,3,4,5,6,7,23,34,45,11,12,23,78,90,76,44,88]
// console.log(a)
// a.sort((x,y)=>x-y)
// console.log(a)


// var b = a.toSorted((x,y)=>x-y)
// console.log(a)
// console.log(b)

// var a = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
// console.log(a)
// a.splice(3,4)
// console.log(a)


// console.log(a)
// var b = a.toSpliced(3,4)
// console.log(a)
// console.log(b)


// var a = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
// var b = a.with(4, 500)
// console.log(a)
// console.log(b)


// ECMA 2024
/*
    Object.groupBy()
    Map.groundBy()
 */


// var data = [
//     {id: 1001, name: "Vishant Pal", dsg: 'Student', salary: 190000, city: "Muzaffarnagar", state: "Uttar Pradesh"},
//     {id: 1002, name: "Vansh Pal", dsg: 'Student', salary: 19000, city: "Delhi", state: "Uttar Pradesh"},
//     {id: 1003, name: "Yug Pal", dsg: 'Business', salary: 190022, city: "Ghaziabad", state: "Uttar Pradesh"},
//     {id: 1004, name: "Avi Pal", dsg: 'Pharama', salary: 190060, city: "Muzaffarnagar", state: "Uttar Pradesh"},
//     {id: 1005, name: "Vivek Pal", dsg: 'Student', salary: 19111, city: "Muzaffarnagar", state: "Uttar Pradesh"},
//     {id: 1006, name: "Vansh Tyagi", dsg: 'Student', salary: 190333, city: "East Delhi", state: "Delhi"},
//     {id: 1007, name: "Rohit", dsg: 'HR', salary: 190078, city: "East Delhi", state: "Delhi"},
//     {id: 1008, name: "Virat", dsg: 'HR', salary: 190088, city: "Meerut", state: "Uttar Pradesh"},
//     {id: 1009, name: "Vishant Pal", dsg: 'Student', salary: 190099, city: "Meerut", state: "Uttar Pradesh"},
//     {id: 10012, name: "Vishant ", dsg: 'Student', salary: 190789, city: "Saharanpur", state: "Uttar Pradesh"},
//     {id: 10011, name: "Vishu Pal", dsg: 'Student', salary: 190345, city: "Muzaffarnagar", state: "Uttar Pradesh"},
//     {id: 1001, name: "Rahul ", dsg: 'Student', salary: 120000, city: "Haridwar", state: "Uttrakhand"},
//     {id: 1003, name: "Kishan", dsg: 'Student', salary: 130000, city: "Rishikesh", state: "Uttrakhand"},
//     {id: 1001, name: "Hardik", dsg: 'Student', salary: 180000, city: "Muzaffarnagar", state: "Uttar Pradesh"},
//     {id: 10014, name: "Vishu Pundir", dsg: 'Student', salary: 290000, city: "Muzaffarnagar", state: "Uttar Pradesh"}

// ]

// let groupData = Object.groupBy(data,(item) => item.dsg)
// let groupData = Object.groupBy(data,(item) => item.city)
// let groupData = Object.groupBy(data,(item) => item.state)

// let groupData  = Map.groupBy(data,(item) => item.state)
// console.log(groupData)


// ECMAScript 2025

/*
Iterator Helpers: New built-in methods for the global Iterator object allow for more functional
operations like map, filter, and reduce on various iterable data structures, including Set and Map.

map(mapperFn) Applies a function to every element  and yields the results.
.filter(filtererFn) yields only the elements for which the function returns true.
.take(limit) Yields the first limit number of elements, then stops.
.drop(limit) Skips the first limit elements, then yields the rest.
.flatMap(mapperFn) Maps each element to an iterable and flattens the results into a single iterator.
.reduce(reducer, initialValue?) Accumulates  the results of applying a function to each element,
returning a single value.
.forEach(fn) Executes a function for each element in the iterator for side effects.
.some(predicateFn) REturns true if any element satisfies the predicate function.
.every(predicateFn) Returns true if all elements satisfy the predicate function.
 
Set Methods: Additions to the Set class includes methods for performing set operations such as union,
intersection, difference, and isSubsetOf

Union() Returns the union of sets
intersection() Returns the intersection of two sets
difference() Returns the difference between two sets
symmetricDifferene() Returns the symmetric difference between to sets
isSubsetOf() Returns true if this set is a subset of a given set
isDisjointFrom() Returns true if this set has no elements in a given set


Promise.try : A new method for creating a Promise that executes a function optimistically synchronously,
but safely handles any potential errors and seamlessly works with subsequent promise chains.

JSON Modules : A new syntax for importing JSON data directly as modules using an inline assertion (or
"import attribute") to specify the expected format, streamlining data imports.

Float16Array : The introduction of half-precision (16-bit) floating-point typed arrays, along with a 
Math.f16round method, which improves memory efficiency in data-heavy applications.
Regular Expression Enhancements
*/

// Iterator Helpers
var a = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// console.log(a.map(x => x*5).filter(x => x>20).slice(5,10))
let itr = Iterator.from(a).map(x => x*5).filter(x => x>20).drop(5).take(5)
for(let i of itr){
    console.log(i)
}

// const myArr = new Float16Array([1.5, 2.5, 3.5, 4.5]);

// let bytes = myArr.BYTES_PER_ELEMENT;
// let length = myArr.length;
// console.log(bytes)
// console.log(length)

// console.log(Math.f16round(2.60))
// console.log(Math.f16round(2.50))
// console.log(Math.f16round(2.49))
// console.log(Math.f16round(3.60))