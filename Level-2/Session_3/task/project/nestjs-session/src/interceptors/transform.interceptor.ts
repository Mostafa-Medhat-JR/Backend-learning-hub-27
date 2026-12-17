import { CallHandler, ExecutionContext, Injectable, NestInterceptor } from "@nestjs/common";
import { map, Observable, pipe, timestamp } from "rxjs";

@Injectable()
export class TransformInterceptor implements NestInterceptor{
    intercept(context: ExecutionContext, next: CallHandler<any>): Observable<any> | Promise<Observable<any>> {
        return  next.handle().pipe(map((data)=>{
            return {sucess:true,data:data,timestamp: new Date().getFullYear()}

        }))
            


        
    }
}