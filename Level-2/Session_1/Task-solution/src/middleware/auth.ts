import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken"
import { TokenPayload } from "../utils/token";

export const authMiddleware = async(req: Request, res: Response, next: NextFunction): Promise<void> => {
  // TODO: read "Authorization: Bearer <token>" header
  // TODO: no header -> 401 { message: "No token provided" }
  // TODO: verify the token; invalid/expired -> 401
  // TODO: attach decoded payload to req.user, then next()

  const token = req.cookies?.token 

  if(!token)
   res.status(401).json({msg:"mno token provided"})

  try{
    const verify = await jwt.verify(token,process.env.JWT_SECRET as string ) 
    if(!verify)
      res.status(401).json({msg:"invalid token"})

    req.user = verify as TokenPayload
    
    next()

  }catch(err){

  console.log(`the err in fn authMiddleware ` + err)

  }



  //throw new Error("Not implemented");
};

// BONUS
export const requireRole = (role: string) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    // TODO: if req.user.role !== role -> 403 { message: "Forbidden" }
    // TODO: otherwise next()
    throw new Error("Not implemented the bonus fn");
  };
};
