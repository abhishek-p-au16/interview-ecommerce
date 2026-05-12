import express from "express"
import validate from "../../middlewares/validation.js"
import productValidation from "./products.validation.js"
import { createProductController, listProductsController, updateProductController } from "./products.controller.js"
const router  =  express.Router()
router.post('/',productValidation,validate,createProductController)
router.patch('/:id',updateProductController)
router.get('/',listProductsController)

export default router