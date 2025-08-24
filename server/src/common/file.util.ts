import * as fs from 'fs';
import * as path from 'path';

export function readJSON(file: string) {
  const filePath = path.join(__dirname, '../../data', file);
  return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
}

export function writeJSON(file: string, data: any) {
  const filePath = path.join(__dirname, '../../data', file);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}
