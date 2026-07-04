/**
 *  oops:
 *  -> designed by Bjarne Stroustroup(C++ Founder)
 *  ->object oreinted programming Structure
    oops is a computer science term which defines a well
    structured series or steps to construct a computer
    application which composed of multiple objects,
    each object can handle data, get and transfer
    message to each other, since objects are not
    dependent on each other oops is seen as being
    more flexible then procedural approach

    or

    OOPS is a programming concept which helps us to achieve 
    following approaches from programming

    OOPS Approaches:
    1. Abstraction  :   Data Hiding
    2. Encapsulation:   Binding data and function in a single unit
    3. Polymorphism :   Many forms of Single Entity
    4. Inheritence  :   Code Reusability

    class:  class is a technique by which we can define a new
            data type as we required

            class is a blue print of objects

            class is a collection of properties and behaviours
            where properties means variables of different-defferent 
            data types and behaviours means various function/method

            class is a logical entity only, that means class doesn't
            have physical existence in memory, until its instance
            is created, and name of instance is called object

            we can define n objects of a class, each object having same properties
            and behaviours but their value may be different
        syntax:
        class ClassName{
            constructor(){
                ---
            }
            method1(){
                ---
            }
            method2(){
                ---
            }
            --
        }
 */
     



// class without constructor

// class Test {
//     Show(){
//         console.log("In show() of Test Class");
//     }
//     display() {
//         console.log("In display() of Test Class");
//     }
// }
// var obj1 = new Test();
// var obj2 = new Test();

// obj1.Show()     In show() of Test Class
// obj2.Show()     In show() of Test Class

// obj1.display()      In display() of Test Class
// obj2.display()      In display() of Test Class



// class Add {
//     setData(a, b){
//         this.a = a
//         this.b = b
//         this.sum = this.a + this.b
//     }
//     display() {
//         console.log(`${this.a} + ${this.b} = ${this.sum}`)
//     }
// }

// var obj1 = new Add()
// var obj2 = new Add()
// var obj3 = new Add()

// obj1.setData(10,20);
// obj2.setData(100, 200);

// obj1.display()      10 + 20 = 30
// obj2.display()      100 + 200 = 300
// obj3.display()      undefined + undefined = undefined



// class Employee {
//     setData(id, name, dsg, basicSalary, city, state) {
//         this.id = id
//         this.name = name
//         this.dsg = dsg
//         this.basicSalary = basicSalary
//         this.city = city
//         this.state = state
//     }
//     calculate() {
//         if (this.basicSalary < 50000){
//             this.ta = this.basicSalary * 5 / 100
//             this.da = this.basicSalary * 9 / 100
//             this.hra = this.basicSalary * 12 / 100
//             this.ma = this.basicSalary * 15 / 100
//         } else {
//             this.ta = this.basicSalary * 8 / 100
//             this.da = this.basicSalary * 12 / 100
//             this.hra = this.basicSalary * 15 / 100
//             this.ma = this.basicSalary * 20 / 100
//         }
//         this.gross = this.basicSalary + this.ta + this.da + this.hra + this.ma
//         if (this.gross <100000) {
//             this.itax = 0
//         } else {
//             this.itax = this.gross * 10 / 100
//         }
//         this.net = this.gross - this.itax
//     }

//     display() {
//         console.log(`
//             Employee Id         :   ${this.id}
//             Name                :   ${this.name}
//             Designation         :   ${this.dsg}
//             City                :   ${this.city}
//             State               :   ${this.state}
//             Basic Salary        :   ${this.ta}
//             Ta                  :   ${this.da}
//             Hra                 :   ${this.hra}
//             Gross Salary        :   ${this.ma}
//             Income Tax          :   ${this.itax}
//             Net Salary          :   ${this.net}
//             `)  
//     }
// }
// var obj = new Employee()
// obj.setData(1001, "Vishant Pal", "Trainee", 145000, "Noida", "UP")
// obj.calculate()
// obj.display()



            // Employee Id         :   1001
            // Name                :   Vishant Pal
            // Designation         :   Trainee
            // City                :   Noida
            // State               :   UP
            // Basic Salary        :   11600
            // Ta                  :   17400
            // Hra                 :   21750
            // Gross Salary        :   29000
            // Income Tax          :   22475
            // Net Salary          :   202275



// class Magical {
//     setNum(n) {
//         this.n = n
//     }
//     check() {
//         let sum = 0
//         let num = this.n
//         while (num != 0) {
//             let r = num % 10
//             sum = sum + r
//             num = parseInt(num / 10)
//         }
//         let rev = 0
//         num = sum
//         while (num != 0) {
//             let r = num % 10
//             rev = rev * 10 + r
//             num = parseInt(num / 10)
//         }
//         if (sum * rev === this.n)
//             console.log(`${this.n} is a Magical Number`)
//         else
//             console.log(`${this.n} is not a Magical Number`)
//     }
// }
// var obj = new Magical();
// obj.setNum(1729)
// obj.check()


// obj.setNum(1458);
// obj.check()

// obj.setNum(129);
// obj.check()

// obj.setNum(3545);
// obj.check()



/**
OOPS Approaches
1. Abstraction :    Data Hiding i.e hiding complexity 
                    showing functionality , we can hide
                    members using access specifiers
                    like public,private and protected,
                    (javaScript Doesn't Support
                    Abstraction)
            
2. Encapsulation:   Binding Data Members with 
                    Member Functions/Method
                    or 
                    Wrapping-up data members with
                    member function
                
3. Polymorphism :   Many forms of single entity
            1. Method Overloading : if we define 
                    more than one function/method in a class
                    with same name but with different
                    signature(either number of arguments
                    must be different or their types
                    must be different)(JavaScript Doesn't
                    Support Method Overloading)

            2. Constructors and Destructor :
                    we can use user defined constructor in JavaScript
                    but we can't use user defined destructor in JS

            3. Method Overloading : if both parent class
                    and child class having same named
                    members then child class overide 
                    parent's only those member from
                    parent which child doesn't have
                    JS Support This Concept

            4. Operator Overloading : if we provide user defined
                    defination to an existing operator then this 
                    concept is called operator overloading
                    JS Doesn't Support this features

4. Inheritance:     if we reuse member of any existing class
                    in a new class is called inheritance
                    JS Support this Concept


class with constructor
Constructor:
    -> a special member method of class which provide memory
       initialization to a class object
    -> there is no need to call constructor it called automatically
       when object is declared with help of new
    -> it canbe parameterized
    -> if we not provide defination to a constructor in class
       then interpreter or JIT provide defination to constructor
    -> we can't return a user specific values from a constructor
 */



// class Test {
//     constructor() {
//         console.log("Constructing Class Test")
//     }
//     show() {
//         console.log("In show() of Test Class")
//     }
//     display() {
//         console.log("In display() of Test Class")
//     }
// }

// var obj1 = new Test()
// var obj2 = new Test()
// var obj3 = new Test()

// obj1.show()
// obj2.display()





// class Test {
//     display() {             // Overrident Method
//         console.log("In display() of Test Class")
//     }
// }
// class Child extends Test {
//     display() {
//         super.display()         //Accessing Overridden Method
//         console.log("In display() of Child Class")
//     }
// }

// var obj = new Child()
// obj.display()





// Constructor in Parent Class


// class Parent {
//     constructor(){
//         console.log("Constructing Class Parent");
//     }
//     show(){
//         console.log("In show() of Parent Class");
//     }
// }

// class Child extends Parent{
//     display(){
//         console.log("In Display() of Child Class");
//     }
// }
// var obj = new Child();
// obj.show();
// obj.display();



// Constructor in Child Class

// class Parent {
//     show() {
//         console.log("In show() of Parent Class");
//     }
// }
// class Child extends Parent {
//     constructor() {
//         super()
//         console.log("Constructing Child Class");
//     }
//     display() {
//         console.log("In display() of Child Class");
//     }
// }
// var obj = new Child();
// obj.show();
// obj.display();



// Constructor in Both Parent and Child Class


// class Parent {
//     constructor() {
//         console.log("Constructing Parent Class")
//     }
// }
// class Child extends Parent {
//     constructor() {
//         super()
//         console.log("Constructing Child Class")
//     }
// }
// var obj = new Child();




// Single Inheritence: when a child class inherit another child class


// class Parent {
//     constructor(a, b) {
//         this.a = a
//         this.b = b
//     }
//     display() {
//         console.log(`In Parent Class a = ${this.a} and b = ${this.b}`);
//     }
// }
// class Child extends Parent {
//     show() {
//         console.log(`In Child Class a = ${this.a} and b = ${this.b}`)
//     }
// }
// var obj = new Child(100, 200);
// obj.display()
// obj.show()


// multilevel Inhertence: when a child class inherit another child class


// class Parent{
//     constructor(a,b){
//         this.a = a
//         this.b = b
//     }
//     show1(){
//         console.log(`In show1() of Parent Class a = ${this.a} and b = ${this.b}`);
//     }
// }
// class Child1 extends Parent{
//     constructor(a,b,c,d) {
//         super(a,b)
//         this.c = c
//         this.d = d
//     }
//     show2(){
//         console.log(`In show2() of Child1 Class a = ${this.a}  b = ${this.b} c = ${this.c} d = ${this.d}`)
//     }
// }
// class Child2 extends Child1{
//     show3(){
//         console.log(`In show3() of Child2 Class a = ${this.a} and b = ${this.b} c = ${this.c} d = ${this.d}`)
//     }
// }
// var obj = new Child2(100,200,300,400)
// obj.show1()
// obj.show2()
// obj.show3()


// Hierarchical Inheritence: when a single parent class inherit by
//                           more then one child class


// class Parent {
//     constructor(a,b) {
//         this.a = a
//         this.b = b
//     }
// }
// class Add extends Parent {
//     display() {
//         console.log(`${this.a} + ${this.b} = ${this.a + this.b}`)
//     }
// }
// class Sub extends Parent {
//     display() {
//         console.log(`${this.a} - ${this.b} = ${this.a - this.b}`)
//     }
// }
// class Mul extends Parent {
//     display() {
//         console.log(`${this.a} * ${this.b} = ${this.a * this.b}`)
//     }
// }
// class Div extends Parent {
//     display() {
//         console.log(`${this.a} / ${this.b} = ${this.a / this.b}`)
//     }
// }
// class Rem extends Parent {
//     display() {
//         console.log(`${this.a} % ${this.b} = ${this.a % this.b}`)
//     }
// }
// class Pow extends Parent {
//     display() {
//         console.log(`${this.a} ** ${this.b} = ${this.a ** this.b}`)
//     }
// }
// var obj1 = new Add(15,6)
// var obj2 = new Sub(15,6)
// var obj3 = new Mul(15,6)
// var obj4 = new Div(15,6)
// var obj5 = new Rem(15,6)
// var obj6 = new Pow(15,6)

// obj1.display()
// obj2.display()
// obj3.display()
// obj4.display()
// obj5.display()
// obj6.display()