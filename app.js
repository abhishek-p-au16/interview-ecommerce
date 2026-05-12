import express from "express"
import dotenv from "dotenv"
import connectDb from "./config/db-config.js"
dotenv.config()
const app =  express()
app.use(express.json())
connectDb()
app.listen(3000,()=>{
    console.log("server started")
})