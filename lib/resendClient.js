import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

/**
 * Sends a lead notification email via Resend.
 * @param {Object} params
 * @param {string} params.to - Destination email address.
 * @param {string} params.email - Lead email (optional).
 * @param {string} params.phone - Lead phone number.
 */
export async function sendLeadEmail({ to, email, phone }) {
  // Accept a single email string or an array of emails
  const recipients = Array.isArray(to) ? to : [to];

  // Log recipients for debugging
  console.log('Resend: Sending email to recipients', recipients);

  const html = `
    <p><strong>New Lead Received</strong></p>
    <p>Email: ${email || '<em>not provided</em>'}</p>
    <p>Phone: ${phone}</p>
  `;

  for (const recipient of recipients) {
    const { error } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: recipient,
      subject: 'New Lead from Ekotex Website',
      html,
    });

    if (error) {
      console.error('Resend email error for', recipient, ':', error);
      throw new Error('Failed to send lead email');
    }
    console.log('Resend: Email sent successfully to', recipient);
  }
}
