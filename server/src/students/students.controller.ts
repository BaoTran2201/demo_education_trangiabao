
import { Controller, Get, Post, Body, Query, Delete, Param, Put } from '@nestjs/common';
import { StudentsService } from './students.service';

@Controller('students')
export class StudentsController {
  constructor(private readonly studentsService: StudentsService) {}

  @Get()
  getAll() {
    return this.studentsService.getAll();
  }

  @Post()
  create(@Body() body: any) {
    return this.studentsService.create(body);
  }

  @Get('search')
  search(@Query('q') q: string) {
    return this.studentsService.search(q);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.studentsService.update(Number(id), body);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.studentsService.delete(Number(id));
  }
}
