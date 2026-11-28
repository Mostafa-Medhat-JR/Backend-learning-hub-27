import strict from "assert/strict";
import mongoose, { Document } from "mongoose";
import { requireRole } from "../middleware/auth";

export interface ITreasure extends Document {
  name: string;
  category: string;
  value: number;
  description?: string;
}

// TODO: treasureSchema
//   name:        String, required
//   category:    String, required
//   value:       Number, required
//   description: String, optional

export const treasureSchema = new mongoose.Schema({
name:{
  type:String,required:true
}
,category:{type:String,required:true}
,value:{type:Number,required:true},
description:{type:String,required:false}

},{strict:false})

export const Treasure = mongoose.model("Treasure",treasureSchema);
