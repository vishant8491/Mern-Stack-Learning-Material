/*
objects -> store information in pair of keys and values
        -> keys must be unique
        -> values may be duplicate
        -> mutable data type
 */


// object literal


// var emp = {
//     id: 1001,                       id: 1001
//     name: "Vishant",                name: "Vishant"
//     dsg: "Trainer",                 dsg: "Trainer"
//     salary: 189000,                 salary: 189000
//     city: "Muzaffarnagar",          city: "Muzaffarnagar"
//     state: "Uttar Pradesh"          state: "Uttar Pradesh"
// };
// console.log(emp);



// Empty object literal


// var emp = {};
// emp.id = 1001,
// emp['name'] = "Vishant"
// emp["dsg"] = "Trainer"
// emp[`salary`] = 189000
// emp.city = "Muzaffarnagar"
// emp.state = "Uttar Pradesh"

// console.log(emp);



//new Object()

// var emp = new Object();
// emp.id = 1001,                   id: 1001      
// emp['name'] = "Vishant"          name: "Vishant"
// emp["dsg"] = "Trainer"           dsg: "Trainer"
// emp[`salary`] = 189000           salary: 189000
// emp.city = "Muzaffarnagar"       city: "Muzaffarnagar"
// emp.state = "Uttar Pradesh"      state: "Uttar Pradesh"

// console.log(emp);


// Accessing Object values with help of keys


var emp = {
    id: 1001,
    name: "Vishant",
    dsg: "Trainer",
    salary: 189000,
    city: "Muzaffarnagar",
    state: "Uttar Pradesh"
};
 
// console.log(emp.id);            1001
// console.log(emp['name']);       Vishant
// console.log(emp["dsg"]);        Trainer
// console.log(emp[`salary`]);     189000

// Accessing Object values through Loop

// for(let key in emp){
//     console.log(`${key} = ${emp[key]}`);
// };

// id = 1001
// name = Vishant
// dsg = Trainer
// salary = 189000
// city = Muzaffarnagar
// state = Uttar Pradesh

// adding an item to existing object


// emp.email = "vishantpal62@gmail.com"
// emp['phone'] = "8923577237"
// emp["subject"] = ["Mern Stack", "Mean Stack", "Python"]
// emp[`active`] = true
// console.log(emp)


// deleting object item


// delete emp.id
// delete emp['name']
// delete emp["dsg"]
// delete emp[`salary`]
// console.log(emp)

// Nesting of Objects


// var emp = {
//     id: 1001,
//     name: "Vishant Pal",
//     dsg: "Trainer",
//     salary: 189000,
//     address: {
//         addressLine1: {
//             houseNumber:"828",
//             streetNumber:"5"
//         },
//         addressLine2: {
//             houseNumber:"88",
//             streetNumber:"8"
//         },
//         addressLine3: {
//             houseNumber:"818",
//             streetNumber:"15"
//         },
//     }
// }

// console.log(emp);
// address: addressLine1: {houseNumber: '828', streetNumber: '5'}
// addressLine2: {houseNumber: '88', streetNumber: '8'}
// addressLine3: {houseNumber: '818', streetNumber: '15'}
// dsg: "Trainer"
// id: 1001
// name: "Vishant Pal"
// salary: 189000

// console.log(emp.address);
// console.log(emp.address.addressLine1);              {houseNumber: '828', streetNumber: '5'}
// console.log(emp.address.addressLine2.houseNumber);     88



// function in Objects


// var test = {
//     a: 10,
//     b: 20,
//     display1() {
//         console.log(`In regular function display1 a = ${test.a} and b = ${test.b}`);

//     },
//     display2() {
//         console.log(`In regular function display1 a = ${this.a} and b = ${this.b}`);
        
//     },
//     display3: function() {
//         console.log(`In anonymous function display1 a = ${test.a} and b = ${test.b}`);
        
//     },
//     display4: function() {
//         console.log(`In anonymous function display1 a = ${this.a} and b = ${this.b}`);
        
//     },
//     display5: ()=> {
//         console.log(`In fat arrow function display1 a = ${test.a} and b = ${test.b}`);
        
//     },
//     display6: ()=> {
//         console.log(`In fat arrow function display1 a = ${test.a} and b = ${test.b}`);
        
//     }
// }

// test.display1();            In regular function display1 a = 10 and b = 20
// test.display2();            In anonymous function display1 a = 10 and b = 20
// test.display3();            In anonymous function display1 a = 10 and b = 20
// test.display4();            In anonymous function display1 a = 10 and b = 20
// test.display5();            In fat arrow function display1 a = 10 and b = 20
// test.display6();            In fat arrow function display1 a = 10 and b = 20




// var emp = {
//     id: 1001,
//     name: "Vishant",
//     dsg:  "Trainer",
//     basicSalary: 129000,
//     city: "Muzaffarnagar",
//     state: "UP",
//     calculate(){
//         this.ta = this.basicSalary * 5 / 100;
//         this.da = this.basicSalary * 10 / 100;
//         this.hra = this.basicSalary * 13 / 100;
//         this.ma = this.basicSalary * 15 / 100;

//         this.gross = this.basicSalary + this.ta + this.da + this.hra + this.ma;
//         this.itax = this.gross * 10 / 100;
//         this.net = this.gross - this.itax;
//     },
//     display() {
//         console.log(`
//             Employee Id         :       ${this.id}              Employee Id         :       1001    
//             Name                :       ${this.name}            Name                :       Vishant
//             Designation         :       ${this.dsg}             Designation         :       Trainer
//             City                :       ${this.city}            City                :       Muzaffarnagar
//             State               :       ${this.state}           State               :       UP
//             Basic Salary        :       ${this.basicSalary}     Basic Salary        :       129000
//             Ta                  :       ${this.ta}              Ta                  :       6450
//             Da                  :       ${this.da}              Da                  :       12900
//             Hra                 :       ${this.hra}             Hra                 :       16770
//             Ma                  :       ${this.ma}              Ma                  :       19350
//             Gross Salary        :       ${this.gross}           Gross Salary        :       184470
//             Income Tax          :       ${this.itax}            Income Tax          :       18447
//             Net Salary          :       ${this.net}             Net Salary          :       166023
//             `)
//     }
// }

// emp.calculate();
// emp.display();


// In Object we can use either object name or this to access or define object properties


// Note:    Never use inside fat arrow method to represent current object because this represent global window object

// getter and setter:   getter and setter property are used to overcome function/method call overhead problem
// Function Call OverHead Problem:  when actual execution time of a function is less then func switching time of a function is less then unction
// get
// set



// var emp = {
//     id: 1001,
//     name: "Vishant",
//     dsg: "Student",
//     city: "MUzaffarnagar",
//     state: "Uttar Pradesh",
//     set setSalary(num) {
//         this.salary = num
//     },
//     get display() {
//         console.log(`
//             Employee Id         :       ${this.id}              Employee Id         :       1001
//             Name                :       ${this.name}            Name                :       Vishant
//             Designation         :       ${this.dsg}             Designation         :       Student
//             Salary              :       ${this.salary}          Salary              :       189000
//             City                :       ${this.city}            City                :       MUzaffarnagar
//             State               :       ${this.state}           State               :       Uttar Pradesh
//             `)
//     }
// }


// emp.salary = 189000
// emp.display


// object destructuring


// var emp = {
//     id: 1001,
//     name: "Vishant",
//     dsg: "Student",
//     salary: 189000,
//     city: "Muzaffarnagar",
//     state: "UP"
// }
// var {id, name, dsg, salary, city, state} = emp;
// console.log(`
//                 Employee Id         :       ${id}              Employee Id         :       1001
//                 Name                :       ${name}            Name                :       Vishant
//                 Designation         :       ${dsg}             Designation         :       Student
//                 Salary              :       ${salary}          Salary              :       189000
//                 City                :       ${city}            City                :       Muzaffarnagar
//                 State               :       ${state}           State               :       UP
// `);



// object constructor


// var Employee = function (id, name, dsg, salary, city, state) {
//     this.id = id                                                id: 1001
//     this.name = name                                            name: "vishant"
//     this.dsg = dsg                                              dsg: "Student"
//     this.salary = salary                                        salary: 189000
//     this.city = city                                            city: "Muzaffarnagar"
//     this.state = state                                          state: "UP"
// }

// var emp1 = new Employee(1001, "vishant", "Student", 189000, "Muzaffarnagar", "UP");
// var emp2 = new Employee(1002, "Vansh", "Student", 189500, "Muzaffarnagar", "UP");
// var emp3 = new Employee(1003, "Vivek", "Student", 159000, "Muzaffarnagar", "UP");
// console.log(emp1);
// console.log(emp2);
// console.log(emp3);


/**
// object prototype:    Every object in javascript has a built-in property , which is called its prototype.
The prototype is itself an object, so the prototype will have its own prototype, making what's called a sharable
with other other objects, so basically prototype elements are common to objects.
*/

// var Employee = function (id, name, dsg, salary, city, state) {
//     this.id = id
//     this.name = name
//     this.dsg = dsg
//     this.salary = salary
//     this.city = city
//     this.state = state
// }
// Employee.prototype.cmp = "Ducat"
// Employee.prototype.display = function(){
//         console.log(`
//                         Employee Id     :       ${this.id}                          Employee Id     :       1001
//                         Name            :       ${this.name}                        Name            :       vishant
//                         Designation     :       ${this.dsg}                         Designation     :       Student
//                         Salary          :       ${this.city}                        Salary          :       Muzaffarnagar
//                         City            :       ${this.city}                        City            :       Muzaffarnagar
//                         Company         :       ${this.cmp}                         Company         :       Ducat 
//             `)  
// }
// var emp1 = new Employee(1001, "vishant", "Student", 189000, "Muzaffarnagar", "UP");
// var emp2 = new Employee(1002, "Vansh", "Student", 189500, "Muzaffarnagar", "UP");
// var emp3 = new Employee(1003, "Vivek", "Student", 159000, "Muzaffarnagar", "UP");
// emp1.display()
// emp2.display()
// emp3.display()



// Object Built-in Methods

// 1. Object.keys() :      return an array containing  all keys of object
// 2. Object.values()   :   return an array containing all values of object
// 3. Object.entries()  :   return an array containing key value of object elements


// var emp = {
//     id: 1001,
//     name: 'Vishant',
//     dsg: "Student",
//     salary: 189000,
//     city: "Muzaffarnagar",
//     state: "UP"
// }
// console.log(Object.keys(emp));
// console.log(Object.values(emp));
// console.log(Object.entries(emp));

// 0: (2) ['id', 1001]
// 1: (2) ['name', 'Vishant']
// 2: (2) ['dsg', 'Student']
// 3: (2) ['salary', 189000]
// 4: (2) ['city', 'Muzaffarnagar']
// 5: (2) ['state', 'UP']


// 4. Object.assign()  :    used to copy an object elements into other

// var obj1 = {
//     a:10,
//     b:20,
//     c:30,
//     d:40
// }
// var obj2 = {}
// Object.assign(obj2,obj1);
// console.log(obj1);              {a: 10, b: 20, c: 30, d: 40}
// console.log(obj2);              {a: 10, b: 20, c: 30, d: 40}


// 5. Object.create()  :    used to create a new object, it make already exist object as prototype on newly created object

// var obj1 = {
//     a: 10,
//     b: 20,
//     c: 30,
//     d: 40
// }
// var obj2 = Object.create(obj1);
// console.log(obj2);                                  {}
// console.log(obj2.a, obj2.b, obj2.c, obj2.d);        10 20 30 40


// 6. Object.isFrozen  :    check whether an object is freeze or not
// 7. Object.freeze    :    freezes an Object, prevent properties to be add, delete or update


// var emp = {
//     id: 1001,
//     name: "Vishant",
//     dsg: "Student",
//     salary: 189000,
//     city: 'Muzaffarnagar',
//     state: 'UP'
// }
// Object.freeze(emp);
// console.log(Object.isFrozen(emp));          true
// delete emp.salary;
// emp.email = "vishantpal62@gmail.com";
// emp.city = "Noida";
// emp.name = "Vansh";
// console.log(emp);



// 8. Object.isSealed()  :    check whether an object is sealed or not
// 9. Object.seal()  :      seal an Object, prevent properties to be added or deleted but updation can possible


// var emp = {
//     id: 1001,
//     name: "Vishant",
//     age: 22
// };
// Object.seal(emp);
// console.log(Object.isSealed(emp));      true
// emp.id = 1002;
// console.log(emp);                       {id: 1002, name: 'Vishant', age: 22}



// 10. Object.getOwnPropertyDescription(object,property)  :    return description of particular property


// var emp = {
//     id: 1001,
//     name: "Vishant",
//     dsg: "Student",
//     salary: 189000,
//     city: 'Muzaffarnagar',
//     state: 'UP'
// }
// console.log(Object.getOwnPropertyDescriptor(emp,"id"));
// console.log(Object.getOwnPropertyDescriptor(emp,"name"));
// console.log(Object.getOwnPropertyDescriptor(emp,"email"));
// Output : {
//   value: 'Vishant',
//   writable: true,
//   enumerable: true,
//   configurable: true
// }




// 11. Object.setPrototypeOf(object)  : used to set Prototype of any object


// var obj1 = {
//     a: 10,
//     b: 20,
//     c: 30,
//     d: 40
// }
// var obj2 = {
//     e: 50,
//     f: 60
// }
// Object.setPrototypeOf(obj2,obj1);       State   :    Uttar Pradesh


// 12. Object.getPrototypeOf(object)  :     used to get Prototype of any object

// console.log(obj2);                              {e: 50, f: 60}
// console.log(Object.getPrototypeOf(obj2));       State   :   Uttar Pradesh  



// 13. Object.is()  :   compare object elements


// var emp = {
//     id: 1001,
//     name: "Vishant",
//     dsg: "Student",
//     salary: 189000,
//     city: "Muzaffarnagar"
// }
// console.log(Object.is(emp.id, 1001));           true
// console.log(Object.is(emp.id, '1001'));         false
// console.log(Object.is(emp.name, 'Vishant'));    true
// console.log(Object.is(emp.salary, 90000));      false


// 14. Object.defineProperty(object,property,description)  :    used to set Property with details


// Object.defineProperty(emp,'email',{
//     value: "vishantpal62@gmail.com",
//     writable:true,
//     enumerable:true,
//     configurable:false
// })
// encodeURIComponent.email = "test"
// console.log(emp)
// var {email} = emp
// console.log(email);     vishantpal62@gmail.com
// delete emp.email
// console.log(emp);



// 15. Object.defineProperties(object,{property1: description1, property2: description2})  :    used to set Properties with details


// Object.defineProperties(emp, {
//     email:  {
//         value: "vishantpal62@gmail.com",
//         writable: true,
//         enumerable: true,
//         configurable: false
//     },
//     phone:  {
//         value: "8923577237",
//         enumerable: true,
//         configurable: false
//     }
// })
// emp.email = "test"
// console.log(emp)


// city: "Muzaffarnagar"
// dsg: "Trainer"
// email: "test"
// id: 1001
// name: "Vishant"
// phone: "8923577237"
// salary: 189000
// state: "Uttar Pradesh"


