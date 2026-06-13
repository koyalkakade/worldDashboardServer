const express =require('express')
require('dotenv').config()
const cors =require('cors')
const dashboardRoute=require('./routes/dashboardRoute')
const db=require('./config/db')
const app=express()

const port=process.env.PORT||5003
app.use(express.json());//middleware most important

app.use(cors())

app.get('/',(req,res)=>{
    res.send("server is started")
})

app.use('/dashboard',dashboardRoute)

app.listen(port,()=>{
    console.log(`server running on http:localhost:${port}`)
})