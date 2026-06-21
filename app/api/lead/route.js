import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';
import { sendLeadEmail } from '@/lib/resendClient';

export async function POST(request) {
  try {
    const { email, phone } = await request.json();
    if (!phone) {
      return NextResponse.json({ error: 'Phone number is required' }, { status: 400 });
    }
    // Insert into Supabase
    const { error: dbError } = await supabase.from('leads').insert({ email, phone });
    if (dbError) {
      console.error('Supabase insert error', dbError);
      return NextResponse.json({ error: 'Database error' }, { status: 500 });
    }
    // Send notification email via Resend
    const rawTo = process.env.LEAD_NOTIFICATION_EMAIL || "";
    const recipients = rawTo.split(",").map(e => e.trim()).filter(Boolean);
    console.log('Lead API: email recipients', recipients);
    if (recipients.length > 0) {
      try {
        await sendLeadEmail({ to: recipients, email, phone });
      } catch (e) {
        console.error('Resend email failed', e);
        // Continue; not fatal for API response
      }
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('Lead API error', err);
    return NextResponse.json({ error: 'Invalid request payload' }, { status: 400 });
  }
}
