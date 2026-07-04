/**
Set:    collection of Unique Elements
        can't contain duplicate items
        set does not support indexing
 */



// how to make a set
// how to make a set using new Set()
// var a = [10, 20, 30, 40, 50, 60, 70, 80, 10, 20, 30, 90, 100];
// var b = new Set(a);
// console.log(a);         [10, 20, 30, 40, 50, 60, 70, 80, 10, 20, 30, 90, 100]
// console.log(b);         Set(10){10, 20, 30, 40, 50, …}


// add item to set
// add() used to add an item in set,do nothing if item already exist
// b.add(110);
// b.add(120);
// console.log(b);


// delete() used to delete any particular item from Set
// do nothing if delete is empty
// b.delete(50);    // Delete element 50
// b.delete(600);   // Do Nothing
// console.log(b);


// clear()  //remove all items from set
// b.clear();
// console.log(b);


// size:    return size of set
// console.log(b.size);


// has():   return true if item exist in set else return false
// console.log(b.has(40));
// console.log(b.has(150));



/*
    values:     return an iterator containing all items of set
    keys:       return an iterator containing all items of set
    entries:    return an iterator in pair if value, value
                containing all items of set
 */

// console.log(b.keys());
// console.log(b.values());
// console.log(b.entries());




// map: collection of item but in pair of key and value
//          keys must be unique but values may be duplicate
// if we use duplicate key in a map then only last key will used

// how we make map


// var emp = new Map([
//     ['id', 1001],                       0: {"id" => 1001}
//     ['name', "Vishant Pal"],            1: {"name" => "Vishant Pal"}
//     ['dsg',"Student"],                  2: {"dsg" => "Student"}
//     ['salary', 189000],                 3: {"salary" => 189000}
//     ['city', "Faridabad"],              4: {"city" => "Faridabad"}
//     ['state', "Haryana"]                5: {"state" => "Haryana"}
// ])
// console.log(emp);



// set() of map insert an item in map and if key already exist then
// set() update keys value

// emp.set("salary", 20000);
// emp.set("email", "vishantpal62@gmail.com");
// console.log(emp);


// delete() used to delete any particular key from Map do nothing in case of Empty

// emp.delete("email");      // Do Nothing Beacause email Doesn't Exist in Map
// emp.delete();            // Do Nothing Because key is missing
// emp.delete("dsg");
// console.log(emp)


// clear()  // used to delete all items from Map

// emp.clear();
// console.log(emp);


// a.size  //  return number of items of Map

// console.log(emp.size);


// has():   return true is map has an item else return false 


// console.log(emp.has());          // return undefined if no key is provided
// console.log(emp.get("email"));   // return undefined if wrong key is provide
// console.log(emp.get("name"));    // return value of particular key



/*
    values:     return an iterator containing all keys of map
    keys:       return an iterator containing all values of map
    entries:    return an iterator in pair if key,value
                containing all items of map
 */


// console.log(emp.keys());
// console.log(emp.values());
// console.log(emp.entries());