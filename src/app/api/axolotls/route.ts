import { NextRequest, NextResponse } from 'next/server';
import { getCollection } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const collection = await getCollection('axolotls');

    if (!collection) {
      return NextResponse.json(
        { error: 'Failed to connect to database' },
        { status: 500 }
      );
    }

    const result = await collection.insertOne(body);

    return NextResponse.json(
      { insertedId: result.insertedId },
      { status: 201 }
    );
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}