const express=require('express')
const app=express()
const dotenv=require('dotenv')
const routesreciepe=require('./Routes/receipe')
const connectDB=require('./configue/connectiondb')
dotenv.config()
connectDB()
app.use(express.json())

const PORT=process.env.PORT || 3000
app.use('/reciepe',routesreciepe)



app.listen(PORT,()=>{
    console.log("server started at port",PORT)
})