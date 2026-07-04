// 1. show database list
show dbs
show databse

// 2. create and select a database

use WD_2_30_PM_April_2026

// the above query select database if database already exist, otherwise this query create and select the database


// 3. drop a database
db.dropDatabase()

// 4. to display list of all collections in selected database
show collections

// 5. Creating a Collection
//Type1
db.createCollection("Employee")

//Type 2
db.Employee.insertOne({
    name:"Vishant Pal",
    dsg:"Student",
    salary: 189000,
    City: "Muzaffaranagar",
    State: "UP"
})


/* This query insert a documnet in collection if collection is already exist. otherwise it create a 
collection first and then insert document into it
*/

// 6. Collection Drop Query
db.Employee.drop()


// 7. Insert An Array of Records or Inserting More then 1 Record in Database
db.Employee.insertMany([
    {
        name: "Vishant Pal",
        email: "vishantpal62@gmail.com",
        phone: "8923577237",
        dsg: "Student",
        salary: 30000,
        city: "Muzaffarnagar",
        state: "UP"
    },
    {
        name: "Vishu Pal",
        email: "vishupal62@gmail.com",
        phone: "8923577237",
        dsg: "Student",
        salary: 40000,
        city: "Meerut",
        state: "UP"
    },
    {
        name: "Vansh Pal",
        email: "vanshpal62@gmail.com",
        phone: "8923577237",
        dsg: "Student",
        salary: 50000,
        city: "Muzaffarnagar",
        state: "UP"
    },
    {
        name: "Vivek Dhiman",
        email: "vivekdhiman52@gmail.com",
        phone: "8923577237",
        dsg: "Student",
        salary: 170000,
        city: "Noida",
        state: "UP"
    },
    {
        name: "Vansh Tyagi",
        email: "vanshtyagi24@gmail.com",
        phone: "8923577237",
        dsg: "SE",
        salary: 130000,
        city: "Meerut",
        state: "UP"
    }
])


// 8. Display Records of collection
//Display All Records
db.Employee.find()


// 9. Display Single Record
db.Employee.findOne()


// 10. Display Single Record
db.Employee.find().count()
db.Employee.find().size()


// 9. to Limit Records in Collections
db.Employee.find().limit(3)


// 10. to skip Some Records in Collection
db.Employee.find().skip(4)


// 11. to Skip and Limit Records in Collection
db.Employee.find().skip(4).limit(2)


// 12. Condition in find()
db.Employee.find({city:"Muzaffarnagar"})
db.Employee.find({city:"Muzaffarnagar"}).count()
db.Employee.find({city:"Muzaffarnagar"}).size()
db.Employee.find({city:"Muzaffarnagar"}).skip(4)
db.Employee.find({city:"Muzaffarnagar"}).skip(3).limit(2)


/*
13. MongoDB Operators
$or   : or operator
$and  : and operator
$gt   : greater than operator
$gte  : greater than equal operator
$lt   : less than operator
$lte  : less than equal operator
$ne   : not equal operator
$eq   : equal operator
*/


// Find All Employee From Muzaffarnagar or Noida
db.Employee.find({
    $or: [
        { city: "Muzaffarnagar"},
        { city: "Noida"}
    ]
})


// Count All Employees From Muzaffarnagar or Noida
db.Employee.find({
    $or: [
        {city: "Muzaffarnagar"},
        {city: "Noida"}
    ]
}).count()


// Find All Employees where salary is less than 1 lakh
db.Employee.find({
    salary: {
        $lt: 100000
    }
})


// Count All Employees where salary is greater than 1 lakh
db.Employee.find({
    salary: {
        $gt: 100000
    }
})


// Find All Employees where salary is in range 1 lakh to 2 lakh 
db.Employee.find({
    $and: [
        {
            salary: {
                $gte: 100000
            }
        },
        {
            salary: {
                $lte: 200000
            }
        }
    ]
})


// Count All Employees where salary is in range 1 lakh to 2 lakh 
db.Employee.find({
    $and: [
        {
            salary: {
                $gte: 100000
            }
        },
        {
            salary: {
                $lte: 200000
            }
        }
    ]
}).count()


// Find all Employee where city is either Muzaffarnagar or Noida, and salary is in range 1 lakh to 2 lakh
db.Employee.find({
    $and: [
        {
            $or:[
                {city:"Muzaffarnagar"},
                {city:"Noida"}
            ]
        },
        {
            $and:[
                {
                    salary:{
                        $gte:100000
                    }
                },
                {
                    salary:{
                        $lte:200000
                    }
                }
            ]
        }
    ]     
})


// Count all Employee where city is either Muzaffarnagar or Noida, and salary is in range 1 lakh to 2 lakh
db.Employee.find({
    $and: [
        {
            $or:[
                {city:"Muzaffarnagar"},
                {city:"Noida"}
            ]
        },
        {
            $and:[
                {
                    salary:{
                        $gte:100000
                    }
                },
                {
                    salary:{
                        $lte:200000
                    }
                }
            ]
        }
    ]     
}).count()


/* Find all Employees where designation is student and city is either Muzaffarnagar or Noida, 
and salary is in range 1 lakh to 2 lakh
*/
db.Employee.find({
    $and: [
        {
            dsg:"Student"
        },
        {
            $or:[
                {city:"Muzaffarnagar"},
                {city:"Noida"}
            ]
        },
        {
            $and:[
                {
                    salary:{
                        $gte:100000
                    }
                },
                {
                    salary:{
                        $lte:200000
                    }
                }
            ]
        }
    ]     
})


/* Find all Employees where designation is Student or SE and city is neither Muzaffarnagar nor Noida,
and salary is in range 1 lakh to 2 lakh
*/

db.Employee.find({
    $and: [
        {
            $or: [
                {dsg:"Student"},
                {dsg:"SE"}
            ]
        },
        {
            $and: [
                {
                    city: {
                        $ne: "Muzaffarnagar"
                    }
                },
                {
                    city: {
                        $ne: "Noida"
                    }
                }
            ]
        },
        {
            $and:[
                {
                    salary:{
                        $gte:100000
                    }
                },
                {
                    salary:{
                        $lte:200000
                    }
                }
            ]
        }
    ]
})


// 14. Projection : return only required fields
db.Employee.find({}, {name: 1})                                 // return _id and name only
db.Employee.find({}, {_id: 0, name: 1})                         // return name only
db.Employee.find({}, {_id: 0, name: 1, dsg: 1, salary: 1})      // return name, dsg and salary only
// return all employee name, dsg and salary where city = Noida
db.Employee.find({ city: "Noida"}, {_id: 0, name: 1, dsg: 1, salary: 1})


// 15. Sorting Records
// Ascending Order
db.Employee.find().sort({ _id: 1})                      //default
db.Employee.find().sort({ name: 1})                     //return sorted record according to name in ascending order
db.Employee.find().sort({ salary: 1})                   //return sorted record according to salary in ascending order
db.Employee.find().sort({ salary: 1}, {dsg: 1})         //return sorted record according to salary and dsg in ascending order


// Descending Order
db.Employee.find().sort({ name: -1})        //return sorted record according to name in descending order
db.Employee.find().sort({ salary: -1})      //return sorted record according to salary in descending order


// With Condition
db.Employee.find({city: "Meerut"}).sort({salary: 1})


// With Projection
db.Employee.find({}, {_id:0, name:1, dsg:1}).sort({salary: -1})


// With Condition and Projection both
db.Employee.find({ city: "Noida"}, {_id:0, name:1, salary:1}).sort({salary: -1})


// Interview Question
//1. Find Record which has 3rd Greatest Salary from Employee Collection 
db.Employee.find().sort({salary: -1}).limit(1)
//2. Find Recoed which has 3rd Greatest Salary from Employee Collection
db.Employee.find().sort({salary: -1}).skip(2).limit(1)


// 16. Regex

//^ means starts With
db.Employee.find({ name: { $regex: "^Vishant"}})
db.Employee.find({ name: { $regex: "^Vishant"}}).count()
db.Employee.find({ name: { $regex: "^Vishant"}}, {_id: 0, name: 1, dsg: 1, salary: 1})


//Case Insensitive
db.Employee.find({ name: { $regex: "^vishant", $options: "i"}})
db.Employee.find({ name: { $regex: "^vishant", $options: "i"}}).count()
db.Employee.find({ name: { $regex: "^vishant", $options: "i"}}, {_id: 0, name: 1, dsg: 1, salary: 1})


//$ means ends With
db.Employee.find({ name: { $regex: "Pal$"}})
db.Employee.find({ name: { $regex: "Pal$"}}).count()
db.Employee.find({ name: { $regex: "Pal$"}}, {_id: 0, name: 1, dsg: 1, salary: 1})


//Case Insensitive
db.Employee.find({ name: { $regex: "dhiman$", $options: "i"}})
db.Employee.find({ name: { $regex: "dhiman$", $options: "i"}}).count()
db.Employee.find({ name: { $regex: "dhiman$", $options: "i"}}, {_id: 0, name: 1, dsg: 1, salary: 1})


//find word in whole string
db.Employee.find({ name: { $regex: "sh"}})
db.Employee.find({ name: { $regex: "sh"}}).count()
db.Employee.find({ name: { $regex: "sh"}}, {_id: 0, name: 1, dsg: 1, salary: 1})


//Case Insensitive 
db.Employee.find({ name: { $regex: "sh", $options:"i"}})
db.Employee.find({ name: { $regex: "sh", $options:"i"}}).count()
db.Employee.find({ name: { $regex: "sh", $options:"i"}}, {_id: 0, name: 1, dsg: 1, salary: 1})


//fix starts with and ends with
db.Employee.find({ name: { $regex: "^vishant pal", $options:"i"}})
db.Employee.find({ name: { $regex: "^vishant pal", $options:"i"}}).count()
db.Employee.find({ name: { $regex: "^vishant pal", $options:"i"}}, {_id: 0, name: 1, dsg: 1, salary: 1})


// 17. Basic Update
// Update Single Record
//$set: upsert query i.e if key already exist it update the reocrd else it create th record
db.Employee.updateOne({ name : "Vishant Pal"},{
    $set: {
        salary: 150000
    }
})

// Unset
db.Employee.updateOne({ name: 'Vansh Pal'}, {
    $unset: {
        salary: 1
    }
})

//Update Multiple Records(All)
db.Employee.updateMany({},{
    $set: {
        institute: "Ducat"
    }
})

db.Employee.updateMany({salary: {
    $lte: 100000
}},{
    $inc: {
        salary: 5000
    }
})

//Increment Salary of Single Records(Only Number Field)
db.Employee.updateOne({name: "Vishant Pal"},{
    $inc: {
        salary: 5000
    }
})


//Decrement Salary of Single Record(Only Number Field)
db.Employee.updateOne({name: "Vishant Pal"}, {
    $inc: {
        salary: -5000
    }
})


// 18. Delete
db.Employee.deleteOne({})           //Delete First Record
db.Employee.deleteMany({})          //Delete All Records

db.Employee.deleteOne({name: "Vishant Pal"})        //Delete First Record Where Condition is True
db.Employee.deleteOne({city: "Muzaffarnagar"})      //Delete All Record Where Condition is True


// 19. Schema Validator
db.createCollection("Student", {
    validator: {
        $jsonSchema: {
            required: ["name", "standard", "subjects", "hobbies"],
            properties: {
                name: {
                    bsonType: "string",
                    description: "Name Field is Mendatory"
                },
                standard: {
                    bsonType: "number",
                    description: "Standard Field is Mendatory"
                },
                subjects: {
                    bsonType: "array",
                    description: "Subjects Field is Mendatory",
                    items: {
                        bsonType: "string"
                    }
                },
                hobbies: {
                    bsonType: "array",
                    description: "Hobbies Field is Mendatory",
                    items: {
                        bsonType: "string"
                    }
                }
            }
        }
    },
    validationAction: "error"
})

db.Student.insertMany([
    {
        name: "Yug Pal",
        standard: 12,
        subjects: ["Hindi", "English", "Physics", "Chemistry", "Mathmatics"],
        hobbies: ["Foodies", "Watching Web Series", "Playing Cricket", "Travelling on Mountains"]
    },
    {
        name: "Vishant Pal",
        standard: 12,
        subjects: ["Hindi", "English", "Physics", "Chemistry", "Mathmatics"],
        hobbies: ["Listening Music", "Watching Web Series", "Playing Cricket", "Travelling on Mountains"]
    },
    {
        name: "Vansh Pal",
        standard: 12,
        subjects: ["Hindi", "English", "Physics", "Chemistry", "Mathmatics"],
        hobbies: ["Listening Music", "Watching Web Series", "Watching Cricket", "Trip with cousins"]
    },
    {
        name: "Vivek Dhiman",
        standard: 12,
        subjects: ["Hindi", "English", "Physics", "Chemistry", "Mathmatics"],
        hobbies: ["Listening Music", "Watching Movies", "Scrolling Reels", "Trip"]
    },
    {
        name: "Avi Pal",
        standard: 12,
        subjects: ["Hindi", "English", "Physics", "Chemistry", "Mathmatics"],
        hobbies: ["Listening Music", "Photo Lover", "Sutta wit friends", "Travelling on Mountains"]
    }
])


// 20. Ordered Insertion
db.Books.insertMany([
    {
        _id: 1,
        name: "AAA",
        price: 500
    },
    {
        _id: 2,
        name: "ABC",
        price: 440
    },
    {
        _id: 6,
        name: "ABA",
        price: 445
    },
    {
        _id: 3,
        name: "ABD",
        price: 545
    },
    {
        _id: 4,
        name: "ABE",
        price: 460
    },
    {
        _id: 5,
        name: "ABF",
        price: 600
    }
])


db.Books.insertMany([
    {
        _id: 2,
        name: "ABK",
        price: 890
    },
    {
        _id: 6,
        name: "ABU",
        price: 790
    },
    {
        _id: 7,
        name: "ABP",
        price: 990
    }
], {ordered: false}) 


//21. Write Concern
db.Books.insertOne({
    _id: 8,
    name: "ABDE",
    price: 1235
})

db.Books.insertOne({
    _id: 9,
    name: "ABDE",
    price: 1235
}, { writeConcern: { w: 0 }})


//22. Exist and type Query

//Find All
db.Employee.find().count()


// Find All Records Where Salary Exist
db.Employee.find({
    salary: {
        $exists: true
    }
}).count()


//Find All Records Where Salary Doesn't Exists
db.Employee.find({
    salary: {
        $exists: false
    }
}).count()


//Find All Record Where Salary exists and type is number
db.Employee.find({
    salary: {
        $exists: true,
        $type: "number"
    }
}).count()


//Find All Records Where City EXists and value Should be Noida
db.Employee.find({
    salary: {
        $exists: true,
        $type: "string"
    }
}).count()


//Find All Record Where City Exists and value Should be Noida
db.Employee.find({
    city: {
        $exists: true,
        $eq: "Noida"
    }
})


// 23. $expr : $expr can build query expressions that compare fields from the same document
db.monthlyBudget.insertMany([
    { _id: 1, category: "food", budget: 400, spent: 450},
    { _id: 2, category: "drinks", budget: 100, spent: 150},
    { _id: 3, category: "clothes", budget: 100, spent: 50},
    { _id: 4, category: "trip", budget: 500, spent: 300},
    { _id: 5, category: "travel", budget: 200, spent: 650},
    { _id: 6, category: "movies", budget: 100, spent: 1000},
    { _id: 7, category: "clothes", budget: 1000, spent: 1000}
])

db.monthlyBudget.find({ $expr: {$eq: ["$budget", "$spent"]}})   // both equal
db.monthlyBudget.find({ $expr: { $lt: ["$budget", "$spent"]}})  // budget kam spent jyada
db.monthlyBudget.find({ $expr: { $gt: ["$budget", "$spent"]}})  // budget jyada spent kam


// 24. Queries on Array Fields
db.Student.find({ hobbies: "Watching Web Series"})
db.Student.find({ hobbies: "Watching Web Series"}).count()
db.Student.find({ hobbies: "Watching Web Series"}, {_id: 0, name: 1})

db.Student.find({ hobbies: { $ne: "Watching Web Series"}})
db.Student.find({ hobbies: { $ne: "Watching Web Series"}}).count()
db.Student.find({ hobbies: { $ne: "Watching Web Series"}}, { _id: 0, name: 1})


db.Employee2.insertMany([
    {
        "name": "Vishant Pal",
        "age": 22,
        "hobbies": [
            "Cricket",
            "Music",
            "Movies"
        ],
        "identity": {
            "hasPanCard": true,
            "hasAadharCard": true
        },
        "bio": "I am a Full Stack Developer",
        "experience": [
            {
                "company": "HCL",
                "duration": 3
            }
        ],
        "active": true
    },
    {
        "name": "Vansh Pal",
        "age": 20,
        "hobbies": [
            "Cricket",
            "Music",
            "Movies"
        ],
        "identity": {
            "hasPanCard": true,
            "hasAadharCard": true
        },
        "bio": "I am a Full Stack Developer",
        "experience": [
            {
                "company": "TCS",
                "duration": 3
            }
        ],
        "active": true
    },
    {
        "name": "Vansh Tyagi",
        "age": 21,
        "hobbies": [
            "Cricket",
            "Music",
            "Coding"
        ],
        "identity": {
            "hasPanCard": true,
            "hasAadharCard": true
        },
        "bio": "I am a Full Stack Developer",
        "experience": [
            {
                "company": "JP Morgan",
                "duration": 5
            },
            {
                "company": "TCS",
                "duration": 2
            },
            {
                "company": "HCl",
                "duration": 2
            }
        ],
        "active": true
    }
])

db.Employee2.find({ hobbies: "Cricket"})                    //No Issue
db.Employee2.find({ "experience": "HCL"})                   //No Record Found
db.Employee2.find({ "experience.company": "HCL"})           //Now Working
db.Employee2.find({ "experience.company": "HCL"}).count()
db.Employee2.find({ "experience.company": "HCL"}, {_id: 0, name: 1, experience: 1})


//find those employee has experience in three companies
db.Employee2.find({ experience: { $size: 3}})

//find those employee which has experience in three or more companies
db.Employee2.find({
    $expr: {
        $gte: [
            { $size: "$experience"},
            3
        ]
    }
})


//25. Dvance Update Queries
db.Employee2.updateMany({}, {$inc : { age: 1} })    //Increment
db.Employee2.updateMany({}, {$inc : { age: -1} })    //Decrement

// $min : minimise all record e.g if any employee has greater than 21 then reduce this employee age to 20
db.Employee2.updateMany({}, { $min: { age: 21 }})

// $max : maximise all record e.g if any employee has age less than 21 then increment this employee age to 21
db.Employee2.updateMany({}, { $max: { age: 21 }})

// $rename : we can rename any field name
db.Employee2.updateMany({}, { $rename: { "age": "empAge" }})
db.Employee2.updateMany({}, { $rename: { "empAge": "age" }})


// $unset : delete any particular field
db.Employee2.updateMany({ name: "Vishant Pal "}, { $unset: { experience: 1 }})


// $mul
db.Employee2.updateMany({}, { $mul: { age: 2 }})
db.Employee2.updateMany({}, { $mul: { age: 0.5 }})


// $upsert : update or insert any field
db.Employee.updateOne(
    { name: "Vishant" },
    {
      $set: {
        age: 35,
        experience: [
            {
                company: "DELL",
                duration: 3
            }
        ]
      }  
    }, 
    {
        $upsert: true
    }
)


//Update in Array Fields
//$elemmatch : used to check field on an object inside an array

db.Employee2.updateMany(
    {
        experience: {
            $elemMatch: {
                duration: { $lt: 2 }
            }
        }
    },
    {
        $set: { "experience.$[item].ignore": true}
    },
    {
        arrayFilters: [{ "item.duration": { $lt: 2 }}]
    }
)


//$push
db.Employee2.updateOne({ name: "Vishant Pal"}, {
    $push: {
        "experience": { company: "Google", duration: 2 }
    }
})


//$addToSet
db.Employee2.updateOne({ name: "Vansh Tyagi"}, {
    $addToSet: {
        "experience": { company: "Google", duration: 2}
    }
})


db.Employee2.updateOne({ name: "Vansh Tyagi"}, {
    $addToSet: {
        "experience": { company: "Amazon", duration: 4}
    }
})


//$pull() remove item from array where condition is true
db.Employee2.updateMany(
    { "name": "Vishant Pal"},
    {
        $pop: { "experience": 1}
    }
)


//$pop() remove first or last element from array, remove first if -1 is provided and remove last if 1 is provided
db.Employee2.updateMany(
    {"name": "Vishant Pal"},
    {
        $pop: { "experience": 1}
    }
)

db.Employee2.updateMany(
    {"name": "Vishant Pal"},
    {
        $pop: { "experience": -1}
    }
)

db.Employee.find({ name: "Vishant Pal" }).explain("executionStats")
db.Employee.find({ _id: ObjectId('69cce9c86fd4c89e8586b01d')}).explain("executionStats")


/*
Indexing :  MongoDB uses indexing in order to make the query processing more efficient. If there is no
            Indexing, then the MongoDB must scan every document in the collection and retrieve only those
            documents that match the query. Indexes are special data structures(B Tree i.e Balanced Tree)
            that stores some information related to the documents such that it becomes easy for MongoDB to 
            find the right data file (By Applying Binary Seacrh Algorithms or Divide and Conqure Algorithm).
            The indexes are order by the value of the field specified in the index.
            Indexing Types:
                1. Single or key Index
                2. Compound Index
                3. Multikey index
                4. Text Index
*/

db.Employee.getIndexes()


//Single or key Index
db.Employee.createIndex({ name: 1 })    //Ascending Order
db.Employee.createIndex({ name: -1 })   //Descending Order


db.Employee.dropIndexes("name_1")


// Compund Index
db.Employee.createIndex({ dsg: 1, name: 1 })


/*Winning Plan :    For any given query, the MongoDB query planner chooses and caches the most efficient
                    query plan given the availabe indexes. To evaluate the efficiency of query plans, the 
                    query planner runs all candidate plans during a trial period. In general, the winning 
                    plan is the query plan that produces the most results during the trial period while 
                    performing the least amount of work.
*/


db.Employee.find({ name: "Vishant Pal" })
db.Employee.find({ name: "Vishant Pal" }).explain("executionStats")

db.Employee.find({ $and: [{ name: "Vishant Pal", dsg: "Student" }]})
db.Employee.find({ $and: [{ name: "Vishant Pal", dsg: "Student" }]}).explain("executionStats")

db.Employee.find({ dsg: "Student" })
db.Employee.find({ dsg: "Student" }).explain("executionStats")


//MultiKey Index : apply on array field
db.Employee2.createIndex({ "hobbies": 1 })
db.Employee2.createIndex({ hobbies: "Cricket" })
db.Employee2.createIndex({ hobbies: "Cricket" }).explain("executionStats")


//Text Index
// normal query using regex
db.Employee2.find({ bio: { $regex: "youtube a am" }})

//text index scan using text search
db.Employee2.createIndex({ $text: { $search: "youtuber a am" }})
db.Employee2.createIndex({ $text: { $search: "youtuber a am" }}).explain("executionStats")
db.Employee2.createIndex({ $text: { $search: "Full Stack youtuber" }})
db.Employee2.createIndex({ $text: { $search: "Full Stack youtuber" }}).explain("executionStats")
db.Employee2.createIndex({ $text: { $search: "youtube" }})


/*Mongodb Aggregation Framework :   By Using the aggregation framework  the work is done inside MongoDB and then final results can be
                                    sent to the application typically resulting in a smaller amount of data being moved around. It also 
                                    allows for the querying of the LIVE version of data and not an older copy of data from a collection
*/

// Mongodb Pipeline :   combination of multiple stages
// MongoDB Stages :     $match $group $project $set $limit $skip $lookup etc


// $match

// match all records of trainers
db.Employee.aggregate({
    match: {
        "dsg" : "Student"
    }
})


//$group
// create employee groups on basis of particular field
db.Employee.aggregate({
    $group: {
        _id: "dsg"
    }
})


/* create employee groups on basis of dsg and calculate total salary,avg salary, min salary, max salary
and total count of employees
*/
db.Employee.aggregate({
    $group: {
        _id: "$dsg",
        totalSalary: { $sum: "$salary"},
        minSalary: { $min: "$salary"},
        maxSalary: { $max: "$salary"},
        avgSalary: { $avg: "$salary"},
        totalSalary: { $sum: 1 },
    }
})


/*match all records from noida and create employee groups on basis of dsg and calculate total salary,
avg salary,min salary, max salary and total count of employee
*/
db.Employee.aggregate(
    {
        $match: {
            dsg: { $exists: true}
        }
    },
    {
        $match: {
            "city": "Noida"
        }
    },
    // {
    //     $match: {
    //         "city": { $ne: "Noida"}
    //     }
    // },
    {
       $group: {
        _id: "dsg",
        totalSalary: { $sum: "$salary" },
        minSalary: { $min: "$salary" },
        maxSalary: { $max: "$salary" },
        avgSalary: { $avg: "$salary" },
        totalEmployee: { $sum: 1 },
       } 
    }
)


/*
create employee groups on basis of dsg and calculate total salary, avg salary, min salary, max salary
and total count of employees and name of employees or full details of employees
*/
db.Employee.aggregate(
    {
        $match: {
            dsg: { $exists: true }
        }
    },
    {
        $match: {
            "city": "Noida"
        }
    },
    {
        $match: {
            "city": { $ne: "Noida"}
        }
    },
    {
        $group: {
            _id: "$dsg",
            totalSalary: { $sum: "$salary"},
            minSalary: { $sum: "$salary"},
            maxSalary: { $sum: "$salary"},
            avgSalary: { $sum: "$salary"},
            totalEmployee: { $sum: 1 },
            employee: {
                // $push: "$name"
                $push: "$$ROOT"
            }
        }
    },
    {
        $sort: { totalSalary: -1 }
    }
)



db.Student2.insertMany([
    {
        name: "Vishu",
        age: 22,
        standard: [
            "Hindi",
            "English",
            "Math",
            "Science",
            "Social Science",
            "Physical Education"
        ],
        hobbies: [
            "I Like listening rap music",
            "I Like playing Cricket",
            "I Like Watching Web Series on Netflix"
        ],
        books: [
            { name: "Book1", weeks: 2},
            { name: "Book2", weeks: 3},
            { name: "Book3", weeks: 4},
            { name: "Book4", weeks: 5},
            { name: "Book5", weeks: 1}
        ]
    },
    {
        name: "Vishant",
        age: 23,
        standard: [
            "Hindi",
            "English",
            "Math",
            "Science",
            "Social Science",
            "Physical Education"
        ],
        hobbies: [
            "I Like listening haryanvi music",
            "I Like playing Cricket",
            "I Like Watching Web Series on Netflix"
        ],
        books: [
            { name: "Book1", weeks: 3},
            { name: "Book2", weeks: 5},
            { name: "Book3", weeks: 1},
            { name: "Book4", weeks: 8},
            { name: "Book5", weeks: 1}
        ]
    },
    {
        name: "Vivek",
        age: 22,
        standard: [
            "Hindi",
            "English",
            "Math",
            "Science",
            "Social Science",
            "Physical Education"
        ],
        hobbies: [
            "I Like listening music",
            "I Like playing Cricket",
            "I Like Watching reels on instagram"
        ],
        books: [
            { name: "Book1", weeks: 2},
            { name: "Book2", weeks: 3},
            { name: "Book3", weeks: 4},
            { name: "Book4", weeks: 5},
            { name: "Book5", weeks: 1}
        ]
    }
])

db.Student2.aggregate({
    $group: {
        _id: "$standard",
        students: {
            $push: "$name"
            // $push: "$$ROOT"
        }
    }
})

db.Student2.aggregate([{ $group: { _id: "$standard", allHobbies: { $push: "$hobbies "}}}])
db.Student2.aggregate([{ $group: { _id: "$standard", allHobbies: { $addToSet: "$hobbies "}}}])
db.Student2.aggregate([{ $group: { _id: null, allHobbies: { $push: "$hobbies "}}}])
db.Student2.aggregate([{ $group: { _id: null, allHobbies: { $addToSet: "$hobbies "}}}])

db.Student2.aggregate([{ $group:  { _id: null, count: { $sum: { $size: "$hobbies" }}}}])
db.Student2.aggregate([{ $group:  { _id: null, count: { $sum: { $size: { $ifNull:  ["$hobbies", []]}}}}}])


db.Student2.aggregate([{ $unwind: "$hobbies"}, { $group: { _id: "$hobbies" }}])
db.Student2.aggregate([
    { $unwind: "$hobbies" },
    {
        $group: {
            _id: "$hobbies",
            student: { $push: "$name" }
            // student: { $push: "$$ROOT"}
        }
    }
])


db.Student3.insertMany([
    { name: "Vishant", age: 20, standard: 12, score: [78, 98, 84, 85, 86]},
    { name: "Vishu", age: 21, standard: 12, score: [78, 98, 84, 85, 86]},
    { name: "Vivek", age: 22, standard: 12, score: [78, 98, 84, 85, 86]},
    { name: "Vinay", age: 23, standard: 12, score: [76, 98, 84, 88, 86]},
    { name: "Vansh", age: 21, standard: 12, score: [71, 92, 84, 89, 86]},
    { name: "Yug", age: 21, standard: 12, score: [78, 98, 64, 85, 86]},
    { name: "Ravi", age: 20, standard: 12, score: [78, 98, 44, 85, 86]}
])


db.Student3.aggregate([
    {
        $addFields: {
            totalScore: {
                $sum: "$score"
            },
            numSubjects: {
                $size: "$size"
            }
        }
    },
    {
        $addFields: {
            avgScore: {
                $divide: ["$totalScore", "$numSubjects"]
            }
        }
    },
    {
        $bucket: {
            groupBy: "$avgScore",
            boundaries: [0, 40, 50, 60, 70, 80, 90, 100],
            default: "Less than 40",
            output: {
                count: {
                    $sum: 1
                },
                students: {
                    $push: "$name"
                    // $push: "$$ROOT"
                }
            }
        }
    }
])


db.Student3.aggregate([
    {
        $addFields: {
            totalScore: {
                $sum: "$score"
            }
        }
    },
    {
        $addFields: {
            avgScore: {
                $divide: ["$totalScore", "$numSubjects"]
            }
        }
    },
    {
        $addFields: {
            grade: {
                $switch: {
                    branches: [
                        { case: { $lt: ["$avgScore", 40] }, then: "Fail"},
                        { case: { $lt: ["$avgScore", 60] }, then: "Third Division"},
                        { case: { $lt: ["$avgScore", 80] }, then: "Second Division"},
                        { case: { $lt: ["$avgScore", 90] }, then: "First Division"}
                    ]
                }
            }
        }
    },
    {
        $sort: { avgScore: -1 }
    },
    {
        $bucket: {
            groupBy: "$avgScore",
            boundaries: [0, 40, 60, 80, 90, 100],
            default: "Greater then 90",
            output: {
                count: {
                    $sum: 1
                },
                students: {
                    $push: "$$ROOT"
                }
            }
        }
    },
    {
       $projects: {
        "students.name":1,
        "students.standard":1,
        "students.totalScore":1,
        "students.avgScore":1,
        "students.grade":1
       } 
    }
])


db.Buyer.insertMany([
    { _id: 1001, name: "Vishant Pal", phone: "8923577237"},
    { _id: 1002, name: "Vansh Pal", phone: "8923577237"},
    { _id: 1003, name: "Vivek Dhiman", phone: "8923577237"},
    { _id: 1004, name: "Yug Pal", phone: "8923577237"},
    { _id: 1005, name: "Vishu Pundir", phone: "8923577237"}
])


db.Orders.insertMany([
    { _id: 1, buyerId: 1001, productId: 12221, total: 5000},
    { _id: 2, buyerId: 1002, productId: 12222, total: 4000},
    { _id: 3, buyerId: 1003, productId: 12223, total: 6000},
    { _id: 4, buyerId: 1004, productId: 12224, total: 7000},
    { _id: 5, buyerId: 1005, productId: 12225, total: 8000},
    { _id: 6, buyerId: 1006, productId: 12226, total: 2000},
    { _id: 7, buyerId: 1007, productId: 12227, total: 3000},
    { _id: 8, buyerId: 1008, productId: 12228, total: 5000}
])


// left join
db.Buyer.aggregate([
    {
        $lookup: {
            from: "Orders",
            localField: "_id",
            foriegnField: "buyerId",
            as: "OrderDetails"
        }
    }
])


// right join
db.Orders.aggregate([
    {
        $lookup: {
            from: "Buyer",
            localField: "buyerId",
            foriegnField: "_id",
            as: "Buyer"
        }
    }
])


// inner join
db.Buyer.aggregate([
    {
        $lookup: {
            from: "Orders",
            localField: "_id",
            foriegnField: "buyerId",
            as: "orderDetails"
        }
    },
    {
        $match: {
            orderDetails: { $ne: [] }
        }
    }
])


db.Orders.aggregate([
    {
        $lookup: {
            from: "Buyer",
            localField: "buyerId",
            foriegnField: "_id",
            as: "Buyer"
        }
    },
    {
        $match: {
            Buyer: { $ne: [] }
        }
    }
])


db.Employee.aggregate([
    {
        $match: {
            salary: { $gte: 100000 }
        }
    },
    {
        $project: {
            _id: 0,
            name: 1,
            dsg: 1,
            monthlySalary: "$salary",
            annualSalary: { $multiply: [12, "$salary"] }
        }
    }
])


db.Buyer.aggregate([
    {
        $lookup: {
            from: "Orders",
            localField: "_id",
            foriegnField: "buyerId",
            as: "orderDetails"
        }
    },
    {
        $match: {
            orderDetails: { $ne: [] }
        }
    },
    {
        $project: {
            _id: 0,
            name: 1,
            phone: 1,
            orderDetails: 1
        }
    }
])