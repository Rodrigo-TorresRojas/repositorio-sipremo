import { NextResponse } from 'next/server';
import { getLatestWebinarImage } from '../../../lib/getLatestWebinar';

export async function GET() {
  const latestImage = getLatestWebinarImage();

  if (!latestImage) {
    return NextResponse.json({ success: false, message: 'No se encontró ninguna imagen de webinar.' }, { status: 404 });
  }

  return NextResponse.json({
    success: true,
    imageUrl: latestImage.publicPath,
    fileName: latestImage.fileName,
  });
}
