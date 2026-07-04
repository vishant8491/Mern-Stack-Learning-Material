// if Statement


//true condition


// if(true){
//     console.log("Hello1");              Hello1
//     console.log("Hello2");              Hello2
//     console.log("Hello3");              Hello3
// }   
// console.log("Hello4");                  Hello4
// console.log("Hello5");                  Hello5



// false condition


// if(!true){
//     console.log("Hello1");
//     console.log("Hello2");
//     console.log("Hello3");
// }
// console.log("Hello4");                  Hello4
// console.log("Hello5");                  Hello5




// true condition


// if(true)
//     console.log("Hello1");                 Hello1
//     console.log("Hello2");                 Hello2



// if else condition



// Check Number is Positive , Negative, and Zero


// var num = Number(prompt("Enter the Number: "));             3 is positive
// if(num==0) console.log(`${num} is zero`);
//     else if(num>0) console.log(`${num} is positive`);
//     else console.log(`${num} is negative`);




// Check A Person is Eligible OR Not


// var age = Number(prompt("Enter the Age: "));                 23 is positive
// if(age>= 18) console.log(`You are eligible to vote`);
// else console.log(`You are not eligible to vote`);




// find Largest among three numbers


// var a = Number(prompt("Enter the First Number: "));       in 1,2,4     4 is the greatest
// var b = Number(prompt("Enter the Second Number: "));
// var c = Number(prompt("Enter the Third Number: "));
// if(a>=b && a>=c) console.log(`${a} is the greatest number`);
// else if(b>=a && b>=c) console.log(`${b} is greatest number`);
// else console.log(`${c} is the greatest`);





// Check Vowel or Consonant



// var ch = (prompt("Enter the Character: "));                 a is a Vowel Character
// if(ch=='a'||ch=='e'||ch=='i'||ch=='o'||ch=='u'||ch=='A'||ch=='E'||ch=='I'||ch=='O'||ch=='U') console.log(`${ch} is a Vowel Character`);
// else console.log(`${ch} is Consonant Character`);




// Grade based on marks



// var num = Number(prompt("Enter the number: "));                     Grade is F means Fails
// if(num>=90) console.log(`Grade is A`);
// else if(num>=80 && num<90) console.log(`Grade is B`);
// else if(num>=70 && num<80) console.log(`Grade is C`);
// else if(num>=60 && num<70) console.log(`Grade is D`);
// else if(num>=50 && num<60) console.log(`Grade is E`);
// else console.log(`Grade is F means Fails`);







// Nested if else condition



// Check num is positive, negative and zero



// var num = Number(prompt("Enter the Number: "));                 3 is odd
// if(num>0){
//     if(num%2==0){
//         console.log(`${num} is even`);
//     } else{
//         console.log(`${num} is odd`);
//     }
// } else if(num<0){
//     console.log(`number is negative`);
// } else {
//     console.log(`number is zero`)
// }




// Check grade of marks



// var num = Number(prompt("Enter the Marks: "));                  Grade B
// if(num>=90){
//     console.log(`Grade A`);
// } else if(num>=80 && num<90){
//     console.log(`Grade B`);
// } else if(num>=70 && num<80){
//     console.log(`Grade C`);
// } else if(num>=60 && num<70){
//     console.log(`Grade D`);
// } else if(num>=50 && num<60){
//     console.log(`Grade E`);
// } else {
//     console.log(`Grade F Means Fails`);
// }




// Check greatest in 3 number


// var a = Number(prompt("Enter the First Number: "));             in    1,2,4      4 is greatest
// var b = Number(prompt("Enter the Second Number: "));
// var c = Number(prompt("Enter the Third Number: "));
// if(a>=b && a>= c){
//     console.log(`${a} is greatest`);
// } else if(b>=a && b>= c){
//     console.log(`${b} is greatest`);
// } else {
//     console.log(`${c} is greatest`);
// }





// Check Year is leap year or not



// var num = Number(prompt("Enter the Year: "));                   2026 is not leap year
// if(num%100==0){
//     if(num%400==0){
//         document.writeln(`${num} is leap year`);
//     } else{
//         document.writeln(`${num} is not leap year`);
//     }
// } else if(num%4==0){
//     document.writeln(`${num} is leap year`);
// } else {
//     document.writeln(`${num} is not leap year`);
// }





// else if Practice Question




// Print Day By User Input



// var day = Number(prompt("Enter the Day: "));                Day is Wednesday
// if(day==1){
//     console.log("Day is Monday");
// } else if(day==2){
//     console.log("Day is Tuesday");
// } else if(day==3){
//     console.log("Day is Wednesday");
// } else if(day==4){
//     console.log("Day is Thursday");
// } else if(day==5){
//     console.log("Day is Friday");
// } else if(day==6){
//     console.log("Day is Saturday");
// } else {
//     console.log("Day is Sunday");
// }




// Print Month Name 




// var month = Number(prompt("Enter the Month: "));                in 3  March
// if(month==1){
//     console.log("January");
// } else if(month==2){
//     console.log("February");
// } else if(month==3){
//     console.log("March");
// }  else if(month==4){
//     console.log("April");
// }  else if(month==5){
//     console.log("May");
// }  else if(month==6){
//     console.log("June");
// }  else if(month==7){
//     console.log("July");
// }  else if(month==8){
//     console.log("August");
// }  else if(month==9){
//     console.log("September");
// }  else if(month==10){
//     console.log("October");
// }  else if(month==11){
//     console.log("November");
// }  else if(month==12){
//     console.log("December");
// } else {
//     console.log("Please Enter the Right Number");
// }





// Simple Calculator


// var a = Number(prompt("Enter the Fisrt Number: "));
// var b = Number(prompt("Enter the Second Number: "));
// var op = prompt("Enter the Operators: ");
// if(op === "+"){
//     console.log(`${a} + ${b} = ${a+b}`);
// } else if(op === "-"){
//     console.log(`${a} - ${b} = ${a-b}`);
// } else if(op === "*"){
//     console.log(`${a} * ${b} = ${a*b}`);
// } else if(op === "/"){
//     console.log(`${a} / ${b} = ${a/b}`);
// } else if(op === "%"){
//     console.log(`${a} % ${b} = ${a%b}`);
// } else if(op === "**"){
//     console.log(`${a} ** ${b} = ${a**b}`);
// } else {
//     console.log(`Give Right Operator`);
// }







// Switch Conditional




// Day Of Week



// var day = Number(prompt("Enter the Day: "));
// switch (day) {
//     case 1:
//         console.log("Day is Monday");
//         break;
//     case 2:
//         console.log("Day is Tuesday");
//         break;
//     case 3:
//         console.log("Day is Wednesday");
//         break;
//     case 4:
//         console.log("Day is Thursday");
//         break;
//     case 5:
//         console.log("Day is Friday");
//         break;
//     case 6:
//         console.log("Day is Saturday");
//         break;
//     case 7:
//         console.log("Day is Sunday");
//         break;
//     default:
//         console.log("Please Enter the Right Number");
// }   





// Grade Calculator




// var marks = Number(prompt("Enter the Marks 1 to 100: "));
// switch (true) {
//     case (marks >= 90 && marks <= 100):
//         console.log(`Marks is ${marks} and Grade is A`);
//         break;
//     case (marks >= 80 && marks < 90):
//         console.log(`Marks is ${marks} and Grade is B`);
//         break;
//     case (marks >= 70 && marks < 80):
//         console.log(`Marks is ${marks} and Grade is C`);
//         break;
//     case (marks >= 60 && marks < 70):
//         console.log(`Marks is ${marks} and Grade is D`);
//         break;
//     case (marks >= 50 && marks < 60):
//         console.log(`Marks is ${marks} and Grade is E`);
//         break;
//     case (marks < 50 && marks >= 0):
//         console.log(`Marks is ${marks} and Grade is F Means Fails`);
//         break;
//     default:
//         console.log("Enter the Number Between 1 to 100");
// }






// Vowel or Consonant



// let ch = prompt("Enter the Character: ");
// switch (ch) {
//     case 'a':
//     case 'e':
//     case 'i':
//     case 'o':
//     case 'u':
//     case 'A':
//     case 'E':
//     case 'I':
//     case 'O':
//     case 'U':
//         console.log(`${ch} is Vowel`);
//         break;
//     default:
//         console.log(`${ch} is Consonant`);
// }





// Calculator



// let a = Number(prompt("Enter the First Number: "));
// let b = Number(prompt("Enter the Second Number: "));
// let op = prompt("Enter the Operator(+,-,*,/,%,**): ");
// switch (a, b, op) {
//     case '+':
//         console.log(`${a}+${b} = ${a + b}`);
//         break;
//     case '-':
//         console.log(`${a}-${b} = ${a - b}`);
//         break;
//     case '*':
//         console.log(`${a}*${b} = ${a * b}`);
//         break;
//     case '/':
//         console.log(`${a}/${b} = ${a / b}`);
//         break;
//     case '%':
//         console.log(`${a}%${b} = ${a % b}`);
//         break;
//     case '**':
//         console.log(`${a}**${b} = ${a ** b}`);
//         break;
//     default:
//         console.log(`Enter the Right Operator`);
// }




// Traffic Light



// let lightColor = String(prompt("Enter the Color: "));
// switch (lightColor) {
//     case "Red":
//     case "red":
//         console.log("Stop");
//         break;
//     case "Yellow":
//     case "yellow":
//         console.log("Ready");
//         break;
//     case "Green":
//     case "green":
//         console.log("Go");
//         break;
//     default:
//         console.log("Enter the Right Traffic Color");
// }




// Print Day in Month



// let Days = String(prompt("Enter the Name Of Month: "));
// switch (Days) {
//     case "January":
//     case "january":
//         console.log("31 Days");
//         break;
//     case "February":
//     case "february":
//         console.log("28/29 Days");
//         break;
//     case "March":
//     case "march":
//         console.log("31 Days");
//         break;
//     case "April":
//     case "april":
//         console.log("31 Days");
//         break;
//     case "May":
//     case "may":
//         console.log("31 Days");
//         break;
//     case "June":
//     case "june":
//         console.log("30 Days");
//         break;
//     case "July":
//     case "july":
//         console.log("31 Days");
//         break;
//     case "August":
//     case "august":
//         console.log("31 Days");
//         break;
//     case "September":
//     case "september":
//         console.log("30 Days");
//         break;
//     case "October":
//     case "october":
//         console.log("31 Days");
//         break;
//     case "November":
//     case "november":
//         console.log("30 Days");
//         break;
//     case "December":
//     case "december":
//         console.log("31 Days");
//         break;
//     default:
//         console.log("Enter the Right Name Of Month")
// }



// let num = Number(prompt("Enter the Number: "));
// switch (true) {
//     case num % 2 == 0:
//         console.log(`${num} is even`);
//         break;
//     case num % 2 == 1:
//         console.log(`${num} is odd`);
//         break;
//     default:
//         console.log(`Enter the right number`);
// }






// for Loop 



// for (let i = 0; i <= 10; i++) {
//     console.log(`Hello world${i}`);
// }

// Hello world0
// Hello world1
// Hello world2
// Hello world3
// Hello world4
// Hello world5
// Hello world6
// Hello world7
// Hello world8
// Hello world9
// Hello world10



// for (let i = 0; i <= 10; i += 2) {
//     console.log(`Hello World${i}`);
// }

// Hello World0
// Hello World2
// Hello World4
// Hello World6
// Hello World8
// Hello World10


// for (let i = 10; i > 0; i--) {
//     console.log(`Hello World ${i}`);
// }

// hello World 10
// Hello World 9
// Hello World 8
// Hello World 7
// Hello World 6
// Hello World 5
// Hello World 4
// Hello World 3
// Hello World 2
// Hello World 1

// for (let i = 10; i > 0; i -= 2) {
//     console.log(`Hello World ${i}`);
// }

// Hello World 10
// Hello World 8
// Hello World 6
// Hello World 4
// Hello World 2


// for (let i = 10; i; i - 2) {
//     console.log(`Hello World ${i}`);
// }        Infinite loop




// for(let i = 10; i; i-3){
//     console.log(`Hello World ${i}`);
// }        Infinite loop




// for(let i = 1; i<=10; i=++i){
//     console.log(`Hello World ${i}`);
// }

// Hello World 1
// Hello World 2
// Hello World 3
// Hello World 4
// Hello World 5
// Hello World 6
// Hello World 7
// Hello World 8
// Hello World 9
// Hello World 10




// Print Sum of the num


// var start = Number(prompt("Enter the Range\n From: "));
// var end = Number(prompt("To: "));
// var sum = 0;
// for(let i = start; i<=end; i++){
//     sum+=i;
// }
// console.log(`Sum is From ${start} To ${end} is: ${sum}`);





// print even 1 to n



// var start = Number(prompt("Enter the Range\n From: "));
// var end = Number(prompt("To: "));
// for(let i = start; i<= end; i++){
//     if(i%2==0){
//         document.writeln(`${i}`);
//     }
// }




// print multiplication table



// var num = Number(prompt("Enter the num: "));
// for (let i = 1; i <= 10; i++) {
//     document.writeln(`${num}*${i} = ${num * i}`);
// }





// factorial of a number


// var num = Number(prompt("Enter the Num: "));
// var fact = 1;
// for (let i = num; i >= 1; i--) {
//     fact *= i;
// }
// document.writeln(`Factorial of ${num} is: ${fact}`);





// print sum of odd and even




// var start = Number(prompt("Enter the Range\n From: "));
// var end = Number(prompt("To: "));
// var oddSum = 0;
// var evenSum = 0;
// for (let i = start; i <= end; i++) {
//     if (i % 2 == 0) {
//         evenSum += i;
//     } else {
//         oddSum += i;
//     }
// }
// document.writeln(`Sum of Even Number From ${start} To ${end} is: ${evenSum}`);
// document.writeln(`Sum of Odd Number From ${start} To ${end} is: ${oddSum}`);






// Reverse a String


// var Str = String(prompt("Enter the String Name: "));
// var rev = "";
// for (let i = Str.length - 1; i >= 0; i--) {
//     rev += Str[i];
// }
// document.writeln(`Original String is : ${Str}`);
// document.writeln(`Reversed String is: ${rev}`);





// Reverse Digit



// var num = (prompt("Enter the Number: "));
// var rev ="";
// for(let i = num.length-1; i>=0; i--){
//     rev += num[i];
// }
// var reverse = parseInt(rev);
// document.writeln(`Reverse is: ${reverse}`);





// fibonacci series


// var a = 0;
// var b = 1;
// document.writeln(`${a} ${b}`);
// for(let i = 1; i<=10; i++){
//     sum = a+b;
//     document.writeln(`${sum}`);
//     a = b;
//     b = sum;
// }





// Armstrong Number



// var num = parseInt(prompt("Enter the Number: "));
// var temp = num;
// var digits = num.toString().length;
// var sum = 0;
// for (let i = num; i > 0; i = Math.floor(i / 10)) {
//     let digit = i % 10;
//     sum += Math.pow(digit, digits);
// }

// if (sum === temp) {
//     document.writeln(`${temp} is an Armstrong number`);
// } else {
//     document.writeln(`${temp} is NOT an Armstrong number`);
// }





// Palindrome Number



// var n = Number(prompt("Enter the Number: "));
// var rev = 0;
// var num = n;
// while (num != 0) {
//     let r = num % 10;
//     rev = rev * 10 + r;
//     num = parseInt(num / 10);
// }
// if (n == rev) {
//     document.writeln(`${n} is a palindrome number`);
// } else {
//     document.writeln(`${n} is not a palindrome number`);
// }





// Magical Number



// var n = Number(prompt("Enter the num: "));
// var sum = 0;
// var num = n;
// while (num != 0) {
//     let r = num % 10;
//     sum += r;
//     num = parseInt(num / 10);
// }
// num = sum;
// var rev = 0;
// while (num != 0) {
//     let r = num % 10;
//     rev = rev * 10 + r;
//     num = parseInt(num / 10);
// }
// if (num === sum * rev) {
//     document.writeln(`${n} is Magical Number`);
// } else {
//     document.writeln(`${n} is not Magical Number`);
// }






// do while loop



// var i = 0;
// do {
//     console.log(`Hello World${i}`);
//     i++;
// } while (i <= 10);




// do {
//     var a = Number(prompt("Enter the first number: "));
//     var b = Number(prompt("Enter the second number: "));
//     var ch = prompt("Enter press + for add\n press - for sub\n press * for multiplication\n press / for division\n press % for remainder\n press ** for power\n Enter your choice");
//     switch (ch) {
//         case "+":
//             alert(`${a}+${b}=${a + b}`);
//             break;
//         case "-":
//             alert(`${a}-${b}=${a - b}`);
//             break;
//         case "*":
//             alert(`${a}*${b}=${a * b}`);
//             break;
//         case "/":
//             alert(`${a}/${b}=${a / b}`);
//             break;
//         case "%":
//             alert(`${a}%${b}=${a % b}`);
//             break;
//         case "**":
//             alert(`${a}**${b}=${a ** b}`);
//             break;
//         default:
//             alert(`Invalid Choice`);
//     }
//     ch = prompt("press n for exit\n press any other key to continue: ");
// } while (ch !== 'n');





// wap to print all perfect number
// wap to print and count all palindrome number in a range
// wap to print and count all armstrong numbers
// wap to print all magical number(81, 1458, 1729)
// wap to count and print all prime numbers in a range



