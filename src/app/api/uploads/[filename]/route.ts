import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import os from 'os';

export const dynamic = 'force-dynamic';

const MIME_TYPES: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  gif: 'image/gif',
  svg: 'image/svg+xml',
  avif: 'image/avif',
};

export async function GET(
  _req: Request,
  { params }: { params: { filename: string } }
) {
  try {
    // Sanitize filename to prevent path traversal
    const safeName = path.basename(params.filename || '');
    if (!safeName || safeName.includes('..')) {
      return NextResponse.json({ error: 'Invalid filename' }, { status: 400 });
    }

    const candidateDirs = [
      path.join(process.cwd(), 'data', 'uploads'),
      path.join(process.cwd(), 'public', 'uploads'),
      path.join(os.tmpdir(), 'cafe7_uploads'),
    ];

    let foundPath: string | null = null;
    for (const dir of candidateDirs) {
      const fullPath = path.join(dir, safeName);
      if (fs.existsSync(fullPath) && fs.statSync(fullPath).isFile()) {
        foundPath = fullPath;
        break;
      }
    }

    if (!foundPath) {
      return NextResponse.json({ error: 'Image not found' }, { status: 404 });
    }

    const buffer = fs.readFileSync(foundPath);
    const ext = safeName.split('.').pop()?.toLowerCase() || 'jpeg';
    const contentType = MIME_TYPES[ext] || 'application/octet-stream';

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (err) {
    console.error('Serve uploaded image error:', err);
    return NextResponse.json({ error: 'Failed to load image' }, { status: 500 });
  }
}
