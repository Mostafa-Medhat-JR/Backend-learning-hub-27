import mongoose, { Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  role: "user" | "admin";
}

export const userSchema = new mongoose.Schema({
name:{

  type:String,
  required:true
}
,
email:{
  type:String,
  required:true,
  uniq:true
},
password:{
type:String,
required:true


}
,
role:{
type:String,
enum:["user","admin"],
default:"user"

}

},{strict:false})

// TODO: userSchema
//   name:     String, required
//   email:    String, required, unique
//   password: String, required
//   role:     String, enum ["user","admin"], default "user"

export const User = mongoose.model("User", /* userSchema */ userSchema);
