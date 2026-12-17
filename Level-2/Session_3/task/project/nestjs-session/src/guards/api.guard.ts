import { CanActivate, ExecutionContext, ForbiddenException, Injectable } from "@nestjs/common";
import { Observable } from "rxjs";

@Injectable()
export class ApiKeyGuard implements CanActivate{
    canActivate(context: ExecutionContext){
        const req = context.switchToHttp().getRequest()    
        if(!req['x-api-key']||req['x-api-key'] !== 'lms-demo-key')
            throw new ForbiddenException("invalid header")


        return true
    }

}