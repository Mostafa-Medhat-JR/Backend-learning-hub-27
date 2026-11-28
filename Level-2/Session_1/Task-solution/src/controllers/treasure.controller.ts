import { Request, Response } from "express";
import { Treasure } from "../models/treasure.model";

export const getAllTreasures = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read optional req.query.category
  // TODO: build filter; Treasure.find(filter)
  // TODO: 200 { message, treasures }

const category= req.query.category
const value = Number(req.query.value)

const treasures = await Treasure.find()

let tre = null
if(category)
{
 tre = treasures.filter((treasure)=>{treasure.category === category})

}
else {

 tre = treasures.filter((treasure)=>{treasure.value === value})


}
return res.status(200).json({msg:"the treasure is ",tre})

  throw new Error("Not implemented");
};

export const createTreasure = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read name, category, value, description from req.body
  // TODO: Treasure.create(...)
  // TODO: 201 { message, treasure }
  // TODO: wrap in try/catch -> 500

  const {name,cateogry, value,description} = req.body

  try{
  const treasure = await Treasure.create({name:name,category:cateogry,value:value,description:description})

  return res.status(201).json({msg:"the treasyre has  been ceated sucessfully"})

  }catch(err){
    console.log(`there is an error in a server an dd the error is `+err)
    return res.status(500).json({msg:"there is sth wrong with the server"})


  }





  throw new Error("Not implemented");
};

// BONUS
export const getTreasureById = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read req.params.id, Treasure.findById
  // TODO: not found -> 404
  // TODO: 200 { treasure }
  throw new Error("Not implemented bonus fn");
};
