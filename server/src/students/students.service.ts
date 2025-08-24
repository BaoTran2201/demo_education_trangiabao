import { Injectable, NotFoundException } from '@nestjs/common';
import { readJSON, writeJSON } from '../common/file.util';

@Injectable()
export class StudentsService {
  getAll() {
    return readJSON('students.json');
  }

  create(body: any) {
    const data = readJSON('students.json');
    const newItem = { ...body, id: data.length ? Math.max(...data.map((s:any)=>s.id))+1 : 1 };
    data.push(newItem);
    writeJSON('students.json', data);
    return newItem;
  }

  search(q: string) {
    const data = readJSON('students.json');
    if (!q) return data;
    return data.filter((s: any) => Object.values(s).join(' ').toLowerCase().includes(q.toLowerCase()));
  }

  update(id: number, body: any) {
    const data = readJSON('students.json');
    const idx = data.findIndex((s: any) => s.id === id);
    if (idx === -1) throw new NotFoundException('Student not found');
    data[idx] = { ...data[idx], ...body };
    writeJSON('students.json', data);
    return data[idx];
  }

  delete(id: number) {
    let data = readJSON('students.json');
    const idx = data.findIndex((s: any) => s.id === id);
    if (idx === -1) throw new NotFoundException('Student not found');
    const removed = data[idx];
    data.splice(idx, 1);
    writeJSON('students.json', data);
    return removed;
  }
}
