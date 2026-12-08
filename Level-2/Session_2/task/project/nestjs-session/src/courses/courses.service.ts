import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateCourseDto } from './dto/create-course.dto.js';
import { UpdateCourseDto } from './dto/update-course.dto.js';





@Injectable()

export class CoursesService {

private courses:CreateCourseDto[] = [{id:1,title:"linux kernel",description:"illustarte the kernel of linux ",instructor:"Linus Trovalds",category:"programming",duration:"500"},
{id:2,title:"linux",description:"illustarte linux ",instructor:"ibn medhat",category:"programming",duration:"200"}

];

  createCourse(course: CreateCourseDto) {
    course.id = this.courses.length + 1
    this.courses.push(course);
    return course

}

  searchCourseByTitle(serach:string) {
    const course = this.courses.find(course=>course.title === serach)
    console.log("hallo")
    return course
  }

  getCourseById(id: string) {
    const ID = Number(id)
    const course = this.courses.find(course => course.id ==ID)
    return course
    
  }

  updateCourse(id: string, updatedCourse: UpdateCourseDto) {
    const course = this.courses.find(course=>course.id === Number(id))
    if(!course)
        throw new NotFoundException("cannot find course")
      
    Object.assign(course,updatedCourse)
    return course;


  }


}
