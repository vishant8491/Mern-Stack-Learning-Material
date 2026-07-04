// Function based practice question



// Sum of even numbers and odd 1 to n

// function evenSum(n) {
//   var evensum = 0;
//   var oddsum = 0;
//   for (let i = 1; i <= n; i++) {
//     if (i % 2 == 0) {
//       evensum += i;
//     } else {
//       oddsum += i;
//     }
//   }
//   console.log(`Sum of even numbers: ${evensum}`);
//   console.log(`Sum of odd numbers: ${oddsum}`);
// }

// function test() {
//   var n = 50;
//   evenSum(n);
// }

// test();




// Reverse a number

// function reverse(i) {
//   var revnum = 0;
//   while (i != 0) {
//     var r = i % 10;
//     revnum = revnum * 10 + r;
//     i = parseInt(i / 10);
//   }
//   console.log(`Reverse is: ${revnum}`);
// }

// function test() {
//   var i = 1234;
//   reverse(i);
// }

// test();



// Armstrong Number

// function armStrong(num) {
//   var i = num;
//   var d = 0;
//   var armsum = 0;
//   var temp = num;

//   // count digits
//   while (temp != 0) {
//     d++;
//     temp = parseInt(temp / 10);
//   }

//   temp = num;

//   while (temp != 0) {
//     var r = temp % 10;
//     armsum += r ** d;
//     temp = parseInt(temp / 10);
//   }

//   if (num === armsum) {
//     console.log(`${num} is an Armstrong Number`);
//   } else {
//     console.log(`${num} is not an Armstrong Number`);
//   }
// }

// function test() {
//   var i = 153;
//   armStrong(i);
// }

// test();





// Factorial

// function fact(n){
//     var fac = 1;
//     for(let i = n; i>=1; i--){
//         fac *= i;
//     }
//     console.log(`factorial of ${n} is: ${fac} `)
// }

// function test(){
//     var n = 5;
//     fact(n);
// }

// test()




// Sum of Digits

// function sumofDigits(n) {
//   var i = n;
//   var sum = 0;
//   while (i != 0) {
//     var r = i % 10;
//     sum += r;
//     i = parseInt(i / 10);
//   }

//   console.log(`Sum of Digits: ${sum}`);
// }

// function test() {
//   var n = prompt("Enter the Number: ");
//   sumofDigits(n);
// }

// test();



// Magic Numbers

// function isMagic(n) {
//   var temp = n;
//   var sum = 0;
//   while (temp != 0) {
//     var r = temp % 10;
//     sum += r;
//     temp = parseInt(temp / 10);
//   }
//   var temp = n;

//   if (sum == 10) {
//     console.log(`${temp} is a magic number`);
//   } else {
//     console.log(`${temp} is not a magic number`);
//   }
// }

// function test() {
//   var n = prompt("Enter the number: ");
//   isMagic(n);
// }

// test();



// Magical Numbers

// function isMagical(n) {
//   if ((num = 0)) console.log(`0 is magical numbers`);
//   if ((num = 1)) console.log(`1 is magical numbers`);

//   var num = n;
//   var sum = 0;
//   while (num != 0) {
//     var r = num % 10;
//     sum += r;
//     num = parseInt(num / 10);
//   }

//   var num = n;
//   if (num == sum * sum) {
//     console.log(`${num} is a magical Number`);
//   } else {
//     console.log(`${num} is not a magical Number`);
//   }
// }

// function test() {
//   var n = prompt("Enter the Number: ");
//   isMagical(n);
// }

// test();



// Palindrome Number

// function isPalindrome(n) {
//   var num = n;
//   var rev = 0;
//   while (num != 0) {
//     var r = num % 10;
//     rev = rev * 10 + r;
//     num = parseInt(num / 10);
//   }
//   var temp = n;
//   if (temp == rev) {
//     console.log(`${temp} is a palindrome number`);
//   } else {
//     console.log(`${temp} is not a palindrome number`);
//   }
// }

// function test() {
//   var n = prompt("Enter the number: ");
//   isPalindrome(n);
// }

// test();




// Print Multiplication Table

// function mulTable(i) {
//   var num = i;
//   for (let i = 1; i <= 10; i++) {
//     console.log(`${num} * ${i} = ${num * i}`);
//   }
// }

// function test() {
//   var i = prompt("Enter the Number to print table: ");
//   mulTable(i);
// }

// test();




// Sum between 1 to n

// function sumofNum(start, end) {
//   let sum = 0;
//   for (let i = start; i <= end; i++) {
//     sum += i;
//   }
//   console.log(`Sum between ${start} to ${end} is: ${sum}`);
// }

// function test() {
//   var start = Number(prompt("Enter the Number\n Start with: "));
//   var end = Number(prompt("To: "));
//   sumofNum(start, end);
// }

// test();




// print even 1 to n

// function isEven(start, end) {
//   for (let i = start; i <= end; i++) {
//     if (i % 2 == 0) {
//       console.log(`${i} is Even`);
//     }
//   }
// }

// function test() {
//   var start = prompt("Enter the Number \n Start with: ");
//   var end = prompt("To: ");
//   isEven(start, end);
// }

// test();




// Area of circle

// function circle(r) {
//   var areaofCircle = 3.14 * r * r;
//   return areaofCircle;
// }

// function test() {
//   var r = Number(prompt("Enter the radius: "));
//   circle(r);
//   console.log(`Area Of Circle: ${circle(r)}`);
// }

// test();



// Area of Rectangle

// function Rectangle(l, b) {
//   var areaofRectangle = l * b;
//   return areaofRectangle;
// }

// function test() {
//   var l = Number(prompt("Enter the Length: "));
//   var b = Number(prompt("Enter the breadth: "));
//   Rectangle(l, b);
//   console.log(`Area of Rectangle: ${Rectangle(l, b)}`);
// }

// test();


// Area of Cuboid

// function Cuboid(l, b, h) {
//   var areaofCuboid = 2 * (l * b + b * h + h * l);
//   return areaofCuboid;
// }

// function test() {
//   var l = Number(prompt("Enter the Length: "));
//   var b = Number(prompt("Enter the breadth: "));
//   var h = Number(prompt("Enter the height: "));
//   Cuboid(l, b, h);
//   console.log(`Area of Cuboid: ${Cuboid(l, b, h)}`);
// }

// test();



// Right Angle Triangle

// function Triangle(base, height) {
//   var areaofRighttriangle = (base * height) / 2;
//   return areaofRighttriangle;
// }

// function test() {
//   var base = Number(prompt("Enter the base: "));
//   var height = Number(prompt("Enter the height: "));
//   Triangle(base, height);
//   console.log(`Area of Right Angle Triangle: ${Triangle(base, height)}`);
// }

// test();



// Area of Square

// function areaofSquare(side) {
//   var AreaOfSquare = side * side;
//   return AreaOfSquare;
// }

// function test() {
//   var side = Number(prompt("Enter the side: "));
//   areaofSquare(side);
//   console.log(`Area Of Square: ${areaofSquare(side)}`);
// }

// test();



// Swap two values

// function Swap(a, b) {
//   var temp = a;
//   a = b;
//   b = temp;
//   console.log(`value of a and b is: ${a} and ${b}`);
// }

// function test() {
//   var a = Number(prompt("Enter the value of a: "));
//   var b = Number(prompt("Enter the value of b: "));
//   Swap(a, b);
// }

// test();



//  Celsius to Forenheight

// function celsiustoForenheight(c) {
//   var CelsiustoFirenheight = (c * 9) / 5 + 32;
//   return CelsiustoFirenheight;
// }

// function test() {
//   var c = Number(prompt("Enter the Celsius: "));
//   celsiustoForenheight(c);
//   console.log(
//     `Celsius is ${c} after convert in Forenheight: ${celsiustoForenheight(c)}`
//   );
// }

// test();


// Forenheight to Celsius

// function forenheighttoCelsius(F) {
//   var forenheighttoCelsius = ((F - 32) * 5) / 9;
//   return forenheighttoCelsius;
// }

// function test() {
//   var F = Number(prompt("Enter the Number: "));
//   forenheighttoCelsius(F);
//   console.log(
//     `Forenheight is ${F} after convert in celsius: ${forenheighttoCelsius(F)}`
//   );
// }

// test();





