import { NextResponse } from 'next/server';
import twilio from 'twilio';

// Initialize Twilio client
const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
);

export async function POST(request) {
  try {
    const userData = await request.json();
    
    // Validate required environment variables
    if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN || 
        !process.env.TWILIO_WHATSAPP_FROM || !process.env.WHATSAPP_TO) {
      console.error('Missing Twilio environment variables');
      return NextResponse.json(
        { error: 'WhatsApp service not configured' },
        { status: 500 }
      );
    }

    // Format the message based on property type
    let message = `📩 New Lead from Website:\n\n`;
    message += `Name: ${userData.name || 'N/A'}\n`;
    message += `Phone: ${userData.mobile || 'N/A'}\n`;
    message += `Location: ${userData.location || 'N/A'}\n`;
    message += `Property: ${userData.propertyType || 'N/A'}\n`;
    
    if (userData.propertyType?.toLowerCase() === 'industrial') {
      message += `Company Details: ${userData.companyDetails || 'N/A'}\n`;
    }
    
    message += `Pipe Size: ${userData.pipeSize || 'N/A'}\n`;
    message += `Tank Capacity: ${userData.tankCapacity || 'N/A'}\n`;
    message += `TDS: ${userData.tds || 'N/A'}\n`;
    
    if (userData.propertyType?.toLowerCase() === 'agriculture' || 
        userData.propertyType?.toLowerCase() === 'industrial') {
      message += `Hardness: ${userData.ppmOrHardness || 'N/A'}\n`;
    } else {
      message += `PPM: ${userData.ppmOrHardness || 'N/A'}\n`;
    }
    
    if (userData.remarks) {
      message += `Remarks: ${userData.remarks}\n`;
    }
    
    message += `\nTimestamp: ${new Date().toLocaleString('en-IN', {
      timeZone: 'Asia/Kolkata'
    })}`;

    // Send WhatsApp message
    const messageResponse = await client.messages.create({
      body: message,
      from: process.env.TWILIO_WHATSAPP_FROM,
      to: process.env.WHATSAPP_TO
    });

    console.log('WhatsApp message sent successfully:', messageResponse.sid);
    
    return NextResponse.json(
      { 
        success: true, 
        messageId: messageResponse.sid,
        message: 'Lead sent to WhatsApp successfully' 
      },
      { status: 200 }
    );

  } catch (error) {
    console.error('Error sending WhatsApp message:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to send WhatsApp message',
        details: error.message 
      },
      { status: 500 }
    );
  }
}
