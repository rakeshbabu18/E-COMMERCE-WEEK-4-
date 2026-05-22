import exp from 'express'
import  {productModel}  from '../Models/productModel.js'

const productApp = exp.Router()

//GET
productApp.get('/products', async (req,res)=>{
    let productList = await productModel.find()
    
    res.status(200).json({message:"products",payload:productList})
})

//POST
productApp.post('/products',async (req,res)=>{
    let newproduct = req.body

    let newProductList = new productModel(newproduct)

    await newProductList.save()

    res.status(200).json({message:"new product entered",payload:newProductList})

})





export default productApp