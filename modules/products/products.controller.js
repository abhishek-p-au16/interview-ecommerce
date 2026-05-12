import errorHandler from "../../middlewares/errorHandler.js"
import { createProduct, deleteProduct, listProducts, updateProduct } from "./products.service.js"


export const createProductController = async(req,res,next)=>{
    try{
        const response = await  createProduct(req.body)
        res.status(201).json(response)
    }catch(error){
        next(error)
    }
} 
export const updateProductController = async(req,res,next)=>{
    try{
        const response = await  updateProduct(req.params.id,req.data)
        res.status(200).json(response)
    }catch(error){
        next(error)
    }
} 
export const listProductsController = async(req,res,next)=>{
    try{
        let limit = req.query.limit||10
        let  skip =  req.query.skip||0
        const response = await  listProducts(req.query.search,req.query.email,limit,skip)
        res.status(200).json(response)
    }catch(error){
        next(error)
    }
} 
export const deleteProductController = async(req,res,next)=>{
    try{
        const response = await  deleteProduct(req.params._id)
        res.status(200).json(response)
    }catch(error){
        next(error)
    }
} 

