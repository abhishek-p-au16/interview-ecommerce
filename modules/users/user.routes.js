import express from "express"
import { createUserController, listUsersController, updateUserController } from "./user.controller.js"
import userValidation from "./user.validation.js"
import validate from "../../middlewares/validation.js"

const router  =  express.Router()
router.post('/',userValidation,validate,createUserController)
router.patch('/:id',updateUserController)
router.get('/',listUsersController)

export default router