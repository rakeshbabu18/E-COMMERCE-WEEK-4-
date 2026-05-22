import { Schema,model } from "mongoose";

const productSchema = new Schema({
    name:{type:String,required:[true,"product name required"]},

    price:{type:Number,required:[true,"product price is required"]},

    brand:{type:String,required:[true,"product brand is required"]} ,
   
},
    {
        strict : "throw",
        timestamps : true,
        versionKey : false
    }
)

export const productModel = model("products",productSchema)