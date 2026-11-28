import { Request, Response } from "express";
import { User } from "../models/user.model";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"


const expirationTime:number = 3600


const createToken = (name:string,email:string,password:string)=>{

  return jwt.sign({
        email, password, name
    }, process.env.JWT_SECRET as string, { expiresIn: expirationTime })


}

export const register = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read name, email, password from req.body
  // TODO: missing fields -> 400
  // TODO: email already exists -> 400
  // TODO: hash password with bcrypt (10 rounds)
  // TODO: User.create(...)
  // TODO: 201 { message: "User registered successfully" }
  // TODO: wrap in try/catch -> 500


const {name,email,password} = req.body
  if((name === ""||email=== ""||password == "")||(!(name||password||email)))
    return res.status(400).json({msg:"inavlid inputs for email name and password"})

try
{

  const user = await User.findOne({email})
      if(user){
        return res.status(400).json({msg:"the email already exsits"})
      }
  const hashedPass =  await bcrypt.hash(password,10)
  await User.create(name,email,hashedPass)

  return res.status(201).json({msg:"the user has been created sucessfully"})
}

catch(err){

   console.log("the error in server from  register fn and the error is " + err)
  return res.status(500).json({ msg: "there is an error in the server " })

}

  throw new Error("Not implemented");
};

export const login = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read email, password from req.body
  // TODO: find user by email; not found -> 401 "Invalid credentials"
  // TODO: bcrypt.compare; mismatch -> 401 "Invalid credentials"
  // TODO: generateToken({ id, email, role })
  // TODO: 200 { token }
  // TODO: wrap in try/catch -> 500

const {email,password} = req.body

try{
    const user = await User.findOne(email)
    if(!user)
      return res.status(404).json({msg:"user not found"})

    const confirmPass = bcrypt.compare(password,user.password)
      if(!confirmPass)
          return res.status(400).json({msg:"wrong pass !!!!!"})

      const createdToken = createToken(user.name,user.email,user.password)

       res.cookie('token', createdToken, {
            httpOnly: true,
            maxAge: Number(expirationTime) * 1000,
        })

  return  res.status(200).json({ msg: "logged in sucessfully" })

  }catch(err){
    console.log(`there is an error in the fn of login and the error is  `+err)
    return res.status(500).json({msg:"there is an eror server"})


  }
  throw new Error("Not implemented");
};
