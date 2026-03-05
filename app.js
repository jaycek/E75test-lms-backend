const express = require('express')
const userRouter = require('./routers/userRouter')
const cookieParser = require('cookie-parser')
const cors = require('cors')
const app = express()
require('dotenv').config() 

const frontend_url = process.env.FRONTEND_URL

app.use(cookieParser())
app.use(express.json())
app.use(cors({origin:frontend_url,credentials:true}))


// getting-started.js
const mongoose = require('mongoose');

main()
.then(()=>console.log("DB connected..."))
.catch(err => console.log(err));

async function main() {
  await mongoose.connect(process.env.MONGODB_URL);
 
}

// localhost:3000/courses
//courses - courseRouter

// localhost:3000/users 
//users - userRouter
app.use('/users',userRouter)

// localhost:3000
app.get('/',(req,res)=>{
    res.send("Hello")
})

// app.all('*',(req,res)=>{
//     res.status(404).json({message:"End point not found"})
// }) - works for Express 4 

// For express 5 use the below code

// 404 handler
app.use((req, res, next) => {
  res.status(404).json({ message: "Endpoint not found" });
});


const port = process.env.PORT || 3000

app.listen(port,()=>{
    console.log("Server started...")
})