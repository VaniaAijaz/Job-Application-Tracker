let abc =  require("express");
let c = require("cors");
const route  = require("./Routes/JobRoutes");
const my_db_connection = require("./Database");
require ("dotenv").config();

let myapp = abc();

myapp.use(c())
myapp.use(abc.json())
myapp.use("/", route)

my_db_connection().then(()=>{
    myapp.listen(process.env.PORT, ()=>{
        console.log(`Server started at :http://localhost:${process.env.PORT}`)
        console.log("Database Connected!")
    })
}).catch((E)=>{
    console.log(E)
})
