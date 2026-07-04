const mongoose = require("mongoose")

const EmployeeSchema = new mongoose.Schema({
    name:{
        type:String,
        required:[true,"Name Field is Mendatory"]
    },
    email:{
        type:String,
        required:[true,"Email Address Field is Mendatory"]
    },
    phone:{
        type:String,
        required:[true,"Phone Number Field is Mendatory"]
    },
    designation:{
        type:String,
        required:[true,"Designation Field is Mendatory"]
    },
    salary:{
        type:Number,
        required:[true,"Salary Field is Mendatory"]
    },
    city:{
        type:String,
        required:[true,"City Name Field is Mendatory"]
    },
    state:{
        type:String,
        required:[true,"State Name Field is Mendatory"]
    }
})

const Employee = new mongoose.model("Employee", EmployeeSchema)
module.exports = Employee