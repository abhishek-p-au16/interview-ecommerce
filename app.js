import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/db-config.js"
import router from "./router/index.js"
dotenv.config()
const app =  express()
app.use(express.json())
app.use('/api',router)
connectDb()
app.listen(3000,()=>{
    console.log("server started")
})