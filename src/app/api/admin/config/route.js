import { NextResponse } from 'next/server';
import connectDB from '@/lib/mongodb';
import SiteConfig from '@/models/SiteConfig';
import jwt from 'jsonwebtoken';

function getAdminFromToken(request) {
  const token = request.cookies.get('token')?.value;
  if (!token) return null;
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    return decoded.role === 'admin' ? decoded : null;
  } catch {
    return null;
  }
}

// GET all config
export async function GET(request) {
  const admin = getAdminFromToken(request);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  await connectDB();
  const configs = await SiteConfig.find({});
  const result = {};
  configs.forEach((c) => { result[c.key] = c.value; });
  return NextResponse.json({ config: result });
}

// POST update config key/value
export async function POST(request) {
  const admin = getAdminFromToken(request);
  if (!admin) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { key, value } = await request.json();
  if (!key) return NextResponse.json({ error: 'Key required' }, { status: 400 });

  await connectDB();
  await SiteConfig.findOneAndUpdate({ key }, { value }, { upsert: true, new: true });
  return NextResponse.json({ success: true, message: 'Config updated' });
}
