const express=require('express')
const app=express()
app.use(express.json())

const {connectDB}=require('./config/db')

const userRoutes=require("./src/routes/userRoute")
app.use('/user',userRoutes)

const eventRoutes=require("./src/routes/eventRoute")
app.use('/event',eventRoutes)


connectDB();

app.listen( process.env.PORT,()=>{
    console.log(`the server is running in port number ${process.env.PORT}`)
})



