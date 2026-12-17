import { Injectable, NestMiddleware } from "@nestjs/common";
import { Request, Response, NextFunction } from 'express';
import randomUUID from "crypto"
@Injectable()
export class RequestIdMiddleware implements NestMiddleware{
    use(req:any,res:Response,next:NextFunction){
        const reqId = crypto.randomUUID()
        req['requestId'] = reqId
        res.setHeader("x-request-id",reqId)

        next()
    }

}