// function fun1(){                                        In main global function               
//     console.log("In fun1 function")                     In fun1 function
//     fun2()                                              In fun2 function
//     console.log("In back to fun1 function")             In fun3 function
// }                                                       Back to fun2 function
//                                                         In back to fun1 function
// function fun2(){                                        Back to main global scope
//     console.log("In fun2 function")
//     fun3()
//     console.log("Back to fun2 function")
// }
// function fun3(){
//     console.log("In fun3 function")
// }

// console.log("In main global function")
// fun1()
// console.log("Back to main global scope")


// function without return without parameter

// sum of two number

// function add(){                  Sum = 30
//     var a = 10;
//     var b = 20;
//     var sum = a+b;
//     console.log(`Sum = ${sum}`)
// }

// function test(){
//     add();
// }

// test();

// Print Welcome to js 5 times

// function welcome(){                                            Welcome to js1
//     for(let i = 1; i<=5; i++){                                 Welcome to js2
//         console.log(`Welcome to js${i}`)                       Welcome to js3
//     }                                                          Welcome to js4
// }                                                              Welcome to js5

// function test(){
//     welcome()
// }

// test()

// Print even between 1 to 2

// function even(){                              2
//     for(let i = 1; i<=20; i++){               4
//         if(i%2==0){                           6
//             console.log(`${i}`)               8
//         }                                     10
//     }                                         12
// }                                             14
//                                               16
// function test(){                              18
//     even()                                    20
// }

// test()

// Print sum between 1 to 10

// function sum() {                          Sum is: 55
//     var sum = 0
//     for (let i = 1; i <= 10; i++) {
//         sum += i;
//     }
//     console.log(`Sum is: ${sum}`)
// }

// sum()

// Print Right Angle Pattern

// function pattern() {                             *
//     for (let i = 1; i <= 5; i++) {               **
//         for (let j = 1;  j<= i; j++){            ***
//             process.stdout.write(`*`);           ****
//         }                                        *****
//         console.log()
//     }
// }

// pattern()

// Print 10 to 1 in reverse order

// function reverse(){                      Reverse is :  10 9 8 7 6 5 4 3 2 1 
//     for(let i = 10; i>=1; i--){
//         console.log(`Reverse is : ${i}`)
//     }
// }

// reverse()

// function with return value without parameter

// add two number

// function add(){                    Sum = 30
//     var a = 10
//     var b = 20
//     var sum = a+b
//     return sum
// }

// function test(){
//     var s = add()
//     // console.log(`Sum is: ${s}`)
//     console.log(`Sum = ${add()}`)
// }

// test()

//  Sum of 1 to 10

// function sum() {                          Sum is : 55
//     let sum = 0
//     for (let i = 1; i <= 10; i++) {
//         sum += i
//     }
//     return sum
// }

// function test() {
//     console.log(`Sum is : ${sum()}`)
// }

// test()

// find largets among a,b and c

// function max() {                   Max among 10,24,12 : 24
//     var a = 10
//     var b = 24
//     var c = 12
//     if (a >= b && a >= c) {
//         return a
//     } else if (b >= a && b >= c) {
//         return b
//     } else {
//         return c
//     }
// }

// function test(){
//     console.log(`Max among 10,24,12 : ${max()}`)
// }

// test()

// print factorial

// function fact() {                         Factorial of 5 is : 720
//     var f = 1
//     for (let i = 6; i >= 1; i--) {
//         f *= i
//     }
//     return f
// }

// function test() {
//     console.log(`Factorial of 5 is : ${fact()}`)
// }

// test()

// return voewl words in javascript

// function getVowels(str) {
//   if (!str || typeof str !== 'string') return [];
//   const vowels = 'aeiou';
//   return [...str.toLowerCase()].filter(ch => vowels.includes(ch));
// }

// // Examples
// console.log(getVowels('Hello World')); // ['e','o','o']
// console.log(getVowels('XYZ'));         // []

// reverse string

// function reverseString(str) {
//   return String(str).split('').reverse().join('');
// }

// // Examples
// console.log(reverseString('hello'));      // "olleh"
// console.log(reverseString('abc123'));     // "321cba"

// function without return value with parameter

// sum of two numbers

// function add(x, y) {                      Sum is : 30
//     var sum = x + y
//     console.log(`Sum is : ${sum}`)
// }

// function test() {
//     var a = 10
//     var b = 20
//     add(a, b)
// }

// test()

// prints name 5 time with for loop

// function name(n) {                                      Vishant1
//     for (let i = 1; i <= n; i++) {                      Vishant2
//         console.log(`Vishant${i}`)                      Vishant3
//     }                                                   Vishant4
// }                                                       Vishant5

// function test() {
//     var n = 5
//     name(n)
// }

// test()

// Print even between from 1 to 20

// function even(n) {                                             2 is even number
//     for (let i = 1; i <= n; i++) {                             4 is even number
//         if (i % 2 == 0) {                                      6 is even number
//             process.stdout.write(`${i} is even number\n`)      8 is even number
//         }                                                      10 is even number
//     }                                                          12 is even number
// }                                                              14 is even number
//                                                                16 is even number
// function test() {                                              18 is even number
//     var n = 20                                                 20 is even number
//     even(n)
// }

// test()

// Multiplication table of 5

// function mulTable(n) {                                         5*1 = 5
//     for (let i = 1; i <= 10; i++) {                            5*2 = 10
//         process.stdout.write(`${n}*${i} = ${n * i}\n`)         5*3 = 15
//     }                                                          5*4 = 20
// }                                                              5*5 = 25
//                                                                5*6 = 30
// function test() {                                              5*7 = 35
//     var number = 5                                             5*8 = 40
//     mulTable(number)                                           5*9 = 45
// }                                                              5*10 = 50

// test()

// sum between 1 to 10

// function sum(start, end) {                       Sum from 12 to 100 is: 4984
//     var Sum = 0
//     for (let i = start; i <= end; i++) {
//         Sum += i
//     }
//     console.log(`Sum from ${start} to ${end} is: ${Sum}`)
// }

// function test() {
//     var start = 12
//     var end = 100
//     sum(start, end)
// }

// test()

/**
 * function:
 * function is a building block on any program by which we can divide
 * our large program into small parts
 * or
 * function is group of statements
 * or function is a self contained statements block
 

Space Complexity:
1. Data Space          : memory required to store variables or constants
2. Instruction Space   : memory required to store program instructions
3. Environment Space   : memory required to store arguments and return values of functions


 * Advantages of using a function:
 * 1. function provide a feature of code reusability
 * 2. function decrease instruction space of a program
 * 3. function decrease data space of a program
 * 4. function increase code readability
 
 *  Note1: A function can't access variables defined in other function 
        directly to do we have use concept of arguments and return value
 *  Note2: A function can access variables defines in global scope
 
 * types of functions on basis of arguments and return value
 * 1. function without return value without parameter
 * 2. function with return value without parameter
 * 3. function without return value with parameter
 * 4. function with return value with parameter
  
  
 
 * Syntax:
        function functionName(parameter){
            ------
            ------
            number of Statements
            ------
            ------
            return value
        }
        functionName(arguments)
 */

// Sample function
// function test(){                                 In main global scope
//     console.log("In test function");             In test function
// }                                                In test function
// console.log("In main global scope");             In test function
// test();                                          Back to main global scope
// test();
// test();
// console.log("Back to main global scope");

// function call within function

// function fun1(){                                                      In main global function
//     console.log("In fun1 function");                                  In fun1 function
//     fun2();                                                           In fun2 function
//     console.log("Back to fun1 function");                             In fun3 function
// }                                                                     Back to fun2 function
// function fun2(){                                                      Back to fun1 function
//     console.log("In fun2 function");                                  Back to main global scope
//     fun3();
//     console.log("Back to fun2 function");
// }
// function fun3(){
//     console.log("In fun3 function");
// }
// console.log("In main global function");
// fun1()
// console.log("Back to main global scope");

// 1. function without return value without parameter

// function add(){             sum = 30
//     var a = 10;
//     var b = 20;
//     var sum = a+b;
//     console.log(`sum = ${sum}`);
// }
// function test(){
//     add()
// }
// test();

// 2. function with return value without parameter

// function add(){             sum = 30
//     var a = 10;
//     var b = 20;
//     var sum = a+b;
//     return sum;
// }
// function test(){
//     // var s = add();
//     // console.log(`sum = ${s}`);
//     console.log(`sum = ${add()}`);
// }
// test();

// 3. function without return value with parameter

// function add(x, y){         // Parameters or Formal Parameters
//     var sum = x + y;
//     console.log(`sum = ${sum}`);          sum = 30
// }
// function test(){
//     var a = 10;
//     var b = 20;
//     add(a,b);               // Arguments or Actual Parameters
// }

// test();

// 4. function with return value with parameter

// function add(x,y){          sum = 30
//     var sum = x + y;
//     return sum;
// }
// function test(){
//     var a = 10;
//     var b = 20;
//     var s = add(a, b);
//     console.log(`sum = ${s}`);
// }
// test();

// function sumDigit(num){
//     let sum = 0
//     while(num!= 0){
//         let r = num%10;
//         sum = sum + r;
//         num = parseInt(num/10);
//     }
//     return sum;
// }

// console.log(sumDigit(1234));           10
// console.log(sumDigit(2345));           14
// console.log(sumDigit(345667));         31

// function reverse(num){
//     let rev = 0;
//     while(num != 0){
//         let r = num % 10;
//         rev = rev *10 + r;
//         num = parseInt(num / 10);
//     }
//     return rev;
// }
// console.log(reverse(1234));        4321
// console.log(reverse(4567));        7654

// default parameters

// function test(a = 0, b = 0, c = 0) {
//   console.log(`a = ${a} b = ${b} and c = ${c}`);
// }
// test(10, 20, 30);    a = 10 b = 20 and c = 30
// test(10, 20);        a = 10 b = 20 and c = 0
// test(10);            a = 10 b = 0  and c = 0
// test();              a = 0  b = 0  and c = 0

// function returning an array

// function test(){
//     return [10, 20, 30, 40]
// }
// console.log(test());        (4) [10, 20, 30, 40]

// Regular function

// function test(){
//     console.log("In regular function test");            In regular function test
// }
// test();

// anonymous function

// var test = function(){
//     console.log("In anonymous function test");             In anonymous function test
// }
// test();

// var add = function(){              30
//     var a = 10;
//     var b = 20;
//     var sum = a + b;
//     return sum;
// }
// console.log(add());

// var add = function(x, y){          sum = 30
//     console.log(`sum = ${x + y}`);
// }
// add(10,20);

// Arrow function or Fat Arrow function

// var test = ()=> {                         In Fat Arrow function
//     console.log("In Fat Arrow function");
// }
// test();

// var add = (x, y)=> {               sum = 30
//     console.log(`sum = ${x + y}`);
// }
// add(10,20);

// var add = (x,y)=>x+y;              30
// console.log(add(10,20));

// Self Involked Functions or Immediately Functions Expression(IIFE)
// Regular Function

// (function test(){               In test function
//     console.log(`In test function`);
// })()

// console.log(`sum = ${(function add() {           sum = 30
//     var a = 10;
//     var b = 20;
//     return a+b;
// })()}`)

// (function add(x,y){         sum = 30
//     console.log(`sum = ${x+y}`);
// })(10,20);

// console.log(`sum = ${(function add(x, y){        sum = 30
//     return x+y
// })(10,20)}`)

// Anonymous Function

// (function(){             In test function
//     console.log(`In test function`);
// })()

// console.log(`sum = ${(function() {        sum = 30
//     var a = 10;
//     var b = 20;
//     return a+b;
// })()}`)

// (function(x,y){             sum = 30
//     console.log(`sum = ${x+y}`);
// })(10,20);

// console.log(`sum = ${(function(x, y){            sum = 30
//     return x+y
// })(10,20)}`)

// Fat Arrow Function

// (()=> console.log(`In test function`))();               In test function
//                                                         sum = 30
// console.log(`sum = ${(()=> {
//     var a = 10;
//     var b = 20;
//     return a+b;
// })()}`)

// console.log(`sum = ${((x, y)=>{           sum = 30
//     return x+y
// })(10,20)}`)

// Higher Order Functions and Callback Functions
// Higher Order Functions: A function is called higher order function if it takes another function as argument

// Callback Function : A function is called callback function if it is passes as an argument into a higher order function

// function test(callback){                                       In Higher Order Function test()
//     console.log("In Higher Order Function test()")             In Callback function sample
//     callback()                                                 In Callback function sample
//     callback()                                                 In Callback function sample
//     callback()                                                 In Callback function sample
//     callback()                                                 In Callback function sample
//     callback()                                                 Back to Higher Order function test()
//     console.log("Back to Higher Order function test()")
// }

// function sample(){
//     console.log("In Callback function sample");
// }

// test(sample);

// function calculateSumDigit(num1, num2, num3, fun) {
//   console.log(`Sum of Digits of ${num1} = ${fun(num1)}`);             Sum of Digits of 123 = 6
//   console.log(`Sum of Digits of ${num2} = ${fun(num2)}`);             Sum of Digits of 345 = 12
//   console.log(`Sum of Digits of ${num3} = ${fun(num3)}`);             Sum of Digits of 456 = 15
// }

// function calculate(num) {
//   let sum = 0;
//   while (num != 0) {
//     let r = num % 10;
//     sum = sum + r;
//     num = parseInt(num / 10)
//   }
//   return sum;
// }

// calculateSumDigit(123, 345, 456, calculate);

// storage class

/**
keyword       Type          Life              scope

var           function level till function       within function
let           block level    till block          within block
const         block level    till block          within block
 */

// function test(){                          In if block a = 10 b = 20 c = 30 and d = 40
//        if(true) {                         Outside if block a = 10 b = 20
//               a = 10                      In Main Scope a = 10
//               var b = 20                  In sample function a = 10
//               var c = 30
//               const d = 40
//               console.log(`In if block a = ${a} b = ${b} c = ${c} and d = ${d}`);
//        }
//        console.log(`Outside if block a = ${a} b = ${b}`)
// }
// test()
// console.log(`In Main Scope a = ${a}`);

// function sample(){
//        console.log(`In sample function a = ${a}`);
// }
// sample()

// Recursion: when function call itself

// function fun(){
//        console.log("In fun function");
//        fun()
//        console.log("Back to fun function");
// }

// console.log("In fun function");
// fun()
// console.log("Back to fun function");




// var i = 0;                                       In if block a = 10 b = 20 c = 30 and d = 40
// function fun() {                                 Outside if block a = 10 b = 20
//   i++;                                           In Main Scope a = 10
//   console.log("In fun function");                In sample function a = 10
//   if (i < 5) fun();
//   console.log("Back to fun function");
// }
// console.log("In main scope");
// fun();
// console.log("Back to main scope");
