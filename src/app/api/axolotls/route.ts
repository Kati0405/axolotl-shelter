import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { getCollection } from '@/lib/db';
import { isAdminEmail } from '@/lib/admin';
import { AxolotlColor, AxolotlStatus } from '@/models/Axolotl';

export async function GET() {
  try {
    const collection = await getCollection('axolotls');
    const axolotls = await collection.find({}).toArray();
    const serialized = axolotls.map(({ _id, ...rest }: { _id: unknown; [key: string]: unknown }) => ({
      ...rest,
      _id: String(_id),
    }));
    return NextResponse.json(serialized);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  if (!token || !isAdminEmail(token.email)) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const body = await req.json();

    const { img, name, age, mood, color, favoriteSnack, regenSkill, description, status } = body;

    if (!img || typeof img !== 'string') {
      return NextResponse.json({ error: 'img is required' }, { status: 400 });
    }
    if (!name || typeof name !== 'string') {
      return NextResponse.json({ error: 'name is required' }, { status: 400 });
    }
    if (color && !Object.values(AxolotlColor).includes(color)) {
      return NextResponse.json({ error: 'invalid color' }, { status: 400 });
    }
    if (status && !Object.values(AxolotlStatus).includes(status)) {
      return NextResponse.json({ error: 'invalid status' }, { status: 400 });
    }

    const doc = {
      img,
      name,
      ...(age !== undefined && { age }),
      ...(mood !== undefined && { mood }),
      color: color ?? AxolotlColor.LEUCISTIC,
      ...(favoriteSnack !== undefined && { favoriteSnack }),
      ...(regenSkill !== undefined && { regenSkill }),
      ...(description !== undefined && { description }),
      status: status ?? AxolotlStatus.AVAILABLE,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    const collection = await getCollection('axolotls');
    const result = await collection.insertOne(doc);
    return NextResponse.json({ insertedId: result.insertedId.toString() }, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
