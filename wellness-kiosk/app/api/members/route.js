import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

// Only these fields leave the server. Anything else in the Members table - and any
// column added later - stays private. Built from every fields['...'] read in
// app/page.tsx and app/mobile/page.jsx, so adding a new field to the app means
// adding its name here too.
const ALLOWED_FIELDS = new Set([
  '24/7 Access',
  '24/7 Access Orientation',
  '24/7 Access Orientation Date',
  'ACH Draft Day',
  'Auto-Pay ACH',
  'Badge Number',
  'Basic Orientation',
  'Basic Orientation Date',
  'Billing Method',
  'Check Number',
  'City',
  'Corporate ACH',
  'Corporate Sponsor',
  'Discount Code',
  'Discount Expiration',
  'Email',
  'Family Group',
  'Family Name',
  'Family Primary',
  'First Day Free',
  'First Day Free Date',
  'First Name',
  'Home Center',
  'Inactive',
  'Is Minor',
  'Last Name',
  'Legacy Member IDs',
  'May Attend Alone',
  'Member ID',
  'Membership Status',
  'Membership Type',
  'Merged',
  'Monthly Rate',
  'Needs Orientation',
  'Next Payment Due',
  'Notes',
  'Onboarding Notes',
  'Orientation Anthony',
  'Orientation Harper',
  'PIN',
  'Paperwork Completed',
  'Paperwork Completed Date',
  'Parent Permission Form',
  'Parent Permission Form Date',
  'Passes Remaining',
  'Password',
  'Payment Method',
  'Phone',
  'Photo',
  'Photo URL',
  'Plan',
  'Plan Name',
  'Start Date',
  'State',
  'Street Address',
  'Total Visits',
  'Turns 18 Date',
  'Zip',
]);

function trimRecord(record) {
  const kept = {};
  const fields = record.fields || {};
  Object.keys(fields).forEach(function (name) {
    if (ALLOWED_FIELDS.has(name)) kept[name] = fields[name];
  });
  return { id: record.id, createdTime: record.createdTime, fields: kept };
}

export async function GET() {
  const baseId = process.env.AIRTABLE_BASE_ID;
  const token = process.env.AIRTABLE_PAT;
  const tableName = process.env.AIRTABLE_TABLE_NAME || 'Members';

  let allRecords = [];
  let offset = null;

  try {
    do {
      let url = `https://api.airtable.com/v0/${baseId}/${tableName}`;
      if (offset) {
        url += `?offset=${encodeURIComponent(offset)}`;
      }

      const response = await fetch(url, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        cache: 'no-store'
      });

      const data = await response.json();

      if (data.error) {
        return NextResponse.json({ success: false, error: data.error }, { status: 400 });
      }

      if (data.records) {
        allRecords = allRecords.concat(data.records.map(trimRecord));
      }

      offset = data.offset;

    } while (offset);

    return NextResponse.json({ records: allRecords });

  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
