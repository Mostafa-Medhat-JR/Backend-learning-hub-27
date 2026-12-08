import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LessonsService } from './lessons.service.js';
import { CreateLessonDto } from './dto/create-lesson.dto.js';
import { UpdateLessonDto } from './dto/update-lesson.dto.js';

@Controller()
export class LessonsController {
  constructor(private readonly lessonsService: LessonsService) {}

  @Post("courses/:courseId/lessons")
  createLessonForCourse(@Body() lesson: CreateLessonDto,@Param("courseId") cid:string) {
    return this.lessonsService.createLessonCourse(lesson,cid);
  }

  @Get("courses/:courseId/lessons")
  getLessons(@Param("courseId") courseId:string) {
    return this.lessonsService.getLessonsForCourses(courseId);
  }

  @Patch('courses/:courseId/lessons/reorder')
  reorderLesson(@Param("courseId") courseId: string, @Body() updatedLesson: UpdateLessonDto) {
    return this.lessonsService.reorder(courseId, updatedLesson);
  }

  @Delete("lessons/:id")
  deleteLesson(@Param('id') id: string) {
    return this.lessonsService.deletLesson(id);
  }
}
