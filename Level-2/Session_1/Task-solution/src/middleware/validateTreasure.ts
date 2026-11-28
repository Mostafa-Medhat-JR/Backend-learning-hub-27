import { Request, Response, NextFunction } from "express";

export const validateTreasure = (req: Request, res: Response, next: NextFunction): void => {
  // TODO: check name (string), category (string), value (number) exist and have the right types
  // TODO: if invalid -> 400 { message: "Invalid treasure data" }
  // TODO: otherwise next()
  const {name,category,value} = req.body

    if(!name||!category||!value){
      res.status(400).json({msg:"missing values"})
      return

    }
    else if(typeof name!=="string"||typeof category !== "string"||typeof value !== "number")
    {
            res.status(400).json({msg:"missing values"})
            return
    }
else
    next()

  throw new Error("Not implemented");
};
