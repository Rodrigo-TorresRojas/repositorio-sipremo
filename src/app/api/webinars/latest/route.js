import fs from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';

export async function GET(request) {
  const url = new URL(request.url);
  const fileName = url.searchParams.get('file');

  if (!fileName) {
    return NextResponse.json({ success: false, message: 'Falta el parámetro file.' }, { status: 400 });
  }

  const filePath = path.join(process.cwd(), 'src', 'components', 'webinars', fileName);

  if (!fs.existsSync(filePath)) {
    return NextResponse.json({ success: false, message: 'Archivo no encontrado.' }, { status: 404 });
  }

  const fileBuffer = fs.readFileSync(filePath);
  const extension = path.extname(fileName).toLowerCase();
  const contentType = extension === '.png' ? 'image/png' : extension === '.jpg' || extension === '.jpeg' ? 'image/jpeg' : extension === '.webp' ? 'image/webp' : 'application/octet-stream';

  return new NextResponse(fileBuffer, {
    headers: {
      'Content-Type': contentType,
      'Cache-Control': 'no-store',
    },
  });
}
