/**
    String: collection of Characters or Sequence of Characters or
            array of Characters
            eg. name, email,password etc

            immutable data type i.e we can update a string
            index start with 0
        eg. 'vishu' "Hello World" `
                                    Ducat
                                    Education
                                    Noida
                                `
 */

// String Constant


// var a = 'Hello World';              
// var b = "Hello World";             
// var c = `
//         Ducat                       
//         Education
//         Noida
//         `;
// console.log(a, typeof a);       Hello World string
// console.log(b, typeof b);       Hello World string
// console.log(c, typeof c);       Ducat Education Noida string


// String using Loops


// String Using For loop

// var a = "Ducat Education Noida";
// for(let i = 0; i<a.length; i++){
//     console.log(a[i]);
// }


// String Using while loop

// var a = "Ducat Education Noida";
// let i = 0;
// while(i<a.length){
//     console.log(a[i]);
//     i++;
// }


// String Using do while loop


// var a = "Ducat Education Noida";
// let i = 0;
// do{
//     console.log(a[i]);
//     i++;
// }
// while(i<a.length);



// String Using For in loop

// var a = "Ducat Education Noida";
// for(let i in a){
//     console.log(a[i]);
// }


// String Using For of loop

// var a = "Ducat Education Noida";
// for(let i of a){
//     console.log(i);
// }


// string methods

// charAt() returns character at any specific index

// var a = "Ducat Education Noida";
// console.log(a.charAt(2));           c


// charCodeAt():    returns Unicode of first character of String if no argument(index) is provided, else it return unicode of particular index value

// var a = "Ducat Education Noida";
// console.log(a.charCodeAt());        68

// console.log(a.charCodeAt());        68

// var a = "Ducat Education Noida";
// for(let i in a){
//     console.log(`${a[i]} = ${a.charCodeAt(i)}`);
// }

// D = 68
// u = 117
// c = 99
// a = 97
// t = 116
//   = 32
// E = 69
// d = 100
// u = 117
// c = 99
// a = 97
// t = 116
// i = 105
// o = 111
// n = 110
//   = 32
// N = 78
// o = 111
// i = 105
// d = 100
// a = 97

/**

A=65    a=97    0=48
B=66    b=98    1=49
-
Z=90    z=122   9=57
 */



/**
indexOf()       :   return first index of any substring in string
                    and return -1 if item not found in string
lastIndexOf()   :   return last index of any substring in string
                    and return -1 if item not found in string
search()        :   return first index of any substring in string
                    and return -1 if item not found in string
includes()      :   check whether a substring is exist in string or not
                    it return true or false
 */



// var a = "javascript is a scripting language and used to in web application development";
// console.log(a);                             javascript is a scripting language and used to in web application development
// console.log(a.indexOf("script"));           4
// console.log(a.lastIndexOf("script"));       16
// console.log(a.search("script"));            4
// console.log(a.includes("script"));          true


// console.log(a.indexOf("php"));              -1
// console.log(a.lastIndexOf("php"));          -1
// console.log(a.search("php"));               -1
// console.log(a.includes("php"));             false



// Copy a string into another

// var a = "javascript";
// var b = a;
// console.log(`Original String is "${a}"`);           "javascript"
// console.log(`Copied String is "${b}"`);             "javascript"



// concat():    concat one or more string in a string

// var a = "Ducat";
// var b = "Education";
// var c = "Noida";
// var d = a+b+c;
// var e = a.concat(b,c);
// console.log(d);         DucatEducationNoida
// console.log(e);         DucatEducationNoida



/*
startWith() :   check whether a string start with specific
                sub string or not
endsWith()  :   check whether a string end with specific sub
                string or not
 */


// var a = prompt("Enter the String : ");
// if(a.startsWith("www."))
//     document.writeln(`${a} is Domain Name`);
// else if (a.endsWith("@gmail.com"))
//     document.writeln(`"${a}" is Gmail Address`)
// else
//     document.writeln(`"${a}" is a Normal Message`)      "vishu" is a Normal Message




// toUpperCase()
// toLocaleUpperCase()
// toLowerCase()
// toLocaleLowerCase()


// var a = "Javascript";
// console.log(a);                             Javascript
// console.log(a.toUpperCase());               JAVASCRIPT  
// console.log(a.toLocaleUpperCase());         JAVASCRIPT
// console.log(a.toLowerCase());               javascript
// console.log(a.toLocaleLowerCase());         javascript



/**
substr():       return a string from pos to number of characters
substring():    return a substring from pos to pos characters
slice():        return a piece like 1 to 5
 */


// var a = "javascript is a popular language";
// console.log(a);
// console.log(a.substr(5,15));         // return 15 character from 5th index
// console.log(a.substring(5,15));      // return all character from 5th to 14th index
// console.log(a.slice(5,15));          // return all character from 5th to 14th index
// console.log(a.slice(15));            // return all character from 15th index
// console.log(a.slice(-15));           // return last 15 character




/**
repeat():       create number of copies of a string
replace():      replace a substring with another substring, but only one time
replaceAll():   replace a substring with another substring, every time
 */


// var a = "javascript is a very popular language in the world";
// console.log(a);
// console.log(a.repeat(50));
// console.log(a.replace(" ","/"));
// console.log(a.replaceAll(" ","/"));



// split()

// var a = "javascript is a very popular language in the world";
// console.log(a);
// console.log(a.split());
// console.log(a.split(""));
// console.log(a.split(" "));

// ['javascript is a very popular language in the world']
// (50) ['j', 'a', 'v', 'a', 's', 'c', 'r', 'i', 'p', 't', ' ', 'i', 's', ' ', 'a', ' ', 'v', 'e', 'r', 'y', ' ', 'p', 'o', 'p', 'u', 'l', 'a', 'r', ' ',
//      'l', 'a', 'n', 'g', 'u', 'a', 'g', 'e', ' ', 'i', 'n', ' ', 't', 'h', 'e', ' ', 'w', 'o', 'r', 'l', 'd']
// (9) ['javascript', 'is', 'a', 'very', 'popular', 'language', 'in', 'the', 'world']


// console.log(a);                                     javascript is a very popular language in the world
// console.log(a.split("").reverse().join(""));        dlrow eht ni egaugnal ralupop yrev a si tpircsavaj
// console.log(a.split(" ").reverse().join(" "));      world the in language popular very a is javascript





/**
trim():         remove all leading white space characters from string from both side
trimStart():    remove all leading white space characters from string from left side
trimEnd():      remove all leading white space characters from string from right side
 */



// var a = "       Ducat Education Noida   ";
// console.log(a.length);              31
// console.log(a.trim().length);       21
// console.log(a.trimStart().length);  24
// console.log(a.trimEnd().length);    28



/**
localeCompare():    compare two strings
                        return 0 if both string are same
                        return 1 if first string comes last in
                        alphabetical order
                        return -1 if first string comes first in 
                        alphabetical order
 */


// var a = "Vishant";
// var b = "Vishu";
// console.log(a.localeCompare(a));        0
// console.log(b.localeCompare(a));        -1
// console.log(a.localeCompare(b));        -1





