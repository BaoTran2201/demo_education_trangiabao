import { Controller, Get, Post, Body, Query, Delete, Param, Put } from '@nestjs/common';
  

import { BookingsService } from './bookings.service';

@Controller('bookings')
export class BookingsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Get()
  getAll() {
    return this.bookingsService.getAll();
  }

  @Post()
  create(@Body() booking: any) {
    return this.bookingsService.create(booking);
  }

  @Get('search')
  search(@Query('q') q: string) {
    return this.bookingsService.search(q);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() body: any) {
    return this.bookingsService.update(Number(id), body);
  }

  @Delete(':id')
  delete(@Param('id') id: string) {
    return this.bookingsService.delete(Number(id));
  }
    @Get('me')
  getMyBookings(@Query('userId') userId: string) {
    return this.bookingsService.getByUserId(Number(userId));
  }

  @Post('/trials')
  createTrial(@Body() booking: any) {
    return this.bookingsService.create(booking);
  }
}
