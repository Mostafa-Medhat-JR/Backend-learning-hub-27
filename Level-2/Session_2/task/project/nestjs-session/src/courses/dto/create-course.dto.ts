import { IsNotEmpty, IsNumber, IsPositive } from "class-validator";

export class CreateCourseDto {
    id:number
    
    @IsNotEmpty()  
title:string;
    @IsNotEmpty()  

description:string;
    @IsNotEmpty()  

instructor:string;
category:string;
@IsPositive()
duration:string



}
