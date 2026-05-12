
import mongoose from "mongoose"

const userSchema = mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    mobileNumber:{
        type:String,
    },
    password:{
        type:String,
        required:true
    },
    is_deleted:{
        type:Boolean,
        default:false
    },
    role:{
        type:String,
        required:true
    },
    address:{
        place:{
            type:String
        },
        postalCode:{
            type:String
        }
    }
    
    
},{timesstamps:true}
)

export default mongoose.model('users',userSchema)