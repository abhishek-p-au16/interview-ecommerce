import errorHandler from "../../middlewares/errorHandler.js"
import { createUser, deleteUser, listUsers, updateUser } from "./user.service.js"


export const createUserController = async(req,res,next)=>{
    try{
        const response = await  createUser(req.body)
        res.status(201).json(response)
    }catch(error){
        next(error)
    }
} 
export const updateUserController = async(req,res,next)=>{
    try{
        const response = await  updateUser(req.params.id,req.data)
        res.status(200).json(response)
    }catch(error){
        next(error)
    }
} 
export const listUsersController = async(req,res,next)=>{
    try{
        let limit = req.query.limit||10
        let  skip =  req.query.skip||0
        const response = await  listUsers(req.query.search,req.query.email,limit,skip)
        res.status(200).json(response)
    }catch(error){
        next(error)
    }
} 
export const deleteUserController = async(req,res,next)=>{
    try{
        const response = await  deleteUser(req.params._id)
        res.status(200).json(response)
    }catch(error){
        next(error)
    }
} 

