import { NextResponse, NextRequest } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET(request: NextRequest, context: any) {
  try {
    const maybeParams = context?.params;
    const params = typeof maybeParams?.then === 'function' ? await maybeParams : maybeParams;
    const { filename } = params || {};
    const safeName = path.basename(filename);
    const filePath = path.join(process.cwd(), 'midia', safeName);

    if (!fs.existsSync(filePath)) {
      return new NextResponse('Not found', { status: 404 });
    }

    const stat = fs.statSync(filePath);
    const total = stat.size;
    const range = request.headers.get('range');

    if (range) {
      const bytesPrefix = 'bytes=';
      if (!range.startsWith(bytesPrefix)) {
        return new NextResponse('Malformed range', { status: 400 });
      }

      const [startStr, endStr] = range.replace(bytesPrefix, '').split('-');
      const start = Number(startStr);
      const end = endStr ? Number(endStr) : total - 1;

      if (Number.isNaN(start) || Number.isNaN(end) || start > end || end > total - 1) {
        return new NextResponse('Range Not Satisfiable', { status: 416 });
      }

      const chunkSize = end - start + 1;
      const buffer = fs.readFileSync(filePath, { encoding: null }).slice(start, end + 1);

      const headers = new Headers();
      headers.set('Content-Range', `bytes ${start}-${end}/${total}`);
      headers.set('Accept-Ranges', 'bytes');
      headers.set('Content-Length', String(chunkSize));
      headers.set('Content-Type', 'video/mp4');

      return new NextResponse(buffer, { status: 206, headers });
    }

    // No range: return entire file
    const buffer = fs.readFileSync(filePath);
    const headers = new Headers();
    headers.set('Content-Type', 'video/mp4');
    headers.set('Content-Length', String(total));
    headers.set('Accept-Ranges', 'bytes');
    headers.set('Cache-Control', 'public, max-age=3600');

    return new NextResponse(buffer, { status: 200, headers });
  } catch (err) {
    return new NextResponse('Server error', { status: 500 });
  }
}
