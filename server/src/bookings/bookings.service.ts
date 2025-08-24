 
import { Injectable, NotFoundException } from '@nestjs/common';
import { readJSON, writeJSON } from '../common/file.util';

@Injectable()
export class BookingsService {
  getAll() {
    return readJSON('bookings.json');
  }

  create(booking: any) {
    const data = readJSON('bookings.json');
    booking.id = Date.now();
    data.push(booking);
    writeJSON('bookings.json', data);
    return booking;
  }

  search(q: string) {
    const data = readJSON('bookings.json');
    if (!q) return data;
    return data.filter((s: any) => Object.values(s).join(' ').toLowerCase().includes(q.toLowerCase()));
  }

  update(id: number, body: any) {
    const data = readJSON('bookings.json');
    const idx = data.findIndex((s: any) => s.id === id);
    if (idx === -1) throw new NotFoundException('Booking not found');
    data[idx] = { ...data[idx], ...body };
    writeJSON('bookings.json', data);
    return data[idx];
  }

  delete(id: number) {
    let data = readJSON('bookings.json');
    const idx = data.findIndex((s: any) => s.id === id);
    if (idx === -1) throw new NotFoundException('Booking not found');
    const removed = data[idx];
    data.splice(idx, 1);
    writeJSON('bookings.json', data);
    return removed;
  }
 getByUserId(userId: number) {
    const data = readJSON('bookings.json');
    return data.filter((b: any) => b.userId === userId);
  }

}
