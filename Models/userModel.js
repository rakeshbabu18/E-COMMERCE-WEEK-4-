import { Schema,model } from "mongoose";


const cartSchema = new Schema({
    product:{
        type:Schema.Types.ObjectId,
        ref:"products"  //Name of produuct model
    },
    quantity:{
        type:Number,
        default:0
    }
})




const userSchema = new Schema({
    name:{type:String,unique:[true,"ussername already exits"],required:[true,"Name is required"]},

    email:{type:String,unique:true,required:[true,"Name is required"]},

    password:{type:String,required:[true,"Name is required"]},

    cart:{type:[cartSchema]}
})

export const userModel = model("users",userSchema)