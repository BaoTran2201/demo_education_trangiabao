 
import { Injectable, NotFoundException } from '@nestjs/common';
import { readJSON, writeJSON } from '../common/file.util';

@Injectable()
export class TeachersService {
  getAll() {
    return readJSON('teachers.json');
  }

  getById(id: number) {
    const data = readJSON('teachers.json');
    const teacher = data.find((t: any) => t.id === id);
    if (!teacher) throw new NotFoundException('Teacher not found');
    return teacher;
  }

  create(body: any) {
    const data = readJSON('teachers.json');
    const newItem = { ...body, id: data.length ? Math.max(...data.map((s:any)=>s.id))+1 : 1 };
    data.push(newItem);
    writeJSON('teachers.json', data);
    return newItem;
  }

  search(query: any) {
    let data = readJSON('teachers.json');
    const { q, minPrice, maxPrice, accents } = query;
    if (q) {
      data = data.filter((s: any) => Object.values(s).join(' ').toLowerCase().includes(q.toLowerCase()));
    }
    if (minPrice) {
      data = data.filter((s: any) => Number(s.pricePerHour) >= Number(minPrice));
    }
    if (maxPrice) {
      data = data.filter((s: any) => Number(s.pricePerHour) <= Number(maxPrice));
    }
    if (accents) {
      // accents có thể là mảng hoặc chuỗi
      const accArr = Array.isArray(accents) ? accents : [accents];
      data = data.filter((s: any) => accArr.some((a) => s.accents && s.accents.includes(a)));
    }
    return data;
  }

  update(id: number, body: any) {
    const data = readJSON('teachers.json');
    const idx = data.findIndex((s: any) => s.id === id);
    if (idx === -1) throw new NotFoundException('Teacher not found');
    data[idx] = { ...data[idx], ...body };
    writeJSON('teachers.json', data);
    return data[idx];
  }

  delete(id: number) {
    let data = readJSON('teachers.json');
    const idx = data.findIndex((s: any) => s.id === id);
    if (idx === -1) throw new NotFoundException('Teacher not found');
    const removed = data[idx];
    data.splice(idx, 1);
    writeJSON('teachers.json', data);
    return removed;
  }

  getAvailability(id: number) {
    // TODO: Lấy slot thực tế từ DB hoặc file, tạm trả về mẫu
    const teacher = this.getById(id);
    if (!teacher) throw new NotFoundException('Teacher not found');
    // Ví dụ trả về 5 slot mẫu
    return {
      teacherId: id,
      slots: [
        '2025-08-24T09:00:00',
        '2025-08-24T10:00:00',
        '2025-08-25T14:00:00',
        '2025-08-25T15:00:00',
        '2025-08-26T16:00:00',
      ],
    };
  }
  
  
}
