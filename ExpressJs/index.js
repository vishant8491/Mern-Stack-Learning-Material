// Express Server
// const express = require('express')

// const app = express()

// app.get("/",(req,res)=> {       //API
//     res.send("<h1>Hello From Server</h1>")
// })

// app.listen(8000, console.log(`Server is Running at http://localhost:8000`))


// Routing

// const express = require('express')

// const app = express()

// app.get("/",(req,res)=> {       //API
//     res.send("<h1>This is Home Page</h1>")
// })

// app.get("/about",(req,res)=> {       //API
//     res.send("<h1>This is About Page</h1>")
// })

// app.get("/profile",(req,res)=> {       //API
//     res.send("<h1>This is Profile Page</h1>")
// })

// app.get("/contact",(req,res)=> {       //API
//     res.send("<h1>This is Contact Page</h1>")
// })

// app.use((req,res)=> {       //API
//     res.status(404).send("<h1>404! Page not found</h1>")
// })

// app.listen(8000, console.log(`Server is Running at http://localhost:8000`))


// Advance Routing i.e query parameters and request parameters

// const express = require('express')
// const app = express()

// app.get("/", (req, res) => {
//     res.send("<h1>This is Home Page</h1>")
// })


// Request Parameters i.e http://localhost:8000/profile/Vishant/Student/189000

// const express = require('express')
// const app = express()

// app.get("/profile/:name/:dsg/:salary", (req, res) => {
//     console.log(req.params)
//     res.send(`
//         <h1>This is Profile Page</h1>
//         <h2>Name : ${req.params.name}</h2>
//         <h2>Designation : ${req.params.dsg}</h2>
//         <h2>Salary : ${req.params.salary}</h2>
//         `)
// })

// app.use((req,res) => {
//     req.status(404).send("<h1>404! Page not Found")
// })

// app.listen(8000, console.log(`Server is Running at http://localhost:8000`))



// Query Parameters i.e http://localhost:8000/contact?name=Vishant&dsg=Student&salary=189000

// const express = require('express')
// const app = express()

// app.get("/contact", (req,res) => {
//     console.log(req.query)
//     res.send(`
//         <h1>This is Contact Page</h1>
//         <h2>Name : ${req.query.name}</h2>
//         <h2>Name : ${req.query.dsg}</h2>
//         <h2>Name : ${req.query.salary}</h2>
//         `)
// })

// app.use((req,res) => {
//     req.status(404).send("<h1>404! Page not Found")
// })

// app.listen(8000, console.log(`Server is Running at http://localhost:8000`))


// Sending JSON Data FRom Server

// const express = require('express')
// const app = express()

// app.get("/", (req, res) => {
//     res.send("<h1>This is Home Page</h1>")
// })

// app.get("/data", (req, res) => {
//     let data = [
//         {id:1001, name: "Vishant Pal", dsg:"Student", salary:189000, city:"Muzaffarnagar", state:"UP"},
//         {id:1001, name: "Vansh Pal", dsg:"Student", salary:199000, city:"Muzaffarnagar", state:"UP"},
//         {id:1001, name: "Yug Pal", dsg:"Student", salary:179000, city:"Muzaffarnagar", state:"UP"},
//         {id:1001, name: "Vansh Tyagi", dsg:"Student", salary:289000, city:"Muzaffarnagar", state:"UP"},
//         {id:1001, name: "Vivek Dhiman", dsg:"Student", salary:389000, city:"Muzaffarnagar", state:"UP"}
//     ]
//     res.send(data)
// })

// app.use((req, res) => {
//     res.status(404).send("<h1>404! Page Not Found")
// })

// app.listen(8000, console.log(`Server is Running at http://localhost:8000`))


// Reading a File And Rendering Data From Server

// const express = require('express')
// const fs = require('fs')

// const app = express()

// app.get("/", (req,res) => {
//     res.send("<h1>This is Home Page</h1>")
// })

// app.get("/data", (req, res) => {
//     let data = fs.readFileSync("data.json", "utf-8")
//     res.send(JSON.parse(data))
// })

// app.use((req, res) => {
//     res.status(404).send("404! Page Not Found")
// })

// app.listen(8000, console.log(`Server is Running at http://localhost:8000`))


const express = require('express')
const app = express()

app.set("views", "./views") 
app.set("view engine", "hbs")

app.get("/", (req, res) => {
    let data = [
        {id:1001, name: "Vishant Pal", dsg:"Student", salary:189000, city:"Muzaffarnagar", state:"UP"},
        {id:1001, name: "Vansh Pal", dsg:"Student", salary:199000, city:"Muzaffarnagar", state:"UP"},
        {id:1001, name: "Yug Pal", dsg:"Student", salary:179000, city:"Muzaffarnagar", state:"UP"},
        {id:1001, name: "Vansh Tyagi", dsg:"Student", salary:289000, city:"Muzaffarnagar", state:"UP"},
        {id:1001, name: "Vivek Dhiman", dsg:"Student", salary:389000, city:"Muzaffarnagar", state:"UP"}
    ]
    res.render("index.hbs", {
        name : 'Vishant Pal',
        data : data
    })
})

app.use((req, res) => {
    res.status(404).send("404! Page Not Found")
})

app.listen(8000, console.log(`Server Running at http://localhost:8000`))