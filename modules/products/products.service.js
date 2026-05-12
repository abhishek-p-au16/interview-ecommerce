import ProductModel from "./products.model.js"
import bcrypt from "bcrypt"


export const createProduct = async ({title,stock,description,seller,price,seling_price})=>{
   const Product = new ProductModel({title,stock,description,seller,price,seling_price})
   await Product.save()
   return {_id:Product._id,message:"Product created"}
}





export const updateProduct = async(_id,{title,stock,description,seller,price,seling_price})=>{
    ProductModel.findByIdAndUpdate(_id,{title,stock,description,seller,price,seling_price})
    return {message:"Product updated successfully"}


}

export const listProducts =async  (search,email,skip,limit)=>{
    let filter = {is_deleted:false}
    if(search){
        filter.title = {$regex:search,$options:"i"}
    }
    let Products   =  await ProductModel.find(filter).skip(skip).limit(limit)
    return Products
}

export const deleteProduct  = async (_id)=>{
    await ProductModel.findByIdAndUpdate(_id,{is_deleted:true})
}