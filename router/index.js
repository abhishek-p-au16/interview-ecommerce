import express from "express"
import userRouter from "../modules/users/user.routes.js"
import productRouter from "../modules/products/products.routes.js"

const router  =  express.Router()

router.use("/user",userRouter)
router.use("/product",productRouter)

export default router