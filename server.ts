import express from "express"
import morgan from "morgan"
import jwt from "jsonwebtoken"
import { Request,Response } from "express"

const app = express()

app.use(express.json())

const SECRET = "myscret"

morgan.token("token",(req:Request)=>{
    const authHeader = req.headers.authorization;
    if(!authHeader)
        return "No Token"
    
    const token = authHeader.split(" ")[1]
    return token;
})

app.use(morgan(":method :url :status :response-time ms TOKEN: :token"))

const users:any[]=[]

app.post("/post",(req:Request,res:Response)=>{

    const {name,email}=req.body
     
    const user ={
        id:users.length+1,
        name,
        email
    }
       users.push(user)

       const token = jwt.sign(user,SECRET,{expiresIn:"1hr"})

    res.json({
message:"user login successfull",
user,
token
    })
})

app.get("/get",(req:Request,res:Response)=>{

    const authHeader = req.headers.authorization
    if(!authHeader) return "No Token"

    const token:any = authHeader.split(" ")[1]
try{
    const decoded = jwt.verify(token,SECRET)


    res.json({
        messege:"Profile Data",
        user:decoded
})
}
catch(error){
     res.status(401).json({ message: "Invalid token" });

    }})



app.listen(3000, ()=>{
  console.log("Server running on port 3000");
})