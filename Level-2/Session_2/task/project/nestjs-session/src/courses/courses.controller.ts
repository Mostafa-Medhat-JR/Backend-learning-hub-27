import { Controller, Get, Post, Body, Patch, Param, Query } from '@nestjs/common';
import { CoursesService } from './courses.service.js';
import { CreateCourseDto } from './dto/create-course.dto.js';
import { UpdateCourseDto } from './dto/update-course.dto.js';

@Controller('courses')
export class CoursesController {
  constructor(private readonly coursesService: CoursesService) {}

  @Post()
  createAnCourse(@Body() course: CreateCourseDto) {
    return this.coursesService.createCourse(course);
  }
 
  @Get()
  searchByTitle(@Query("search") search:string) {
    return this.coursesService.searchCourseByTitle(search);
  }

  @Get(':id')
  getcourse(@Param('id') id: string) {
    return this.coursesService.getCourseById(id);
  }

  @Patch(':id')
  updatecourse(@Param('id') id: string, @Body() updatedCourse: UpdateCourseDto) {
    return this.coursesService.updateCourse(id, updatedCourse);
  }

}
