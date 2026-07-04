/**
    Array:
        -> collection of hetrogenious items arrangement in contiguos order
        -> can contain duplicate items
        -> can contain different type value
        -> mutable data type i.e it support updation i.e insertion,deletion etc


    Note: Array index always starts with Zero
    syntax:
    var arrayObject=[item1,item2,item3,....,itemN]
 */



// 1st type to create an array using array literal style

// var a = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];      10 20 30 
// console.log(a[0]);
// console.log(a[1]);
// console.log(a[2]);


// 2nd type to create an array using empty array


// var a = [];    (10)[10,20,30,40,50,60,70,80,90,100]         
// a[0] = 10;
// a[1] = 20;
// a[2] = 30;
// a.push(40);
// a.push(50);
// a.push(60, 70, 80, 90, 100);
// console.log(a); 



// 3rd type: Array Constructor

// var a = Array(10, 20, 30, 40, 50, 60, 70, 80, 90, 100);     (10)[10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
// console.log(a);


// 4th type: Empty Array Constructor


// var a = Array();
// a[0] = 10;
// a[1] = 20;
// a[2] = 30;
// a.push(40);
// a.push(50);
// a.push(60, 70, 80, 90, 100);
// console.log(a);         (10)[10, 20, 30, 40, 50, 60, 70, 80, 90, 100]




// var a = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];


// accessing array elements using normal for loop


// for(let i = 0; i<a.length; i++){
//     console.log(a[i]);      10 20 30 40 50 60 70 80 90 100
// }


// accessing array elements using while for loop


// let i = 0;
// while(i<a.length){
//     console.log(a[i]);      10 20 30 40 50 60 70 80 90 100
//     i++;
// }


// accessing array elements using do while loop


// let i = 0;
// do{
//     console.log(a[i]);          10 20 30 40 50 60 70 80 90 100
//     i++;
// }while(i<a.length);


// accessing array elements using for for loop


// for(let i in a){        
//     console.log(a[i]);      10 20 30 40 50 60 70 80 90 100
// }


// accessing array elements using  for each loop


// for(let i in a){
//     console.log(i);     0 1 2 3 4 5 6 7 8 9
// }





/**
to String convert an array into string and use, as separator
join() convert an array into string and you can specify
        seperator by default join function use, as seperator
*/

// var a = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
// console.log(a);                     [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
// console.log(a.toString());          10,20,30,40,50,60,70,80,90,100
// console.log(a.join());              10,20,30,40,50,60,70,80,90,100
// console.log(a.join(" "));           10 20 30 40 50 60 70 80 90 100
// console.log(a.join("|"));           10|20|30|40|50|60|70|80|90|100
// console.log(a.join(":"));           10:20:30:40:50:60:70:80:90:100
// console.log(a.join("/"));           10/20/30/40/50/60/70/80/90/100



/**
array: push() pop() shift() unshift() splice() delete
push():     insert one or more then one element in last of an array
            and return updated length of array
pop():      delete an element from last of an array and return deleted
            array element
unshift():  insert one or more then one element in starting of the array
            of an array and return updated length of array
shift():    delete an element from first position of an array and return deleted 
            array element
splice():   used to insert or delete elements from any 
            specific position of array and return array of deleted elements
            syntax:
            array.splice(pos,numberof ItemToDelete,...itemstoInsert)
delete:     it delete an item from array and leave empty space
 */



// var a = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
// console.log(a);

// console.log(`updated length of Array Insertion of 110 = ${a.push(110)}`);
// console.log(a);
// console.log(`updated length of Array Insertion of 120 = ${a.push(120)}`);
// console.log(a);
// console.log(`updated length of Array Insertion of 130,140,150 = ${a.push(130, 140, 150)}`);
// console.log(a);

// console.log(`updated length of Array Insertion of 5 = ${a.unshift(5)}`);
// console.log(a);
// console.log(`updated length of Array Insertion of 4 = ${a.unshift(4)}`);
// console.log(a);
// console.log(`updated length of Array Insertion of 1,2,3 = ${a.unshift(1,2,3)}`);
// console.log(a);

// [10, 20, 30, 40, 50, 60, 70, 80, 90, 100]
// updated length of Array Insertion of 110 = 11
// [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110]
// updated length of Array Insertion of 120 = 12
// [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120]
// updated length of Array Insertion of 130,140,150 = 15
// [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150]
// updated length of Array Insertion of 5 = 16
// [5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150]
// updated length of Array Insertion of 4 = 17
// [4, 5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150]
// updated length of Array Insertion of 1,2,3 = 20
// [1, 2, 3, 4, 5, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150]


// console.log(`Deleted Array = ${a.pop()}`);           Deleted Array = 100
// console.log(`Deleted Array = ${a.pop()}`);           Deleted Array = 90
// console.log(`Deleted Array = ${a.pop()}`);           Deleted Array = 80
// console.log(`Deleted Array = ${a.shift()}`);         Deleted Array = 10
// console.log(`Deleted Array = ${a.shift()}`);         Deleted Array = 20
// console.log(`Deleted Array = ${a.shift()}`);         Deleted Array = 30
// console.log(a);                                      (4)[40, 50, 60, 70]



// console.log(`Deleted Array Elements = ${a.splice(5,5)}`);       Deleted Array Elements = 60,70,80,90,100
// console.log(a);                                                 [10, 20, 30, 40, 50]

// console.log(`Deleted Array Elements = ${a.splice(5,0,400,500,600,700,800)}`);
// console.log(a);                 (15)[10, 20, 30, 40, 50, 400, 500, 600, 700, 800, 60, 70, 80, 90, 100]

// delete a[3];
// delete a[7];
// console.log(a);




// slice():  Returns a copy of a section of an array. For both start and end, a negative index

// var a = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110, 120, 130, 140, 150, 
// 160, 170, 180, 190, 200, 210, 220, 230, 240, 250];
// console.log(a);
// console.log(a.slice(5,15));     // return values from 5th to 14th indexed value
// console.log(a.slice(15));       // return all values from 15th index
// console.log(a.slice(-15));      // return last 15 values


// concat():    Combines two or more arrays. This method returns a new array without modify any existing arrays.



// var a = [1, 2, 3, 4, 5];
// var b = [10, 20, 30, 40, 50];
// var c = [100, 110, 120, 130, 140];
// var d = ["Nitin", "Jitender", "Satender", "Vicky"];
// var e = [true, false, false, false, true];
// var f = a.concat(b, c, d, e);
// console.log(f);

// [1, 2, 3, 4, 5, 10, 20, 30, 40, 50, 100, 110, 120, 130, 140, 'Nitin', 'Jitender', 'Satender', 'Vicky', true, false, false, false, true]



// entries():   generate an iterator which contains key(index) and value of items
// accessing array elements using entries()


// var a = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
// for(let item of a.entries()){
//     console.log(item);
// }

// [0, 10]
// [1, 20]
// [2, 30]
// [3, 40]
// [4, 50]
// [5, 60]
// [6, 70]
// [7, 80]
// [8, 90]
// [9, 100]



// includes():  return true if array contains an item else return false

// var a = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
// console.log(a.includes(50));            true
// console.log(a.includes(500));           false


// indexOf():   return lowest index of item from array and return -1 if item not found in 
// lastIndexOf():   return last index of item from array and return -1 if item not found in


// var a = [10, 20, 30, 40, 50, 60, 40,  70, 80, 90, 100];
// console.log(a.indexOf(40));             3    
// console.log(a.lastIndexOf(40));         6 



// reverse(): Reverse the array 


// var a = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
// console.log(a);
// a.reverse();
// console.log(a);         [100, 90, 80, 70, 60, 50, 40, 30, 20, 10]



// toReverse(): Returns a copy of an array with its elements reversed.


// var a = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
// var b = a.toReversed();
// console.log(a);
// console.log(b);          [100, 90, 80, 70, 60, 50, 40, 30, 20, 10]




// find():  return the first item from array which pass a test, otherwise return undefined
// findLast():  return the last item from array which pass a test, otherwise return undefined
// findIndex(): return the first index of item from array which pass a test, else return -1
// findLastIndex(): return the last index of item from array which pass a test, else return -1
// map():   return an array of containing result for all elements of array
// filter():    return an array of containing result for all elements of array

// var a = [11, 23, 4, 2, 4, 15, 5, 4, 3, 2, 4, 34, 34, 34, 23, 45, 54, 56, 7, 66, 54, 65];
// function check(item){
//     return item % 5 == 0
// }

// function check(item){
//     let flag = false;
//     for(let i = 2; i<= item ** 0.5; i++){
//         if(item % i == 0){
//             flag = true;
//             break;
//         }
//     }
//     return flag == false && item >= 2 ? true : false;
// }
// console.log(a.find(check));                 11
// console.log(a.findIndex(check));            0
// console.log(a.findLast(check));             7
// console.log(a.findLastIndex(check));        18
// console.log(a.map(check));
// console.log(a.filter(check));               [11, 23, 2, 5, 3, 2, 23, 7]






// forEach:     callback function for Each Element, doesn't return anything

// var a = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
// var sum = 0;
// a.forEach(x => sum = sum + x)
// console.log(sum);               550


// reduce:  Calls the specified callback function for all the elements in array.The
// The return value of the callback function is the accumulated result, and is provided as an argument in the next call to the callback function.

// var a = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
// console.log(a.reduce((prev, current)=> prev + current));        550


// Sort()


// var a = [32, 2, 43, 32, 343, 4, 56, 76, 879, 856, 46, 7843, 56, 543, 4];
// a.sort((x,y)=> x-y);        // In Ascending Order
// a.sort((x,y)=> y-x);        // In Descending Order
// console.log(a);



// Array Destructuring i.e unpacking array elements into variables



// var emp = [1001, "Vishant Pal", "Trainer", 189000, "Muzaffarnagar", "UP"];
// console.log(`
//     Employee Id     : ${emp[0]}             Employee Id     : 1001
//     Name            : ${emp[1]}             Name            : Vishant Pal
//     Designation     : ${emp[2]}             Designation     : Trainer
//     Salary          : ${emp[3]}             Salary          : 189000
//     City            : ${emp[4]}             City            : Muzaffarnagar
//     State           : ${emp[5]}             State           : UP
// `);

// var [id, name, dsg, salary, city, state] = emp;
// console.log(`
//     Employee Id     : ${id}
//     Name            : ${name}
//     Designation     : ${dsg}
//     Salary          : ${salary}
//     City            : ${city}
//     State           : ${state}
// `);