import { NextRequest, NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data');
const FILE_PATH = path.join(DATA_DIR, 'gift_requests.json');

function ensureDataFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(FILE_PATH)) {
    fs.writeFileSync(FILE_PATH, JSON.stringify([], null, 2));
  }
}

export async function GET() {
  try {
    ensureDataFile();
    const data = fs.readFileSync(FILE_PATH, 'utf-8');
    const requests = JSON.parse(data || '[]');
    return NextResponse.json({ success: true, requests });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    ensureDataFile();
    const body = await req.json();

    const data = fs.readFileSync(FILE_PATH, 'utf-8');
    const requests = JSON.parse(data || '[]');

    const newRequest = {
      ...body,
      status: 'new',
      id: Date.now(),
      createdAt: body.createdAt || new Date().toISOString(),
    };

    requests.unshift(newRequest);
    fs.writeFileSync(FILE_PATH, JSON.stringify(requests, null, 2));

    return NextResponse.json({ success: true, request: newRequest });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
