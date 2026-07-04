const bodyParser = require("body-parser")
const encoder = bodyParser.urlencoded()
const EmployeeRouter = require("express").Router()
const { model } = require("mongoose")
const {
    homePage,
    addPage,
    addStorePage,
    deletePage,
    editPage,
    editStorePage,
} = require("../controllers/EmployeeController")

EmployeeRouter.get("", homePage)
EmployeeRouter.get("/add", addPage)
EmployeeRouter.post("/add", encoder, addStorePage)
EmployeeRouter.get("/delete/:_id", deletePage)
EmployeeRouter.get("/edit/:_id", editPage)
EmployeeRouter.post("/edit/:_id", encoder, editStorePage)

module.exports = EmployeeRouter