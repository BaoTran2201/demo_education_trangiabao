import { Injectable, BadRequestException } from '@nestjs/common';
import { readJSON, writeJSON } from '../common/file.util';

@Injectable()
export class AuthService {
  login(username: string, password: string) {
    const students = readJSON('students.json');
    const user = students.find((u: any) => u.username === username && u.password === password);
    if (!user) return { success: false, message: 'Invalid credentials' };
    // Trả về token giả lập, thực tế nên dùng JWT
    return {
      token: 'mock-token-' + user.id,
      user: {
        id: user.id,
        username: user.username,
        displayName: user.displayName,
        role: user.role
      }
    };
  }

  register(body: any) {
    const students = readJSON('students.json');
    if (students.find((u: any) => u.username === body.username)) {
      throw new BadRequestException('Username already exists');
    }
    const newUser = {
      id: students.length ? Math.max(...students.map((u: any) => u.id)) + 1 : 1,
      username: body.username,
      password: body.password,
      displayName: body.displayName || body.username,
      role: body.role || 'student'
    };
    students.push(newUser);
    writeJSON('students.json', students);
    
    return { success: true, user: newUser };
  }
}
