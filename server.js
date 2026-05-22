import exp  from 'express'
import {connect} from 'mongoose'
import userApp from './APIs/userAPI.js'
import productApp from './APIs/productAPI.js'

const app = exp()

const port = 5000

async function connection(){
    try{
        await connect("mongodb://localhost:27017/ecomdb")
        console.log("Connection successfull!")

        app.listen(port,()=>{
            console.log("Server is listeneing on port 5000")
        })
    }
    catch(obj){
        console.log("Connection failed",obj)
    }
}

connection()


app.use(exp.json())

app.use('/products-api',productApp)
app.use('/users-api',userApp)

app.use((err,req,res,next)=>{
    res.status(404).json({message:err.message})
})