import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  const baseId = process.env.AIRTABLE_BASE_ID;
  const token = process.env.AIRTABLE_PAT;
  const tableName = process.env.AIRTABLE_TABLE_NAME || 'Members';

  try {
    const body = await request.json();
    const memberAirtableId = String(body.memberAirtableId || '').trim();
    const familyRecordId = String(body.familyRecordId || '').trim();

    if (!memberAirtableId || !familyRecordId) {
      return NextResponse.json({ success: false, error: 'Missing member or family id.' }, { status: 400 });
    }

    const res = await fetch(`https://api.airtable.com/v0/${baseId}/${tableName}/${memberAirtableId}`, {
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ fields: { 'Family Group': [familyRecordId] } }),
      cache: 'no-store'
    });

    const data = await res.json();

    if (data.error) {
      const msg = typeof data.error === 'string' ? data.error : (data.error.message || 'Airtable rejected the update.');
      return NextResponse.json({ success: false, error: msg }, { status: 400 });
    }

    return NextResponse.json({ success: true, record: { id: data.id } });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
