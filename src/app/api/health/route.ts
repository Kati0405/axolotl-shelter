import { NextResponse } from 'next/server';
import { checkDbConnection } from '@/lib/db';

export async function GET() {
    const ok = await checkDbConnection();

    if (!ok) {
        return NextResponse.json({ status: 'db_error' }, { status: 500 });
    }

    return NextResponse.json({ status: 'ok' }, { status: 200 });
}