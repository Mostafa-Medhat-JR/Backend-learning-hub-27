import { Injectable,NotFoundException } from '@nestjs/common';
import { CreateLessonDto } from './dto/create-lesson.dto.js';
import { UpdateLessonDto } from './dto/update-lesson.dto.js';

@Injectable()
export class LessonsService {
  private lessons:CreateLessonDto[]=[{id:1,title:"hallo",content:"content",order:1,courseId:1}]
  createLessonCourse(lesson: CreateLessonDto,cid:string) {
    const cId = Number(cid);
    lesson.id = this.lessons.length + 1
    lesson.courseId = cId
    this.lessons.push(lesson);

    return lesson
  }

  getLessonsForCourses(cid:string) {
 const cId = Number(cid);
    const matched = this.lessons.filter(lesson=>lesson.courseId === cId)
    if(!matched)
          throw new NotFoundException("cannot find lesson")
      

    return matched;
    
  }


  reorder(id: string, updatedLesson: UpdateLessonDto) {
    const cid = Number(id)
    const lesson = this.lessons.find(lesson=>lesson.courseId === cid)
    if(!lesson)
      throw new NotFoundException("couldnot find")
    Object.assign(lesson,updatedLesson);
    return lesson

  }

  deletLesson(id: string) {
    const ID = Number(id)
    this.lessons = this.lessons.filter(lesson=>lesson.id !== ID)
  }
}
