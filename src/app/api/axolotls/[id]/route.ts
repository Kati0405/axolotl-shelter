import { NextRequest, NextResponse } from 'next/server';
import { ObjectId } from 'mongodb';
import { getCollection } from '@/lib/db';

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;

  try {
    const collection = await getCollection('axolotls');
    const axolotl = await collection.findOne({ _id: new ObjectId(id) });

    if (!axolotl) {
      return NextResponse.json({ error: 'Not found' }, { status: 404 });
    }

    const { _id, ...rest } = axolotl;
    return NextResponse.json({ ...rest, _id: _id.toString() });
  } catch {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }
}
