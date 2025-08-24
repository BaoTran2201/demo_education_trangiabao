
import { Controller, Get, Post, Body, Query, Delete, Param, Put } from '@nestjs/common';
import { TeachersService } from './teachers.service';

@Controller('teachers')
export class TeachersController {
  constructor(private readonly teachersService: TeachersService) {}


  @Get()
  getAll() {
    return this.teachersService.getAll();
  }

  @Get('search')
  search(@Query() query: any) {
    return this.teachersService.search(query);
  }

  @Get(':id')
  getById(@Param('id') id: string) {
    return this.teachersService.getById(Number(id));
  }

  @Post()
  create(@Body() body: any) {
    return this.teachersService.create(body);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.teachersService.update(Number(id), body);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.teachersService.delete(Number(id));
  }
  @Get(':id/availability')
  getAvailability(@Param('id') id: string) {
    return this.teachersService.getAvailability(Number(id));
  }
}
