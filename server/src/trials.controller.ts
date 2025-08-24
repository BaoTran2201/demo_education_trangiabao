import { Controller, Post, Body } from '@nestjs/common';
import { BookingsService } from './bookings/bookings.service';

@Controller('trials')
export class TrialsController {
  constructor(private readonly bookingsService: BookingsService) {}

  @Post()
  create(@Body() booking: any) {
    return this.bookingsService.create(booking);
  }
}
