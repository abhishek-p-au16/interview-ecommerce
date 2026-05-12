import userModel from "./user.model.js"
import bcrypt from "bcrypt"


export const createUser = async ({name,email,password,mobileNumber,role})=>{
   await checkUserExists(email)
   const hashedPassword =  await bcrypt.hash(password,10)
   const user = new userModel({email,name,password:hashedPassword,mobileNumber,role})
   await user.save()
   return {_id:user._id,message:"user created"}
}

export const checkUserExists = async (email)=>{
    const user =await  getUserByEmail(email)
    if(user){
        throw new Error("User already exists")
    }
    return
}

export const getUserByEmail = async (email)=>{
    const user  =  await userModel.findOne({email}).lean()
    return user

}


export const updateUser = async(_id,{name,email,mobileNumber})=>{
    if(email){
        checkUserExists()
        //verifyemail 
    }
    if(mobileNumber){
        //verifymobile 
    }
    userModel.findByIdAndUpdate(_id,{email,name,mobileNumber})
    return {message:"user updated successfully"}


}

export const listUsers =async  (search,email,skip,limit)=>{
    let filter = {is_deleted:false}
    if(search){
        filter.name = {$regex:search,$options:"i"}
    }
    if(email){
        filter.email =email
    }
    let users   =  await userModel.find(filter).skip(skip).limit(limit)
    return users
}

export const deleteUser  = async (_id)=>{
    await userModel.findByIdAndUpdate(_id,{is_deleted:true})
}