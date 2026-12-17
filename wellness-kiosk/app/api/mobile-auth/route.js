export async function POST(request) {
  try {
    const body = await request.json();
    const entered = String(body.code || '').trim();
    if (!entered) return Response.json({ success: false });

    const codes = {
      anthony: process.env.MOBILE_CODE_ANTHONY || '',
      harper: process.env.MOBILE_CODE_HARPER || '',
    };

    const match = Object.keys(codes).find(k => codes[k] && codes[k] === entered);
    if (!match) return Response.json({ success: false });

    return Response.json({ success: true, center: match });
  } catch (err) {
    return Response.json({ success: false });
  }
}
