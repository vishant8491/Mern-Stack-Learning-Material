/*
// Event Propagation mode determines in which order the element
// recieve the event 

// 1. Event Capturing: first parent to last child
// 2. Event Bubbling(default): from last child to first parent
//  */

/*
function currying : it is a technique of evaluating function
                    with multiple arguments into sequence of
                    function with single argument

                    i.e when a function, instead of taking all
                    arguments at one time, it takes the first
                    argument and return a new function which 
                    takes the second arguments and return a new
                    function which takes the third one and so on
 */

// function sum (num1) {
//     return function (num2) {
//         return function (num3) {
//             return function (num4) {
//                 return function (num5) {
//                     return num1 + num2 + num3 + num4 + num5
//                 }
//             }
//         }
//     }
// }

// var sum = (num1)=>(num2)=>(num3)=>(num4)=>(num5)=> num1+num2+num3+num4+num5
// console.log(sum(100)(200)(300)(400)(500))

/*
higher order function and callback functions:
higher order function : a function is called higher order
                        function which takes another function 
                        as an arguments

callback function :     a function is called callback 
                        function which is passed as an argument
                        in another function
 */

// function test(fun){
//     console.log(`In test function`)
//     fun()
//     fun()
//     fun()
//     console.log(`Back to test function`)
// }
// function callback(){
//     console.log("In callback function")
// }

// test(callback)

/**
here find() findLast() findIndex() findLastIndex() map() and filter() function are
higher Order function and check function is a callback function
 */

// var a = [12, 2, 35, 4, 5, 67, 78, 8, 34, 45, 65, 7, 78, 89, 45, 35, 25, 15, 34, 43, 23, 34, 4, 45, 6]
// function check(item){
//     return item%5 == 0
// }

// function myFind(arr, fun){
//     for(let i = 0; i< arr.length; i++){
//         if (fun(arr[i]))
//             return arr[i]
//     }
//     return undefined
// }

// function myFindIndex(arr, fun){
//     for(let i = 0; i <arr.length; i++){
//         if(fun(arr[i]))
//             return i
//     }
//     return -1
// }

// function myFindLast(arr, fun){
//     for(let i = arr.length; i>= 0; i--){
//         if(fun(arr[i]))
//             return i
//     }
//     return -1
// }

// function myMap(arr, fun){
//     let output = []
//     for(let item of arr){
//         output.push(fun(item))
//     }
//     return output
// }

// function myFilter(arr,fun){
//     let output = []
//     for(let item of arr){
//         if(fun(item))
//             output.push(item)
//     }
//     return output
// }

// console.log(a.find(check))
// console.log(myFind(a, check))
// console.log(a.findIndex(check))
// console.log(myFindIndex(a,check))
// console.log(a.findLast(check))
// console.log(myFindLast(a, check))
// console.log(a.findLastIndex(check))
// console.log(myFindLast(a,check))
// console.log(a.map(check))
// console.log(myMap(a, check))
// console.log(a.filter(check))
// console.log(myFilter(a, check))

/*
Event Loop:

The event loop is a fundamental concept in JavaScript that enables non-blocking, asynchronous
programming. It allows JavaScript to perform tasks like handling user interactions, making network
requests(API Calling), and processing timers while still maintaning a single-threaded environment.
Here's a detailed explanation of how it works:

1. Single-Threaded Nature : 
JavaScript runs in a single thread, which mean it can only execute one piece of code at a time. This
design helps to avoid issues like race conditions that can occur in multi-threaded environments.


2. Call Stack :
The call stack is a data structure that keeps track of function calls in your program. When a function
is invoked, it's added to the stack, and when it completes, it's removed. The call stack follows a Last
In, First Out (LIFO) structures.


3. Web APIs :
JavaScript environments, such as browsers, provide Web APIs (like setTimeout, fetch, and DOM events)
that can handle tasks asynchronously. When you call an asynchronous function, the task is offloaded to
the Web API, which executes it and puts its callback into a queue when it's ready.


4. Callback Queue : 
Once an asynchronous operation (like a timer or a network request) is complete, the corresponding
callback function is pushed into the callback queue (or task queue). This queue holds all the callbacks
that are waiting to be executed after the current call stack is cleared.


5. Event Loop :
The event loop continously checks the call stack and the callback queue. Here's how it works:

Step 1: If the call stack is empty, the event loop will take the first task from the callback queue.
Step 2: It will push that task into the call stack and execute it.
Step 3: This process repeats: the event loop keeps checking the stack and queue until there are no more
tasks in the queue.


6. Microtasks and Macrotasks
JavaScript distinguishes between two types of tasks:

Microtasks : These are typically related to promises (like .then(), .catch(), or async/await). Microtasks
have higher priority than macrotasks and will be processed immediately after the currently executing 
script and before the next macrotask is processed.


Macrotasks : These are tasks that includes things like setTimeout, setInterval, and I/O operations. They
are processed in the order they arrive in the callback queue.
 */

/*
JSON nad AJAX

AJAX : Asynchronous JavaScript and XML

it is just a combination of XMLHttpRequest object and HTML DOM

XMLHttpRequest : an object which helps us to communicate
                 websites to transfer data 


HOW AJAX Works : 
1. An Event Occur like button click or form submit etc
2. XMLHttpRequest object is created by JS
3. XMLHttpRequest send a request to a server
4. Server process the request
5. Server send back response 
6. response read by js
7. proper action taken by js

XMLHttpRequest object methods : 
1. new XMLHttpRequest() : to create a new XMLHttpRequest object
2. abort()              : cancel the current request
3. getAllResponeHeader(): return all response header
4. getResponeHeader()   : return any particular header
5. open()               : it generate a request
                            parameters : 
                            1. method : get post put patch delete etc
                            2. url
                            3. async
                            4. user (optional)
                            5. password (optional)
6. send()               :   it send a request to the server
                            and use get method by default
7. send(string)         :   it send a request to the server
                            and use post method by default

Response Text :
    1. XML data             : responseXML
    2. json data/text data  : responseText



JSON(JavaScript Object Notation) :
        it is a text format to transport the data


XML :
<employee>
    <eid>1011</eid>
    <name>Vishant Pal</name>
    <dsg>Student</dsg>
    <salary>50000</salary>
    <city>Muzaffarnagar</city>
    <state>Uttar Pradesh</state>
</employee>


JSON : 
    employee={
        "id": 1011,
        "name": "Vishant Pal",
        "dsg": "Student",
        "salary": 50000,
        "city": "Muzaffarnagar",
        "State": "UP"
    }


Python :
    employee={
    'id': 1011,
    'name': 'Vishant Pal',
    'dsg': 'Student',
    'salary': 50000,
    'city': 'Muzaffarnagar',
    'State': 'UP'
    }


JSON Datatype :
    1. boolean
    2. array
    3. number
    4. string
    5. object
    6. null


datatype we can't use in JSON :
    1. undefined
    2. data


1. how to convert JSON into JS object 

    JSON.parse() is used to convert JSON data into JS object

syntax : 
    jsObject = JSON.parse(jsonData)

2. how to convert JS object into JSON
    JSON.stringify()
syntax :
    jSOnData = JSON.stringify(jsData)
 */

/*
Callback Hell : Callback hell is a phenomenon where a Callback is called inside
another Callback. It is the nesting of multiple Callbacks inside a function. If you
look at the design of the code, it seems just like a pyramid. Thus the Callback hell
is also referred to as the 'Pyramid of Doom'
Why is callback hell bad?
What is the concept of callback hell and how can it be ...
Callback hell is a term used to describe a situation in JavaScript where multiple
asynchronous operations are nested within each other as callbacks. This can result
in code that is difficult to read, understand, and maintain.
solution : promise
 */

// function test() {
//     setTimeout(() => {
//         console.log("Hello World1")
//         setTimeout(() => {
//             console.log("Hello World2")
//             setTimeout(() => {
//                 console.log("Hello World3")
//                 setTimeout(() => {
//                     console.log("Hello World4")
//                     setTimeout(() => {
//                         console.log("Hello World5")
//                     }, 1000)
//                 }, 1000)
//             }, 1000)
//         }, 1000)
//     }, 1000)
// }

// test()

/*
promise :  ->   a js object which link producing code with
                consuming code
           ->   promise are used to handle asynchronous operations
                in JS
           ->   they are easy to manage when dealing with multiple
                asynchronous operations where callback can create 
                call back hell leading to unmanagable code

producing Code : a code that can take some time to execute
consuming Code : a code that must wait for the result

promise State :
        1. Promise Produce
        2. Pending
        3. Resolve/Reject
 */


// producing code
// var p1 = new Promise((res, rej) => {
//   setTimeout(() => {
//     // res("Promise1 is Resolve");
//     rej("Promise1 is Rejected");
//   }, 2000);
// });

// var p2 = new Promise((res, rej) => {
//   setTimeout(() => {
//     res("Promise2 is Resolve");
//     rej("Promise2 is Rejected");
//   }, 4000);
// });

// var p3 = new Promise((res, rej) => {
//   setTimeout(() => {
//     res("Promise3 is Resolve");
//     rej("Promise3 is Rejected");
//   }, 6000);
// });


// consuming code
// p1.then((value) => {
//   console.log(value);
//   p2.then((value) => {
//     console.log(value);
//     p3.then((value) => {
//       console.log(value);
//     }).catch((error) => {
//       console.log(error);
//     });
//   }).catch((error) => {
//     console.log(error);
//   });
// }).catch((error) => {
//   console.log(error);
// });



// async/await and exception handling

// async function getPromise() {
//     try{
//         console.log(await p1)
//         console.log(await p2)
//         console.log(await p3)
//     } catch (error) {
//         console.log(error)
//     }
// }

// getPromise()


/*
The global fetch() method starts the process of fetching a resource from the 
network, returning a promise that is fulfilled once the response is available.

The promise resolves to the Response object representing the response to your request.

A fetch() promise only rejects when a network error is encountered (which is usually
when there's a permissions issue or similar). A fetch() promise does not reject on
HTTP errors (404, etc.) Instead, a then() handler must check the Response.ok and/or
Response.status properties
 */