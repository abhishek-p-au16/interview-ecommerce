
import mongoose from "mongoose"

const productSchema = mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    stock:{
        type:Number,
        default:0

    },
    price:{
        type:Number,
    },
    selling_price:{
        type:Number,
        required:true
    },
    is_deleted:{
        type:Boolean,
        default:false
    },
    seller:{
        type:String,
        required:true
    },
     description:{
        type:String
    }
    
    
},{timesstamps:true}
)

export default mongoose.model('products',productSchema)