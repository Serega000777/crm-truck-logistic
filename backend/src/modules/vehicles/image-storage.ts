import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import type { VehicleImageUploadInput } from '../../lib/validation.js';

const uploadsDir = path.resolve(process.cwd(), 'backend', 'uploads', 'vehicles');

function getExtension(fileName: string, mimeType: string) {
  const fromName = path.extname(fileName).toLowerCase();
  if (fromName) return fromName;
  if (mimeType === 'image/png') return '.png';
  if (mimeType === 'image/webp') return '.webp';
  return '.jpg';
}

export async function saveVehicleImage(input: VehicleImageUploadInput) {
  await mkdir(uploadsDir, { recursive: true });

  const extension = getExtension(input.fileName, input.mimeType);
  const fileName = `${randomUUID()}${extension}`;
  const filePath = path.join(uploadsDir, fileName);
  const buffer = Buffer.from(input.base64, 'base64');

  await writeFile(filePath, buffer);

  return `/uploads/vehicles/${fileName}`;
}
