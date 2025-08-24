

import { Module } from '@nestjs/common';
import { TeachersModule } from './teachers/teachers.module';
import { StudentsModule } from './students/students.module';
import { BookingsModule } from './bookings/bookings.module';
import { PackagesModule } from './packages/packages.module';
import { AuthModule } from './auth/auth.module';
import { TrialsController } from './trials.controller';
import { BookingsService } from './bookings/bookings.service';

@Module({
  imports: [
    TeachersModule,
    StudentsModule,
    BookingsModule,
    PackagesModule,
    AuthModule,
  ],
  controllers: [TrialsController],
  providers: [BookingsService],
})
export class AppModule {}
