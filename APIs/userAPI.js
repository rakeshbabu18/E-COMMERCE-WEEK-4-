import exp from 'express'
import  {userModel}  from '../Models/userModel.js'
import {productModel} from '../Models/productModel.js'
import {hash} from 'bcryptjs'

const userApp = exp.Router()

//GET
userApp.get('/users',async (req,res)=>{
    const usersList = await userModel.find()
    
    res.status(200).json({message:"users",payload:usersList})
})


//POST

userApp.post('/users',async (req,res)=>{
    let newUser = req.body
    
    //validate newUser
    await new userModel(newUser).validate()

    let hashedPassword = await hash(newUser.password,10)

    newUser.password = hashedPassword

    let newUserList = new userModel(newUser)

    await newUserList.save()

    res.status(200).json({message:"user created",payload:newUserList})

})
/*
userApp.put( "/user-cart/user-id/:uid/product-id/:pid",async (req, res) => {
    
      //get userid and productid from url parameters
      const { uid, pid } = req.params; //{uid:"",pid:""}

      //check user
      let user = await userModel.findById(uid)
      if(!user){
        return res.json({message:"user not found"})
      }

      //check product

      let product = await productModel.findById(pid)
      if(!pid){
        return res.json({message:"product nor found"})
      }

      //perform update
      let updateUser = await userModel.findByIdAndUpdate(uid,
         {
            $push:{cart:{product:pid}}
         }
      )

      res.status(201).json({message:"product added to cart",cart:updateUser.cart})
    } 
); */

userApp.put("/user-cart/user-id/:uid/product-id/:pid",async (req, res) => {
    const { uid, pid } = req.params

    // check user
    const user = await userModel.findById(uid)
    if (!user) {
      return res.status(404).json({ message: "user not found" })
    }

    // check product
    const product = await productModel.findById(pid)
    if (!product) {
      return res.status(404).json({ message: "product doesn't exist" })
    }

    // try incrementing quantity
    let updatedUser = await userModel.findOneAndUpdate(
      { _id: uid, "cart.product": pid },
      { $inc: { "cart.$.quantity": 1 } },
      { new: true }
    )

    // if product not in cart, push it
    if (!updatedUser) {
      updatedUser = await userModel.findByIdAndUpdate(
        uid,
        {
          $push: {
            cart: {
              product: pid,
              quantity: 1
            }
          }
        },
        { new: true }
      )
    }

    res.status(201).json({
      message: "product added to cart",
      cart: updatedUser.cart
    })
  }
)

userApp.get('/users/:id',async (req,res)=>{
    let uid = req.params.id

    let findUser = await userModel.findById(uid).populate("cart.product")
    if(!findUser){
        return res.status(400).json({message:"user not found"})
    }
    res.status(200).json({message:"user",payload:findUser})
})
 







export default userApp