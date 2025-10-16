import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  const { message } = await req.json();
  if (!message) return NextResponse.json({ error: 'message required' }, { status: 400 });
  try {
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || 'http://backend';
    const res = await fetch(`${backendUrl}:4000/api/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message }),
    });
    const data = await res.json();
    return NextResponse.json(data);
  } catch (e) {
    return NextResponse.json({ error: 'failed' }, { status: 500 });
  }
}
