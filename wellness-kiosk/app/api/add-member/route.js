import { NextResponse } from 'next/server';
export const dynamic = 'force-dynamic';

const ZONE = 'America/Chicago';

function generatePIN() {
  let pin;
  do {
    pin = String(Math.floor(Math.random() * 10000)).padStart(4, '0');
  } while (pin === '0000' || pin === '1111');
  return pin;
}

// One month on from the given date, clamped so Jan 31 does not land in March.
function monthAfter(ymd) {
  const parts = String(ymd).split('-');
  const y = parseInt(parts[0], 10);
  const m = parseInt(parts[1], 10) - 1;
  const d = parseInt(parts[2], 10);
  if (isNaN(y) || isNaN(m) || isNaN(d)) return '';
  const lastOfNext = new Date(y, m + 2, 0).getDate();
  const target = new Date(y, m + 1, Math.min(d, lastOfNext));
  return target.toLocaleDateString('en-CA');
}

export async function POST(request) {
  const baseId = process.env.AIRTABLE_BASE_ID;
  const token = process.env.AIRTABLE_PAT;
  const tableName = process.env.AIRTABLE_TABLE_NAME || 'Members';
  try {
    const body = await request.json();
    // The server runs in UTC, so stamp the Kansas date, not the server's.
    const today = new Date().toLocaleDateString('en-CA', { timeZone: ZONE });
    const startDate = body.startDate || today;
    // A member without a renewal date never reads as overdue, so never leave it blank.
    const nextPayment = body.nextPayment || monthAfter(startDate);
    const newPIN = generatePIN();

    const fields = {
      "First Name": body.firstName,
      "Last Name": body.lastName,
      "Email": body.email || '',
      "Phone": body.phone || '',
      "Membership Type": body.plan,
      "Home Center": body.center,
      "Street Address": body.address || '',
      "City": body.city || '',
      "State": body.state || 'KS',
      "Zip": body.zip || '',
      "24/7 Access": body.access247 || false,
      "Badge Number": body.badgeNumber || '',
      "Billing Method": body.billingMethod || "Month-to-Month",
      "Password": newPIN,
      "Membership Status": "ACTIVE",
      "Start Date": startDate,
      "Needs Orientation": body.needsOrientation,
      "Orientation Anthony": body.orientationAnthony !== undefined ? body.orientationAnthony : !body.needsOrientation,
      "Orientation Harper": body.orientationHarper !== undefined ? body.orientationHarper : !body.needsOrientation,
      "Basic Orientation": body.basicOrientation || false,
      "Basic Orientation Date": body.basicOrientationDate || '',
      "Paperwork Completed": body.paperworkCompleted || false,
      "Paperwork Completed Date": body.paperworkCompletedDate || '',
      ...(body.corporateSponsor ? { "Corporate Sponsor": body.corporateSponsor } : {}),
    };

    if (nextPayment) fields["Next Payment Due"] = nextPayment;
    if (body.discountCode) fields["Discount Code"] = body.discountCode;
    if (body.discountExpiration) fields["Discount Expiration"] = body.discountExpiration;

    const response = await fetch(`https://api.airtable.com/v0/${baseId}/${tableName}`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        records: [{ fields }],
        typecast: true
      })
    });
    const data = await response.json();
    if (data.error) {
      return NextResponse.json({ success: false, error: data.error.message || "Airtable Error" }, { status: 400 });
    }
    return NextResponse.json({ success: true, pin: newPIN, nextPayment, airtableId: data.records && data.records[0] ? data.records[0].id : null, data: data });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
