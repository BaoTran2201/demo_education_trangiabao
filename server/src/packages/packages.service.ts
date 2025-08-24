

import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { readJSON, writeJSON } from '../common/file.util';

@Injectable()
export class PackagesService {
  getAll() {
    return readJSON('packages.json');
  }

  create(body: any) {
    const data = readJSON('packages.json');
    const newItem = { ...body, id: data.length ? Math.max(...data.map((s:any)=>s.id))+1 : 1 };
    data.push(newItem);
    writeJSON('packages.json', data);
    return newItem;
  }

  search(q: string) {
    const data = readJSON('packages.json');
    if (!q) return data;
    return data.filter((s: any) => Object.values(s).join(' ').toLowerCase().includes(q.toLowerCase()));
  }

  update(id: number, body: any) {
    const data = readJSON('packages.json');
    const idx = data.findIndex((s: any) => s.id === id);
    if (idx === -1) throw new NotFoundException('Package not found');
    data[idx] = { ...data[idx], ...body };
    writeJSON('packages.json', data);
    return data[idx];
  }

  delete(id: number) {
    let data = readJSON('packages.json');
    const idx = data.findIndex((s: any) => s.id === id);
    if (idx === -1) throw new NotFoundException('Package not found');
    const removed = data[idx];
    data.splice(idx, 1);
    writeJSON('packages.json', data);
    return removed;
  }

  purchase(studentId: number, packageId: number) {
    const purchases = readJSON('purchases.json');
    const students = readJSON('students.json');
    const packages = readJSON('packages.json');
    const student = students.find((s: any) => s.id === studentId);
    const pack = packages.find((p: any) => p.id === packageId);
    if (!student) throw new BadRequestException('Student not found');
    if (!pack) throw new BadRequestException('Package not found');
    const newPurchase = {
      id: Date.now(),
      studentId,
      packageId,
      purchasedAt: new Date().toISOString(),
      sessions: pack.sessions,
      price: pack.price
    };
    purchases.push(newPurchase);
    writeJSON('purchases.json', purchases);
    return newPurchase;
  }

  findById(id: number) {
    const data = readJSON('packages.json');
    return data.find((p: any) => p.id === id);
  }

  
}
