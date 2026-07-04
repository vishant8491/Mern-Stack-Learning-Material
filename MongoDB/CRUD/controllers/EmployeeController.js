const Employee = require("../models/Employees")

async function homePage(req, res) {
    try {
        let data = await Employee.find()
        res.render("index", {
            data: data
        })
    } catch (error) {
        console.log(error)
    }
}

async function addPage(req, res) {
    res.render("add", {
        data: {},
        errorMessage: {}
    })
}

async function addStorePage(req, res) {
    try {
        var data = new Employee(req.body)
        await data.save()
        res.redirect("/")
    } catch (error) {
        let errorMessage = {}
        error.errors?.name?errorMessage.name = error.errors.name.message:""
        error.errors?.email?errorMessage.email = error.errors.email.message:""
        error.errors?.phone?errorMessage.phone = error.errors.phone.message:""
        error.errors?.phone?errorMessage.phone = error.errors.phone.message:""
        error.errors?.designation?errorMessage.designation = error.errors.designation.message:""
        error.errors?.salary?errorMessage.salary = error.errors.salary.message:""
        error.errors?.city?errorMessage.city = error.errors.city.message:""
        error.errors?.state?errorMessage.state = error.errors.state.message:""
        res.render("add", {
            data: data,
            errorMessage: errorMessage
        })
    }
}

async function deletePage(req, res) {
    try {
        let data = await Employee.findOne({_id: req.params._id})
        if (data)
            await data.deleteOne()
        res.redirect("/")
    } catch (error) {
        res.redirect("/")
    }
}

async function editPage(req, res) {
    try {
        let data = await Employee.findOne({ _id: req.params._id })
        if (data) {
            res.render("edit", {
                data: data,
                errorMessage: {}
            })
        }
        else 
            res.redirect("/")
    } catch (error) {
        res.redirect("/")
    }
}

async function editStorePage(req, res) {
    try {
        var data = await Employee.findOne({ _id: req.params._id })
        if (data) {
            data.name = req.body.name
            data.email = req.body.email
            data.phone = req.body.phone
            data.designation = req.body.designation
            data.salary = req.body.salary
            data.city = req.body.city
            data.state = req.body.state
            await data.save()
            res.redirect("/")
        }
        else 
            res.redirect("/")
    } catch (error) {
        let errorMessage = {}
        error.errors?.name?errorMessage.name = error.errors.name.message:""
        error.errors?.email?errorMessage.email = error.errors.email.message:""
        error.errors?.phone?errorMessage.phone = error.errors.phone.message:""
        error.errors?.phone?errorMessage.phone = error.errors.phone.message:""
        error.errors?.designation?errorMessage.designation = error.errors.designation.message:""
        error.errors?.salary?errorMessage.salary = error.errors.salary.message:""
        error.errors?.city?errorMessage.city = error.errors.city.message:""
        error.errors?.state?errorMessage.state = error.errors.state.message:""
        res.render("edit", {
            data: data,
            errorMessage: errorMessage
        })
    }
}

module.exports = {
    homePage: homePage,
    addPage: addPage,
    addStorePage: addStorePage,
    deletePage: deletePage,
    editPage: editPage,
    editStorePage: editStorePage
}